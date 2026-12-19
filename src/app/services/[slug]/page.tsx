import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService, serviceHref } from "@/content/services";
import { stageOf, stageHref, stageServices } from "@/content/services/journey";
import { routes, extProps } from "@/content/links";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";
import { ReelLink } from "@/components/ReelLink";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: `${s.name} | AI Growth Pilot`, description: s.line } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const stage = stageOf(s.slug);
  const related = stage ? stageServices(stage).filter((r) => r.slug !== s.slug) : [];

  return (
    <article className="container-site py-16 sm:py-24">
      <nav aria-label="Breadcrumb" className="text-small text-ink-3">
        <Link href={routes.services} className="hover:text-ink">
          Services
        </Link>
        <span aria-hidden> / </span>
        {stage && (
          <Link href={stageHref(stage.id)} className="hover:text-ink">
            {stage.name}
          </Link>
        )}
      </nav>

      <header className="mt-6 grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="font-display text-h1 font-semibold">{s.name}</h1>
          <p className="mt-5 max-w-2xl text-lead text-ink-2">{s.line}</p>
          <ButtonLink href={routes.book} {...extProps(routes.book)} size="lg" className="mt-9">
            Book a free call <Arrow />
          </ButtonLink>
        </div>
        <ReelLink reel={s.reel} variant="card" />
      </header>

      <section aria-labelledby="what" className="mt-20 grid gap-10 border-t border-line pt-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 id="what" className="font-display text-h2 font-semibold">
            What it is
          </h2>
          <p className="mt-4 text-lead text-ink-2">
            <T>{s.intro}</T>
          </p>
          <p className="mt-6 text-body text-ink-2">
            <T>{s.forWho}</T>
          </p>
        </div>
        <div>
          <h2 className="font-display text-h3 font-semibold">What you get</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {s.includes.map((i) => (
              <li key={i} className="flex items-center gap-3 py-3.5 text-body">
                <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-brand" fill="none" aria-hidden>
                  <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <T>{i}</T>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ai-edge" className="mt-20 rounded-xl bg-brand px-6 py-10 text-brand-ink sm:px-10 sm:py-12">
        <h2 id="ai-edge" className="font-display text-h3 font-semibold">
          The AI edge
        </h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {s.aiEdge.map((point, i) => (
            <li key={point} className="border-t border-white/15 pt-5">
              <span className="font-mono text-[12px] text-cyan">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 text-body">{point}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="how" className="mt-20">
        <h2 id="how" className="font-display text-h2 font-semibold">
          How it works
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {s.steps.map((st, i) => (
            <li key={st.name} className="glow-card rounded-lg border border-line bg-surface p-6">
              <p className="font-display text-small font-semibold text-ink-3">Step {i + 1}</p>
              <h3 className="mt-2 font-display text-h3 font-semibold">{st.name}</h3>
              <p className="mt-2 text-body text-ink-2">
                <T>{st.body}</T>
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq" className="mt-20 max-w-3xl">
        <h2 id="faq" className="font-display text-h2 font-semibold">
          Questions
        </h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {s.faq.map((f, i) => (
            <details key={i} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[18px] font-semibold">
                <T>{f.q}</T>
                <span aria-hidden className="text-ink-3 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-body text-ink-2">
                <T>{f.a}</T>
              </p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-20 border-t border-line pt-12">
          <h2 id="related" className="font-display text-h3 font-semibold">
            Also in {stage?.name}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={serviceHref(r.slug)} className="inline-flex items-center gap-2 font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-brand">
                  {r.name} <Arrow className="size-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
