import { trust } from "@/content/home";
import { T } from "@/components/ui/T";

/**
 * Trust strip. Use logos OR numbers once real ones exist;
 * both are shown for now so Amit's team can pick.
 */
export function TrustStrip() {
  return (
    <section id="trust" aria-label="Clients and numbers" className="py-12 sm:py-16">
      <div className="container-site">
        <p className="text-center text-sm text-ink-2">
          <T>{trust.label}</T>
        </p>
        <ul className="mx-auto mt-6 grid max-w-4xl grid-cols-3 gap-3 sm:grid-cols-6">
          {trust.logos.map((l, i) => (
            <li key={i} className="grid h-12 place-items-center rounded-full border border-dashed border-line text-[11px] text-ink-2">
              <T>{l}</T>
            </li>
          ))}
        </ul>

        <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-3 gap-3">
          {trust.stats.map((s) => (
            <div key={s.label} className="panel px-4 py-6 text-center sm:py-8">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-[-0.03em] tabular-nums sm:text-5xl">
                <T>{s.value}</T>
              </dd>
              <dd className="mt-2 text-[13px] leading-snug text-ink-2">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
