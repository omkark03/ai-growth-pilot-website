import { problems } from "@/content/home";
import { FocusLink } from "@/components/ui/FocusLink";

type Kind = (typeof problems.items)[number]["kind"];

/** Small drawn "symptom" for each card. Illustrative only, aria-hidden. */
function Symptom({ kind }: { kind: Kind }) {
  const box = "rounded-2xl bg-bg-alt p-4 text-[13px]";
  if (kind === "rank")
    return (
      <div className={box} aria-hidden>
        {["Competitor A", "Competitor B", "Competitor C"].map((n, i) => (
          <div key={n} className="flex items-center gap-3 border-b border-line py-1.5 last:border-0">
            <span className="grid size-5 place-items-center rounded-full bg-surface text-[11px] font-semibold">{i + 1}</span>
            <span className="text-ink-2">{n}</span>
          </div>
        ))}
        <div className="mt-2 flex items-center gap-3 rounded-lg bg-surface px-2 py-1.5">
          <span className="grid size-5 place-items-center rounded-full bg-accent-text text-[11px] font-semibold text-surface">14</span>
          <span className="font-semibold">Your business</span>
        </div>
      </div>
    );
  if (kind === "speed")
    return (
      <div className={box} aria-hidden>
        <div className="flex items-baseline justify-between">
          <span className="text-ink-2">Page load on mobile</span>
          <span className="font-display text-2xl font-semibold text-accent-text">6.2s</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface">
          <div className="h-full w-[85%] rounded-full bg-accent-text" />
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-ink-2">
          <span>Fast</span>
          <span>Most visitors gone</span>
        </div>
      </div>
    );
  if (kind === "missed")
    return (
      <div className={`${box} grid gap-2`} aria-hidden>
        {[
          ["Missed call", "9:42 PM"],
          ["New form message", "Unread · 14h"],
        ].map(([a, b]) => (
          <div key={a} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2">
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-accent-text" />
              {a}
            </span>
            <span className="text-ink-2">{b}</span>
          </div>
        ))}
      </div>
    );
  return (
    <div className={box} aria-hidden>
      <div className="flex items-center gap-2">
        <span className="font-display text-2xl font-semibold">3.9</span>
        <span className="flex gap-0.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 20 20" className={`size-4 ${i < 4 ? "text-ink" : "text-line"}`} fill="currentColor">
              <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
            </svg>
          ))}
        </span>
      </div>
      <p className="mt-2 text-ink-2">12 reviews · last one 8 months ago</p>
    </div>
  );
}

export function Problems() {
  return (
    <section id="problems" aria-labelledby="problems-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="problems-title" className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            <span className="block">{problems.title}</span>
            <span className="block text-ink-2/45">{problems.titleQuiet}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink-2">{problems.intro}</p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2">
          {problems.items.map((p) => (
            <li key={p.title} className="panel grid content-start gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <Symptom kind={p.kind} />
              <div>
                <h3 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.body}</p>
                <p className="mt-4 flex gap-2 text-[15px] font-medium text-brand">
                  <span className="shrink-0">Our fix:</span>
                  <span>{p.fix}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center text-[17px]">
          <span className="text-ink-2">{problems.closing.lead}</span>{" "}
          <FocusLink href={problems.closing.href} focusId="website-input" className="font-semibold underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-brand">
            {problems.closing.link}
          </FocusLink>
        </p>
      </div>
    </section>
  );
}
