import Link from "next/link";
import { journey as c } from "@/content/home";
import { stages, stageServices, stageHref } from "@/content/services/journey";
import { serviceHref } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/Arrow";
import { JourneyFill } from "./JourneyFill";

const num = (n: number) => String(n).padStart(2, "0");

/**
 * Small, sideways version of the services page journey: 5 stages on one line that fills as
 * the section scrolls by (stages light up as the line reaches them). Vertical on mobile.
 */
export function Journey() {
  const steps = stages.length + 1; // the 5 stages + the "booked" end point
  return (
    <section id="how-it-works" aria-labelledby="journey-title" className="bg-surface py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="journey-title" strong={c.title} quiet={c.quiet} intro={c.intro} />

        <JourneyFill className="relative mt-12 lg:mt-16">
          {/* The line: left edge on mobile, across the top on desktop */}
          <div aria-hidden className="absolute bottom-6 left-[15px] top-4 w-[2px] rounded-full bg-line lg:inset-x-[calc(100%/12)] lg:bottom-auto lg:top-[15px] lg:h-[2px] lg:w-auto">
            <div className="jf-line absolute rounded-full bg-[image:linear-gradient(90deg,#0099ff,#00b8e6)]" />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-6 lg:gap-0">
            {stages.map((stage, i) => (
              <li key={stage.id} data-at={i / (steps - 1)} className="jf-step relative pl-12 lg:px-3 lg:text-center">
                <span className="jf-dot absolute left-0 top-0 grid size-8 place-items-center rounded-full border-2 bg-surface font-mono text-[11px] font-semibold lg:static lg:mx-auto">
                  {num(i + 1)}
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3 lg:mt-5">
                  {c.stageLabel} {num(i + 1)}
                </p>
                <h3 className="mt-1 font-display text-[19px] font-semibold leading-snug tracking-[-0.015em]">
                  <Link href={stageHref(stage.id)} className="hover:text-accent-text">
                    {stage.name}
                  </Link>
                </h3>
                <ul className="mt-2 grid gap-0.5 text-small text-ink-2">
                  {stageServices(stage).map((s) => (
                    <li key={s.slug}>
                      <Link href={serviceHref(s.slug)} className="hover:text-ink hover:underline">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li data-at={1} className="jf-step relative pl-12 lg:px-3 lg:text-center">
              <span className="jf-dot jf-end absolute left-0 top-0 grid size-8 place-items-center rounded-full border-2 bg-surface lg:static lg:mx-auto">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
                  <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3 lg:mt-5">{c.end.label}</p>
              <h3 className="mt-1 font-display text-[19px] font-semibold leading-snug tracking-[-0.015em]">{c.end.title}</h3>
              <p className="mt-2 text-small text-ink-2">{c.end.body}</p>
            </li>
          </ol>
        </JourneyFill>

        <div className="mt-12 lg:text-center">
          <Link href={c.cta.href} className="cta-glow inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-brand-ink hover:bg-brand-deep">
            {c.cta.label} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
