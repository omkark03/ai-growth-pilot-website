"use client";

import { useState, type FormEvent } from "react";
import { growthCheck as c } from "@/content/home";
import { Arrow } from "@/components/ui/Arrow";

const inputCls =
  "h-12 w-full rounded-field border border-line bg-bg px-4 text-[15px] text-ink placeholder:text-ink-2/70 transition-colors focus:border-brand focus:bg-surface focus:outline-none";

export function GrowthCheck() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const site = String(new FormData(e.currentTarget).get("website") || "").trim();
    // Accept "example.com", "www.example.ca", "https://example.com/page"
    if (!/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(site)) {
      setError("Enter a website like yourbusiness.com");
      e.currentTarget.website.focus();
      return;
    }
    setError("");
    // TODO(phase 1): POST to /api/growth-check and route to /growth-report/[id]
    setState("loading");
    setTimeout(() => setState("done"), 900);
  }

  return (
    <div id="check" className="panel flex scroll-mt-28 flex-col p-3 sm:p-4">
      <div className="flex flex-1 flex-col overflow-hidden rounded-[calc(var(--radius)-10px)] border border-line bg-surface">
        {/* browser-style top bar: hints at "we build websites" */}
        <div className="flex items-center gap-3 border-b border-line bg-bg-alt/60 px-4 py-3">
          <span aria-hidden className="flex gap-1.5">
            <i className="size-2.5 rounded-full bg-line" />
            <i className="size-2.5 rounded-full bg-line" />
            <i className="size-2.5 rounded-full bg-line" />
          </span>
          <span className="flex-1 truncate rounded-full bg-surface px-3 py-1 text-center text-xs text-ink-2">
            aigrowthpilot.ca/growth-check
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center p-5 sm:p-8">
          <h2 className="font-display text-[28px] font-semibold tracking-[-0.025em] sm:text-[32px]">{c.title}</h2>
          <p className="mt-1 text-sm text-ink-2">{c.sub}</p>

          {state !== "done" ? (
            <form noValidate onSubmit={onSubmit} className="mt-5 grid gap-3.5">
              <label className="grid gap-1.5">
                <span className="text-sm font-medium">{c.fields.website.label}</span>
                <input
                  id="website-input"
                  name="website"
                  inputMode="url"
                  autoComplete="url"
                  placeholder={c.fields.website.placeholder}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "website-error" : undefined}
                  onChange={() => error && setError("")}
                  className={`${inputCls} ${error ? "border-accent-text" : ""}`}
                />
                {error && (
                  <span id="website-error" role="alert" className="text-[13px] font-medium text-accent-text">
                    {error}
                  </span>
                )}
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-medium">{c.fields.gbp.label}</span>
                <input name="gbp" placeholder={c.fields.gbp.placeholder} className={inputCls} />
              </label>
              <button
                type="submit"
                disabled={state === "loading"}
                className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-[15px] font-semibold text-brand-ink transition-colors hover:bg-brand-deep disabled:opacity-70"
              >
                {state === "loading" ? "Checking…" : c.button}
                {state !== "loading" && <Arrow />}
              </button>
            </form>
          ) : null}
          {state !== "done" && (
            <div className="mt-8 border-t border-line pt-5">
              <p className="text-tiny text-ink-3">What we check</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-small">
                {c.sample.rows.map((r) => (
                  <li key={r.label} className="flex items-center gap-2">
                    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-brand" fill="none" aria-hidden>
                      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {r.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {state === "done" && (
            <div className="mt-5" aria-live="polite">
              <div className="flex items-end justify-between gap-4">
                <p className="text-sm text-ink-2">Growth score</p>
                <p className="font-display text-5xl font-semibold leading-none tabular-nums">
                  {c.sample.score}
                  <span className="text-lg text-ink-2">/100</span>
                </p>
              </div>
              <ul className="mt-5 grid gap-2.5">
                {c.sample.rows.map((r) => (
                  <li key={r.label} className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 text-sm">
                    <span>{r.label}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-bg-alt">
                      <span
                        className={`block h-full rounded-full ${r.value < 55 ? "bg-accent-text" : "bg-brand"}`}
                        style={{ width: `${r.value}%` }}
                      />
                    </span>
                    <span className="text-right tabular-nums text-ink-2">{r.value}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-field bg-bg-alt px-3 py-2 text-xs text-ink-2">{c.sample.note}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="/contact" className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-brand-ink hover:bg-brand-deep">
                  {c.sample.cta} <Arrow />
                </a>
                <button type="button" onClick={() => setState("idle")} className="h-11 rounded-full px-4 text-sm text-ink-2 hover:text-ink">
                  Check another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
