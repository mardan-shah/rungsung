import Image from "next/image";
import { getSiteSettings } from "@/lib/queries/site-settings";

function DesktopPrivacyPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="hidden bg-paper pb-24 pt-28 md:block">
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <header className="mb-20 max-w-4xl">
          <h1 className="mb-6 font-heading text-7xl font-light tracking-tight text-ink">Privacy Policy</h1>
          <p className="max-w-2xl font-body text-lg leading-8 text-ink-muted">
            At The Modern Atelier, we hold the privacy of your personal data with the same reverence we grant our
            crafted garments. This statement outlines our relationship with your privacy.
          </p>
          <p className="mt-5 font-body text-xs uppercase tracking-[0.22em] text-accent">Last updated: October 24, 2024</p>
        </header>

        <div className="grid grid-cols-[220px_minmax(0,1fr)] gap-16">
          <aside className="pt-2">
            <div className="sticky top-32 space-y-3 border-l border-outline-soft/30 pl-5">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-muted">Contents</p>
              <a className="block font-body text-sm text-ink-muted hover:text-brand" href="#collection">01. Data Collection</a>
              <a className="block font-body text-sm text-ink-muted hover:text-brand" href="#cookies">02. Cookies &amp; Tracking</a>
              <a className="block font-body text-sm text-ink-muted hover:text-brand" href="#third-party">03. Third-Party Entities</a>
            </div>
          </aside>

          <div className="space-y-20">
            <section id="collection">
              <h2 className="mb-8 font-heading text-4xl text-ink">Data Collection</h2>
              <div className="grid grid-cols-[minmax(0,1fr)_420px] gap-12 items-start">
                <div className="space-y-6 font-body text-base leading-8 text-ink-muted">
                  <p>
                    We may collect identity, contact, transaction, and correspondence details to provide an exceptional
                    atelier experience. This includes information shared when placing an order, requesting a bespoke
                    consultation, or subscribing to our journal.
                  </p>
                  <p>
                    Your digital measurements, archive preferences, and delivery notes are stored with care so our team
                    can serve you consistently across seasons and appointments.
                  </p>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[0.125rem] bg-paper-soft">
                  <Image alt={settings.privacyDesktopImage.alt} className="object-cover opacity-90 mix-blend-multiply" fill sizes="30vw" src={settings.privacyDesktopImage.src} />
                </div>
              </div>
            </section>

            <section id="cookies">
              <h2 className="mb-8 font-heading text-4xl text-ink">Cookies &amp; Tracking</h2>
              <p className="mb-8 max-w-3xl font-body text-base leading-8 text-ink-muted">
                Like the finest seam allowance, our analytics remain measured and discreet. We use cookies to preserve
                browsing preferences, maintain session continuity, and understand how visitors experience the site.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="rounded-[0.125rem] bg-paper-soft p-6">
                  <h3 className="mb-3 font-heading text-xl text-ink">Essential Tokens</h3>
                  <p className="font-body text-sm leading-7 text-ink-muted">
                    Required for secure checkout, session integrity, and keeping your curated selections close at hand.
                  </p>
                </div>
                <div className="rounded-[0.125rem] bg-paper-soft p-6">
                  <h3 className="mb-3 font-heading text-xl text-ink">Archive Analytics</h3>
                  <p className="font-body text-sm leading-7 text-ink-muted">
                    Helps us understand which silhouettes, materials, and stories resonate most across the atelier.
                  </p>
                </div>
              </div>
            </section>

            <section id="third-party">
              <h2 className="mb-8 font-heading text-4xl text-ink">Third-Party Entities</h2>
              <div className="space-y-6 font-body text-base leading-8 text-ink-muted">
                <p>
                  We share only the information required for trusted couriers, payment providers, and communication
                  services to complete your order and support your consultation journey.
                </p>
                <p>
                  Where necessary, these partners are contractually required to respect your privacy, process data only
                  under our instruction, and maintain safeguards appropriate to the sensitivity of atelier transactions.
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}

function MobilePrivacyPage() {
  return (
    <main className="bg-paper px-6 pb-28 pt-[88px] md:hidden">
      <header className="mb-10">
        <h1 className="mb-3 font-heading text-4xl text-ink">Privacy Policy</h1>
        <p className="font-body text-sm text-ink-muted">Last updated: October 24, 2024</p>
      </header>

      <div className="space-y-8">
        <section className="rounded-[0.125rem] bg-paper-soft p-5">
          <h2 className="mb-3 font-heading text-xl text-brand">1. Introduction</h2>
          <p className="font-body text-sm leading-7 text-ink-muted">
            We respect your privacy and are committed to protecting your personal data whenever you browse, consult,
            or place an order with Rungsang.
          </p>
        </section>

        <section className="rounded-[0.125rem] bg-paper-soft p-5">
          <h2 className="mb-3 font-heading text-xl text-brand">2. The Data We Collect</h2>
          <p className="mb-3 font-body text-sm leading-7 text-ink-muted">We may collect identity, contact, order, and communication details.</p>
          <ul className="space-y-2 font-body text-sm leading-7 text-ink-muted">
            <li>Identity details for orders and concierge requests.</li>
            <li>Delivery and billing information for fulfillment.</li>
            <li>Measurements or styling notes when you request bespoke service.</li>
            <li>Preferences so future consultations feel more personal.</li>
          </ul>
        </section>

        <section className="rounded-[0.125rem] bg-paper-soft p-5">
          <h2 className="mb-3 font-heading text-xl text-brand">3. How We Use Your Personal Data</h2>
          <p className="font-body text-sm leading-7 text-ink-muted">
            We use your data to complete orders, schedule atelier appointments, respond to inquiries, and refine the
            digital experience across collections and editorial pages.
          </p>
        </section>

        <section className="rounded-[0.125rem] bg-paper-soft p-5">
          <h2 className="mb-3 font-heading text-xl text-brand">4. Data Security</h2>
          <p className="font-body text-sm leading-7 text-ink-muted">
            Appropriate safeguards are in place to prevent loss, misuse, unauthorized access, alteration, or disclosure.
          </p>
        </section>

        <section className="rounded-[0.125rem] bg-paper-soft p-5">
          <h2 className="mb-3 font-heading text-xl text-ink">Questions or Concerns?</h2>
          <p className="font-body text-sm leading-7 text-ink-muted">
            For privacy matters, please contact our team through the atelier correspondence channels.
          </p>
        </section>
      </div>
    </main>
  );
}

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <DesktopPrivacyPage settings={settings} />
      <MobilePrivacyPage />
    </>
  );
}
