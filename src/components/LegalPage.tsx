import { legal } from "@/content/legal";
import { T } from "@/components/ui/T";

/** Shared layout for Privacy, Terms, Cookies and Accessibility. */
export function LegalPage({ doc }: { doc: keyof typeof legal }) {
  const d = legal[doc];
  return (
    <div className="container-site py-16 sm:py-24">
    <article className="max-w-3xl">
      <h1 className="font-display text-h1 font-semibold">{d.title}</h1>
      <p className="mt-3 text-small text-ink-3">
        Last updated <T>{d.updated}</T>
      </p>
      <p className="mt-8 text-lead text-ink-2">
        <T>{d.intro}</T>
      </p>
      {d.sections.map((s) => (
        <section key={s.h} className="mt-10">
          <h2 className="font-display text-h3 font-semibold">{s.h}</h2>
          {s.p.map((p, i) => (
            <p key={i} className="mt-3 text-body text-ink-2">
              <T>{p}</T>
            </p>
          ))}
        </section>
      ))}
    </article>
    </div>
  );
}
