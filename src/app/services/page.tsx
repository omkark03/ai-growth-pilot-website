import type { Metadata } from "next";
import { journeyPage } from "@/content/services/journey";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { ServiceJourney } from "@/components/services/ServiceJourney";

export const metadata: Metadata = {
  title: "Services | AI Growth Pilot",
  description: "Digital marketing step by step: branding and website, local SEO, content and social, ads and leads, then follow-ups and AI automation.",
};

export default function ServicesPage() {
  return (
    <div className="container-site py-12 sm:py-16">
      <SectionHeading as="h1" size="h1" strong={journeyPage.title} quiet={journeyPage.quiet} intro={journeyPage.intro} />
      <ServiceJourney />
      <div className="mt-16 sm:mt-24">
        <CtaBand text={journeyPage.cta} />
      </div>
    </div>
  );
}
