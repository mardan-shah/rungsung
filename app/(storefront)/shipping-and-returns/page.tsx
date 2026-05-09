import Image from "next/image";
import Link from "next/link";
import { getSiteSettings } from "@/lib/queries/site-settings";

function DesktopShippingPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="hidden bg-paper pb-24 pt-28 md:block">
      <section className="mx-auto max-w-[1600px] px-6 md:px-12">
        <header className="mb-16 max-w-3xl">
          <p className="mb-3 font-script text-5xl text-brand">Commitment to Care</p>
          <h1 className="mb-4 font-heading text-5xl text-ink">Shipping &amp; Returns</h1>
          <p className="max-w-2xl font-body text-base leading-7 text-ink-muted">
            We approach the delivery and return of our garments with the same meticulous attention to detail as their
            creation. Every piece is handled as a work of art.
          </p>
        </header>

        <div className="grid grid-cols-12 gap-12">
          <div className="col-span-5">
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-[0.125rem] bg-paper-soft">
              <Image
                alt="Elegant South Asian woman wearing a luxurious ivory silk kurta"
                className="object-cover object-top"
                fill
                priority
                sizes="(max-width: 1280px) 40vw, 34vw"
                src={settings.shippingHeroImage.src}
              />
            </div>
          </div>

          <div className="col-span-7 pt-4">
            <div className="mb-10 grid grid-cols-2 gap-4">
              <div className="relative aspect-square overflow-hidden rounded-[0.125rem] bg-paper-raised">
                <Image alt={settings.shippingDetailImage.alt} className="object-cover" fill sizes="18vw" src={settings.shippingDetailImage.src} />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[0.125rem] bg-paper-raised">
                <Image alt={settings.shippingBackImage.alt} className="object-cover" fill sizes="18vw" src={settings.shippingBackImage.src} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 rounded-[0.125rem] bg-paper-soft p-8">
                <div>
                  <h2 className="mb-2 font-heading text-2xl text-ink">Artisan Delivery</h2>
                  <p className="font-body text-sm leading-7 text-ink-muted">
                    Domestic Carriage complimentary above PKR 25,000. Each order is hand-packed with ceremonial care,
                    wrapped in tissue and ribbon before dispatch.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-heading text-lg text-ink">Global Reach</h3>
                  <p className="font-body text-sm leading-7 text-ink-muted">
                    We partner with premium couriers for international deliveries. Duties and taxes are calculated at
                    checkout for a smoother arrival.
                  </p>
                </div>
              </div>

              <div className="space-y-6 rounded-[0.125rem] bg-paper-soft p-8">
                <div>
                  <h2 className="mb-2 font-heading text-2xl text-ink">Return Philosophy</h2>
                  <p className="font-body text-sm leading-7 text-ink-muted">
                    Bespoke and custom garments are final sale. Ready-to-wear pieces may be returned within seven days
                    in unworn condition with original packaging.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-heading text-lg text-ink">The Exchange Ritual</h3>
                  <ol className="space-y-2 font-body text-sm leading-7 text-ink-muted">
                    <li>I. Notify our concierge using the form below.</li>
                    <li>II. Securely package using the original wrap materials.</li>
                    <li>III. We provide a guided collection or drop-off note.</li>
                  </ol>
                  <Link
                    className="mt-4 inline-flex rounded-[0.125rem] bg-brand px-6 py-3 font-body text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand-strong"
                    href="/contact-us"
                  >
                    Contact Concierge
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function MobileShippingPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="bg-paper px-6 pb-28 pt-[88px] md:hidden">
      <header className="mb-10 text-center">
        <h1 className="mb-3 font-heading text-4xl text-ink">Shipping &amp; Returns</h1>
        <p className="mx-auto max-w-sm font-body text-sm leading-7 text-ink-muted">
          Dedicated to preserving your garment&apos;s journey with the same reverence as its creation.
        </p>
      </header>

      <div className="mb-10 relative aspect-[4/3] overflow-hidden rounded-[0.125rem] bg-paper-soft">
        <Image alt={settings.shippingMobilePackagingImage.alt} className="object-cover" fill sizes="100vw" src={settings.shippingMobilePackagingImage.src} />
      </div>

      <div className="space-y-6">
        <section className="rounded-[0.125rem] bg-paper-soft p-6">
          <h2 className="mb-4 font-heading text-xl text-ink">Shipping Information</h2>
          <p className="font-body text-sm leading-7 text-ink-muted">
            Domestic delivery within Pakistan is tailored for careful arrival, with complimentary shipping on orders
            over PKR 25,000. Every parcel is wrapped in ceremonial tissue and ribbon.
          </p>
          <p className="mt-3 font-body text-sm font-medium text-brand">International dispatch available via DHL Express.</p>
        </section>

        <section className="rounded-[0.125rem] bg-paper-soft p-6">
          <h2 className="mb-4 font-heading text-xl text-ink">Returns &amp; Exchanges</h2>
          <p className="font-body text-sm leading-7 text-ink-muted">
            Ready-to-wear pieces may be returned within seven days if unworn. Custom and bespoke orders are final
            sale due to their personal nature.
          </p>
          <Link
            className="mt-5 inline-flex w-full justify-center rounded-[0.125rem] bg-brand px-6 py-3 font-body text-xs uppercase tracking-[0.18em] text-white"
            href="/contact-us"
          >
            Initiate Return
          </Link>
        </section>

        <section className="py-4 text-center">
          <p className="mx-auto max-w-xs font-body text-sm text-ink-muted">Our concierge team is available for sizing, care, and dispatch support.</p>
          <p className="mt-2 font-heading text-base text-accent">Domestic Concierge</p>
        </section>
      </div>
    </main>
  );
}

export default async function ShippingAndReturnsPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <DesktopShippingPage settings={settings} />
      <MobileShippingPage settings={settings} />
    </>
  );
}
