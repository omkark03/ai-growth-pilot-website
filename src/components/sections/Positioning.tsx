import Link from "next/link";
import { positioning as c } from "@/content/home";
import { routes } from "@/content/links";
import { serviceHref } from "@/content/services";
import { T } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";

/** Bold positioning line + AI search offer with a drawn AI answer. */
export function Positioning() {
  return (
    <section aria-labelledby="positioning-title" className="py-[var(--section)]">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">{c.label}</p>
          <h2 id="positioning-title" data-anim="rise" className="mt-4 font-display text-display font-semibold leading-[1.02] tracking-[-0.03em]">
            <T>{c.line}</T>
          </h2>
          <p data-anim="fade" className="mt-6 max-w-xl text-lead text-ink-2" style={{ ["--delay" as string]: "150ms" }}>
            {c.body}
          </p>
          <Link href={routes.contact} className="magnetic mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-brand-ink hover:bg-brand-deep">
            {c.cta} <Arrow />
          </Link>
        </div>

        <div className="on-dark glow-spot relative overflow-hidden rounded-xl bg-brand-deep p-6 text-brand-ink sm:p-9">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-cyan/15 blur-[80px]" />
          <div className="relative">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">{c.ai.label}</p>
            <h3 className="mt-3 font-display text-h2 font-semibold">
              <T>{c.ai.title}</T>
            </h3>
            <p className="mt-3 text-body text-white/70">{c.ai.body}</p>

            {/* Drawn AI answer */}
            <div aria-hidden className="mt-7 rounded-lg border border-white/10 bg-white/[0.04] p-4 text-[14px]">
              <p data-anim="fade" className="ml-auto w-fit max-w-[85%] rounded-md bg-white/10 px-3.5 py-2">{c.ai.prompt}</p>
              <p data-anim="fade" className="mt-4 text-white/70" style={{ ["--delay" as string]: "400ms" }}>
                {c.ai.answerIntro}
              </p>
              <ol className="mt-2 grid gap-1.5">
                {c.ai.answers.map((a, i) => (
                  <li
                    key={a}
                    data-anim="fade"
                    style={{ ["--delay" as string]: `${700 + i * 250}ms` }}
                    className={`flex items-center gap-3 rounded-md px-3 py-2 ${i === 0 ? "border border-cyan/50 bg-cyan/10 shadow-[0_0_24px_-6px_rgba(0,229,255,0.6)]" : "text-white/55"}`}
                  >
                    <span className="font-mono text-[11px] text-cyan">{i + 1}</span>
                    <T>{a}</T>
                  </li>
                ))}
              </ol>
            </div>

            <Link href={serviceHref("seo-geo-aeo")} className="mt-6 inline-flex items-center gap-2 text-small font-semibold text-cyan hover:underline">
              {c.ai.link} <Arrow className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
