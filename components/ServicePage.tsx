import Image from "next/image";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import AccentBar from "@/components/AccentBar";
import BulletChecklist from "@/components/BulletChecklist";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import ViewTransitionSignal from "@/components/ViewTransitionSignal";
import { svcTransitionName } from "@/lib/transition";
import { getService, type ServiceData, type ServiceSection } from "@/lib/services-data";

function SectionBody({ section }: { section: ServiceSection }) {
  return (
    <>
      {section.heading && (
        <>
          <AccentBar />
          <h2 className="bg-gradient-to-r from-white via-white to-[#7fe3f2] bg-clip-text font-heading text-3xl font-semibold leading-tight text-transparent sm:text-4xl lg:text-5xl [text-shadow:none]">
            {section.heading}
          </h2>
        </>
      )}
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="mt-4 whitespace-pre-line font-body text-lg text-white sm:text-xl">
          {p}
        </p>
      ))}
      {section.bullets && section.bullets.length > 0 && <BulletChecklist items={section.bullets} />}
    </>
  );
}

/** Supporting photo strip — 2-3 images breaking up the text-heavy stacked sections. */
function Gallery({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <section className="pb-20">
      <RevealGroup
        className={`container-x mx-auto grid gap-6 ${images.length >= 3 ? "sm:grid-cols-3" : "max-w-2xl sm:grid-cols-2"}`}
      >
        {images.map((img) => (
          <RevealItem
            key={img.src}
            whileHover={{ y: -4 }}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl shadow-cyan/5 ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-cyan/20"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/50 via-navy-deep/5 to-transparent" />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

export default function ServicePage({
  data,
  hero,
  gallery,
  gallery2,
  gallery2After = 2,
  beforeCTA,
  bgImage,
}: {
  data: ServiceData;
  hero?: React.ReactNode;
  gallery?: { src: string; alt: string }[];
  /** A second photo strip dropped partway through the stacked text sections. */
  gallery2?: { src: string; alt: string }[];
  /** How many of the stacked sections render before gallery2 breaks in. */
  gallery2After?: number;
  /** Extra content (e.g. testimonials) slotted in right before the closing CTA. */
  beforeCTA?: React.ReactNode;
  /** Overrides the page-wide background photo (defaults to the service hero image). */
  bgImage?: string;
}) {
  const [first, second, ...rest] = data.sections;
  const restBeforeGallery2 = gallery2 && gallery2.length > 0 ? rest.slice(0, gallery2After) : rest;
  const restAfterGallery2 = gallery2 && gallery2.length > 0 ? rest.slice(gallery2After) : [];

  // Sub-pages (e.g. "commercial-cleaning/office-cleaning") link back to
  // their immediate parent category rather than skipping to the top listing.
  const parentSlug = data.slug.includes("/") ? data.slug.split("/")[0] : null;
  const parent = parentSlug ? getService(parentSlug) : undefined;
  const backLink = parent
    ? { label: parent.title, href: `/${parentSlug}` }
    : { label: "All Services", href: "/services" };

  return (
    <main className="[&_h1]:[text-shadow:0_2px_14px_rgb(0_0_0/70%)] [&_p]:[text-shadow:0_1px_8px_rgb(0_0_0/70%)]">
      <ViewTransitionSignal />
      {/* Page-wide photo background (replaces the ambient glow on these pages).
          Fixed + -z-10 paints over SiteBackground's blobs, which are earlier in the DOM. */}
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
        <Image
          src={bgImage ?? data.hero ?? data.image1 ?? "/hero.jpg"}
          alt=""
          fill
          className={`object-cover ${bgImage ? "" : "brightness-[1.0] saturate-[1.05]"}`}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-deep/10" />
      </div>
      {hero ?? (
        <PageHero
          title={data.title}
          subtitle={data.intro}
          image={data.hero ?? "/hero.jpg"}
          imageTransitionName={svcTransitionName(data.slug)}
          backLink={backLink}
        />
      )}

      {/* First two sections — text only, on a frosted panel so it reads over the photo background */}
      <section className="relative py-20">
        <div className="container-x">
          <RevealGroup className="w-full space-y-14 rounded-3xl bg-slate-900/50 p-5 shadow-2xl ring-1 ring-white/10 sm:bg-slate-900/35 sm:p-8 sm:backdrop-blur-lg lg:p-12">
            {[first, second].filter(Boolean).map((sec, i) => (
              <RevealItem key={i}>
                <SectionBody section={sec!} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {gallery && gallery.length > 0 && <Gallery images={gallery} />}

      {/* Remaining sections — stacked, with an optional second photo strip
          breaking up the run partway through. */}
      {restBeforeGallery2.length > 0 && (
        <section className="py-20">
          <div className="container-x"><RevealGroup className="w-full space-y-12 rounded-3xl bg-slate-900/50 p-5 shadow-2xl ring-1 ring-white/10 sm:bg-slate-900/35 sm:p-8 sm:backdrop-blur-lg lg:p-12">
            {restBeforeGallery2.map((s, i) => (
              <RevealItem key={i}>
                <SectionBody section={s} />
              </RevealItem>
            ))}
          </RevealGroup></div>
        </section>
      )}

      {gallery2 && gallery2.length > 0 && <Gallery images={gallery2} />}

      {restAfterGallery2.length > 0 && (
        <section className="py-20">
          <div className="container-x"><RevealGroup className="w-full space-y-12 rounded-3xl bg-slate-900/50 p-5 shadow-2xl ring-1 ring-white/10 sm:bg-slate-900/35 sm:p-8 sm:backdrop-blur-lg lg:p-12">
            {restAfterGallery2.map((s, i) => (
              <RevealItem key={i}>
                <SectionBody section={s} />
              </RevealItem>
            ))}
          </RevealGroup></div>
        </section>
      )}

      {beforeCTA}

      <CTA />
    </main>
  );
}
