import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";
import { GrowthCheck } from "./GrowthCheck";

export function Hero() {
  const [l1, l2, l3] = hero.lines;
  return (
    <section id="hero" className="pb-10 pt-6 sm:pt-10">
      <div className="container-site grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:gap-5">
        {/* Intro panel */}
        <div className="panel flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-16 lg:min-h-[600px]">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-bg-alt px-3.5 py-1.5 text-[13px] font-medium">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-40 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-brand" />
            </span>
            <T>{hero.badge}</T>
          </p>

          <h1 className="mt-7 font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            <span className="block">{l1}</span>
            <span className="block text-brand">{l2}</span>
            <span className="block text-ink-2/45">{l3}</span>
          </h1>

          <p className="mt-7 max-w-[36rem] text-[17px] leading-relaxed text-ink-2">{hero.sub}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={hero.ctas.primary.href}>
              {hero.ctas.primary.label} <Arrow />
            </ButtonLink>
            <ButtonLink href={hero.ctas.secondary.href} variant="secondary">
              {hero.ctas.secondary.label}
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2 text-[13px] text-ink-2">
            {hero.points.map((p) => (
              <li key={p} className="rounded-full border border-line px-3 py-1.5">
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Tool panel */}
        <GrowthCheck />
      </div>
    </section>
  );
}
