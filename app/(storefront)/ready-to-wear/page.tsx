import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Heart } from "lucide-react";
import { getImageObjectPosition } from "@/lib/common";
import { getProducts } from "@/lib/queries/products";
import { getSiteSettings } from "@/lib/queries/site-settings";
import type { ProductCardItem, ProductCategory } from "@/types/commerce";

const readyCategoryLinks: Array<{ label: string; value?: ProductCategory }> = [
  { label: "All Collections" },
  { label: "Festive", value: "festive" },
  { label: "Bridal", value: "bridal" },
  { label: "Casual", value: "casual" },
  { label: "Pret", value: "pret" },
  { label: "Atelier", value: "atelier" },
];

const validReadyCategories = new Set<ProductCategory>(
  readyCategoryLinks.flatMap((item) => (item.value ? [item.value] : [])),
);

function getProductHref(product: ProductCardItem) {
  return `/ready-to-wear/${product.slug}`;
}

function getDisplayPrice(product: ProductCardItem) {
  return typeof product.price === "number"
    ? `Rs. ${product.price.toLocaleString("en-PK")}`
    : "Price pending";
}

export default async function ReadyToWearPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const requestedCategory = Array.isArray(resolvedSearchParams.category)
    ? resolvedSearchParams.category[0]
    : resolvedSearchParams.category;
  const activeCategory = requestedCategory && validReadyCategories.has(requestedCategory as ProductCategory)
    ? (requestedCategory as ProductCategory)
    : undefined;

  const [settings, products] = await Promise.all([
    getSiteSettings(),
    getProducts({
      type: "ready_to_wear",
      status: "active",
      category: activeCategory,
      limit: 48,
    }),
  ]);
  const visibleProducts = products.slice(0, settings.readyWearDefaultCount);

  return (
    <>
      <main className="hidden bg-paper pb-32 pt-24 md:block md:pt-32">
        <section className="mb-20 flex flex-col items-center gap-12 px-6 md:flex-row md:px-16 lg:px-24">
          <div className="z-10 flex w-full flex-col items-start md:w-1/2">
            <h1 className="font-script -ml-2 mb-6 text-7xl leading-none text-brand md:text-8xl lg:text-9xl">
              Ready to
              <br />
              Wear
            </h1>
            <p className="mb-8 max-w-md font-heading text-lg leading-relaxed text-ink-muted">
              A curated selection of modern silhouettes rooted in traditional craftsmanship. Explore our latest everyday luxury pieces.
            </p>
          </div>
          <div className="relative w-full md:w-1/2">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[0.125rem] bg-paper-soft shadow-[0_30px_60px_rgba(30,27,19,0.08)] md:aspect-[4/5]">
              <Image
                alt={settings.readyWearHeroImage.alt}
                className="object-cover transition-transform duration-1000 ease-out hover:scale-105"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                src={settings.readyWearHeroImage.src}
                style={{ objectPosition: getImageObjectPosition(settings.readyWearHeroImage) }}
              />
            </div>
            <div className="absolute -bottom-8 -left-8 hidden h-2/3 w-2/3 bg-paper-soft md:block opacity-10" />
          </div>
        </section>

        <section className="sticky top-[96px] z-30 mb-12 border-b border-outline-soft/20 bg-paper/90 py-6 backdrop-blur-xl">
          <div className="flex flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-16 lg:px-24">
            <div className="scrollbar-hide flex w-full gap-6 overflow-x-auto pb-2 font-body text-sm uppercase tracking-widest md:w-auto md:pb-0">
              {readyCategoryLinks.map((item) => {
                const isActive = activeCategory === item.value || (!activeCategory && !item.value);

                return (
                  <Link
                    key={item.label}
                    className={`whitespace-nowrap border-b pb-1 transition-colors ${
                      isActive
                        ? "border-brand text-brand"
                        : "border-transparent text-ink-muted hover:text-brand"
                    }`}
                    href={item.value ? `/ready-to-wear?category=${item.value}` : "/ready-to-wear"}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <button className="group flex w-full items-center justify-between gap-2 md:w-auto md:justify-end" type="button">
              <span className="font-body text-sm uppercase tracking-wider text-ink-muted transition-colors group-hover:text-brand">
                Category: {readyCategoryLinks.find((item) => item.value === activeCategory)?.label ?? "All"}
              </span>
              <ChevronDown className="h-4 w-4 text-ink-muted transition-colors group-hover:text-brand" strokeWidth={1.8} />
            </button>
          </div>
        </section>

        <section className="px-6 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 items-start gap-x-12 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product, index) => (
              <Link
                key={product.slug}
                className={`group flex flex-col ${index % 3 === 1 ? "md:mt-12" : ""} ${index % 3 === 2 ? "lg:mt-[-2rem]" : ""}`}
                href={getProductHref(product)}
              >
                <div className={`relative mb-6 overflow-hidden rounded-[0.125rem] bg-paper-soft ${index % 2 === 0 ? "aspect-[4/5]" : "aspect-[2/3]"}`}>
                  <Image
                    alt={product.coverImage.alt}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    src={product.coverImage.src}
                    style={{ objectPosition: getImageObjectPosition(product.coverImage) }}
                  />
                  <div className="absolute inset-0 m-4 flex items-center justify-center border border-accent/0 bg-surface-dim/0 opacity-0 transition-all duration-500 group-hover:border-accent/20 group-hover:bg-surface-dim/40 group-hover:opacity-100">
                    <span className="rounded-[0.125rem] bg-paper/90 px-6 py-3 font-body text-xs uppercase tracking-widest text-brand backdrop-blur-sm transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                      Quick View
                    </span>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h3 className="font-heading text-xl text-ink">{product.title}</h3>
                    <p className="mt-1 font-body text-sm text-ink-muted">{product.subtitle}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-body font-medium tracking-wider text-ink">{getDisplayPrice(product)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-24 flex justify-center">
            <button className="border-b border-outline-soft pb-2 font-body text-sm uppercase tracking-widest text-accent transition-colors hover:border-accent" type="button">
              Discover More
            </button>
          </div>
        </section>
      </main>

      <main className="mx-auto w-full max-w-7xl bg-paper px-4 pb-20 pt-24 md:hidden">
        <div className="mt-4 space-y-2 text-center">
          <h2 className="font-heading text-3xl text-ink">Ready-to-Wear</h2>
          <p className="mx-auto max-w-md font-body text-sm text-ink-muted">
            Discover the essence of modern elegance. Pieces designed for the contemporary atelier.
          </p>
        </div>

        <div className="-mx-4 mb-10 overflow-x-auto px-4 pt-8 [scrollbar-width:none]">
          <div className="flex min-w-max space-x-4 pb-4">
            {readyCategoryLinks.map((item) => {
              const isActive = activeCategory === item.value || (!activeCategory && !item.value);

              return (
                <Link
                  key={item.label}
                  className={`rounded px-6 py-2 font-body text-sm tracking-wide transition-colors ${
                    isActive
                      ? "bg-paper-strong text-ink shadow-[0_4px_10px_rgba(30,27,19,0.03)]"
                      : "border border-outline-soft/40 bg-paper text-ink-muted hover:bg-paper-soft"
                  }`}
                  href={item.value ? `/ready-to-wear?category=${item.value}` : "/ready-to-wear"}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-16">
          {!visibleProducts.length ? (
            <div className="rounded-[0.25rem] border border-dashed border-outline-soft/30 bg-paper-soft px-6 py-12 text-center text-sm text-ink-muted">
              No ready-made products have been published yet{activeCategory ? ` for ${readyCategoryLinks.find((item) => item.value === activeCategory)?.label}` : ""}.
            </div>
          ) : null}
          {visibleProducts.slice(0, 1).map((product) => (
            <Link key={product.slug} className="group cursor-pointer" href={getProductHref(product)}>
              <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded bg-paper-soft">
                <Image
                  alt={product.coverImage.alt}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  fill
                  sizes="100vw"
                  src={product.coverImage.src}
                  style={{ objectPosition: getImageObjectPosition(product.coverImage) }}
                />
                <button className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-paper/80 text-ink shadow-sm backdrop-blur-md transition-colors hover:text-brand" type="button">
                  <Heart className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
              <div className="mt-4 flex items-start justify-between">
                <div>
                  <h3 className="font-heading text-lg leading-tight text-ink">{product.title}</h3>
                  <p className="mt-1 font-body text-xs text-ink-muted">{product.subtitle}</p>
                </div>
                <span className="font-body text-sm font-medium text-ink">{getDisplayPrice(product)}</span>
              </div>
            </Link>
          ))}

          <div className="grid grid-cols-2 gap-6">
            {visibleProducts.slice(1, 3).map((product, index) => (
              <Link key={product.slug} className="group cursor-pointer" href={getProductHref(product)}>
                <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded bg-paper-soft">
                  <Image
                    alt={product.coverImage.alt}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    fill
                    sizes="50vw"
                    src={product.coverImage.src}
                    style={{ objectPosition: getImageObjectPosition(product.coverImage) }}
                  />
                  {index === 0 ? (
                    <div className="absolute left-4 top-4 rounded-sm bg-paper/90 px-2 py-1 backdrop-blur-sm">
                      <span className="font-body text-[10px] uppercase tracking-[0.18em] text-brand">New</span>
                    </div>
                  ) : null}
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg leading-tight text-ink">{product.title}</h3>
                    <p className="mt-1 font-body text-xs text-ink-muted">{product.subtitle}</p>
                  </div>
                  <span className="font-body text-sm font-medium text-ink">{getDisplayPrice(product)}</span>
                </div>
              </Link>
            ))}
          </div>

          <section className="my-2 flex flex-col gap-8 rounded-lg bg-paper-soft p-8 text-center">
            <div className="space-y-6">
              <span className="font-body text-xs uppercase tracking-[0.2em] text-accent">The Collection Focus</span>
              <h3 className="font-heading text-2xl text-ink">Fluidity in Motion</h3>
              <p className="font-body text-sm leading-relaxed text-ink-muted">
                Embracing the natural drape of raw silk, this season&apos;s silhouettes are designed to move with the wearer.
              </p>
            </div>
            <div className="relative aspect-video overflow-hidden rounded">
              <Image alt={settings.readyWearEditorialImage.alt} className="object-cover" fill sizes="100vw" src={settings.readyWearEditorialImage.src} style={{ objectPosition: getImageObjectPosition(settings.readyWearEditorialImage) }} />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
