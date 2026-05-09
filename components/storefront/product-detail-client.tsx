import Image from "next/image";
import Link from "next/link";
import { Heart, Mail, MessageCircle, ShoppingBag } from "lucide-react";
import { getImageObjectPosition } from "@/lib/common";
import type { ProductDetailView } from "@/types/commerce";

type ProductDetailClientProps = {
  product: ProductDetailView;
};

function getProductHref(product: Pick<ProductDetailView, "type" | "slug">) {
  return product.type === "ready_to_wear"
    ? `/ready-to-wear/${product.slug}`
    : `/custom-design/${product.slug}`;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  if (product.type === "custom") {
    return (
      <main className="min-h-screen bg-paper pt-[100px]">
        <section className="mx-auto flex w-full max-w-[1920px] flex-col lg:min-h-[900px] lg:flex-row">
          <div className="relative h-[34rem] w-full bg-paper-soft lg:h-auto lg:w-7/12">
            <Image
              alt={product.coverImage.alt}
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              src={product.coverImage.src}
              style={{ objectPosition: getImageObjectPosition(product.coverImage) }}
            />
            <div className="absolute bottom-6 right-6 hidden w-44 border border-accent/20 bg-paper-strong/90 p-2 shadow-[0_20px_50px_rgba(30,27,19,0.12)] backdrop-blur-sm md:block lg:w-52">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  alt={product.gallery[1]?.alt ?? `${product.title} detail`}
                  className="object-cover"
                  fill
                  sizes="16vw"
                  src={product.gallery[1]?.src ?? product.gallery[0]?.src ?? product.coverImage.src}
                  style={{
                    objectPosition: getImageObjectPosition(
                      product.gallery[1] ?? product.gallery[0] ?? product.coverImage,
                    ),
                  }}
                />
              </div>
            </div>
          </div>

          <div className="flex w-full items-center bg-paper px-6 py-14 sm:px-10 lg:w-5/12 lg:px-20">
            <div className="max-w-xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-12 bg-outline-soft" />
                <span className="text-[0.72rem] uppercase tracking-[0.2em] text-accent">Bespoke Collection</span>
              </div>
              <h1 className="font-heading text-[2.7rem] leading-[1.08] text-ink sm:text-[3.25rem]">
                {product.title}
              </h1>
              <p className="mt-4 text-lg text-ink-muted">{product.subtitle}</p>
              <p className="mt-6 max-w-md text-base leading-8 text-ink-muted">{product.description}</p>
              {typeof product.startingPrice === "number" ? (
                <p className="mt-6 font-heading text-2xl text-ink">Starts Rs. {product.startingPrice.toLocaleString("en-PK")}</p>
              ) : null}

              <button
                className="mt-10 inline-flex items-center gap-3 rounded-[0.125rem] bg-[linear-gradient(135deg,#b7034a_0%,#da2c62_100%)] px-8 py-4 text-sm uppercase tracking-[0.16em] text-white shadow-[0_20px_50px_rgba(30,27,19,0.08)]"
                type="button"
              >
                Book a Consultation
              </button>

              <div className="mt-8 flex flex-col gap-4">
                <Link
                  className="inline-flex items-center gap-4 text-sm uppercase tracking-[0.16em] text-accent transition-colors hover:text-brand"
                  href="/contact-us"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-soft/40 bg-paper-soft">
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  Contact via WhatsApp
                </Link>
                <Link
                  className="inline-flex items-center gap-4 text-sm uppercase tracking-[0.16em] text-accent transition-colors hover:text-brand"
                  href="/contact-us"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-soft/40 bg-paper-soft">
                    <Mail className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  Email for Inquiry
                </Link>
              </div>

              <div className="mt-12 grid gap-5 border-t border-outline-soft/30 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Availability</p>
                  <p className="mt-2 text-sm text-ink">{product.stockLabel || "By appointment"}</p>
                </div>
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Next</p>
                  <p className="mt-2 text-sm text-ink">{product.leadTime || "Consultation, swatch review, measurement lock"}</p>
                </div>
              </div>

              {product.details.length ? (
                <div className="mt-8 border-t border-outline-soft/30 pt-6">
                  <ul className="space-y-3 text-sm leading-7 text-ink-muted">
                    {product.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-paper pb-24 pt-24 md:pt-32">
      <section className="mx-auto grid w-full max-w-[1680px] gap-12 px-6 lg:grid-cols-12 lg:gap-20 lg:px-16">
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[0.125rem] bg-paper-soft">
            <Image
              alt={product.coverImage.alt}
              className="object-cover object-top"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 54vw"
              src={product.coverImage.src}
              style={{ objectPosition: getImageObjectPosition(product.coverImage) }}
            />
          </div>
          <div className="ml-auto mt-8 grid w-full max-w-[82%] gap-8 sm:grid-cols-2">
            {[0, 1].map((index) => {
              const image = product.gallery[index] ?? product.coverImage;

              return (
                <div
                  key={`${image.src}-${index}`}
                  className={`relative aspect-[2/3] overflow-hidden rounded-[0.125rem] bg-paper-soft ${index === 1 ? "sm:mt-12" : ""}`}
                >
                  <Image
                    alt={image.alt}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1024px) 44vw, 20vw"
                    src={image.src}
                    style={{ objectPosition: getImageObjectPosition(image) }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-20">
          <div className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">
            Ready-to-Wear / Atelier Selection
          </div>
          <h1 className="mt-6 font-heading text-4xl leading-tight text-ink lg:text-5xl">{product.title}</h1>
          <div className="mt-4 flex items-center gap-3">
            {typeof product.price === "number" ? (
              <p className="font-heading text-2xl text-ink-muted">Rs. {product.price.toLocaleString("en-PK")}</p>
            ) : null}
          </div>
          <p className="mt-3 text-lg text-ink-muted">{product.subtitle}</p>
          <p className="mt-8 max-w-md text-base leading-8 text-ink-muted">{product.description}</p>

          <div className="mt-10">
            <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Color</p>
            <div className="mt-4 flex flex-wrap gap-4">
              {product.colorOptions.map((color, index) => (
                <span key={`${product.slug}-${color.name}`} className="flex items-center gap-3">
                  <span
                    className={`block h-10 w-10 rounded-full border ${index === 0 ? "border-brand" : "border-outline-soft/50"}`}
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-sm text-ink-muted">{color.name}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Size</p>
              <button className="text-[0.68rem] uppercase tracking-[0.18em] text-accent" type="button">
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {product.sizeOptions.map((size, index) => (
                <button
                  key={`${product.slug}-${size}`}
                  className={`h-12 rounded-[0.125rem] border text-sm ${index === 0 ? "border-brand bg-brand/5 text-brand" : "border-outline-soft/50 text-ink"}`}
                  type="button"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 text-brand">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="text-[0.72rem] uppercase tracking-[0.18em]">
              {product.stockLabel || "Available in atelier stock"}
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <button className="inline-flex h-14 items-center justify-center gap-3 rounded-[0.125rem] bg-brand px-6 text-xs uppercase tracking-[0.2em] text-white" type="button">
              <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
              Add to Atelier Bag
            </button>
            <button className="inline-flex h-14 items-center justify-center gap-3 rounded-[0.125rem] bg-paper-soft px-6 text-xs uppercase tracking-[0.2em] text-accent" type="button">
              <Heart className="h-4 w-4" strokeWidth={1.8} />
              Save to Wishlist
            </button>
          </div>

          <div className="mt-12 border-t border-outline-soft/30 pt-6">
            <div className="space-y-6">
              <div>
                <h2 className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Delivery &amp; Returns</h2>
                <p className="mt-3 text-sm leading-7 text-ink-muted">
                  Domestic delivery in 3-5 working days. Returns accepted within 7 days if unworn and tagged.
                </p>
              </div>
              <div>
                <h2 className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Fabric &amp; Care</h2>
                <p className="mt-3 text-sm leading-7 text-ink-muted">
                  {product.fabricNotes || product.subtitle || "Fabric notes pending"}. {product.careNotes || "Dry clean only. Store flat in a breathable garment cover."}
                </p>
              </div>
              {product.details.length ? (
                <div>
                  <h2 className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Details</h2>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-ink-muted">
                    {product.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <div>
                <Link
                  className="text-sm uppercase tracking-[0.18em] text-accent underline underline-offset-4"
                  href={getProductHref(product)}
                >
                  Share Product Link
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
