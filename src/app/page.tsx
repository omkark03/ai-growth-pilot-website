import { Positioning } from "@/components/sections/Positioning";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { Problems } from "@/components/sections/Problems";
import { Services } from "@/components/sections/Services";
import { ProductsHome } from "@/components/sections/ProductsHome";
import { Journey } from "@/components/sections/Journey";
import { Report } from "@/components/sections/Report";
import { Reviews } from "@/components/sections/Reviews";
import { Switching } from "@/components/sections/Switching";
import { Plans } from "@/components/sections/Plans";
import { Meet } from "@/components/sections/Meet";
import { Faq } from "@/components/sections/Faq";

// Home page = Leadbox-style story: promise → positioning + AI search → work → problems → services → products → how it works →
// reporting → reviews → switching + what's included → plans → founder → FAQ.
// The closing call to action lives in the footer.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Positioning />
      <Showcase />
      <Problems />
      <Services />
      <ProductsHome />
      <Journey />
      <Report />
      <Reviews />
      <Switching />
      <Plans />
      <Meet />
      <Faq />
    </>
  );
}
