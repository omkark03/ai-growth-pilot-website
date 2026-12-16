import { trust } from "@/content/home";
import { T } from "@/components/ui/T";

/**
 * Trust strip. Use logos OR numbers once real ones exist;
 * both are shown for now so Amit's team can pick.
 */
export function TrustStrip() {
  return (
    <section id="trust" aria-label="Clients and numbers" className="border-y border-line bg-surface">
      <div className="container-site grid gap-8 py-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14">
        <div>
          <p className="text-sm text-ink-2">
            <T>{trust.label}</T>
          </p>
          <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {trust.logos.map((l, i) => (
              <li
                key={i}
                className="grid h-12 place-items-center rounded-field border border-dashed border-line text-[11px] text-ink-2"
              >
                <T>{l}</T>
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-line">
          {trust.stats.map((s) => (
            <div key={s.label} className="px-5 first:pl-0 last:pr-0 sm:px-8">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl tabular-nums sm:text-4xl">
                <T>{s.value}</T>
              </dd>
              <dd className="mt-1 text-[13px] leading-snug text-ink-2">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
