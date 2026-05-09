import Image from "next/image";
import { getSiteSettings } from "@/lib/queries/site-settings";

function DesktopGalleryPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="hidden min-h-screen bg-paper px-6 pb-32 pt-40 md:block md:px-12">
      <div className="mx-auto max-w-[1800px]">
        <header className="mb-24 flex flex-col items-center text-center md:mb-40">
          <h1 className="mb-6 font-heading text-6xl font-medium text-ink">The Art of Thread</h1>
          <p className="max-w-2xl font-script text-5xl leading-tight text-brand">
            A curated exploration of our finest craftsmanship, where every stitch tells a story of heritage.
          </p>
        </header>

        <div className="grid grid-cols-12 gap-y-32 md:gap-x-16">
          <article className="group col-span-8 flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[0.125rem] bg-paper-soft">
              <Image
                alt="High fashion editorial of model wearing intricate deep red embroidered silk garment"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                fill
                priority
                sizes="(max-width: 1280px) 66vw, 60vw"
                src={settings.galleryCrimsonImage.src}
              />
              <div className="absolute inset-0 bg-surface-dim/20 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </div>
            <div className="mt-8 flex items-start justify-between border-l border-outline-soft/30 pl-4">
              <h2 className="font-heading text-2xl text-ink">Crimson Heirloom</h2>
              <span className="hidden font-script text-2xl text-brand md:block">Woven in shadows</span>
            </div>
          </article>

          <article className="group col-span-4 mt-48 flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[0.125rem] bg-paper-soft">
              <Image
                alt="Extreme close up macro shot of gold and silver zardozi embroidery"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                fill
                sizes="(max-width: 1280px) 34vw, 28vw"
                src={settings.galleryEmbroideryImage.src}
              />
            </div>
            <div className="mt-6 text-center">
              <p className="font-script text-3xl text-brand">Golden hands, quiet hours</p>
            </div>
          </article>

          <article className="group col-span-6 flex flex-col">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[0.125rem] bg-paper-soft shadow-[0_20px_50px_rgba(30,27,19,0.04)]">
              <Image
                alt="Flowing layers of translucent pink and cream organza fabric"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                fill
                sizes="(max-width: 1280px) 50vw, 42vw"
                src={settings.galleryOrganzaImage.src}
              />
            </div>
            <div className="mt-6 flex flex-col items-center text-center">
              <h2 className="mb-2 font-heading text-xl text-ink">The Breath of Organza</h2>
              <p className="max-w-sm font-body text-sm text-ink-muted">
                A study in translucence and volume, designed to move like a gentle exhale.
              </p>
            </div>
          </article>

          <article className="group col-span-5 col-start-8 -mt-24 flex flex-col">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[0.125rem] bg-paper-soft">
              <Image
                alt="Elegant woman walking through an ancient stone courtyard wearing a flowing white embroidered dress"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                fill
                sizes="(max-width: 1280px) 42vw, 34vw"
                src={settings.galleryStoneImage.src}
              />
            </div>
            <div className="mt-6 pr-4 text-right">
              <h2 className="font-heading text-2xl text-ink">Silhouettes in Stone</h2>
              <p className="mt-2 font-script text-2xl text-accent">Echoes of the past</p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}

function MobileGalleryPage({ settings }: { settings: Awaited<ReturnType<typeof getSiteSettings>> }) {
  return (
    <main className="bg-paper px-6 pb-28 pt-[92px] md:hidden">
      <header className="mb-16 text-center">
        <h1 className="mb-4 font-heading text-4xl text-ink">The Art of Thread</h1>
        <p className="mx-auto max-w-sm font-script text-[2.45rem] leading-tight text-brand">
          A curated exploration of our finest craftsmanship, where every stitch tells a story of heritage.
        </p>
      </header>

      <div className="space-y-16">
        <article>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[0.125rem] bg-paper-soft">
            <Image alt={settings.galleryCrimsonImage.alt} className="object-cover" fill sizes="100vw" src={settings.galleryCrimsonImage.src} />
          </div>
          <div className="mt-5 border-l border-outline-soft/30 pl-4">
            <h2 className="font-heading text-2xl text-ink">Crimson Heirloom</h2>
            <p className="mt-1 font-script text-xl text-brand">Woven in shadows</p>
          </div>
        </article>

        <article className="grid grid-cols-[1fr_0.72fr] items-end gap-4">
          <div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[0.125rem] bg-paper-soft">
              <Image alt={settings.galleryEmbroideryImage.alt} className="object-cover" fill sizes="58vw" src={settings.galleryEmbroideryImage.src} />
            </div>
            <p className="mt-4 text-center font-script text-2xl text-brand">Golden hands, quiet hours</p>
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-[0.125rem] bg-paper-soft">
            <Image alt={settings.galleryStoneImage.alt} className="object-cover" fill sizes="34vw" src={settings.galleryStoneImage.src} />
          </div>
        </article>

        <article>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[0.125rem] bg-paper-soft shadow-[0_20px_50px_rgba(30,27,19,0.04)]">
            <Image alt={settings.galleryOrganzaImage.alt} className="object-cover" fill sizes="100vw" src={settings.galleryOrganzaImage.src} />
          </div>
          <div className="mt-5 text-center">
            <h2 className="mb-2 font-heading text-xl text-ink">The Breath of Organza</h2>
            <p className="mx-auto max-w-sm font-body text-sm leading-7 text-ink-muted">
              A study in translucence and volume, designed to move like a gentle exhale.
            </p>
          </div>
        </article>

        <article className="text-right">
          <h2 className="font-heading text-2xl text-ink">Silhouettes in Stone</h2>
          <p className="mt-2 font-script text-2xl text-accent">Echoes of the past</p>
        </article>
      </div>
    </main>
  );
}

export default async function GalleryPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <DesktopGalleryPage settings={settings} />
      <MobileGalleryPage settings={settings} />
    </>
  );
}
