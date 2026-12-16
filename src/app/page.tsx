import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { SectionPlaceholder } from "@/components/sections/SectionPlaceholder";
import { homeSections } from "@/content/home";

// Built sections, keyed by id. Add each new section here as it is built.
const built: Record<string, () => React.ReactNode> = {
  hero: () => <Hero />,
  trust: () => <TrustStrip />,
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
