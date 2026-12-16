import { meet } from "@/content/home";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";

export function Meet() {
  return (
    <section id="meet" aria-labelledby="meet-title" className="py-[var(--section)]">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <PhotoFrame src="/images/amit-workspace.jpg" alt="Amit Parmar working at his desk in Toronto" ratio="3/2" />
        <div>
          <h2 id="meet-title" className="font-display text-h2 font-semibold">
            <span className="block">{meet.title}</span>
            <span className="block text-ink-3">{meet.quiet}</span>
          </h2>
          <p className="mt-6 text-lead text-ink-2">
            <T>{meet.body}</T>
          </p>
          <p className="mt-6 text-small">
            <span className="block font-semibold">{meet.name}</span>
            <span className="text-ink-2">{meet.role}</span>
          </p>
          <ButtonLink href={meet.cta.href} variant="secondary" className="mt-8">
            {meet.cta.label} <Arrow />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
