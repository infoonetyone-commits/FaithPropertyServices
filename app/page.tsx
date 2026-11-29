import Hero from "@/components/Hero";
import MarqueeRibbon from "@/components/MarqueeRibbon";
import ImageBanner from "@/components/ImageBanner";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Image from "next/image";
import ScrollProgressBar from "@/components/ScrollProgressBar";

export default function Home() {
  return (
    <main>
      <ScrollProgressBar />
      <Hero />
      <MarqueeRibbon />
      <ImageBanner />
      <About />
      <Services />
      {/* One shared photo behind both sections so it flows across them. */}
      <div className="relative overflow-hidden bg-navy-deep">
        <Image
          src="/why-us-bg.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-navy-deep/40" />
        <WhyUs />
        <Testimonials />
      </div>
      <Contact />
    </main>
  );
}
