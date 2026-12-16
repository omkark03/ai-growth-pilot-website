import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { GrowthCheck } from "./GrowthCheck";

/** Splits the title so the accent phrase gets the underline mark. */
function Title() {
  const [before, after] = hero.title.split(hero.titleAccent);
  return (
    <h1 className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.04] tracking-[-0.025em]">
      {before}
      <span className="relative whitespace-nowrap">
        <span className="relative z-10">{hero.titleAccent}</span>
        <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-[0.18em] left-0 h-[0.26em] w-full text-accent">
          <path d="M2 9c60-6 140-8 296-3" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
        </svg>
      </span>
      {after}
    </h1>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] text-ink-2">
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            {hero.eyebrow}
          </p>
          <Title />
          <p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-ink-2 sm:text-lg">{hero.sub}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={hero.ctas.primary.href}>
              {hero.ctas.primary.label} <Arrow />
            </ButtonLink>
            <ButtonLink href={hero.ctas.secondary.href} variant="secondary">
              {hero.ctas.secondary.label}
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2">
            {hero.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" className="size-4 text-brand" fill="none" aria-hidden>
                  <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <GrowthCheck />
      </div>
    </section>
  );
}
