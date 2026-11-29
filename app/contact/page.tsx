import type { Metadata } from "next";
import ContactHero from "@/components/ContactHero";
import ContactMapSection from "@/components/ContactMapSection";
import MarqueeRibbon from "@/components/MarqueeRibbon";

const contactDetails = [
  "CALL 1300 849 252",
  "INFO@FAITHPROPERTYSERVICES.COM.AU",
  "UNIT 1/19 SILVRETTA COURT, CLYDE NORTH VIC 3978",
  "FREE QUOTES",
  "24HR ISSUE RESPONSE",
  "SERVING MELBOURNE & VICTORIA",
];

export const metadata: Metadata = {
  title: "Contact - Faith Property Services",
  description:
    "Get in touch with Faith Property Services for a free quote. Call 1300 849 252 or send us a request.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <div className="max-md:hidden">
        <MarqueeRibbon items={contactDetails} />
      </div>
      <ContactMapSection />
    </main>
  );
}
