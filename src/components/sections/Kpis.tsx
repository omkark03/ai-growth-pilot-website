import { kpis } from "@/content/home";
import { T } from "@/components/ui/T";

/** Numbers strip under the hero. Values count up when they scroll in (data-count). */
export function Kpis() {
  return (
    <section aria-label="AI Growth Pilot in numbers" className="container-site pt-10 sm:pt-14">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:mx-auto lg:max-w-4xl">
        {kpis.map((k) => (
          <div key={k.label} className="glow-card flex flex-col-reverse gap-1 bg-surface px-6 py-7 sm:px-10">
            <dt className="text-small text-ink-2">
              <T>{k.label}</T>
            </dt>
            <dd data-count className="font-display text-[clamp(36px,4.4vw,56px)] font-semibold leading-none tracking-[-0.03em] tabular-nums">
              <T>{k.value}</T>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
