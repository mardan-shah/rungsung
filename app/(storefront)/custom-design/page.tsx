import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { getImageObjectPosition } from "@/lib/common";
import { getProducts } from "@/lib/queries/products";
import { getSiteSettings } from "@/lib/queries/site-settings";
import type { ProductCardItem, ProductCategory } from "@/types/commerce";

const galleryFilters: Array<{ label: string; value?: ProductCategory }> = [
  { label: "All" },
  { label: "Bridal", value: "bridal" },
  { label: "Festive", value: "festive" },
  { label: "Evening", value: "evening" },
  { label: "Atelier", value: "atelier" },
];

const validCustomCategories = new Set<ProductCategory>(
  galleryFilters.flatMap((item) => (item.value ? [item.value] : [])),
);

function getProductHref(product: ProductCardItem) {
  return `/custom-design/${product.slug}`;
}

function getDesktopHeroImagePosition(positionX?: number, positionY?: number) {
  const resolvedX = positionX === 50 || typeof positionX !== "number" ? 68 : positionX;
  const resolvedY = positionY === 50 || typeof positionY !== "number" ? 16 : positionY;

  return `${resolvedX}% ${resolvedY}%`;
}

export default async function CustomDesignPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const requestedCategory = Array.isArray(resolvedSearchParams.category)
    ? resolvedSearchParams.category[0]
    : resolvedSearchParams.category;
  const activeCategory = requestedCategory && validCustomCategories.has(requestedCategory as ProductCategory)
    ? (requestedCategory as ProductCategory)
    : undefined;

  const [settings, products] = await Promise.all([
    getSiteSettings(),
    getProducts({
      type: "custom",
      status: "active",
      category: activeCategory,
      limit: 48,
    }),
  ]);
  const visibleProducts = products.slice(0, settings.customDefaultCount);
  const primary = visibleProducts[0];
  const secondary = visibleProducts[1] ?? visibleProducts[0];

  return (
    <>
      <main className="hidden bg-paper md:block">
        <section className="relative min-h-[614px] overflow-hidden bg-paper-soft mt-24">
          <div className="absolute inset-0">
            <Image
              alt={settings.customHeroImage.alt}
              className="object-cover object-top opacity-60"
              fill
              priority
              sizes="(max-width: 1920px) 100vw, 1920px"
              src={settings.customHeroImage.src}
              style={{
                objectPosition: getDesktopHeroImagePosition(
                  settings.customHeroImage.positionX,
                  settings.customHeroImage.positionY,
                ),
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/80 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[614px] w-full max-w-[1920px] items-center px-8 md:px-12">
            <div className="max-w-2xl fade-rise">
              <h1 className="mb-4 font-script text-[5.5rem] leading-[0.9] text-brand lg:text-[7rem]">Bespoke Elegance</h1>
              <p className="mb-6 max-w-2xl font-heading text-[1.6rem] leading-relaxed text-ink">
                Crafting your narrative in silk and thread. Each piece is a unique dialogue between heritage and personal expression.
              </p>
              <button className="rounded-[0.125rem] bg-brand px-8 py-3 font-body text-sm tracking-[0.08em] text-white transition-colors hover:bg-brand-strong" type="button">
                Book a Consultation
              </button>
            </div>
          </div>
        </section>

        <section className="border-b border-outline-soft/20 bg-paper py-12">
          <div className="mx-auto flex w-full max-w-[1920px] flex-col justify-between gap-6 px-8 md:flex-row md:items-center md:px-12">
            <div className="flex flex-wrap items-center gap-4">
              <span className="mr-2 font-heading text-base text-ink-muted">Filter by Occasion:</span>
              {galleryFilters.map((filter) => (
                <Link
                  key={filter.label}
                  className={`border-b-2 px-4 py-1.5 font-body text-sm ${
                    activeCategory === filter.value || (!activeCategory && !filter.value)
                      ? "border-brand text-brand"
                      : "border-transparent text-ink-muted transition-colors hover:text-brand"
                  }`}
                  href={filter.value ? `/custom-design?category=${filter.value}` : "/custom-design"}
                >
                  {filter.label}
                </Link>
              ))}
            </div>

            <label className="flex items-center gap-4">
              <span className="font-heading text-base text-ink-muted">Fabric:</span>
              <div className="relative">
                <select className="appearance-none rounded-[0.125rem] border border-outline-soft/40 bg-white px-4 py-2 pr-10 font-body text-sm text-ink shadow-sm focus:outline-none">
                  <option>Raw Silk</option>
                  <option>Chiffon</option>
                  <option>Velvet</option>
                  <option>Organza</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" strokeWidth={1.8} />
              </div>
            </label>
          </div>
        </section>

        <section className="bg-paper-soft py-16">
          <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-24 px-8 md:px-12">
            {primary ? (
              <div className="grid grid-cols-12 items-center gap-12">
                <article className="group relative col-span-7 overflow-hidden rounded-[0.125rem] shadow-[0_20px_50px_rgba(30,27,19,0.06)]">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      alt={primary.coverImage.alt}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      fill
                      sizes="(max-width: 1280px) 56vw, 48vw"
                      src={primary.coverImage.src}
                      style={{ objectPosition: getImageObjectPosition(primary.coverImage) }}
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#e1d9cb] via-[#e1d9cb]/75 to-transparent p-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="inline-block border border-outline-soft/20 bg-paper/90 p-6 backdrop-blur-md">
                      <h2 className="font-heading text-[2rem] text-ink">{primary.title}</h2>
                      <p className="mb-4 mt-2 font-body text-sm text-ink-muted">{primary.subtitle}</p>
                      <Link className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-[0.12em] text-accent transition-colors hover:text-brand" href={getProductHref(primary)}>
                        Inquire
                        <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                      </Link>
                    </div>
                  </div>
                </article>

                <div className="col-span-5 flex flex-col gap-8">
                  <div className="relative overflow-hidden bg-paper-strong p-8 shadow-sm">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand/5 blur-2xl" />
                    <h3 className="mb-4 font-heading text-[1.7rem] text-ink">{primary.subtitle}</h3>
                    <p className="mb-6 font-body text-[0.95rem] leading-8 text-ink-muted">
                      {typeof primary.startingPrice === "number"
                        ? `Starting from Rs. ${primary.startingPrice.toLocaleString("en-PK")}.`
                        : "By consultation only."}{" "}
                      {primary.tags.length ? primary.tags.join(", ") : "Crafted for bespoke consultation and fitting."}
                    </p>
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-[0.125rem]">
                    <Image
                      alt={`${primary.title} detail`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1280px) 32vw, 28vw"
                      src={primary.coverImage.src}
                      style={{ objectPosition: getImageObjectPosition(primary.coverImage) }}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {secondary ? (
              <div className="grid grid-cols-12 items-center gap-12">
                <div className="col-span-5 flex flex-col gap-8">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[0.125rem]">
                    <Image
                      alt={`${secondary.title} alternate`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1280px) 32vw, 28vw"
                      src={secondary.coverImage.src}
                      style={{ objectPosition: getImageObjectPosition(secondary.coverImage) }}
                    />
                  </div>

                  <div className="border border-outline-soft/10 bg-paper p-4">
                    <h3 className="mb-2 font-heading text-[1.35rem] text-ink">{secondary.subtitle}</h3>
                    <p className="font-body text-sm leading-7 text-ink-muted">
                      {typeof secondary.startingPrice === "number"
                        ? `Starting from Rs. ${secondary.startingPrice.toLocaleString("en-PK")}.`
                        : "Consultation only."} A quieter, more tailored custom silhouette with atelier-led finishing.
                    </p>
                  </div>
                </div>

                <article className="group relative col-span-7 overflow-hidden rounded-[0.125rem] shadow-[0_20px_50px_rgba(30,27,19,0.06)]">
                  <div className="relative aspect-[2/3] w-full overflow-hidden">
                    <Image
                      alt={secondary.coverImage.alt}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      fill
                      sizes="(max-width: 1280px) 56vw, 48vw"
                      src={secondary.coverImage.src}
                      style={{ objectPosition: getImageObjectPosition(secondary.coverImage) }}
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#e1d9cb] via-[#e1d9cb]/75 to-transparent p-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="inline-block border border-outline-soft/20 bg-paper/90 p-6 backdrop-blur-md">
                      <h2 className="font-heading text-[2rem] text-ink">{secondary.title}</h2>
                      <p className="mb-4 mt-2 font-body text-sm text-ink-muted">{secondary.subtitle}</p>
                      <Link className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-[0.12em] text-accent transition-colors hover:text-brand" href={getProductHref(secondary)}>
                        Book Consultation
                        <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ) : null}
          </div>
        </section>
      </main>

      <main className="bg-paper pb-28 pt-[72px] md:hidden">
        <section className="relative overflow-hidden bg-paper-soft">
          <div className="absolute inset-0">
            <Image
              alt={settings.customHeroImage.alt}
              className="object-cover opacity-35"
              fill
              priority
              sizes="100vw"
              src={settings.customHeroImage.src}
              style={{ objectPosition: getImageObjectPosition(settings.customHeroImage) }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-paper/80 via-paper/65 to-paper" />
          </div>

          <div className="relative z-10 px-6 pb-16 pt-20">
            <h1 className="max-w-[12rem] font-script text-[4.25rem] leading-[0.88] text-brand">Bespoke Elegance</h1>
            <p className="mt-4 max-w-sm font-heading text-[1.1rem] leading-8 text-ink">
              Crafting your narrative in silk and thread, with silhouettes shaped around heritage and personal expression.
            </p>
          </div>
        </section>

        <section className="bg-paper-soft px-6 py-10">
          <div className="-mx-6 mb-8 overflow-x-auto px-6 [scrollbar-width:none]">
            <div className="flex min-w-max space-x-3 pb-2">
              {galleryFilters.map((filter) => {
                const isActive = activeCategory === filter.value || (!activeCategory && !filter.value);

                return (
                  <Link
                    key={filter.label}
                    className={`rounded-full px-4 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-brand text-white"
                        : "border border-outline-soft/35 bg-paper text-ink-muted"
                    }`}
                    href={filter.value ? `/custom-design?category=${filter.value}` : "/custom-design"}
                  >
                    {filter.label}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="space-y-14">
            {!visibleProducts.length ? (
              <div className="rounded-[0.25rem] border border-dashed border-outline-soft/30 bg-paper px-6 py-12 text-center text-sm text-ink-muted">
                No custom design entries have been published yet{activeCategory ? ` for ${galleryFilters.find((item) => item.value === activeCategory)?.label}` : ""}.
              </div>
            ) : null}
            {visibleProducts.slice(0, 2).map((product) => (
              <Link key={product.slug} className="block space-y-5" href={getProductHref(product)}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[0.125rem] shadow-[0_20px_50px_rgba(30,27,19,0.06)]">
                  <Image
                    alt={product.coverImage.alt}
                    className="object-cover"
                    fill
                    sizes="100vw"
                    src={product.coverImage.src}
                    style={{ objectPosition: getImageObjectPosition(product.coverImage) }}
                  />
                </div>
                <div className="space-y-3">
                  <span className="font-body text-[10px] uppercase tracking-[0.2em] text-accent">{product.subtitle}</span>
                  <h2 className="font-heading text-[2rem] leading-tight text-ink">{product.title}</h2>
                  <p className="font-body text-sm leading-7 text-ink-muted">
                    {typeof product.startingPrice === "number"
                      ? `Starting from Rs. ${product.startingPrice.toLocaleString("en-PK")}.`
                      : "Consultation led couture piece."}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
