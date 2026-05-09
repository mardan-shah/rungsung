import Image from "next/image";
import Link from "next/link";
import { getImageObjectPosition } from "@/lib/common";
import { getProducts } from "@/lib/queries/products";
import { getSiteSettings } from "@/lib/queries/site-settings";
import type { ProductCardItem } from "@/types/commerce";

const bespokeSteps = [
  { title: "1. Consultation", copy: "Discuss your vision with our master artisans." },
  { title: "2. Measurement", copy: "Precise tailoring for a perfect silhouette." },
];

function getProductHref(product: ProductCardItem) {
  return product.type === "ready_to_wear"
    ? `/ready-to-wear/${product.slug}`
    : `/custom-design/${product.slug}`;
}

function getDisplayPrice(product: ProductCardItem) {
  if (typeof product.price === "number") {
    return `Rs. ${product.price.toLocaleString("en-PK")}`;
  }

  if (typeof product.startingPrice === "number") {
    return `Starts Rs. ${product.startingPrice.toLocaleString("en-PK")}`;
  }

  return "Price on request";
}

export async function HomePageContent() {
  const [settings, readyProducts, customProducts] = await Promise.all([
    getSiteSettings(),
    getProducts({ type: "ready_to_wear", featured: true, status: "active", limit: 12 }),
    getProducts({ type: "custom", status: "active", limit: 4 }),
  ]);

  const visibleReady = readyProducts.slice(0, settings.homeFeaturedReadyCount);
  const primaryCustom = customProducts[0];

  return (
    <>
      <div className="hidden md:block">
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-paper-soft mt-24">
          <Image
            alt={settings.homeHeroImage.alt}
            className="object-cover opacity-80 mix-blend-multiply object-top"
            fill
            priority
            sizes="100vw"
            src={settings.homeHeroImage.src}
            style={{ objectPosition: getImageObjectPosition(settings.homeHeroImage) }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/40 to-transparent" />
          <div className="relative z-10 mx-auto mt-8 max-w-4xl px-4 text-center">
            <h1 className="font-script text-[7rem] leading-none text-brand md:text-[9rem]">The Modern Atelier</h1>
            <p className="mx-auto mb-12 mt-6 max-w-2xl font-heading text-2xl leading-relaxed text-ink">
              Where heritage craftsmanship meets contemporary elegance. Discover the art of Pakistani luxury.
            </p>
            <Link className="inline-flex items-center justify-center rounded bg-brand px-8 py-4 font-body text-sm uppercase tracking-[0.24em] text-white shadow-[0_10px_30px_rgba(183,3,74,0.3)] transition-colors duration-300 hover:bg-brand-strong" href="/ready-to-wear">
              Explore Collection
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-[1920px] bg-paper px-6 py-32 md:px-12">
          <div className="mb-16 flex items-end justify-between border-b border-paper-strong pb-8">
            <h2 className="font-heading text-5xl text-ink">Curated Elegance</h2>
            <Link className="border-b border-accent/30 pb-1 font-body text-sm uppercase tracking-[0.22em] text-accent transition-colors duration-300 hover:text-brand" href="/ready-to-wear">
              View All Ready-to-Wear
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-12 lg:gap-16">
            {!visibleReady.length ? (
              <div className="col-span-3 rounded-[0.25rem] border border-dashed border-outline-soft/30 bg-paper-soft px-6 py-14 text-center text-sm text-ink-muted">
                No ready-made products are live yet.
              </div>
            ) : null}
            {visibleReady.map((product, index) => (
              <Link key={product.slug} className={`group cursor-pointer ${index === 1 ? "lg:mt-16" : ""}`} href={getProductHref(product)}>
                <div className="relative mb-6 aspect-[3/4] overflow-hidden rounded bg-paper-soft">
                  <Image alt={product.coverImage.alt} className="object-cover transition-transform duration-700 group-hover:scale-105" fill sizes="(max-width: 1280px) 30vw, 26vw" src={product.coverImage.src} style={{ objectPosition: getImageObjectPosition(product.coverImage) }} />
                  <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-heading text-lg text-ink">{product.title}</h3>
                    <p className="mt-1 font-body text-sm text-ink-muted">{product.subtitle}</p>
                  </div>
                  <span className="font-body font-medium text-brand">{getDisplayPrice(product)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden bg-paper-soft py-32">
          <div className="mx-auto grid max-w-[1920px] grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-16 px-6 md:px-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded shadow-[0_20px_50px_rgba(30,27,19,0.06)]">
              <Image
                alt={settings.homeBespokeImage.alt}
                className="object-cover object-right"
                fill
                sizes="(max-width: 1280px) 45vw, 40vw"
                src={settings.homeBespokeImage.src}
                style={{ objectPosition: getImageObjectPosition(settings.homeBespokeImage) }}
              />
              {/* <div className="pointer-events-none absolute inset-6 border-[20px] border-accent/20 bg-surface-dim/40" /> */}
            </div>

            <div className="pl-12">
              <span className="mb-4 block font-script text-5xl text-accent">Bespoke</span>
              <h2 className="font-heading text-[3.5rem] leading-[1.05] text-ink">
                Your Vision,
                <br />
                Our Craft.
              </h2>
              <p className="mb-10 mt-8 max-w-xl font-body text-lg leading-relaxed text-ink-muted">
                Experience the ultimate luxury of custom design. Our master artisans work intimately with you to translate your personal narrative into a unique masterpiece of embroidery and silhouette.
              </p>
              <div className="flex gap-6">
                <Link className="inline-flex items-center justify-center rounded bg-brand px-8 py-4 font-body text-sm uppercase tracking-[0.22em] text-white shadow-[0_10px_30px_rgba(183,3,74,0.3)] transition-colors duration-300 hover:bg-brand-strong" href={primaryCustom ? getProductHref(primaryCustom) : "/custom-design"}>
                  Inquire for Bespoke
                </Link>
                <Link className="inline-flex items-center justify-center rounded px-8 py-4 font-body text-sm uppercase tracking-[0.22em] text-accent transition-colors duration-300 hover:bg-paper-raised hover:text-ink" href="/custom-design">
                  Explore Gallery
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="md:hidden">
        <main className="pb-32 pt-20">
          <section className="relative flex h-[751px] items-center justify-center overflow-hidden bg-paper-soft">
            <Image alt={settings.homeHeroImage.alt} className="object-cover opacity-90" fill priority sizes="(max-width: 767px) 100vw, 0px" src={settings.homeHeroImage.src} style={{ objectPosition: getImageObjectPosition(settings.homeHeroImage) }} />
            <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-transparent" />
            <div className="relative z-10 mt-32 px-6 text-center">
              <h2 className="font-script text-6xl leading-none text-brand drop-shadow-md">The Modern Atelier</h2>
              <p className="mx-auto mb-8 mt-3 max-w-sm font-heading text-lg text-ink">Where heritage craft meets contemporary silhouette.</p>
              <Link className="inline-flex items-center justify-center rounded bg-brand px-8 py-4 font-body text-sm uppercase tracking-[0.22em] text-white shadow-lg shadow-brand/20 transition-colors duration-300 hover:bg-brand-strong" href="/ready-to-wear">
                Explore the Collection
              </Link>
            </div>
          </section>

          <section className="bg-paper px-6 py-16">
            <div className="mb-10 flex flex-col items-start border-l-2 border-outline-soft/40 pl-4">
              <span className="mb-2 font-body text-xs uppercase tracking-[0.2em] text-brand">Ready to Wear</span>
              <h3 className="font-heading text-3xl text-ink">Curated Elegance</h3>
            </div>

            <div className="grid grid-cols-1 gap-12">
              {!visibleReady.length ? (
                <div className="rounded-[0.25rem] border border-dashed border-outline-soft/30 bg-paper-soft px-6 py-12 text-center text-sm text-ink-muted">
                  No ready-made products are live yet.
                </div>
              ) : null}
              {visibleReady.slice(0, 2).map((product, index) => (
                <Link key={product.slug} className="group flex cursor-pointer flex-col" href={getProductHref(product)}>
                  <div className={`relative mb-4 overflow-hidden rounded-lg bg-white shadow-[0_20px_50px_rgba(30,27,19,0.06)] ${index === 0 ? "aspect-[4/5]" : "aspect-[2/3]"}`}>
                    <Image alt={product.coverImage.alt} className="object-cover transition-transform duration-700 group-hover:scale-105" fill sizes="(max-width: 767px) 100vw, 0px" src={product.coverImage.src} style={{ objectPosition: getImageObjectPosition(product.coverImage) }} />
                    {index === 0 ? (
                      <div className="absolute right-4 top-4 rounded-full bg-paper/80 p-2 text-brand backdrop-blur-sm">
                        <span className="block h-2.5 w-2.5 rounded-full bg-brand" />
                      </div>
                    ) : null}
                  </div>
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h4 className="font-heading text-lg text-ink">{product.title}</h4>
                      <p className="mt-1 font-body text-sm text-ink-muted">{product.subtitle}</p>
                    </div>
                    <span className="font-body font-medium text-brand">{getDisplayPrice(product)}</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link className="border-b border-accent/40 pb-1 font-body text-sm uppercase tracking-[0.22em] text-accent transition-colors duration-300 hover:border-accent hover:text-brand" href="/ready-to-wear">
                View All Collections
              </Link>
            </div>
          </section>

          <section className="relative overflow-hidden bg-paper-soft px-6 py-20">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/5 blur-3xl" />
            <div className="relative z-10">
              <h3 className="mb-6 text-center font-script text-5xl text-ink">The Bespoke Journey</h3>
              <p className="mx-auto mb-10 max-w-sm text-center font-body text-sm leading-relaxed text-ink-muted">
                Experience the ultimate luxury. A garment conceived, designed, and crafted exclusively for you, honoring generations of tailoring expertise.
              </p>

              <div className="space-y-6">
                {bespokeSteps.map((step, index) => (
                  <div key={step.title} className={`flex items-center gap-6 rounded-lg border border-outline-soft/20 bg-paper p-6 shadow-sm ${index === 1 ? "ml-4" : ""}`}>
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f5edde] text-brand">
                      <span className="font-heading text-lg">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-heading text-lg text-ink">{step.title}</h4>
                      <p className="mt-1 font-body text-xs text-ink-muted">{step.copy}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex justify-center">
                <Link className="inline-flex items-center justify-center rounded border border-outline-soft px-8 py-3 font-body text-sm uppercase tracking-[0.22em] text-ink transition-colors duration-300 hover:bg-paper-raised" href={primaryCustom ? getProductHref(primaryCustom) : "/custom-design"}>
                  Book a Consultation
                </Link>
              </div>
              {!primaryCustom ? (
                <p className="mt-6 text-center text-sm text-ink-muted">
                  Custom design entries will appear here after they are published in admin.
                </p>
              ) : null}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
