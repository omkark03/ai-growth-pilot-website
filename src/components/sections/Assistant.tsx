import { assistant } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";

export function Assistant() {
  return (
    <section id="assistant" aria-labelledby="assistant-title" className="py-[var(--section)]">
      <div className="container-site">
        <div className="on-dark grid items-center gap-12 overflow-hidden rounded-xl bg-brand-deep p-6 text-brand-ink sm:p-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 id="assistant-title" className="font-display text-h2 font-semibold">
              <span className="block"><T>{assistant.title}</T></span>
              <span className="block opacity-55">{assistant.quiet}</span>
            </h2>
            <p className="mt-5 max-w-xl text-lead opacity-80">{assistant.intro}</p>
            <ul className="mt-8 grid gap-3">
              {assistant.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-cyan" fill="none" aria-hidden>
                    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
            <ButtonLink href={assistant.cta.href} variant="inverse" className="mt-9">
              {assistant.cta.label} <Arrow />
            </ButtonLink>
          </div>

          {/* Chat transcript drawn in code (example conversation) */}
          <figure aria-label="Example chat between a customer and the AI assistant at night" className="rounded-lg bg-surface p-4 text-ink shadow-lg sm:p-6">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="text-small font-semibold">Website chat</span>
              <span className="text-tiny text-ink-3">Sat, 9:42 PM</span>
            </div>
            <ul className="mt-4 grid gap-3">
              {assistant.chat.map((m, i) => (
                <li key={i} className={`flex ${m.from === "them" ? "justify-end" : ""}`}>
                  <span
                    className={`max-w-[85%] rounded-lg px-4 py-2.5 text-small ${
                      m.from === "them" ? "rounded-br-xs bg-brand text-brand-ink" : "rounded-bl-xs bg-bg-alt"
                    }`}
                  >
                    <T>{m.text}</T>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-tiny text-ink-2">
              <span aria-hidden className="size-1.5 rounded-full bg-success" />
              Lead sent to your phone and email
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}
