import { Fragment } from "react";
import { features, type HomeSection } from "@/content/features";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Hero } from "@/components/sections/Hero";
import { Kpis } from "@/components/sections/Kpis";
import { Positioning } from "@/components/sections/Positioning";
import { Problems } from "@/components/sections/Problems";
import { Services } from "@/components/sections/Services";
import { ProductsHome } from "@/components/sections/ProductsHome";
import { Industries } from "@/components/sections/Industries";
import { Showcase } from "@/components/sections/Showcase";
import { Switching } from "@/components/sections/Switching";
import { Journey } from "@/components/sections/Journey";
import { WhyUs } from "@/components/sections/WhyUs";
import { Report } from "@/components/sections/Report";
import { Plans } from "@/components/sections/Plans";
import { Reviews } from "@/components/sections/Reviews";
import { Meet } from "@/components/sections/Meet";
import { BlogHome } from "@/components/sections/BlogHome";
import { Faq } from "@/components/sections/Faq";
import { AuditCta } from "@/components/sections/AuditCta";

// Home page order (Omkar 17 Dec, report moved under the hero 19 Dec).
// Sections switched off for launch live in content/features.ts. A divider line sits between sections,
// except right under the hero (KPIs belong to it) and before the navy audit band.
const order: [HomeSection, () => React.JSX.Element][] = [
  ["kpis", Kpis],
  ["report", Report],
  ["positioning", Positioning],
  ["problems", Problems],
  ["services", Services],
  ["products", ProductsHome],
  ["industries", Industries],
  ["showcase", Showcase],
  ["switching", Switching],
  ["journey", Journey],
  ["whyUs", WhyUs],
  ["plans", Plans],
  ["reviews", Reviews],
  ["meet", Meet],
  ["blog", BlogHome],
  ["faq", Faq],
  ["auditCta", AuditCta],
];
const noDividerBefore: HomeSection[] = ["kpis", "auditCta"];

export default function HomePage() {
  const shown = order.filter(([key]) => features.home[key]);
  return (
    <>
      <Hero />
      {shown.map(([key, Section], i) => (
        <Fragment key={key}>
          {i > 0 && !noDividerBefore.includes(key) && <SectionDivider />}
          <Section />
        </Fragment>
      ))}
    </>
  );
}
