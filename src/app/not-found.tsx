import Link from "next/link";
import { site } from "@/content/site";
import { routes } from "@/content/links";
import { T } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";

export const metadata = { title: "Page not found | AI Growth Pilot", robots: { index: false } };

/** 404: shown for any unknown URL (static build writes it as 404.html). */
export default function NotFound() {
  const c = site.notFound;
  return (
    <section className="container-site pt-3">
      <div className="on-dark glow-spot relative overflow-hidden rounded-xl bg-brand-deep px-6 py-16 text-brand-ink sm:px-12 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[26rem] rounded-full bg-accent/25 blur-[100px]" />
        <p aria-hidden className="pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[clamp(140px,26vw,360px)] font-bold leading-none tracking-[-0.06em] text-white/[0.06]">
          {c.code}
        </p>
        <div className="relative max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">Error {c.code}</p>
          <h1 data-anim="rise" className="mt-4 font-display text-h1 font-semibold">
            <T>{c.title}</T>
          </h1>
          <p className="mt-5 text-lead text-white/75">{c.body}</p>
          <Link href={routes.home} className="magnetic mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-white">
            {c.home} <Arrow />
          </Link>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {c.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex items-center gap-2 font-semibold text-white/80 hover:text-cyan">
                  {l.label} <Arrow className="size-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
