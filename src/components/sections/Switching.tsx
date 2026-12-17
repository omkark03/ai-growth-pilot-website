import { switching as c } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/T";
import { BeforeAfter } from "./BeforeAfter";

export function Switching() {
  return (
    <section id="switching" aria-labelledby="switching-title" className="py-[var(--section)]">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <SectionHeading id="switching-title" strong={c.title} quiet={c.quiet} intro={c.intro} />

          {/* What every new website comes with */}
          <div className="lg:pt-2">
            <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.025em]">
              <T>{c.included.title}</T> <span className="text-ink-3">{c.included.quiet}</span>
            </h3>
            <p className="mt-3 max-w-xl text-body text-ink-2">{c.included.intro}</p>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {c.included.items.map((it) => (
                <li key={it} className="flex gap-3 border-b border-line py-3 text-body">
                  <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-accent-text" fill="none" aria-hidden>
                    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <T>{it}</T>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <BeforeAfter before={c.before} after={c.after} />
          <Reveal>
            <div className="paper rounded-lg border border-line p-7 shadow-md">
              <p className="font-display text-h3 font-semibold">{c.checklistTitle}</p>
              <ul className="mt-5 grid gap-3.5">
                {c.checklist.map((item, i) => (
                  <li key={item} className="tick-in flex items-center gap-3 border-b border-dashed border-line pb-3.5 text-body last:border-0 last:pb-0" style={{ ["--d" as string]: `${300 + i * 180}ms` }}>
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-brand">
                      <svg viewBox="0 0 16 16" className="size-3.5 text-brand" fill="none" aria-hidden>
                        <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
