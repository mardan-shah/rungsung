'use server'

import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/db";
import { env } from "@/lib/env";
import { ProductModel, type ProductDocument } from "@/lib/models/product";
import { toProductAdminRecord } from "@/lib/queries/products";
import { productEditorSchema } from "@/lib/validators";
import type { ProductMutationResult } from "@/types/admin";

function getProductPath(type: ProductDocument["type"], slug: string) {
  return type === "ready_to_wear" ? `/ready-to-wear/${slug}` : `/custom-design/${slug}`;
}

function revalidateProductSurfaces(type: ProductDocument["type"], slug: string) {
  revalidatePath("/");
  revalidatePath("/admin/inventory");
  revalidatePath("/ready-to-wear");
  revalidatePath("/custom-design");
  revalidatePath(getProductPath(type, slug));
}

export async function saveProductAction(
  payload: unknown,
): Promise<ProductMutationResult> {
  await verifyAdminSession();

  if (!env.mongodbUri) {
    return {
      ok: false,
      error: "Add MONGODB_URI to enable saved inventory changes.",
    };
  }

  const parsed = productEditorSchema.safeParse(payload);

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid product data.",
    };
  }

  try {
    await connectToDatabase();

    const value = parsed.data;
    const existing = await ProductModel.findOne({ slug: value.slug }).lean<ProductDocument | null>();
    const incomingId = typeof payload === "object" && payload && "id" in payload ? String((payload as { id?: string }).id ?? "") : "";
    const previousProduct = incomingId
      ? await ProductModel.findById(incomingId).lean<ProductDocument | null>()
      : null;

    if (existing && existing._id.toString() !== incomingId) {
      return {
        ok: false,
        error: "That slug is already used by another product.",
      };
    }

    const nextProduct = incomingId
      ? await ProductModel.findByIdAndUpdate(
          incomingId,
          value,
          { new: true, runValidators: true },
        ).lean<ProductDocument | null>()
      : await ProductModel.create(value).then((document) => document.toObject() as ProductDocument);

    if (!nextProduct) {
      return {
        ok: false,
        error: "The product could not be saved.",
      };
    }

    if (
      previousProduct &&
      (previousProduct.slug !== nextProduct.slug || previousProduct.type !== nextProduct.type)
    ) {
      revalidatePath(getProductPath(previousProduct.type, previousProduct.slug));
    }

    revalidateProductSurfaces(nextProduct.type, nextProduct.slug);

    return {
      ok: true,
      message: incomingId ? "Product updated." : "Product created.",
      product: toProductAdminRecord(nextProduct),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected save error.";

    return {
      ok: false,
      error: message,
    };
  }
}

export async function deleteProductAction(id: string): Promise<ProductMutationResult> {
  await verifyAdminSession();

  if (!env.mongodbUri) {
    return {
      ok: false,
      error: "Add MONGODB_URI to enable saved inventory changes.",
    };
  }

  try {
    await connectToDatabase();

    const deleted = await ProductModel.findByIdAndDelete(id).lean<ProductDocument | null>();

    if (!deleted) {
      return {
        ok: false,
        error: "The product could not be found.",
      };
    }

    revalidateProductSurfaces(deleted.type, deleted.slug);

    return {
      ok: true,
      message: "Product deleted.",
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected delete error.";

    return {
      ok: false,
      error: message,
    };
  }
}
