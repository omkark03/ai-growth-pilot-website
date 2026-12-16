import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { Problems } from "@/components/sections/Problems";
import { Services } from "@/components/sections/Services";
import { Journey } from "@/components/sections/Journey";
import { Included } from "@/components/sections/Included";
import { Assistant } from "@/components/sections/Assistant";
import { Report } from "@/components/sections/Report";
import { Reviews } from "@/components/sections/Reviews";
import { Switching } from "@/components/sections/Switching";
import { Plans } from "@/components/sections/Plans";
import { Meet } from "@/components/sections/Meet";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

// Home page = Leadbox-style story: promise → work → problems → services → how it works →
// what's included → AI follow-up → reporting → reviews → switching → plans → founder → FAQ → CTA.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Showcase />
      <Problems />
      <Services />
      <Journey />
      <Included />
      <Assistant />
      <Report />
      <Reviews />
      <Switching />
      <Plans />
      <Meet />
      <Faq />
      <FinalCta />
    </>
  );
}
