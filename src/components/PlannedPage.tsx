import { pages } from "@/content/structure";
import { SectionPlaceholder } from "@/components/sections/SectionPlaceholder";

export function PlannedPage({ slug }: { slug: keyof typeof pages }) {
  const p = pages[slug];
  return (
    <>
      <div className="container-site pb-6 pt-14">
        <p className="text-sm text-ink-2">Page structure</p>
        <h1 className="mt-2 font-display text-5xl font-semibold tracking-[-0.03em]">{p.title}</h1>
        <p className="mt-3 max-w-2xl text-ink-2">{p.intro}</p>
      </div>
      {p.sections.map((s, i) => (
        <SectionPlaceholder key={s.id} id={s.id} index={i + 1} name={s.name} />
      ))}
      <div className="h-16" />
    </>
  );
}
