import type { Metadata } from "next";
import Image from "next/image";
import ServicesHero from "@/components/ServicesHero";
import CTA from "@/components/CTA";
import MarqueeRibbon from "@/components/MarqueeRibbon";
import { Reveal } from "@/components/Reveal";
import HorizontalServices from "@/components/HorizontalServices";

export const metadata: Metadata = {
  title: "Services - Faith Property Services",
  description:
    "From large-scale industrial facilities to boutique retail spaces, our team delivers spotless results across Melbourne and Victoria.",
};

const services = [
  {
    title: "Warehouse Cleaning",
    img: "/svc/warehouse-cleaning-hero.png",
    imgPosition: "12% center",
    href: "/warehouse-cleaning",
    text: "Faith Property Services keeps large-scale warehouses and distribution centres clean, safe, and compliant. From floor scrubbing between racking aisles to loading bays, mezzanines, and staff amenities, our team works around your operating hours to minimise disruption to dispatch and receiving.",
  },
  {
    title: "Commercial Cleaning",
    img: "/service-commercial-new.jpg",
    href: "/commercial-cleaning",
    text: "The Faith Property Services team delivers professional commercial cleaning for offices, retail spaces, and business facilities. They handle all cleaning tasks efficiently while ensuring compliance with safety standards. Your environment stays clean, organized, and welcoming for employees and clients alike.",
  },
  {
    title: "Home & Domestic Cleaning",
    img: "/svc/home-domestic-bg.png",
    imgPosition: "58% center",
    href: "/home-domestic-cleaning-services",
    text: "At Faith Property Services, we provide reliable home and domestic cleaning services tailored to houses, apartments, units, and residential properties across Melbourne and Victoria. Whether you need regular household cleaning, a one-off deep clean, or assistance with everyday home upkeep, our experienced team delivers professional cleaning services with care and attention to detail.",
  },
  {
    title: "Steam Cleaning",
    img: "/svc/steam-cleaning-bg.jpg",
    imgPosition: "72% center",
    href: "/steam-cleaning",
    text: "Expert steam cleaning services by Faith Property Services remove dirt, grime, and bacteria from commercial and residential spaces safely and effectively. Advanced steam equipment ensures all surfaces are sanitized while maintaining compliance with safety standards.",
  },
  {
    title: "High Pressure Cleaning",
    img: "/sp-highpressure.jpg",
    href: "/high-pressure-cleaning",
    text: "Faith Property Services specialists provide high-pressure cleaning for warehouses, driveways, and industrial areas. Powerful equipment removes dirt, grease, and buildup quickly and safely. Work is conducted in line with safety regulations, leaving surfaces spotless and operational.",
  },
  {
    title: "Window Cleaning",
    img: "/sp-window.jpg",
    href: "/window-cleaning",
    text: "Professional window cleaning by Faith Property Services keeps offices, commercial buildings, and retail spaces sparkling. Dirt, smudges, and streaks are removed efficiently while maintaining strict safety standards. Clean windows enhance both appearance and professionalism.",
  },
  {
    title: "After Builders Cleaning",
    img: "/sp-afterbuilders.jpg",
    href: "/after-builders-cleaning",
    text: "After-builders cleaning services from Faith Property Services ensure newly renovated homes and commercial spaces are dust- and debris-free. Construction residues are removed thoroughly and safely, leaving every surface polished and move-in ready.",
  },
  {
    title: "Strip & Seal Services",
    img: "/svc/strip-seal-bg.jpg",
    imgPosition: "58% center",
    href: "/strip-seal",
    text: "Faith Property Services provides strip and seal services for commercial and industrial flooring. Old coatings are removed, and new protective layers are applied safely and efficiently. Floors are restored to a polished, long-lasting finish while maintaining safety compliance.",
  },
  {
    title: "Graffiti Removal Services",
    img: "/svc/graffiti-removal-hero.jpg",
    imgPosition: "55% center",
    href: "/graffiti-removal",
    text: "Graffiti removal specialists at Faith Property Services restore walls, fences, and public spaces to their original condition. Unwanted paint is removed safely using appropriate equipment and cleaning agents, while all work complies with safety regulations.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />

      {/* Running banner of every service title. */}
      <div>
        <MarqueeRibbon items={services.map((s) => s.title.toUpperCase())} />
      </div>

      {/* Full range of services — sticky-pinned, sliding two-up per scroll,
          same horizontal-scroll mechanic as OnetyOne's "Clients we've built
          for" section. */}
      <HorizontalServices services={services} />
      <div>
      {/* Legacy — the team photo runs full-bleed; the copy sits in a
          translucent tile across the top (over the trees) and the call to action along the bottom, so everyone's faces stay clear. */}
      <section className="relative flex flex-col overflow-hidden bg-[#77942f] sm:aspect-[8/5] sm:min-h-[700px] sm:justify-between sm:bg-navy-deep">
        {/* Phones: a tall (9:16) version of the team photo sits behind everything, with the
            legacy copy over the trees at the top and the call to action over the lawn at
            the bottom (the lawn colour continues below the photo). sm+: the wide photo fills the section. */}
        <div className="absolute inset-x-0 top-0 h-[850px] sm:inset-0 sm:h-auto">
          <Image
            src="/legacy-team-tall.jpg"
            alt="The Faith Property Services team"
            fill
            sizes="100vw"
            className="object-cover sm:hidden"
            style={{ objectPosition: "49% center" }}
          />
          <Image
            src="/legacy-team-black.jpg"
            alt="The Faith Property Services team"
            fill
            sizes="100vw"
            className="object-cover max-sm:hidden"
            style={{ objectPosition: "center top" }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-[#77942f] sm:hidden" />
        </div>
        <div className="container-x relative py-6 max-sm:min-h-[840px] sm:pb-0 sm:pt-8">
          <Reveal
            delay={0.1}
            className="mx-auto w-full max-w-5xl rounded-2xl border border-white/25 bg-navy-deep/45 p-5 text-white backdrop-blur-[3px] [text-shadow:0_1px_10px_rgba(5,12,30,0.9)] sm:p-8"
          >
            <div className="grid items-center gap-4 lg:grid-cols-[2fr_3fr] lg:gap-10">
              <div>
                <span className="eyebrow !text-cyan brightness-150">Our Legacy</span>
                <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                  13+ Years of Trusted Excellence
                </h2>
              </div>
              <p className="font-body text-[0.95rem] leading-snug text-white/95 sm:text-lg sm:leading-normal">
                At Faith Property Services, our reputation is built on reliability,
                quality, and trust. Since 2012, we&rsquo;ve been delivering
                high-standard commercial and industrial cleaning solutions across
                offices, retail spaces, healthcare facilities, and educational
                institutions. Our experienced team takes pride in maintaining
                environments that are spotless, safe, and welcoming, ensuring every
                client experiences service that goes beyond expectations.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Call to action — full-width dark band across the bottom of the photo. */}
        <CTA overlay compact />
      </section>
      </div>
    </main>
  );
}
