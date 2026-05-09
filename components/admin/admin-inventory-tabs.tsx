"use client";

import { useMemo, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { deleteProductAction, saveProductAction } from "@/lib/actions/products";
import {
  formatCurrency,
  getImageObjectPosition,
  parseCurrencyInput,
  slugify,
} from "@/lib/common";
import type {
  ProductAdminRecord,
  ProductEditorValues,
} from "@/types/admin";
import type {
  ProductCategory,
  ProductColor,
  ProductImage,
  ProductStatus,
  ProductType,
} from "@/types/commerce";

type InventoryTab = ProductType;
type ImageField = "coverImage" | "gallery-0" | "gallery-1" | "gallery-2";

type AdminInventoryTabsProps = {
  initialProducts: ProductAdminRecord[];
  persistenceEnabled: boolean;
  s3Enabled: boolean;
};

const tabLabels: Record<InventoryTab, string> = {
  ready_to_wear: "Ready Made",
  custom: "Custom",
};

const typeCollectionHref: Record<InventoryTab, string> = {
  ready_to_wear: "/ready-to-wear",
  custom: "/custom-design",
};

const categoryOptions: { value: ProductCategory; label: string }[] = [
  { value: "bridal", label: "Bridal" },
  { value: "festive", label: "Festive" },
  { value: "casual", label: "Casual" },
  { value: "evening", label: "Evening" },
  { value: "pret", label: "Pret" },
  { value: "atelier", label: "Atelier" },
];

const statusOptions: { value: ProductStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "active", label: "Active" },
  { value: "archived", label: "Archived" },
];

function getProductHref(product: Pick<ProductEditorValues, "type" | "slug">) {
  return product.type === "ready_to_wear"
    ? `/ready-to-wear/${product.slug}`
    : `/custom-design/${product.slug}`;
}

function normalizeImage(image: ProductImage | undefined, fallbackAlt: string) {
  return {
    src: image?.src ?? "",
    alt: image?.alt ?? fallbackAlt,
    width: image?.width,
    height: image?.height,
    positionX: image?.positionX ?? 50,
    positionY: image?.positionY ?? 50,
  } satisfies ProductImage;
}

function createBlankProduct(type: ProductType): ProductEditorValues {
  const title = type === "ready_to_wear" ? "New Ready Made Piece" : "New Custom Piece";

  return {
    slug: slugify(title),
    title,
    subtitle: "",
    type,
    category: type === "ready_to_wear" ? "pret" : "bridal",
    description: "",
    price: type === "ready_to_wear" ? 0 : undefined,
    startingPrice: type === "custom" ? 0 : undefined,
    status: "draft",
    featured: false,
    tags: [],
    collectionSlug: type === "ready_to_wear" ? "ready-to-wear" : "custom-design",
    leadTime: type === "ready_to_wear" ? "3-5 working days" : "4-6 weeks",
    stockLabel: "",
    sizeOptions: type === "ready_to_wear" ? ["S", "M", "L"] : [],
    colorOptions: type === "ready_to_wear" ? [{ name: "Ivory", hex: "#f5efe6" }] : [],
    fabricNotes: "",
    careNotes: "",
    coverImage: {
      src: "",
      alt: title,
      positionX: 50,
      positionY: 50,
    },
    gallery: [],
    details: [],
  };
}

function cloneRecord(product: ProductAdminRecord): ProductEditorValues {
  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    subtitle: product.subtitle ?? "",
    type: product.type,
    category: product.category,
    description: product.description,
    price: product.price,
    startingPrice: product.startingPrice,
    status: product.status,
    featured: product.featured,
    tags: [...product.tags],
    collectionSlug: product.collectionSlug ?? "",
    leadTime: product.leadTime ?? "",
    stockLabel: product.stockLabel ?? "",
    sizeOptions: [...product.sizeOptions],
    colorOptions: product.colorOptions.map((color) => ({ ...color })),
    fabricNotes: product.fabricNotes ?? "",
    careNotes: product.careNotes ?? "",
    coverImage: normalizeImage(product.coverImage, product.title),
    gallery: product.gallery.map((image) => normalizeImage(image, product.title)),
    details: [...product.details],
  };
}

