import Link from "next/link";
import { ArrowCounterClockwise } from "@phosphor-icons/react/dist/ssr";
import { journeyPage as c, stages, stageServices } from "@/content/services/journey";
import { serviceHref, type Service } from "@/content/services";
import { T } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { JourneyNav } from "./JourneyNav";

const num = (n: number) => String(n).padStart(2, "0");

/**
 * Services as one journey: 5 stages down a line that fills as you scroll,
 * service cards zigzag left/right (one column with the line on the left on mobile).
 */
export function ServiceJourney() {
  let count = 0; // running index across stages, keeps the zigzag going
  return (
    <div className="relative mt-12 sm:mt-14">
      <JourneyNav label={c.mapLabel} stages={stages.map(({ id, name }) => ({ id, name }))} />

      <div id="journey-track" className="relative mt-14 sm:mt-20">
        <div aria-hidden className="absolute inset-y-0 left-[15px] w-[2px] rounded-full bg-line lg:left-1/2 lg:-translate-x-1/2">
          <div id="journey-fill" className="absolute inset-x-0 top-0 rounded-full bg-[image:linear-gradient(180deg,#0099ff,#00b8e6)]" style={{ height: "calc(var(--p, 0) * 100%)" }}>
            <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_0_4px_rgba(0,184,230,0.22),0_0_18px_#00e5ff]" />
          </div>
        </div>

        {stages.map((stage, si) => (
          <section key={stage.id} id={`stage-${stage.id}`} aria-labelledby={`stage-${stage.id}-title`} className="relative pb-16 sm:pb-24 [scroll-margin-top:190px]">
            <Reveal className="relative pl-12 lg:mx-auto lg:max-w-xl lg:bg-bg lg:py-4 lg:pl-0 lg:text-center">
              <span className="absolute left-0 top-0 grid size-8 place-items-center rounded-full border-2 border-accent bg-surface font-mono text-[11px] font-semibold text-accent-text lg:static lg:mx-auto lg:mb-5 lg:size-11 lg:text-[13px]">
                {num(si + 1)}
              </span>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
                {c.stageLabel} {num(si + 1)} of {num(stages.length)}
              </p>
              <h2 id={`stage-${stage.id}-title`} className="mt-2 font-display text-h2 font-semibold">
                {stage.name}
              </h2>
              <p className="mt-3 text-lead text-ink-2">{stage.why}</p>
            </Reveal>

            <ol className="mt-10 grid gap-5 sm:mt-14 lg:gap-0">
              {stageServices(stage).map((s, j) => {
                const right = count++ % 2 === 1;
                return (
                  <li key={s.slug} className={`relative pl-12 lg:pointer-events-none lg:grid lg:grid-cols-2 lg:pl-0 ${j > 0 ? "lg:-mt-14" : ""}`}>
                    <span aria-hidden className="absolute left-[10px] top-[34px] size-3 rounded-full border-2 border-accent bg-surface lg:left-1/2 lg:-translate-x-1/2" />
                    <span aria-hidden className={`absolute top-[39px] hidden h-px w-12 bg-line lg:block ${right ? "left-1/2" : "right-1/2"}`} />
                    <Reveal className={`lg:pointer-events-auto ${right ? "lg:col-start-2 lg:pl-12" : "lg:col-start-1 lg:pr-12"}`}>
                      <ServiceCard s={s} label={`${num(si + 1)}.${j + 1}`} />
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}

        <Reveal className="relative pb-2 pl-12 lg:mx-auto lg:max-w-lg lg:bg-bg lg:pt-4 lg:pl-0 lg:text-center">
          <span className="absolute left-0 top-0 grid size-8 place-items-center rounded-full bg-brand text-cyan lg:static lg:mx-auto lg:mb-5 lg:size-11">
            <ArrowCounterClockwise className="size-4 lg:size-5" aria-hidden />
          </span>
          <h2 className="font-display text-h3 font-semibold">
            <T>{c.loop.title}</T>
          </h2>
          <p className="mt-2 text-body text-ink-2">{c.loop.body}</p>
          <a href={`#stage-${stages[0].id}`} className="mt-4 inline-flex items-center gap-2 text-small font-semibold text-accent-text hover:underline">
            ↑ {c.loop.back}
          </a>
        </Reveal>
      </div>
    </div>
  );
}

function ServiceCard({ s, label }: { s: Service; label: string }) {
  return (
    <article className="glow-card group relative rounded-xl border border-line bg-surface p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_18px_40px_-20px_rgba(10,26,44,0.25)] sm:p-7">
      <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3">{label}</p>
      <h3 className="mt-2 font-display text-h3 font-semibold">
        <Link href={serviceHref(s.slug)} className="after:absolute after:inset-0 after:rounded-xl">
          {s.name}
        </Link>
      </h3>
      <p className="mt-2 text-body text-ink-2">{s.line}</p>
      <p className="mt-5 text-tiny font-semibold text-ink-3">{c.youGet}</p>
      <ul className="mt-2 grid gap-1.5">
        {s.includes.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2.5 text-small text-ink-2">
            <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-signal" />
            <T>{item}</T>
          </li>
        ))}
      </ul>
      <span className="mt-6 inline-flex items-center gap-2 text-small font-semibold text-accent-text">
        {c.details} <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}
