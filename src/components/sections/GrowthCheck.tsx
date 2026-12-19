"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Plus } from "@phosphor-icons/react";
import { growthCheck as c, hero } from "@/content/home";
import { aiLogos } from "@/content/ai-logos";
import { Arrow } from "@/components/ui/Arrow";

// Accepts "example.com", "www.example.ca", "https://example.com/page"
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

/** Hero "Check your growth" tool: a glass card with the website field, optional Google profile, AI logos and the button. */
export function GrowthCheck() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");
  const [gbp, setGbp] = useState(false);
  const site = useRef<HTMLInputElement>(null);

  // The footer "Check your growth" box sends visitors here with ?website=... filled in
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("website");
    if (v && site.current) site.current.value = v.slice(0, 200);
  }, []);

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
      <div id="check" className="mx-auto w-full max-w-[34rem] scroll-mt-28 rounded-lg bg-surface p-5 text-left text-ink shadow-lg sm:p-6" aria-live="polite">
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
    <form id="check" noValidate onSubmit={onSubmit} className="w-full max-w-[46rem] scroll-mt-28" aria-label={c.title}>
      <div className="rounded-[22px] border border-white/15 bg-white/[0.07] p-2 text-left shadow-[0_30px_80px_-30px_rgb(0_153_255/0.55)] backdrop-blur-xl transition-[border-color,box-shadow] focus-within:border-cyan/50 focus-within:shadow-[0_0_0_4px_rgb(0_229_255/0.12),0_30px_80px_-30px_rgb(0_153_255/0.7)]">
        <label htmlFor="website-input" className="sr-only">
          {c.fields.website.label}
        </label>
        <input
          ref={site}
          id="website-input"
          name="website"
          inputMode="url"
          autoComplete="off"
          maxLength={200}
          placeholder={c.fields.website.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "website-error" : undefined}
          onChange={() => error && setError("")}
          className="field-dark h-16 w-full bg-transparent px-4 text-[18px] text-white placeholder:text-white/55 focus:outline-none sm:h-[72px] sm:px-5 sm:text-[20px]"
        />
        {gbp && (
          <>
            <label htmlFor="gbp-input" className="sr-only">
              {c.fields.gbp.label}
            </label>
            <input
              id="gbp-input"
              name="gbp"
              autoFocus
              autoComplete="off"
              maxLength={200}
              placeholder={c.fields.gbp.placeholder}
              className="field-dark h-12 w-full border-t border-white/10 bg-transparent px-4 text-[16px] text-white placeholder:text-white/50 focus:outline-none sm:px-5"
            />
          </>
        )}
        <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-2 pt-2 sm:flex-nowrap">
          <button
            type="button"
            onClick={() => setGbp((v) => !v)}
            aria-expanded={gbp}
            aria-label={gbp ? c.fields.gbp.remove : c.fields.gbp.add}
            title={gbp ? c.fields.gbp.remove : c.fields.gbp.add}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white"
          >
            <Plus aria-hidden className={`size-4 transition-transform ${gbp ? "rotate-45" : ""}`} />
          </button>
          <span className="flex min-w-0 items-center gap-2.5 text-small text-white/70">
            <span className="hidden sm:inline">{hero.poweredBy}</span>
            <span className="flex" aria-label={`${hero.poweredBy} ${aiLogos.map((l) => l.label).join(", ")} and more`} role="img">
              {aiLogos.map((l, i) => (
                <span key={l.id} title={l.label} className="grid size-8 place-items-center rounded-full border-2 border-brand-deep bg-white" style={{ marginLeft: i ? -6 : 0, zIndex: aiLogos.length - i }}>
                  <svg viewBox="0 0 24 24" className="size-4" fill={l.color} aria-hidden>
                    <path d={l.path} />
                  </svg>
                </span>
              ))}
              <span className="-ml-2 grid h-8 place-items-center rounded-full border-2 border-brand-deep bg-accent px-2 text-[12px] font-semibold text-white">{hero.moreTools}</span>
            </span>
          </span>
          <button
            type="submit"
            disabled={state === "loading"}
            className="cta-glow ml-auto inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-[16px] font-semibold text-brand-deep transition-colors hover:bg-accent hover:text-white disabled:opacity-70 sm:w-auto"
          >
            {state === "loading" ? "Checking…" : c.button}
            {state !== "loading" && <Arrow />}
          </button>
        </div>
      </div>
      {error ? (
        <p id="website-error" role="alert" className="mt-3 text-small font-medium text-[#ffd2c9]">
          {error}
        </p>
      ) : (
        <p className="mt-4 flex items-center justify-center gap-2 text-small text-white/75">
          <Check aria-hidden weight="bold" className="size-4 text-cyan" />
          {hero.proof}
        </p>
      )}
    </form>
  );
}
