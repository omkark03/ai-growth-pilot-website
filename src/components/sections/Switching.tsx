import { switching } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";

export function Switching() {
  return (
    <section id="switching" aria-labelledby="switching-title" className="py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="switching-title" strong={switching.title} quiet={switching.quiet} />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* connecting line on desktop */}
          <span aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-line md:block" />
          {switching.steps.map((s) => (
            <li key={s.name} className="relative">
              <span aria-hidden className="relative z-10 block size-6 rounded-full border-2 border-brand bg-bg" />
              <h3 className="mt-5 font-display text-h3 font-semibold">{s.name}</h3>
              <p className="mt-2 max-w-sm text-body text-ink-2">
                <T>{s.body}</T>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
