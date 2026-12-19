import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { features } from "@/content/features";
import { hackathon as c } from "@/content/hackathon";
import { routes } from "@/content/links";
import { T, plain } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = features.pages.hackathon ? { title: plain(c.meta.title), description: plain(c.meta.description) } : { robots: { index: false } };

const mono = "font-mono text-[11px] uppercase tracking-[0.14em]";
const h2 = "font-display text-h2 font-semibold";

/** Hackathon landing page. All text in content/hackathon.ts (dummy until the real details arrive). */
export default function HackathonPage() {
  if (!features.pages.hackathon) notFound(); // switched off for launch (content/features.ts)
  return (
    <div className="pb-[var(--section)]">
      {/* Hero */}
      <section className="container-site pt-3">
        <div className="on-dark glow-spot relative overflow-hidden rounded-xl bg-brand-deep px-6 py-14 text-brand-ink sm:px-12 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[30rem] rounded-full bg-accent/25 blur-[110px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/4 size-[22rem] rounded-full bg-cyan/15 blur-[100px]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
          <div className="relative max-w-3xl">
            <p className={`${mono} text-cyan`}>
              <T>{c.label}</T>
            </p>
            <h1 data-anim="rise" className="mt-4 font-display text-display font-semibold leading-[1.02] tracking-[-0.03em]">
              <T>{c.title}</T>
            </h1>
            <p className="mt-6 max-w-2xl text-lead text-white/75">
              <T>{c.intro}</T>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={routes.contact} className="cta-glow inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-white">
                <T>{c.register}</T> <Arrow />
              </a>
              <a href="#faq" className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 font-semibold hover:border-white/60">
                <T>{c.rules}</T>
              </a>
            </div>
          </div>
          <dl className="relative mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.label} className="bg-brand-deep/90 px-5 py-5">
                <dt className={`${mono} text-white/55`}>{f.label}</dt>
                <dd className="mt-2 font-display text-[20px] font-semibold">
                  <T>{f.value}</T>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About + tracks */}
      <section className="container-site grid gap-12 pt-[var(--section)] lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 data-anim="rise" className={h2}>
            <T>{c.about.title}</T>
          </h2>
          <p className="mt-4 text-lead text-ink-2">
            <T>{c.about.body}</T>
          </p>
        </div>
        <div>
          <h2 data-anim="rise" className={h2}>
            <T>{c.tracks.title}</T>
          </h2>
          <ol className="mt-6 grid gap-4">
            {c.tracks.items.map((t, i) => (
              <li key={i} className="glow-card grid grid-cols-[3rem_1fr] rounded-xl border border-line bg-surface p-6">
                <span className="font-mono text-[13px] font-semibold text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-[19px] font-semibold">
                    <T>{t.name}</T>
                  </span>
                  <span className="mt-1 block text-small text-ink-2">
                    <T>{t.body}</T>
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prizes */}
      <section className="container-site pt-[var(--section)]">
        <h2 data-anim="rise" className={h2}>
          <T>{c.prizes.title}</T>
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {c.prizes.items.map((p, i) => (
            <li key={i} className={`glow-card rounded-xl border p-7 ${i === 0 ? "on-dark border-brand bg-brand-deep text-brand-ink" : "border-line bg-surface"}`}>
              <p className={`${mono} ${i === 0 ? "text-cyan" : "text-ink-3"}`}>
                <T>{p.place}</T>
              </p>
              <p data-count className="mt-4 font-display text-[44px] font-semibold leading-none tracking-[-0.03em]">
                <T>{p.prize}</T>
              </p>
              <p className={`mt-3 text-small ${i === 0 ? "text-white/70" : "text-ink-2"}`}>
                <T>{p.extra}</T>
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Schedule + judges */}
      <section className="container-site grid gap-12 pt-[var(--section)] lg:grid-cols-2">
        <div>
          <h2 data-anim="rise" className={h2}>
            <T>{c.schedule.title}</T>
          </h2>
          <ol className="relative mt-8 grid gap-6 border-l-2 border-line pl-7">
            {c.schedule.items.map((s, i) => (
              <li key={i} className="relative">
                <span aria-hidden className="absolute -left-[35px] top-1.5 size-3 rounded-full border-2 border-accent bg-surface" />
                <p className={`${mono} text-accent-text`}>
                  <T>{s.when}</T>
                </p>
                <p className="mt-1 font-semibold">
                  <T>{s.what}</T>
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 data-anim="rise" className={h2}>
            <T>{c.judges.title}</T>
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.judges.items.map((j, i) => (
              <li key={i} className="glow-card flex items-center gap-4 rounded-xl border border-line bg-surface p-5">
                <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-brand font-semibold text-brand-ink">
                  <T>{j.initials}</T>
                </span>
                <span>
                  <span className="block font-semibold">
                    <T>{j.name}</T>
                  </span>
                  <span className="block text-small text-ink-2">
                    <T>{j.role}</T>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="anchor container-site grid gap-10 pt-[var(--section)] lg:grid-cols-[1fr_1.6fr]">
        <h2 data-anim="rise" className={h2}>
          <T>{c.faq.title}</T>
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {c.faq.items.map((f, i) => (
            <details key={i} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[18px] font-semibold hover:text-accent-text [&::-webkit-details-marker]:hidden">
                <T>{f.q}</T>
                <span aria-hidden className="text-ink-3 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-body text-ink-2">
                <T>{f.a}</T>
              </p>
            </details>
          ))}
        </div>
      </section>

      <div className="container-site pt-[var(--section)]">
        <CtaBand text={{ ...c.cta, label: plain(c.cta.label), body: plain(c.cta.body), primary: plain(c.cta.primary), secondary: plain(c.cta.secondary) }} primaryHref={routes.contact} secondaryHref={routes.contact} />
      </div>
    </div>
  );
}
