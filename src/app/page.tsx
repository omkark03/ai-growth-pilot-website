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

// Home page order (approved by Omkar, 17 Dec):
// hero + growth check + KPIs → positioning → business challenges → services → products → industries →
// case studies (work + before/after) → process → why choose us (+ monthly report as proof) → engagement model →
// testimonials → about (Amit) → blog → FAQ → free growth audit → footer.
// Awards and certifications: add only when real ones exist.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Kpis />
      <Positioning />
      <Problems />
      <Services />
      <ProductsHome />
      <Industries />
      <Showcase />
      <Switching />
      <Journey />
      <WhyUs />
      <Report />
      <Plans />
      <Reviews />
      <Meet />
      <BlogHome />
      <Faq />
      <AuditCta />
    </>
  );
}
