import { faq } from "@/content/home";
import { T } from "@/components/ui/T";

/** Native <details> accordion: keyboard and screen reader friendly with no JS. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-[var(--section)]">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 id="faq-title" className="font-display text-h2 font-semibold">
          <span className="block"><T>{faq.title}</T></span>
          <span className="block text-ink-3">{faq.quiet}</span>
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {faq.items.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[19px] font-semibold tracking-[-0.015em] transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="relative grid size-8 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-ink-3">
                  <span className="absolute h-px w-3 bg-current" />
                  <span className="absolute h-3 w-px bg-current transition-transform duration-200 group-open:rotate-90 group-open:scale-0" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-body text-ink-2">
                <T>{f.a}</T>
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
