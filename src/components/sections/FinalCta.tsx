import { finalCta } from "@/content/home";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";

export function FinalCta() {
  return (
    <section id="cta" aria-labelledby="cta-title" className="pb-[var(--section)]">
      <div className="container-site">
        <div className="rounded-xl bg-brand-deep px-6 py-16 text-center text-brand-ink sm:px-12 sm:py-24">
          <h2 id="cta-title" className="mx-auto max-w-3xl font-display text-h2 font-semibold">
            <span className="block">{finalCta.title}</span>
            <span className="block opacity-55">{finalCta.quiet}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lead opacity-80">{finalCta.body}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href={finalCta.primary.href} variant="inverse" size="lg">
              {finalCta.primary.label} <Arrow />
            </ButtonLink>
            <a href="#check" className="text-[15px] font-semibold underline decoration-brand-ink/30 decoration-2 underline-offset-4 hover:decoration-brand-ink">
              {finalCta.secondary.label}
            </a>
          </div>
          <p className="mt-8 text-small opacity-70">
            Or call <T>{site.phone}</T>
          </p>
        </div>
      </div>
    </section>
  );
}
