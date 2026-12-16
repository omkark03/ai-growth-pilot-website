import { included } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";

/** A real-looking lead email: what the owner actually receives. Drawn in code. */
function LeadEmail() {
  const e = included.email;
  return (
    <div className="rounded-xl bg-bg-alt p-3 sm:p-5">
      <figure aria-label="Example of the email you receive for every new enquiry" className="overflow-hidden rounded-lg border border-line bg-surface shadow-md">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 text-tiny text-ink-3">
          <span>Inbox</span>
          <span>{e.time}</span>
        </div>
        <div className="px-5 py-5">
          <div className="flex items-start gap-3">
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-display text-small font-semibold text-brand-ink">W</span>
            <div className="min-w-0">
              <p className="text-small font-semibold">{e.from}</p>
              <p className="truncate text-small text-ink-2">{e.subject}</p>
            </div>
          </div>
          <dl className="mt-5 divide-y divide-line rounded-md border border-line text-small">
            {e.fields.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5">
                <dt className="text-ink-3">{k}</dt>
                <dd>
                  <T>{v}</T>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-brand px-4 py-2 text-tiny font-semibold text-brand-ink">Call back</span>
            <span className="rounded-full border border-line px-4 py-2 text-tiny font-semibold">Reply</span>
          </div>
        </div>
      </figure>
      <p className="mt-3 px-1 text-tiny text-ink-3">The email you get for every enquiry. The customer gets an instant reply too.</p>
    </div>
  );
}

export function Included() {
  return (
    <section id="included" aria-labelledby="included-title" className="py-[var(--section)]">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="included-title" strong={included.title} quiet={included.quiet} intro={included.intro} />
          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {included.items.map((it) => (
              <li key={it} className="flex gap-3 border-b border-line py-3.5 text-body">
                <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-brand" fill="none" aria-hidden>
                  <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>
                  <T>{it}</T>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <LeadEmail />
      </div>
    </section>
  );
}
