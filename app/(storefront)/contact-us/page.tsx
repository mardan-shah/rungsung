import Image from "next/image";
import { getSiteSettings } from "@/lib/queries/site-settings";

function DesktopContactPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="hidden min-h-screen bg-paper md:block">
      <section className="relative flex min-h-[512px] items-center justify-center overflow-hidden bg-paper-soft pt-24">
        <div className="absolute inset-0 opacity-40">
          <Image
            alt="Soft natural light casting shadows on textured cream walls"
            className="object-cover"
            fill
            priority
            sizes="100vw"
            src={settings.contactHeroImage.src}
          />
          <div className="absolute inset-0 bg-paper/60 backdrop-blur-sm" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-6 pb-16 pt-24 text-center">
          <h1 className="mb-6 font-heading text-7xl tracking-tight text-ink">Connect With Our Atelier</h1>
          <p className="mx-auto max-w-2xl font-body text-xl leading-relaxed text-ink-muted">
            Whether you seek an exquisite bespoke piece, a consultation on heritage fabrics, or simply wish to immerse
            yourself in our craft, we await your correspondence.
          </p>
        </div>
      </section>

      <section className="relative z-20 mx-auto -mt-12 grid max-w-[1600px] grid-cols-12 gap-16 px-6 py-16 md:px-12 md:py-24">
        <div className="col-span-7 rounded-[0.125rem] bg-paper p-12 shadow-[0_20px_50px_rgba(30,27,19,0.06)]">
          <div className="mb-12">
            <h2 className="mb-2 font-heading text-3xl text-ink">Get in Touch</h2>
            <p className="font-body text-ink-muted">Send a message directly to our design consultants.</p>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="relative">
                <input
                  className="peer block w-full border-0 border-b border-outline-soft/40 bg-transparent px-0 py-3 text-ink placeholder-transparent focus:border-brand focus:ring-0"
                  id="name"
                  name="name"
                  placeholder="Name"
                  type="text"
                />
                <label
                  className="pointer-events-none absolute left-0 top-3 text-sm uppercase tracking-[0.18em] text-ink-muted transition-all peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand"
                  htmlFor="name"
                >
                  Name
                </label>
              </div>
              <div className="relative">
                <input
                  className="peer block w-full border-0 border-b border-outline-soft/40 bg-transparent px-0 py-3 text-ink placeholder-transparent focus:border-brand focus:ring-0"
                  id="email"
                  name="email"
                  placeholder="Email Address"
                  type="email"
                />
                <label
                  className="pointer-events-none absolute left-0 top-3 text-sm uppercase tracking-[0.18em] text-ink-muted transition-all peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand"
                  htmlFor="email"
                >
                  Email Address
                </label>
              </div>
            </div>
            <div className="relative">
              <input
                className="peer block w-full border-0 border-b border-outline-soft/40 bg-transparent px-0 py-3 text-ink placeholder-transparent focus:border-brand focus:ring-0"
                id="subject"
                name="subject"
                placeholder="Subject Inquiry"
                type="text"
              />
              <label
                className="pointer-events-none absolute left-0 top-3 text-sm uppercase tracking-[0.18em] text-ink-muted transition-all peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand"
                htmlFor="subject"
              >
                Subject Inquiry
              </label>
            </div>
            <div className="relative pt-4">
              <textarea
                className="peer block w-full resize-none border-0 border-b border-outline-soft/40 bg-transparent px-0 py-3 text-ink placeholder-transparent focus:border-brand focus:ring-0"
                id="message"
                name="message"
                placeholder="Your Message"
                rows={5}
              />
              <label
                className="pointer-events-none absolute left-0 top-4 text-sm uppercase tracking-[0.18em] text-ink-muted transition-all peer-placeholder-shown:top-6 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-brand"
                htmlFor="message"
              >
                Your Message
              </label>
            </div>
            <button
              className="rounded-[0.125rem] bg-brand px-10 py-4 font-body text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand-strong"
              type="button"
            >
              Send Inquiry
            </button>
          </form>
        </div>

        <div className="col-span-5 space-y-16 pt-12 lg:pl-12 lg:pt-0">
          <div className="space-y-6">
            <h3 className="inline-block border-b border-outline-soft/20 pb-4 font-heading text-2xl text-ink">
              Visit the Atelier
            </h3>
            <div className="space-y-4 font-body text-sm leading-relaxed text-ink-muted">
              <p className="font-medium text-ink">The Modern Atelier Flagship</p>
              <p>
                124 Heritage Silk Road
                <br />
                Artisan District, Lahore 54000
                <br />
                Pakistan
              </p>
              <div className="pt-4">
                <p className="mb-2 font-body text-xs uppercase tracking-[0.18em] text-ink">Opening Hours</p>
                <p>Monday - Friday: 10:00 AM - 7:00 PM</p>
                <p>Saturday: 11:00 AM - 5:00 PM</p>
                <p>Sunday: By Private Appointment Only</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="inline-block border-b border-outline-soft/20 pb-4 font-heading text-2xl text-ink">
              Bespoke Inquiries
            </h3>
            <p className="font-body text-sm leading-relaxed text-ink-muted">
              For custom bridal wear, exclusive fabric viewing, or private consultations, please reach out to our
              senior artisans directly.
            </p>
            <div className="space-y-4">
              <div className="rounded-[0.125rem] bg-paper-soft p-4">
                <p className="font-body text-xs uppercase tracking-[0.18em] text-ink">WhatsApp</p>
                <p className="mt-2 font-body text-sm text-ink-muted">+92 300 1234567</p>
              </div>
              <div className="rounded-[0.125rem] bg-paper-soft p-4">
                <p className="font-body text-xs uppercase tracking-[0.18em] text-ink">Email Bespoke</p>
                <p className="mt-2 font-body text-sm text-ink-muted">bespoke@themodernatelier.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative h-96 overflow-hidden bg-paper-soft">
        <Image
          alt="Close up detail of rich burgundy silk fabric draped elegantly"
          className="object-cover opacity-60 mix-blend-multiply"
          fill
          sizes="100vw"
          src={settings.contactFooterImage.src}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper-soft to-transparent" />
      </section>
    </main>
  );
}

function MobileContactPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="bg-paper px-6 pb-28 pt-[88px] md:hidden">
      <header className="mb-10 text-center">
        <h1 className="mb-4 font-heading text-4xl text-ink">Contact the Atelier</h1>
        <p className="mx-auto max-w-sm font-body text-base leading-7 text-ink-muted">
          For bespoke inquiries, atelier visits, or a refined conversation, our team is at your service.
        </p>
      </header>

      <div className="mb-10 space-y-4 text-center">
        <div className="rounded-[0.125rem] bg-paper-soft p-4">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-muted">Get In Touch</p>
          <p className="mt-2 font-body text-sm text-ink">WhatsApp Concierge</p>
        </div>
        <div className="rounded-[0.125rem] bg-paper-soft p-4">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-ink-muted">Visit Our Boutique</p>
          <p className="mt-2 font-body text-sm text-ink">Lahore Flagship</p>
        </div>
      </div>

      <section className="mb-12 rounded-[0.125rem] bg-paper-soft p-6">
        <h2 className="mb-8 text-center font-heading text-2xl text-ink">Send an Inquiry</h2>
        <form className="space-y-6">
          <input
            className="w-full border-0 border-b border-outline-soft/40 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-ink-muted/80 focus:border-brand focus:ring-0"
            placeholder="Full Name"
            type="text"
          />
          <input
            className="w-full border-0 border-b border-outline-soft/40 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-ink-muted/80 focus:border-brand focus:ring-0"
            placeholder="Email Address"
            type="email"
          />
          <select className="w-full appearance-none border-0 border-b border-outline-soft/40 bg-transparent px-0 py-2.5 text-sm text-ink focus:border-brand focus:ring-0">
            <option>Subject Inquiry</option>
            <option>Bespoke Consultation</option>
            <option>Bridal Appointment</option>
            <option>General Correspondence</option>
          </select>
          <textarea
            className="w-full resize-none border-0 border-b border-outline-soft/40 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-ink-muted/80 focus:border-brand focus:ring-0"
            placeholder="Your Message"
            rows={4}
          />
          <button
            className="mt-4 w-full rounded-[0.125rem] bg-brand px-8 py-4 font-body text-sm uppercase tracking-[0.18em] text-white"
            type="submit"
          >
            Send Message
          </button>
        </form>
      </section>

      <section className="text-center">
        <h2 className="mb-8 font-heading text-3xl text-ink">Visit Our Boutique</h2>
        <div className="mb-8 space-y-4 font-body text-sm leading-7 text-ink-muted">
          <p>
            The Atelier Flagship
            <br />
            Lahore Heritage Mile
          </p>
          <p>
            Monday - Friday: 10:00 AM - 7:00 PM
            <br />
            Saturday: 11:00 AM - 5:00 PM
            <br />
            Sunday: By Private Appointment
          </p>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[0.125rem] bg-paper-soft">
          <Image alt={settings.contactMobileBoutiqueImage.alt} className="object-cover opacity-90" fill sizes="100vw" src={settings.contactMobileBoutiqueImage.src} />
        </div>
      </section>
    </main>
  );
}

export default async function ContactUsPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <DesktopContactPage settings={settings} />
      <MobileContactPage settings={settings} />
    </>
  );
}
