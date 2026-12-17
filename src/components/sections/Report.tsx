import { Paperclip, Play } from "@phosphor-icons/react/dist/ssr";
import { report as c } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { T } from "@/components/ui/T";

const W = 520;
const H = 170;

/** Calls + enquiries per month. Line draws in when the report opens; hover a point for its value. */
function TrendChart() {
  const max = Math.max(...c.trend.map((d) => d.v)) * 1.15;
  const x = (i: number) => 24 + (i * (W - 48)) / (c.trend.length - 1);
  const y = (v: number) => H - 26 - (v / max) * (H - 46);
  const line = c.trend.map((d, i) => `${i ? "L" : "M"}${x(i)} ${y(d.v)}`).join(" ");
  const area = `${line} L${x(c.trend.length - 1)} ${H - 26} L${x(0)} ${H - 26}Z`;
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="img" aria-label={`Calls and enquiries per month: ${c.trend.map((d) => `${d.m} ${d.v}`).join(", ")}`}>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={(H - 26) * f + 10} y2={(H - 26) * f + 10} stroke="var(--line)" strokeDasharray="3 4" />
        ))}
        <path d={area} fill="var(--tint)" opacity="0.6" />
        <path d={line} pathLength={1} className="draw" fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {c.trend.map((d, i) => (
          <g key={d.m} className="group/pt">
            <circle cx={x(i)} cy={y(d.v)} r="14" fill="transparent" />
            <circle cx={x(i)} cy={y(d.v)} r="4" fill="var(--surface)" stroke="var(--brand)" strokeWidth="2" />
            <g className="opacity-0 transition-opacity group-hover/pt:opacity-100">
              <rect x={x(i) - 38} y={y(d.v) - 38} width="76" height="24" rx="6" fill="var(--ink)" />
              <text x={x(i)} y={y(d.v) - 22} textAnchor="middle" fontSize="12" fill="var(--bg)">
                {d.m}: {d.v} calls
              </text>
            </g>
            <text x={x(i)} y={H - 6} textAnchor="middle" fontSize="12" fill="var(--ink-3)">
              {d.m}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}

export function Report() {
  return (
    <section id="report" aria-labelledby="report-title" className="py-[var(--section)]">
      <div className="container-site grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32">
          <SectionHeading id="report-title" strong={c.title} quiet={c.quiet} intro={c.intro} />
        </div>

        <Reveal>
          <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
            {/* Inbox row */}
            <div className="flex items-center gap-4 border-b border-line px-5 py-4">
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-small font-semibold text-brand-ink">AP</span>
              <div className="min-w-0 flex-1">
                <p className="flex justify-between gap-3 text-small">
                  <span className="font-semibold">{c.email.from}</span>
                  <span className="text-ink-3">{c.email.date}</span>
                </p>
                <p className="truncate text-small font-semibold">{c.email.subject}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-sm border border-line px-2 py-0.5 text-tiny text-ink-2">
                  <Paperclip className="size-3" aria-hidden /> {c.email.file}
                </p>
              </div>
            </div>

            {/* The report opens out of the email */}
            <div className="report-open grid">
              <div className="overflow-hidden">
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-h3 font-semibold">
                      Growth report · {c.month}
                    </p>
                    <p className="text-tiny text-ink-3">
                      <T>{c.business}</T> · {c.sampleNote}
                    </p>
                  </div>

                  <p className="mt-6 text-small text-ink-2">Calls and enquiries</p>
                  <TrendChart />

                  <p className="mt-6 text-small text-ink-2">Where they came from</p>
                  <div className="mt-2 flex h-3 overflow-hidden rounded-full">
                    {c.sources.map((s, i) => (
                      <span key={s.label} style={{ width: `${s.pct}%`, background: ["var(--brand)", "var(--signal)", "var(--accent)"][i] }} />
                    ))}
                  </div>
                  <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-tiny text-ink-2">
                    {c.sources.map((s, i) => (
                      <li key={s.label} className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full" style={{ background: ["var(--brand)", "var(--signal)", "var(--accent)"][i] }} />
                        {s.label} <span data-count>{s.pct}%</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                    {[
                      ["What we did", c.did],
                      ["Next month", c.next],
                    ].map(([title, list]) => (
                      <div key={title as string}>
                        <p className="flex items-center gap-2 text-small font-semibold">
                          {title as string}
                          <span className="rounded-full bg-bg-alt px-1.5 py-0.5 font-[family-name:var(--font-sign)] text-[15px] font-normal text-ink-2">AP</span>
                        </p>
                        <ul className="mt-2 grid gap-1.5 text-small text-ink-2">
                          {(list as string[]).map((i) => (
                            <li key={i} className="flex items-baseline gap-2">
                              <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-signal" />
                              {i}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center gap-4 rounded-lg bg-bg-alt p-3">
                    <span aria-hidden className="grid aspect-video w-28 place-items-center rounded-md bg-brand-deep text-brand-ink">
                      <Play className="size-5" weight="fill" />
                    </span>
                    <span>
                      <span className="block text-small font-semibold">{c.video}</span>
                      <span className="text-tiny text-ink-3">Recorded every month</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
