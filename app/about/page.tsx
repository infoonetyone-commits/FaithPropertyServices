import type { Metadata } from "next";
import Image from "next/image";
import AboutHero from "@/components/AboutHero";
import CTA from "@/components/CTA";
import MarqueeRibbon from "@/components/MarqueeRibbon";
import { victoriaSuburbs } from "@/lib/victoriaSuburbs";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About - Faith Property Services",
  description:
    "Trusted commercial cleaning experts across Melbourne and Victoria since 2012.",
};

const aboutTopics = [
  "13+ YEARS EXPERIENCE",
  "FULLY INSURED & COMPLIANT",
  "TRAINED, UNIFORMED TEAM",
  "CUSTOMER-FIRST SERVICE",
];

export default function AboutPage() {
  return (
    <main>
      <AboutHero />

      <MarqueeRibbon items={aboutTopics} />

      {/* Intro + image — full-bleed background photo, edge to edge, with the
          copy overlaid on top (same treatment as the homepage About section). */}
      <section className="relative min-h-[520px] overflow-hidden bg-navy-deep/75 py-16 sm:min-h-[580px]">
        <Image
          src="/about-boss.png"
          alt="Faith Property Services team meeting"
          fill
          className="absolute inset-0 object-cover brightness-[1.25] saturate-[1.15]"
          style={{ objectPosition: "center 20%" }}
        />
        {/* Darkens the right side (where the copy sits) while leaving the left
            side of the photo clearer. */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-navy-deep/70 via-navy-deep/35 to-transparent" />

        <div className="container-x relative flex min-h-[520px] items-center sm:min-h-[580px]">
          <Reveal className="mx-auto max-w-2xl [text-shadow:0_2px_14px_rgba(5,12,30,0.9),0_0_4px_rgba(5,12,30,0.7)]" delay={0.1}>
            <span className="eyebrow text-base !text-cyan brightness-150">About us</span>
            <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Trusted Cleaning Experts Since 2012
            </h2>
            <p className="mt-5 font-body text-xl text-white">
              Established experience since 2012, Faith Property Services has grown
              into one of the most trusted names in commercial cleaning Melbourne
              and across Victoria. With over 13 years of proven expertise, we
              deliver high-quality, reliable, and flexible cleaning services
              tailored to the needs of businesses, property managers, and
              facility operators.
            </p>
            <p className="mt-4 font-body text-xl text-white">
              Our mission is to keep your properties spotless, safe, and welcoming
              at all times, with customised cleaning plans adapted to your
              operational requirements.
            </p>
          </Reveal>
        </div>
      </section>

      <MarqueeRibbon items={victoriaSuburbs} repeat={1} secondsPerItem={2.2} />

      {/* Commitment + pride + Experience you can trust — one shared
          full-bleed map background sits behind all of this copy. The
          section is locked to the map's own aspect ratio (with a mobile
          floor) so the image runs edge to edge at full width without
          ever being cropped top or bottom. */}
      <section className="relative aspect-[1262/882] min-h-[640px] w-full overflow-hidden bg-navy-deep/75 sm:min-h-0">
        <Image
          src="/service-area-melbourne.png"
          alt=""
          fill
          className="pointer-events-none select-none object-cover"
          aria-hidden="true"
        />

        <div className="container-x relative flex h-full flex-col justify-start pb-10 pt-20 sm:pt-28 [text-shadow:_0_2px_4px_rgb(0_20_60_/_55%),_0_4px_24px_rgb(0_20_60_/_70%)]">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
                Experience You Can Trust
              </h2>
              <p className="mt-5 font-body text-lg text-white/90">
                We proudly serve businesses across the region, including Berwick,
                Dandenong, Chadstone, Moorabbin, Clyde North, Bentleigh East, Seaford,
                Mornington, and Preston.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA light="cloud" />
    </main>
  );
}
