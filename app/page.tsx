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
      <div className="relative overflow-hidden bg-navy-deep max-md:bg-transparent">
        <Image
          src="/why-us-bg.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center max-md:hidden"
        />
        <div className="absolute inset-0 bg-navy-deep/40 max-md:hidden" />
        <WhyUs />
        <Testimonials />
      </div>
      <Contact />
    </main>
  );
}
