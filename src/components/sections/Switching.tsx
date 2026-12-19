import { switching as c } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/T";
import { BeforeAfter } from "./BeforeAfter";

export function Switching() {
  return (
    <section id="switching" aria-labelledby="switching-title" className="py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="switching-title" strong={c.title} quiet={c.quiet} />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <BeforeAfter before={c.before} after={c.after} />
          <Reveal>
            <div className="paper rounded-lg border border-line p-7 shadow-md">
              <h3 className="font-display text-h3 font-semibold">{c.included.title}</h3>
              <ul className="mt-5 grid gap-3.5">
                {c.included.items.map((item, i) => (
                  <li key={item} className="tick-in flex items-center gap-3 border-b border-dashed border-line pb-3.5 text-body last:border-0 last:pb-0" style={{ ["--d" as string]: `${300 + i * 180}ms` }}>
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-brand">
                      <svg viewBox="0 0 16 16" className="size-3.5 text-brand" fill="none" aria-hidden>
                        <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <T>{item}</T>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          {/* Hint sits in its own row so the card centres on the slider, not slider + hint. */}
          <p className="-mt-6 text-center text-small text-ink-3 lg:-mt-10">{c.dragHint}</p>
        </div>
      </div>
    </section>
  );
}
