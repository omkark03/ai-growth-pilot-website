import Link from "next/link";
import { services } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";

/** Mini drawing of a phone showing a site with a call button (website service). */
function PhoneSketch() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[9/16] w-44 rounded-[28px] border-[6px] border-ink bg-surface p-3 shadow-md sm:w-52">
      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-line" />
      <div className="h-20 rounded-md bg-bg-alt" />
      <div className="mt-3 space-y-1.5">
        <div className="h-2.5 w-4/5 rounded-xs bg-ink/85" />
        <div className="h-2.5 w-3/5 rounded-xs bg-ink/85" />
        <div className="h-1.5 w-full rounded-xs bg-line" />
        <div className="h-1.5 w-5/6 rounded-xs bg-line" />
      </div>
      <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2">
        <span className="grid h-9 place-items-center rounded-full bg-brand text-[11px] font-semibold text-brand-ink">Call now</span>
        <span className="grid h-9 place-items-center rounded-full border border-line text-[11px] font-semibold">Get a quote</span>
      </div>
    </div>
  );
}

export function Services() {
  const l = services.lead;
  return (
    <section id="services" aria-labelledby="services-title" className="py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="services-title" strong={services.title} quiet={services.quiet} intro={services.intro} />

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          {/* Lead service: websites */}
          <article id={l.id} className="panel grid gap-8 p-6 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-small text-ink-3">Where it all starts</p>
              <h3 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em]">{l.name}</h3>
              <p className="mt-3 text-lead text-ink-2">{l.line}</p>
              <ul className="mt-6 grid gap-2.5">
                {l.points.map((p) => (
                  <li key={p} className="flex gap-3 text-body">
                    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-brand" fill="none" aria-hidden>
                      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      <T>{p}</T>
                    </span>
                  </li>
                ))}
              </ul>
              <ButtonLink href={l.href} className="mt-8">
                {l.cta} <Arrow />
              </ButtonLink>
            </div>
            <PhoneSketch />
          </article>

          {/* Other services: editorial rows, whole row is the link */}
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {services.list.map((s) => (
              <li key={s.id}>
                <Link
                  href={s.href}
                  className="group flex items-center gap-4 px-6 py-5 transition-colors duration-150 hover:bg-bg focus-visible:bg-bg sm:px-8"
                >
                  <span className="flex-1">
                    <span className="block font-display text-h3 font-semibold">{s.name}</span>
                    <span className="mt-1 block text-small text-ink-2">{s.line}</span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink-2 transition-[transform,color,border-color] duration-150 group-hover:translate-x-1 group-hover:border-ink-3 group-hover:text-ink">
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
