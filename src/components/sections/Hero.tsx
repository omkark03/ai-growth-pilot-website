/* eslint-disable @next/next/no-img-element */
import { hero } from "@/content/home";
import { routes, extProps } from "@/content/links";
import { T } from "@/components/ui/T";
import { GrowthCheck } from "./GrowthCheck";

/** Hero: centred headline + big growth-check card over the 3D eagle. Navbar unchanged. */
export function Hero() {
  return (
    <section id="hero" className="pt-3">
      <div className="container-wide">
        <div className="on-dark glow-spot relative isolate overflow-hidden rounded-xl bg-brand-deep text-white">
          {/* Soft blue/cyan light + the logo eagle, low on the right */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_100%,rgb(0_153_255/0.35),transparent_70%),radial-gradient(40%_45%_at_80%_15%,rgb(0_240_255/0.14),transparent_70%)]" />
          <img
            src="/brand/mark-dark.svg"
            alt=""
            width={520}
            height={392}
            fetchPriority="high"
            className="pointer-events-none absolute -z-10 right-[-6%] bottom-[4%] w-[62%] max-w-[520px] opacity-30 sm:right-[2%] sm:w-[40%] sm:opacity-60 lg:right-[6%] lg:top-[48%] lg:bottom-auto lg:w-[30%] lg:opacity-90"
          />
          {/* Keeps the centre readable over the eagle */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_45%,rgb(6_20_35/0.85),rgb(6_20_35/0.35)_70%,transparent)]" />

          <div className="pointer-events-none flex min-h-[max(600px,calc(100svh-84px))] flex-col items-center justify-center px-5 py-16 text-center sm:px-10 lg:py-24">
            <h1 className="font-display text-[clamp(2.5rem,6.4vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <span className="block">
                {hero.title}
                {/* Eagle tile with a tiny "missed call to booked" card */}
                <span aria-hidden className="relative ml-[0.25em] inline-grid size-[0.95em] translate-y-[0.08em] place-items-center rounded-[0.24em] bg-accent align-baseline shadow-[0_0_40px_rgb(0_153_255/0.6)]">
                  <img src="/brand/mark-on-blue.svg" alt="" width={48} height={36} className="w-[76%]" />
                  <span className="absolute left-[85%] top-[-38%] hidden whitespace-nowrap rounded-md bg-white px-2.5 py-1.5 text-left font-sans text-[12px] font-medium leading-tight tracking-normal text-ink shadow-lg sm:block">
                    <span className="block text-ink-3">{hero.badge.from}</span>
                    <span className="flex items-center gap-1.5">
                      <i className="size-1.5 rounded-full bg-success" />
                      {hero.badge.to}
                    </span>
                  </span>
                </span>
              </span>
              <span className="block">
                <T>{hero.titleEnd}</T>
              </span>
            </h1>
            <p className="mt-6 max-w-[40rem] text-lead text-white/80">{hero.sub}</p>
            <div className="pointer-events-auto mt-10 flex w-full justify-center">
              <GrowthCheck />
            </div>
            <p className="pointer-events-auto mt-5 text-small text-white/70">
              {hero.call.lead}{" "}
              <a href={routes.book} {...extProps(routes.book)} className="font-semibold text-white underline decoration-cyan/60 decoration-2 underline-offset-4 hover:decoration-cyan">
                {hero.call.label}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
