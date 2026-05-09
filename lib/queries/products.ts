import { connectToDatabase } from "@/lib/db";
import { env } from "@/lib/env";
import { ProductModel, type ProductDocument } from "@/lib/models/product";
import type {
  ProductCardItem,
  ProductColor,
  ProductDetailView,
  ProductImage,
  ProductCategory,
  ProductStatus,
  ProductType,
} from "@/types/commerce";
import type { ProductAdminListItem, ProductAdminRecord } from "@/types/admin";

type ProductListFilters = {
  type?: ProductType;
  category?: ProductCategory;
  featured?: boolean;
  status?: ProductStatus;
  limit?: number;
};

function normalizeColors(colors: ProductDocument["colorOptions"] | undefined): ProductColor[] {
  return (colors ?? []).map((color) => ({
    name: color?.name ?? "",
    hex: color?.hex ?? "#d7cab6",
  }));
}

function normalizeImage(image: ProductDocument["coverImage"] | undefined): ProductImage {
  return {
    src: image?.src ?? "",
    alt: image?.alt ?? "",
    width: image?.width,
    height: image?.height,
    positionX: image?.positionX ?? 50,
    positionY: image?.positionY ?? 50,
  };
}

export function toProductCardItem(product: ProductDocument): ProductCardItem {
  return {
    id: product._id.toString(),
    slug: product.slug,
    type: product.type,
    category: product.category,
    title: product.title,
    subtitle: product.subtitle ?? undefined,
    price: product.price ?? undefined,
    startingPrice: product.startingPrice ?? undefined,
    coverImage: normalizeImage(product.coverImage),
    tags: product.tags ?? [],
    status: product.status,
    featured: product.featured,
  };
}

export function toProductDetailView(product: ProductDocument): ProductDetailView {
  return {
    ...toProductCardItem(product),
    description: product.description,
    gallery: (product.gallery ?? []).map((image) => normalizeImage(image)),
    leadTime: product.leadTime ?? undefined,
    collectionSlug: product.collectionSlug ?? undefined,
    fabricNotes: product.fabricNotes ?? undefined,
    careNotes: product.careNotes ?? undefined,
    sizeOptions: product.sizeOptions ?? [],
    colorOptions: normalizeColors(product.colorOptions),
    details: product.details ?? [],
    stockLabel: product.stockLabel ?? undefined,
  };
}

export function toProductAdminListItem(product: ProductDocument): ProductAdminListItem {
  return {
    id: product._id.toString(),
    slug: product.slug,
    title: product.title,
    type: product.type,
    category: product.category,
    status: product.status,
    price: product.price ?? undefined,
    startingPrice: product.startingPrice ?? undefined,
    featured: product.featured,
    stockLabel: product.stockLabel ?? undefined,
    updatedAt: product.updatedAt.toISOString(),
  };
}

export function toProductAdminRecord(product: ProductDocument): ProductAdminRecord {
  return {
    id: product._id.toString(),
    slug: product.slug,
    title: product.title,
    subtitle: product.subtitle ?? undefined,
    type: product.type,
    category: product.category,
    description: product.description,
    price: product.price ?? undefined,
    startingPrice: product.startingPrice ?? undefined,
    status: product.status,
    featured: product.featured,
    tags: product.tags ?? [],
    collectionSlug: product.collectionSlug ?? undefined,
    leadTime: product.leadTime ?? undefined,
    stockLabel: product.stockLabel ?? undefined,
    sizeOptions: product.sizeOptions ?? [],
    colorOptions: normalizeColors(product.colorOptions),
    fabricNotes: product.fabricNotes ?? undefined,
    careNotes: product.careNotes ?? undefined,
    coverImage: normalizeImage(product.coverImage),
    gallery: (product.gallery ?? []).map((image) => normalizeImage(image)),
    details: product.details ?? [],
    updatedAt: product.updatedAt.toISOString(),
  };
}

async function loadProductDocuments(query: Record<string, unknown>, limit: number) {
  if (!env.mongodbUri) {
    return null;
  }

  try {
    await connectToDatabase();
    return await ProductModel.find(query)
      .sort({ featured: -1, updatedAt: -1 })
      .limit(limit)
      .lean<ProductDocument[]>();
  } catch {
    return null;
  }
}

export async function getProducts(filters: ProductListFilters = {}) {
  const query: Record<string, unknown> = {};

  if (filters.type) {
    query.type = filters.type;
  }

  if (filters.category) {
    query.category = filters.category;
  }

  if (typeof filters.featured === "boolean") {
    query.featured = filters.featured;
  }

  if (filters.status) {
    query.status = filters.status;
  }

  const limit = filters.limit ?? 24;
  const products = await loadProductDocuments(query, limit);

  if (!products) {
    return [];
  }

  return products.map(toProductCardItem);
}

export async function getProductDetailBySlug(slug: string) {
  if (!env.mongodbUri) {
    return null;
  }

  try {
    await connectToDatabase();
    const product = await ProductModel.findOne({ slug }).lean<ProductDocument | null>();

    if (!product) {
      return null;
    }

    return toProductDetailView(product);
  } catch {
    return null;
  }
}

export async function getAdminProductList() {
  const records = await getAdminProductRecords();
  return records.map((product) => ({
    id: product.id,
    slug: product.slug,
    title: product.title,
    type: product.type,
    category: product.category,
    status: product.status,
    price: product.price,
    startingPrice: product.startingPrice,
    featured: product.featured,
    stockLabel: product.stockLabel,
    updatedAt: product.updatedAt,
  }) satisfies ProductAdminListItem);
}

export async function getAdminProductRecords() {
  if (!env.mongodbUri) {
    return [] satisfies ProductAdminRecord[];
  }

  try {
    await connectToDatabase();
    const products = await ProductModel.find({})
      .sort({ updatedAt: -1 })
      .lean<ProductDocument[]>();

    return products.map(toProductAdminRecord);
  } catch {
    return [] satisfies ProductAdminRecord[];
  }
}
