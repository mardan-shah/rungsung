import Image from "next/image";
import { Quote } from "lucide-react";
import { getSiteSettings } from "@/lib/queries/site-settings";

const desktopMasters = [
  {
    name: "The Cutter",
    role: "Pattern & Form",
    copy: "Decades of instinct guide the shears, turning flat cloth into structured, breathing silhouettes.",
    imageKey: "atelierCutterImage",
    aspect: "aspect-[2/3]",
    shift: "lg:mt-12",
  },
  {
    name: "The Embroiderer",
    role: "Detail & Embellishment",
    copy: "Painting with thread. Each motif is a meditation, woven seamlessly into the fabric's narrative.",
    imageKey: "atelierEmbroidererImage",
    aspect: "aspect-[4/5]",
    shift: "",
  },
  {
    name: "The Dyer",
    role: "Color & Alchemy",
    copy: "Mastering the delicate balance of roots, bark, and minerals to achieve tones that pulse with life.",
    imageKey: "atelierDyerImage",
    aspect: "aspect-[2/3]",
    shift: "lg:-mt-12",
  },
] as const;

const mobileSteps = [
  {
    title: "Sourcing the Silk",
    copy: "We begin with resilient raw silks that can carry the weight, luster, and structure of heirloom embroidery.",
    tone: "bg-accent-soft text-accent",
  },
  {
    title: "The Dyeing Vat",
    copy: "Color is mixed in intimate batches. Our signature Rungsang pink is built from layered natural pigment.",
    tone: "bg-brand text-white",
  },
  {
    title: "The Needle's Dance",
    copy: "A single ceremonial piece can spend hundreds of hours moving through the frame before it is ready to be worn.",
    tone: "bg-paper-strong text-ink",
  },
];

const mobileMasters = [
  {
    copy: "With over four decades at the loom, the weaver's hands know the tension of warp and weft by instinct, specializing in reviving forgotten motifs.",
    imageKey: "atelierMobileWeaverImage",
    aspect: "aspect-[4/5]",
  },
  {
    copy: "Orchestrating our intricate Zardozi work, the needle moves with a rhythm passed through families for generations.",
    imageKey: "atelierMobileEmbroidererImage",
    aspect: "aspect-[3/4]",
  },
  {
    copy: "Mastering the delicate balance of roots, bark, and minerals to achieve tones that pulse with life.",
    imageKey: "atelierDyerImage",
    aspect: "aspect-[2/3]",
  },
] as const;

function DesktopAtelierPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="hidden bg-paper pb-24 pt-24 md:block">
      <section className="relative flex h-[819px] min-h-[600px] items-center justify-center overflow-hidden bg-paper-soft">
        <Image
          alt={settings.atelierHeroImage.alt}
          className="object-cover opacity-80 mix-blend-multiply"
          fill
          priority
          sizes="(max-width: 767px) 0px, 100vw"
          src={settings.atelierHeroImage.src}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper to-transparent" />
        <div className="relative z-10 px-6 text-center">
          <h1 className="mb-6 font-script text-[7rem] leading-none text-ink drop-shadow-sm lg:text-[9rem]">
            The Atelier
          </h1>
          <p className="font-heading text-[1.55rem] font-light tracking-wide text-ink-muted">
            Where heritage threads meet modern hands.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
        <div className="grid grid-cols-12 items-center gap-12 lg:gap-24">
          <div className="order-2 col-span-12 lg:order-1 lg:col-span-5 lg:col-start-2">
            <h2 className="mb-8 font-heading text-5xl leading-tight text-ink">
              A Lineage of
              <br />
              <span className="italic text-brand">Needle &amp; Thread</span>
            </h2>
            <div className="space-y-6 font-body text-lg leading-relaxed text-ink-muted">
              <p>
                Our story does not begin in a boardroom, but in the sun-drenched courtyards of generations past. The
                rhythmic pull of thread through silk, the quiet concentration of the master dyer, these are the
                heartbeats of Rungsang.
              </p>
              <p>
                We honor the slow, deliberate process of creation. In a world of fleeting trends, the atelier stands as
                a sanctuary for techniques that demand patience and reward with enduring beauty.
              </p>
            </div>
          </div>

          <div className="order-1 col-span-12 lg:order-2 lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[0.125rem] bg-paper-raised">
                <Image alt={settings.atelierSilksImage.alt} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 48vw" src={settings.atelierSilksImage.src} />
                <div className="pointer-events-none absolute inset-0 border border-accent/20 bg-surface-dim/20" />
              </div>
              <div className="editorial-panel absolute -bottom-12 -left-12 hidden aspect-square w-2/3 overflow-hidden md:block">
                <Image alt={settings.atelierNeedleImage.alt} className="object-cover" fill sizes="28vw" src={settings.atelierNeedleImage.src} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-soft py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Quote className="mx-auto mb-6 h-10 w-10 text-outline opacity-50" strokeWidth={1.5} />
          <p className="mb-8 font-script text-[3.5rem] leading-[1.18] text-brand md:text-[4.5rem]">
            &quot;True luxury is found in the imperfections of the human hand; it is the signature of the soul.&quot;
          </p>
          <p className="font-heading text-sm uppercase tracking-[0.28em] text-ink-muted">Master Tailor, Rungsang</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
        <div className="mb-16 max-w-[42rem] md:mb-24">
          <h2 className="mb-6 font-heading text-5xl text-ink">The Masters</h2>
          <p className="font-body text-lg leading-relaxed text-ink-muted">
            Behind every drape and silhouette are the custodians of our craft. Meet the hands that shape the atelier.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {desktopMasters.map((master) => (
            <article key={master.name} className={`group flex flex-col ${master.shift}`}>
              <div className={`relative mb-6 overflow-hidden rounded-[0.125rem] bg-paper-raised ${master.aspect}`}>
                <Image
                  alt={settings[master.imageKey].alt}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  fill
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  src={settings[master.imageKey].src}
                />
              </div>
              <h3 className="mb-2 font-heading text-[1.7rem] text-ink">{master.name}</h3>
              <p className="mb-3 font-body text-sm uppercase tracking-[0.18em] text-ink-muted">{master.role}</p>
              <p className="font-body leading-7 text-ink-muted">{master.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper-soft py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 items-center gap-16 px-6 md:px-12">
          <div className="relative overflow-hidden rounded-[0.125rem] shadow-[0_20px_50px_rgba(30,27,19,0.06)]">
            <Image
              alt={settings.atelierMaterialsImage.alt}
              className="h-auto w-full object-cover"
              height={860}
              sizes="(max-width: 1024px) 100vw, 46vw"
              src={settings.atelierMaterialsImage.src}
              width={860}
            />
          </div>
          <div className="space-y-8">
            <h2 className="font-heading text-4xl text-ink">Rooted in Earth</h2>
            <p className="font-body text-lg leading-relaxed text-ink-muted">
              Our commitment to craftsmanship extends beyond the final stitch. It begins with the soil. We source our
              raw materials, peace silks, organic cottons, and natural dyes directly from farming communities that
              respect the rhythm of the land.
            </p>
            <button className="border-b border-ink-muted pb-1 font-body text-sm uppercase tracking-[0.22em] text-ink transition-colors hover:text-brand" type="button">
              Explore Materials
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function MobileAtelierPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="bg-paper pb-28 pt-[72px] md:hidden">
      <section className="relative flex h-[618px] min-h-[500px] items-center justify-center overflow-hidden bg-paper-soft">
        <Image alt={settings.atelierMobileHeroImage.alt} className="object-cover opacity-80 mix-blend-multiply" fill priority sizes="(max-width: 767px) 100vw, 0px" src={settings.atelierMobileHeroImage.src} />
        <div className="absolute inset-0 bg-gradient-to-t from-paper to-transparent" />
        <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center px-6 text-center">
          <h1 className="mb-4 font-script text-6xl leading-tight text-brand drop-shadow-sm">The Atelier</h1>
          <p className="font-heading text-2xl font-medium text-ink">Where Heritage Breathes</p>
          <div className="mb-6 mt-8 h-px w-12 bg-brand/40" />
          <p className="max-w-sm font-body text-base font-light tracking-wide text-ink-muted">
            Step into the sanctuary of our craft, where centuries-old techniques are preserved in every silken thread.
          </p>
        </div>
      </section>

      <section className="bg-paper px-6 py-24">
        <div className="mx-auto mb-16 max-w-md">
          <h2 className="relative mb-6 inline-block font-heading text-[2rem] text-ink">
            The Masters
            <span className="absolute -bottom-2 left-0 h-px w-1/3 bg-accent/30" />
          </h2>
          <p className="font-body text-[1rem] leading-8 text-ink-muted">
            Behind every drape and silhouette are the custodians of our craft. Meet the hands that shape the atelier.
          </p>
        </div>

        <div className="mx-auto flex max-w-lg flex-col gap-20">
          {mobileMasters.map((master, index) => (
            <article key={master.imageKey} className="flex flex-col gap-6">
              <div
                className={`relative ${index % 2 === 0 ? "ml-auto" : "mr-auto"} ${master.aspect} w-[85%] overflow-hidden rounded-[0.125rem] ${index % 2 === 0 ? "bg-paper-raised" : "bg-white"} shadow-[0_20px_50px_rgba(30,27,19,0.06)]`}
              >
                <Image alt={settings[master.imageKey].alt} className="object-cover" fill sizes="80vw" src={settings[master.imageKey].src} />
                <div className="pointer-events-none absolute inset-0 border border-accent/20 bg-surface-dim/20" />
              </div>
              <div className={`${index % 2 === 0 ? "w-[90%] pl-4" : "ml-auto w-[90%] pr-4 text-right"}`}>
                <p className="font-body text-sm leading-7 text-ink-muted">{master.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-paper-soft py-24">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-brand/5 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-md px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-script text-5xl text-brand">The Ritual</h2>
            <p className="font-heading text-lg text-ink">From Loom to Legacy</p>
          </div>

          <div className="space-y-12">
            {mobileSteps.map((step, index) => (
              <div key={step.title} className={`relative rounded-[0.125rem] border border-outline-soft/20 bg-paper/80 p-8 shadow-[0_10px_30px_rgba(30,27,19,0.04)] backdrop-blur-xl ${index === 1 ? "ml-6" : index === 2 ? "ml-12" : ""}`}>
                <div className={`absolute -left-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full font-heading text-sm ${step.tone}`}>
                  {index + 1}
                </div>
                <h3 className="mb-4 font-heading text-xl text-ink">{step.title}</h3>
                <p className="font-body text-sm leading-7 text-ink-muted">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 py-20 text-center">
        <h2 className="mb-6 font-heading text-2xl text-ink">Experience the Craft</h2>
        <p className="mx-auto mb-10 max-w-xs font-body text-base leading-7 text-ink-muted">
          Discover the finished pieces born from our atelier&apos;s dedication.
        </p>
        <button className="inline-flex items-center gap-3 rounded-[0.125rem] bg-[linear-gradient(to_right,var(--color-brand),var(--color-brand-strong))] px-8 py-4 font-body text-sm font-medium text-white shadow-sm" type="button">
          Explore Collections
        </button>
      </section>
    </main>
  );
}

export default async function AtelierPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <DesktopAtelierPage settings={settings} />
      <MobileAtelierPage settings={settings} />
    </>
  );
}
