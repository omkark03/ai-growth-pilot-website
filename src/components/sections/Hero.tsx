import { hero } from "@/content/home";
import { routes, extProps } from "@/content/links";
import { T } from "@/components/ui/T";
import { Stars } from "@/components/ui/Stars";
import { PhoneIncoming } from "@phosphor-icons/react/dist/ssr";
import { GrowthCheck } from "./GrowthCheck";
import { HeroScene } from "@/components/hero3d/HeroScene";

/** Floating UI cards next to the eagle. Decorative: the same story is told in text below. */
function HeroCards({ compact = false }: { compact?: boolean }) {
  const { missed, review, score } = hero.cards;
  const card = `pop-in ${compact ? "w-[13.5rem] p-3 text-[13px]" : "w-[17.5rem] p-4"} rounded-lg bg-surface/95 text-ink shadow-lg backdrop-blur`;
  return (
    <div aria-hidden className="pointer-events-none flex flex-col items-end gap-3">
      <div className={card} style={{ ["--d" as string]: "500ms" }}>
        <p className="flex items-center gap-2 text-tiny text-ink-2">
          <span className="grid size-6 place-items-center rounded-full bg-tint text-brand"><PhoneIncoming className="size-3.5" weight="bold" /></span>
          {missed.title}
        </p>
        <ul className="mt-3 grid gap-2 text-small">
          {missed.steps.map((s) => (
            <li key={s} className="flex items-center gap-2.5">
              <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-success" fill="none">
                <circle cx="8" cy="8" r="7" fill="currentColor" />
                <path d="M4.8 8.3l2.1 2.1 4.3-4.6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {s}
            </li>
          ))}
        </ul>
      </div>
      {!compact && (
      <div className={`${card} mr-10`} style={{ ["--d" as string]: "900ms" }}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-small font-semibold">
            <span className="grid size-7 place-items-center rounded-full bg-[#5e6ad2] text-[12px] font-semibold text-white">S</span>
            <T>{review.name}</T>
          </span>
          <span className="text-tiny text-ink-3">{review.when}</span>
        </div>
        <Stars className="mt-2 size-3.5" />
        <p className="mt-1.5 text-small text-ink-2">
          <T>{review.text}</T>
        </p>
      </div>
      )}
      {!compact && (
      <div className={`${card} flex w-auto items-center gap-4 px-5`} style={{ ["--d" as string]: "1300ms" }}>
        <span className="text-small text-ink-2">{score.label}</span>
        <span className="font-display text-[28px] font-semibold tabular-nums">
          <span className="text-ink-3 line-through decoration-1">{score.from}</span>
          <span className="mx-1.5 text-ink-3">→</span>
          <span className="text-success">{score.to}</span>
        </span>
      </div>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="pt-3">
      <div className="container-wide">
        <div className="on-dark glow-spot relative overflow-hidden rounded-xl bg-brand-deep text-white">
          {/* Soft blue/cyan light behind the eagle */}
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_40%,rgb(0_153_255/0.28),transparent_70%),radial-gradient(40%_50%_at_85%_20%,rgb(0_240_255/0.14),transparent_70%)]" />
          {/* 3D eagle: whole card on desktop, top block on mobile */}
          <div className="relative h-[52svh] max-h-[460px] lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
            <HeroScene label={hero.scene} />
            {/* Fade so white text stays readable on the left */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,var(--brand-deep)_0%,rgb(6_20_35/0.75)_34%,transparent_60%)] lg:block" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-deep to-transparent lg:hidden" />
            <div className="absolute bottom-4 left-4 lg:hidden">
              <HeroCards compact />
            </div>
          </div>

          {/* Fills the screen below the header (and a little past it) so there is no gap under the photo */}
          <div className="pointer-events-none relative grid lg:min-h-[max(640px,calc(100svh-84px))] lg:grid-cols-[1.55fr_1fr]">
            <div className="pointer-events-auto flex flex-col justify-center px-6 pb-10 pt-2 sm:px-12 lg:py-20 lg:pl-16">
              <h1 className="font-display text-h1">
                <span className="block font-light">{hero.lineLight}</span>
                <span className="block font-semibold"><T>{hero.lineBold}</T></span>
              </h1>
              <p className="mt-6 max-w-[34rem] text-lead text-white/80">{hero.sub}</p>
              <div className="mt-9">
                <GrowthCheck />
              </div>
              <p className="mt-6 text-small text-white/75">
                {hero.call.lead}{" "}
                <a href={routes.book} {...extProps(routes.book)} className="font-semibold text-white underline decoration-cyan/60 decoration-2 underline-offset-4 hover:decoration-cyan">
                  {hero.call.label}
                </a>
              </p>
            </div>
            <div className="hidden items-end justify-end p-10 lg:flex">
              <HeroCards />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