function stringifyList(items: string[]) {
  return items.join(", ");
}

function parseList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function stringifyColors(colors: ProductColor[]) {
  return colors.map((color) => `${color.name}:${color.hex}`).join(", ");
}

function parseColors(value: string) {
  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [name, hex] = entry.split(":").map((item) => item.trim());
      return {
        name: name || "",
        hex: hex || "#d7cab6",
      };
    })
    .filter((color) => color.name);
}

function getGalleryImage(draft: ProductEditorValues, index: number) {
  return draft.gallery[index] ?? {
    src: "",
    alt: draft.title ? `${draft.title} view ${index + 1}` : `Gallery view ${index + 1}`,
    positionX: 50,
    positionY: 50,
  };
}

function updateImagePosition(image: ProductImage, axis: "positionX" | "positionY", value: number) {
  return {
    ...image,
    [axis]: value,
  } satisfies ProductImage;
}

function MediaPreview({
  image,
  label,
  aspectClass,
}: {
  image: ProductImage;
  label: string;
  aspectClass: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">{label}</p>
      <div className={`relative overflow-hidden rounded-[0.3rem] bg-paper ${aspectClass}`}>
        {image.src ? (
          <Image
            alt={image.alt || label}
            className="object-cover"
            fill
            sizes="(max-width: 1024px) 100vw, 20vw"
            src={image.src}
            style={{ objectPosition: getImageObjectPosition(image) }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.18em] text-ink-muted">
            No image
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminInventoryTabs({
  initialProducts,
  persistenceEnabled,
  s3Enabled,
}: AdminInventoryTabsProps) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [activeTab, setActiveTab] = useState<InventoryTab>("ready_to_wear");
  const [draft, setDraft] = useState<ProductEditorValues | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [uploadingField, setUploadingField] = useState<ImageField | null>(null);

  const filteredProducts = useMemo(
    () => products.filter((product) => product.type === activeTab),
    [activeTab, products],
  );

  function openNewProduct() {
    setDraft(createBlankProduct(activeTab));
    setError(null);
    setFeedback(null);
  }

  function openEditProduct(product: ProductAdminRecord) {
    setDraft(cloneRecord(product));
    setError(null);
    setFeedback(null);
  }

  function closeEditor() {
    setDraft(null);
    setError(null);
  }

  function updateDraft(nextValue: Partial<ProductEditorValues>) {
    setDraft((current) => (current ? { ...current, ...nextValue } : current));
  }

  async function uploadImage(field: ImageField, file: File) {
    if (!draft) {
      return;
    }

    setUploadingField(field);
    setError(null);

    try {
      const body = new FormData();
      body.append("file", file);
      body.append("folder", `products/${draft.type}`);

      const response = await fetch("/api/admin/uploads", {
        method: "POST",
        body,
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        url?: string;
        width?: number;
        height?: number;
      };

      if (!response.ok || !result.ok || !result.url) {
        throw new Error(result.error ?? "Upload failed.");
      }

      const nextImage = {
        src: result.url,
        alt: draft.title || file.name,
        width: result.width,
        height: result.height,
        positionX: 50,
        positionY: 50,
      } satisfies ProductImage;

      if (field === "coverImage") {
        updateDraft({ coverImage: nextImage });
        return;
      }

      const index = Number(field.split("-")[1]);
      const nextGallery = [...draft.gallery];
      nextGallery[index] = nextImage;
      updateDraft({ gallery: nextGallery.filter((image) => image.src) });
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed.");
    } finally {
      setUploadingField(null);
    }
  }

  function saveDraft() {
    if (!draft) {
      return;
    }

    const cleanedDraft = {
      ...draft,
      slug: slugify(draft.slug || draft.title),
      title: draft.title.trim(),
      subtitle: draft.subtitle?.trim() || undefined,
      description: draft.description.trim(),
      tags: draft.tags.map((tag) => tag.trim()).filter(Boolean),
      collectionSlug: draft.collectionSlug?.trim() || undefined,
      leadTime: draft.leadTime?.trim() || undefined,
      stockLabel: draft.stockLabel?.trim() || undefined,
      sizeOptions: draft.sizeOptions.map((size) => size.trim()).filter(Boolean),
      colorOptions: draft.colorOptions
        .map((color) => ({
          name: color.name.trim(),
          hex: color.hex.trim() || "#d7cab6",
        }))
        .filter((color) => color.name),
      fabricNotes: draft.fabricNotes?.trim() || undefined,
      careNotes: draft.careNotes?.trim() || undefined,
      coverImage: normalizeImage(draft.coverImage, draft.title),
      gallery: draft.gallery
        .map((image, index) => normalizeImage(image, `${draft.title} view ${index + 1}`))
        .filter((image) => image.src),
      details: draft.details.map((detail) => detail.trim()).filter(Boolean),
      price:
        draft.type === "ready_to_wear" && typeof draft.price === "number"
          ? draft.price
          : undefined,
      startingPrice:
        draft.type === "custom" && typeof draft.startingPrice === "number"
          ? draft.startingPrice
          : undefined,
    };

    startTransition(async () => {
      const result = await saveProductAction(cleanedDraft);

      if (!result.ok || !result.product) {
        setError(result.error ?? "The product could not be saved.");
        return;
      }

      setProducts((current) => {
        const index = current.findIndex((product) => product.id === result.product?.id);

        if (index === -1) {
          return [result.product!, ...current];
        }

        const next = [...current];
        next[index] = result.product!;
        return next;
      });

      setFeedback(result.message ?? "Product saved.");
      setDraft(cloneRecord(result.product));
      setError(null);
      router.refresh();
    });
  }

  function deleteProduct(id: string) {
    startTransition(async () => {
      const result = await deleteProductAction(id);

      if (!result.ok) {
        setError(result.error ?? "The product could not be deleted.");
        return;
      }

      setProducts((current) => current.filter((product) => product.id !== id));
      setFeedback(result.message ?? "Product deleted.");
      setError(null);
      router.refresh();
    });
  }

  return (
    <div>
      {!persistenceEnabled ? (
        <div className="mb-5 rounded-[0.35rem] border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-ink-muted">
          Inventory changes require <code>MONGODB_URI</code>. Static seed products have been removed.
        </div>
      ) : null}
      {!s3Enabled ? (
        <div className="mb-5 rounded-[0.35rem] border border-outline-soft/35 bg-paper-soft px-4 py-3 text-sm text-ink-muted">
          Image uploads are waiting on <code>S3_ENDPOINT</code>, <code>S3_BUCKET_NAME</code>, and{" "}
          <code>NEXT_PUBLIC_S3_URL</code>. Manual image URLs still work.
        </div>
      ) : null}
      {feedback ? (
        <div className="mb-5 rounded-[0.35rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {feedback}
        </div>
      ) : null}
      {error ? (
        <div className="mb-5 rounded-[0.35rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(Object.keys(tabLabels) as InventoryTab[]).map((tab) => (
            <button
              key={tab}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                activeTab === tab
                  ? "bg-brand text-white"
                  : "bg-paper text-ink-muted hover:bg-paper-raised hover:text-ink"
              }`}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tabLabels[tab]}
            </button>
          ))}
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-[0.25rem] bg-paper px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white"
          onClick={openNewProduct}
          type="button"
        >
          <Plus className="h-4 w-4" strokeWidth={1.8} />
          Add Product
        </button>
      </div>

      <div className="space-y-4">
        {!filteredProducts.length ? (
          <div className="rounded-[0.4rem] border border-dashed border-outline-soft/35 bg-paper-soft px-5 py-10 text-center text-sm text-ink-muted">
            No {tabLabels[activeTab].toLowerCase()} products yet.
          </div>
        ) : null}
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="rounded-[0.4rem] border border-outline-soft/25 bg-paper p-5"
          >
            <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
              <div className="flex min-w-0 items-start gap-4">
                <div className="relative h-28 w-22 shrink-0 overflow-hidden rounded-[0.25rem] bg-paper-soft">
                  {product.coverImage.src ? (
                    <Image
                      alt={product.coverImage.alt || product.title}
                      className="object-cover"
                      fill
                      sizes="96px"
                      src={product.coverImage.src}
                      style={{ objectPosition: getImageObjectPosition(product.coverImage) }}
                    />
                  ) : null}
                </div>
                <div className="min-w-0">
                <p className="font-heading text-[1.85rem] leading-[1.08] text-ink">{product.title}</p>
                <p className="mt-2 text-sm text-ink-muted">{product.subtitle || "No subtitle set"}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">
                  <span>{product.slug}</span>
                  <span>{categoryOptions.find((item) => item.value === product.category)?.label}</span>
                  <span>{statusOptions.find((item) => item.value === product.status)?.label}</span>
                </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 xl:justify-end">
                <Link
                  className="inline-flex rounded-[0.25rem] bg-paper-soft px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white"
                  href={getProductHref(product)}
                >
                  Open page
                </Link>
                <button
                  className="inline-flex items-center gap-2 rounded-[0.25rem] bg-paper-soft px-4 py-2 text-sm text-ink transition-colors hover:bg-paper-raised"
                  onClick={() => openEditProduct(product)}
                  type="button"
                >
                  <Pencil className="h-4 w-4" strokeWidth={1.8} />
                  Edit
                </button>
                <button
                  className="inline-flex items-center gap-2 rounded-[0.25rem] bg-[#fce8e6] px-4 py-2 text-sm text-[#a53030]"
                  onClick={() => deleteProduct(product.id)}
                  type="button"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.8} />
                  Delete
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-5 border-t border-outline-soft/20 pt-5 sm:grid-cols-2 xl:grid-cols-[0.8fr_1fr_minmax(0,1.9fr)]">
              <div className="rounded-[0.3rem] bg-paper-soft p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Pricing</p>
                <p className="mt-3 text-base text-ink">
                  {typeof product.price === "number"
                    ? formatCurrency(product.price)
                    : typeof product.startingPrice === "number"
                      ? `Starts ${formatCurrency(product.startingPrice)}`
                      : "Price pending"}
                </p>
                {product.featured ? <p className="mt-2 text-sm text-brand">Featured on storefront</p> : null}
              </div>

              <div className="rounded-[0.3rem] bg-paper-soft p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Stock</p>
                <p className="mt-3 text-base text-ink">{product.stockLabel || "No stock note set"}</p>
                {product.type === "ready_to_wear" ? (
                  <div className="mt-3 space-y-2">
                    <p className="text-xs text-ink-muted">
                      Sizes: {product.sizeOptions.join(", ") || "None"}
                    </p>
                    <p className="text-xs text-ink-muted">
                      Colors: {product.colorOptions.map((color) => color.name).join(", ") || "None"}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-ink-muted">{product.leadTime || "Lead time pending"}</p>
                )}
              </div>

              <div className="rounded-[0.3rem] bg-paper-soft p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Page Details</p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-muted">
                  {product.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {draft ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[0.5rem] bg-paper p-6 shadow-[0_30px_80px_rgba(30,27,19,0.18)] sm:p-8">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
                  {tabLabels[draft.type]}
                </p>
                <h3 className="mt-2 font-heading text-3xl text-ink">Product Editor</h3>
              </div>
              <button
                aria-label="Close editor"
                className="rounded-full bg-paper-soft p-2 text-ink-muted transition-colors hover:text-ink"
                onClick={closeEditor}
                type="button"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Slug</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.slug}
                  onChange={(event) => updateDraft({ slug: event.target.value })}
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Title</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.title}
                  onChange={(event) =>
                    setDraft((current) =>
                      current
                        ? {
                            ...current,
                            title: event.target.value,
                            coverImage: normalizeImage(current.coverImage, event.target.value),
                          }
                        : current,
                    )
                  }
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Subtitle / Fabric</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.subtitle ?? ""}
                  onChange={(event) => updateDraft({ subtitle: event.target.value })}
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Category</span>
                <select
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.category}
                  onChange={(event) => updateDraft({ category: event.target.value as ProductCategory })}
                >
                  {categoryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Status</span>
                <select
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.status}
                  onChange={(event) => updateDraft({ status: event.target.value as ProductStatus })}
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              {draft.type === "ready_to_wear" ? (
                <label className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Price</span>
                  <input
                    className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                    value={draft.price ? String(draft.price) : ""}
                    onChange={(event) => updateDraft({ price: parseCurrencyInput(event.target.value) })}
                  />
                </label>
              ) : (
                <label className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Starting Price</span>
                  <input
                    className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                    value={draft.startingPrice ? String(draft.startingPrice) : ""}
                    onChange={(event) =>
                      updateDraft({ startingPrice: parseCurrencyInput(event.target.value) })
                    }
                  />
                </label>
              )}
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Stock / Availability</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.stockLabel ?? ""}
                  onChange={(event) => updateDraft({ stockLabel: event.target.value })}
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Lead Time</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.leadTime ?? ""}
                  onChange={(event) => updateDraft({ leadTime: event.target.value })}
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Collection Link</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.collectionSlug ?? ""}
                  onChange={(event) => updateDraft({ collectionSlug: event.target.value })}
                />
              </label>
              <label className="space-y-2 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Description</span>
                <textarea
                  className="min-h-28 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.description}
                  onChange={(event) => updateDraft({ description: event.target.value })}
                />
              </label>
              <label className="space-y-2 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Tags</span>
                <input
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={stringifyList(draft.tags)}
                  onChange={(event) => updateDraft({ tags: parseList(event.target.value) })}
                />
              </label>
              {draft.type === "ready_to_wear" ? (
                <>
                  <label className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Sizes</span>
                    <input
                      className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                      value={stringifyList(draft.sizeOptions)}
                      onChange={(event) => updateDraft({ sizeOptions: parseList(event.target.value) })}
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Colors</span>
                    <input
                      className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                      value={stringifyColors(draft.colorOptions)}
                      onChange={(event) => updateDraft({ colorOptions: parseColors(event.target.value) })}
                    />
                  </label>
                </>
              ) : null}
              <label className="space-y-2 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Editorial Details</span>
                <textarea
                  className="min-h-24 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.details.join("\n")}
                  onChange={(event) =>
                    updateDraft({
                      details: event.target.value
                        .split("\n")
                        .map((line) => line.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Fabric Notes</span>
                <textarea
                  className="min-h-24 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.fabricNotes ?? ""}
                  onChange={(event) => updateDraft({ fabricNotes: event.target.value })}
                />
              </label>
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Care Notes</span>
                <textarea
                  className="min-h-24 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper-soft px-4 py-3"
                  value={draft.careNotes ?? ""}
                  onChange={(event) => updateDraft({ careNotes: event.target.value })}
                />
              </label>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <div className="rounded-[0.35rem] border border-outline-soft/30 bg-paper-soft p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">Cover Image</p>
                    <p className="mt-1 text-sm text-ink-muted">Primary storefront card image.</p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-[0.25rem] bg-paper px-3 py-2 text-sm text-brand">
                    <Upload className="h-4 w-4" strokeWidth={1.8} />
                    {uploadingField === "coverImage" ? "Uploading..." : "Upload"}
                    <input
                      className="hidden"
                      disabled={!s3Enabled}
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) {
                          void uploadImage("coverImage", file);
                        }
                        event.target.value = "";
                      }}
                      type="file"
                    />
                  </label>
                </div>
                <input
                  className="mt-4 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
                  placeholder="https://..."
                  value={draft.coverImage.src}
                  onChange={(event) =>
                    updateDraft({
                      coverImage: {
                        ...normalizeImage(draft.coverImage, draft.title),
                        src: event.target.value,
                        positionX: draft.coverImage.positionX ?? 50,
                        positionY: draft.coverImage.positionY ?? 50,
                      },
                    })
                  }
                />
                <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <MediaPreview
                    aspectClass="aspect-[4/5]"
                    image={normalizeImage(draft.coverImage, draft.title)}
                    label="Product card crop"
                  />
                  <div className="space-y-4">
                    <MediaPreview
                      aspectClass="aspect-[3/4]"
                      image={normalizeImage(draft.coverImage, draft.title)}
                      label="Detail crop"
                    />
                    <div className="space-y-3">
                      <label className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                        Horizontal Focus
                      </label>
                      <input
                        className="w-full"
                        max="100"
                        min="0"
                        type="range"
                        value={draft.coverImage.positionX ?? 50}
                        onChange={(event) =>
                          updateDraft({
                            coverImage: updateImagePosition(
                              normalizeImage(draft.coverImage, draft.title),
                              "positionX",
                              Number(event.target.value),
                            ),
                          })
                        }
                      />
                      <label className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                        Vertical Focus
                      </label>
                      <input
                        className="w-full"
                        max="100"
                        min="0"
                        type="range"
                        value={draft.coverImage.positionY ?? 50}
                        onChange={(event) =>
                          updateDraft({
                            coverImage: updateImagePosition(
                              normalizeImage(draft.coverImage, draft.title),
                              "positionY",
                              Number(event.target.value),
                            ),
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              {[0, 1, 2].map((index) => {
                const image = getGalleryImage(draft, index);
                const field = `gallery-${index}` as ImageField;

                return (
                  <div
                    key={field}
                    className="rounded-[0.35rem] border border-outline-soft/30 bg-paper-soft p-5"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">
                          Gallery Image {index + 1}
                        </p>
                        <p className="mt-1 text-sm text-ink-muted">Secondary product view.</p>
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-[0.25rem] bg-paper px-3 py-2 text-sm text-brand">
                        <Upload className="h-4 w-4" strokeWidth={1.8} />
                        {uploadingField === field ? "Uploading..." : "Upload"}
                        <input
                          className="hidden"
                          disabled={!s3Enabled}
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) {
                              void uploadImage(field, file);
                            }
                            event.target.value = "";
                          }}
                          type="file"
                        />
                      </label>
                    </div>
                    <input
                      className="mt-4 w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
                      placeholder="https://..."
                      value={image.src}
                      onChange={(event) => {
                        const nextGallery = [...draft.gallery];
                        nextGallery[index] = {
                          ...image,
                          src: event.target.value,
                          positionX: image.positionX ?? 50,
                          positionY: image.positionY ?? 50,
                        };
                        updateDraft({ gallery: nextGallery.filter((item) => item.src) });
                      }}
                    />
                    <div className="mt-5 grid gap-4">
                      <MediaPreview
                        aspectClass="aspect-[4/5]"
                        image={image}
                        label="Actual crop preview"
                      />
                      <label className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                        Horizontal Focus
                      </label>
                      <input
                        className="w-full"
                        max="100"
                        min="0"
                        type="range"
                        value={image.positionX ?? 50}
                        onChange={(event) => {
                          const nextGallery = [...draft.gallery];
                          nextGallery[index] = updateImagePosition(
                            image,
                            "positionX",
                            Number(event.target.value),
                          );
                          updateDraft({ gallery: nextGallery });
                        }}
                      />
                      <label className="block text-xs uppercase tracking-[0.18em] text-ink-muted">
                        Vertical Focus
                      </label>
                      <input
                        className="w-full"
                        max="100"
                        min="0"
                        type="range"
                        value={image.positionY ?? 50}
                        onChange={(event) => {
                          const nextGallery = [...draft.gallery];
                          nextGallery[index] = updateImagePosition(
                            image,
                            "positionY",
                            Number(event.target.value),
                          );
                          updateDraft({ gallery: nextGallery });
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-6">
              <label className="inline-flex items-center gap-3 text-sm text-ink-muted">
                <input
                  checked={draft.featured}
                  onChange={(event) => updateDraft({ featured: event.target.checked })}
                  type="checkbox"
                />
                Show as featured product
              </label>
              <Link
                className="text-sm uppercase tracking-[0.18em] text-accent"
                href={typeCollectionHref[draft.type]}
              >
                Open collection page
              </Link>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                className="rounded-[0.25rem] bg-paper-soft px-5 py-3 text-sm text-ink"
                onClick={closeEditor}
                type="button"
              >
                Cancel
              </button>
              <button
                className="inline-flex items-center gap-2 rounded-[0.25rem] bg-brand px-5 py-3 text-sm text-white"
                disabled={pending}
                onClick={saveDraft}
                type="button"
              >
                {pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                Save Product
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
