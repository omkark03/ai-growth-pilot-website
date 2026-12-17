import { problems } from "@/content/home";
import { FocusLink } from "@/components/ui/FocusLink";
import { Reveal } from "@/components/ui/Reveal";
import { Stars, GoogleG } from "@/components/ui/Stars";
import { T } from "@/components/ui/T";

type Kind = (typeof problems.moments)[number]["kind"];

/** Small phone-style screen for each moment. Decorative (the text says the same thing). */
function Screen({ kind }: { kind: Kind }) {
  const shell = "rounded-[22px] border border-line bg-surface p-3.5 text-[13px] shadow-md";
  if (kind === "search")
    return (
      <div className={shell} aria-hidden>
        <div className="flex items-center gap-2 rounded-full border border-line px-3 py-2">
          <GoogleG className="size-3.5" />
          <span className="text-ink-2">plumber near me</span>
        </div>
        <ol className="mt-3 grid gap-1.5">
          {["City Plumbing", "FlowRight", "Peel Drains"].map((n, i) => (
            <li key={n} className="flex items-center justify-between rounded-md bg-bg-alt px-3 py-2">
              <span className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-[#ea4335] text-[10px] font-bold text-white">{String.fromCharCode(65 + i)}</span>
                {n}
              </span>
              <span className="text-ink-3">4.{8 - i} ★</span>
            </li>
          ))}
        </ol>
        <p className="mt-2.5 text-center text-tiny text-ink-3">Your business · page 2</p>
      </div>
    );
  if (kind === "slow")
    return (
      <div className={`${shell} flex flex-col`} aria-hidden>
        <div className="truncate rounded-full bg-bg-alt px-3 py-1.5 text-center text-tiny text-ink-3">yourbusiness.ca</div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-bg-alt">
          <div className="h-full w-1/3 rounded-full bg-accent-text" />
        </div>
        <div className="grid flex-1 place-items-center py-8">
          <span className="size-7 animate-spin rounded-full border-2 border-line border-t-ink-3 motion-reduce:animate-none" />
        </div>
        <p className="text-center text-tiny text-ink-3">Loading… 6.2s</p>
      </div>
    );
  if (kind === "missed")
    return (
      <div className="grid gap-2 rounded-[22px] bg-[#1b1b1a] p-3.5 text-[13px] text-white shadow-md" aria-hidden>
        <p className="text-center font-display text-3xl font-light tabular-nums">9:42</p>
        <div className="rounded-xl bg-white/12 px-3 py-2.5 backdrop-blur">
          <p className="flex justify-between text-tiny text-white/60">
            <span>PHONE</span>
            <span>now</span>
          </p>
          <p className="mt-1 font-semibold">Missed call</p>
          <p className="text-white/70">(416) 555-0148</p>
        </div>
        <div className="rounded-xl bg-white/8 px-3 py-2.5">
          <p className="text-white/70">No voicemail left</p>
        </div>
      </div>
    );
  return (
    <div className={`${shell} grid gap-2`} aria-hidden>
      {[
        { n: "Your business", r: 3.9, c: "12 reviews · 8 months ago", dim: true },
        { n: "Next door", r: 4.8, c: "212 reviews · 2 days ago", dim: false },
      ].map((b) => (
        <div key={b.n} className={`rounded-md px-3 py-2.5 ${b.dim ? "bg-bg-alt" : "border border-line"}`}>
          <p className="font-semibold">{b.n}</p>
          <p className="mt-1 flex items-center gap-1.5">
            <span className="tabular-nums">{b.r}</span>
            <Stars value={b.r} className="size-3" />
          </p>
          <p className="mt-0.5 text-tiny text-ink-3">{b.c}</p>
        </div>
      ))}
    </div>
  );
}

export function Problems() {
  return (
    <section id="problems" aria-labelledby="problems-title" className="py-[var(--section)]">
      <div className="container-site">
        <div className="max-w-3xl">
          <h2 id="problems-title" className="font-display text-h2 font-semibold">
            <span className="block"><T>{problems.title}</T></span>
            <span className="block text-ink-3">{problems.titleQuiet}</span>
          </h2>
          <p className="mt-5 max-w-xl text-lead text-ink-2">{problems.intro}</p>
        </div>

        <ol className="relative mt-16">
          {/* the day's timeline */}
          <span aria-hidden className="absolute bottom-6 left-[7px] top-2 w-px bg-line md:left-[9.5rem]" />
          {problems.moments.map((m) => (
            <li key={m.time} className="relative pb-14 pl-9 last:pb-0 md:grid md:grid-cols-[8.5rem_1fr] md:gap-x-10 md:pl-0">
              <span aria-hidden className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-brand bg-bg md:left-[calc(9.5rem-7px)]" />
              <p className="font-display text-[15px] font-semibold tabular-nums text-ink-2 md:pt-0.5 md:text-right">{m.time}</p>
              <Reveal className="mt-3 md:mt-0 md:pl-10">
                <div className="grid items-start gap-6 sm:grid-cols-[1fr_15rem] lg:gap-12">
                  <div>
                    <h3 className="font-display text-h3 font-semibold">{m.title}</h3>
                    <p className="mt-2 max-w-lg text-body text-ink-2">{m.body}</p>
                    <p className="mt-5 max-w-lg border-l-2 border-brand pl-4 text-body">
                      <span className="font-semibold">How we fix it: </span>
                      {m.fix}
                    </p>
                  </div>
                  <Screen kind={m.kind} />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <p className="mt-16 text-[17px] md:pl-[12rem]">
          <span className="text-ink-2">{problems.closing.lead}</span>{" "}
          <FocusLink href={problems.closing.href} focusId="website-input" className="font-semibold underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-brand">
            {problems.closing.link}
          </FocusLink>
        </p>
      </div>
    </section>
  );
}
