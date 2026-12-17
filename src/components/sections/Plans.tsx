import { plans } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { T } from "@/components/ui/T";

export function Plans() {
  return (
    <section id="plans" aria-labelledby="plans-title" className="py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="plans-title" strong={plans.title} quiet={plans.quiet} />
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {plans.items.map((p) => (
            <li key={p.name} className={`glow-card flex flex-col rounded-lg border p-6 sm:p-8 ${p.featured ? "border-brand bg-surface shadow-md" : "border-line bg-surface"}`}>
              {p.featured && <p className="mb-3 text-small font-medium text-brand">Most clients start here</p>}
              <h3 className="font-display text-[26px] font-semibold tracking-[-0.025em]">{p.name}</h3>
              <p className="mt-2 text-body text-ink-2">{p.for}</p>
              <ul className="mt-6 grid gap-2.5 border-t border-line pt-6">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-body">
                    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-brand" fill="none" aria-hidden>
                      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      <T>{pt}</T>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-display text-h3 font-semibold">
                <T>{p.price}</T>
              </p>
              <ButtonLink href="/contact" variant={p.featured ? "primary" : "secondary"} className="mt-5 w-full">
                {p.cta}
              </ButtonLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-small text-ink-3">Prices in CAD. Every plan starts with a free call so we only quote what you need.</p>
      </div>
    </section>
  );
}
