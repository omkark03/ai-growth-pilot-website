"use client";

import { useState, type FormEvent } from "react";
import { growthCheck as c } from "@/content/home";
import { Arrow } from "@/components/ui/Arrow";

// Accepts "example.com", "www.example.ca", "https://example.com/page"
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

/** Hero "Check your growth" tool: one URL field + button, sample result until the real audit is wired. */
export function GrowthCheck() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("website") as HTMLInputElement;
    const value = input.value.trim().slice(0, 200);
    if (!URL_RE.test(value)) {
      setError("Enter a website like yourbusiness.com");
      input.focus();
      return;
    }
    setError("");
    // TODO(phase 1): POST to /api/growth-check and route to /growth-report/[id]
    setState("loading");
    setTimeout(() => setState("done"), 900);
  }

  if (state === "done")
    return (
      <div id="check" className="w-full max-w-[34rem] scroll-mt-28 rounded-lg bg-surface p-5 text-ink shadow-lg sm:p-6" aria-live="polite">
        <div className="flex items-end justify-between gap-4">
          <p className="text-small text-ink-2">Your growth score</p>
          <p className="font-display text-5xl font-semibold leading-none tabular-nums">
            {c.sample.score}
            <span className="text-lg text-ink-3">/100</span>
          </p>
        </div>
        <ul className="mt-5 grid gap-2.5">
          {c.sample.rows.map((r) => (
            <li key={r.label} className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 text-small">
              <span>{r.label}</span>
              <span className="h-2 overflow-hidden rounded-full bg-bg-alt">
                <span className={`block h-full rounded-full ${r.value < 55 ? "bg-accent-text" : "bg-brand"}`} style={{ width: `${r.value}%` }} />
              </span>
              <span className="text-right tabular-nums text-ink-2">{r.value}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-sm bg-bg-alt px-3 py-2 text-tiny text-ink-2">{c.sample.note}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <a href="/contact" className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-small font-semibold text-brand-ink hover:bg-brand-deep">
            {c.sample.cta} <Arrow />
          </a>
          <button type="button" onClick={() => setState("idle")} className="h-11 rounded-full px-4 text-small text-ink-2 hover:text-ink">
            Check another
          </button>
        </div>
      </div>
    );

  return (
    <form id="check" noValidate onSubmit={onSubmit} className="w-full max-w-[34rem] scroll-mt-28" aria-label={c.title}>
      <label htmlFor="website-input" className="sr-only">
        {c.fields.website.label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="website-input"
          name="website"
          inputMode="url"
          autoComplete="url"
          maxLength={200}
          placeholder={`Your website, e.g. ${c.fields.website.placeholder}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "website-error" : "check-sub"}
          onChange={() => error && setError("")}
          className={`h-14 w-full min-w-0 shrink-0 rounded-md border bg-surface sm:w-auto sm:flex-1 px-5 text-[16px] text-ink placeholder:text-ink-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${error ? "border-accent-text" : "border-transparent"}`}
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-md bg-accent px-6 text-[16px] font-semibold text-[#1a1414] transition-[filter] hover:brightness-95 disabled:opacity-70"
        >
          {state === "loading" ? "Checking…" : c.button}
          {state !== "loading" && <Arrow />}
        </button>
      </div>
      {error ? (
        <p id="website-error" role="alert" className="mt-2 text-small font-medium text-[#ffd2c9]">
          {error}
        </p>
      ) : (
        <p id="check-sub" className="mt-3 text-small opacity-80">
          {c.sub}
        </p>
      )}
    </form>
  );
}
