import { industries as c } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Industries we serve: numbered list, cyan glow on hover. */
export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="industries-title" strong={c.title} quiet={c.quiet} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((it, i) => (
            <li key={it.name} data-anim="fade" style={{ ["--delay" as string]: `${(i % 4) * 70}ms` }} className="glow-card bg-surface p-6 sm:p-7">
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent-text">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 font-display text-[19px] font-semibold leading-snug">{it.name}</h3>
              <p className="mt-2 text-small text-ink-2">{it.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
