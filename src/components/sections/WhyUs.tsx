import { whyUs as c } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Why choose us: six reasons on navy. The monthly report section follows as the proof. */
export function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="py-[var(--section)]">
      <div className="container-site">
        <div className="on-dark glow-spot relative overflow-hidden rounded-xl bg-brand-deep px-6 py-12 text-brand-ink sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-accent/20 blur-[100px]" />
          <div className="relative">
            <div className="[&_.text-ink-3]:text-white/55">
              <SectionHeading id="why-title" strong={c.title} quiet={c.quiet} />
            </div>
            <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {c.reasons.map((r, i) => (
                <li key={r.name} data-anim="fade" style={{ ["--delay" as string]: `${(i % 3) * 90}ms` }} className="border-t border-white/15 pt-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-cyan">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-[20px] font-semibold leading-snug">{r.name}</h3>
                  <p className="mt-2 text-small text-white/70">{r.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
