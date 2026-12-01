import Hero from "@/components/Hero";
import MarqueeRibbon from "@/components/MarqueeRibbon";
import ImageBanner from "@/components/ImageBanner";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Image from "next/image";
import ValueProps from "@/components/ValueProps";
import ScrollProgressBar from "@/components/ScrollProgressBar";

export default function Home() {
  return (
    <main>
      <ScrollProgressBar />
      <Hero />
      <MarqueeRibbon />
      <ImageBanner />
      {/* Phones keep the original layout: second ribbon + light value-tiles section. */}
      <div className="md:hidden">
        <MarqueeRibbon
          items={[
            "OFFICE CLEANING",
            "END OF LEASE CLEANING",
            "PRESSURE WASHING",
            "STEAM CLEANING",
            "WINDOW CLEANING",
            "GRAFFITI REMOVAL",
          ]}
        />
        <ValueProps standalone />
      </div>
      <About />
      <Services />
      {/* One shared photo behind both sections so it flows across them. */}
      <div className="relative overflow-clip bg-navy-deep">
        {/* Desktop: photo fills the whole (wide) section. */}
        <Image
          src="/why-us-bg.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center max-md:hidden"
        />
        {/* Phones: this section is tall and narrow, so a wide photo can't fill it
            without blowing up. A tall (9:16) version of the same photo is pinned
            to the screen while the cards scroll over it. */}
        <div className="pointer-events-none absolute inset-0 md:hidden" aria-hidden="true">
          <div className="sticky top-0 h-svh overflow-hidden">
            <Image
              src="/why-us-bg-tall.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "47% center" }}
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-navy-deep/40" />
        <WhyUs />
        <Testimonials />
      </div>
      <Contact />
    </main>
  );
}
