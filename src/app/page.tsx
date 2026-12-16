import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Showcase } from "@/components/sections/Showcase";
import { Problems } from "@/components/sections/Problems";
import { SectionPlaceholder } from "@/components/sections/SectionPlaceholder";
import { homeSections } from "@/content/home";

// Built sections, keyed by id. Add each new section here as it is built.
const built: Record<string, () => React.ReactNode> = {
  hero: () => <Hero />,
  showcase: () => <Showcase />,
  trust: () => <TrustStrip />,
  problems: () => <Problems />,
};

export default function HomePage() {
  return (
    <>
      {homeSections
        .filter((s) => s.id !== "header")
        .map((s, i) => {
          const B = built[s.id];
          return B ? <B key={s.id} /> : <SectionPlaceholder key={s.id} id={s.id} index={i + 2} name={s.name} />;
        })}
      <div className="h-16" />
    </>
  );
}
