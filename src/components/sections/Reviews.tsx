import { reviews } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-surface py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="reviews-title" strong={reviews.title} />
        <p className="mt-3 text-small text-ink-3">
          <T>{reviews.quiet}</T>
        </p>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {reviews.items.map((r, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col justify-between rounded-lg border border-line bg-bg p-6 sm:p-8">
                <blockquote className="text-lead">
                  <span aria-hidden className="mb-3 block font-display text-[40px] leading-none text-ink-3">“</span>
                  <T>{r.quote}</T>
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-4 text-small">
                  <span className="block font-semibold">
                    <T>{r.name}</T>
                  </span>
                  <span className="text-ink-2">
                    <T>{r.biz}</T>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
