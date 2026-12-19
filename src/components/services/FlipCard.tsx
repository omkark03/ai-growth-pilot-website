"use client";

import { useState } from "react";
import Link from "next/link";
import { InstagramLogo, ArrowsClockwise } from "@phosphor-icons/react";
import type { Service } from "@/content/services";
import { serviceHref } from "@/content/services";
import { journeyPage as c } from "@/content/services/journey";
import { extProps } from "@/content/links";
import { T } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";

/**
 * Service card that turns over. Front: what you get. Back (navy): why it matters + Instagram reel + details.
 * Desktop: flips on hover. Phone and keyboard: the "Why it matters" button flips it.
 */
export function FlipCard({ s, label }: { s: Service; label: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={`flip group/flip ${flipped ? "is-flipped" : ""}`} onMouseLeave={() => setFlipped(false)}>
      <div className="flip-inner">
        {/* Front */}
        <article aria-hidden={flipped} className="flip-face glow-card rounded-xl border border-line bg-surface p-6 sm:p-7">
          <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3">{label}</p>
          <h3 className="mt-2 font-display text-h3 font-semibold">{s.name}</h3>
          <p className="mt-2 text-body text-ink-2">{s.line}</p>
          <p className="mt-5 text-tiny font-semibold text-ink-3">{c.youGet}</p>
          <ul className="mt-2 grid gap-1.5">
            {s.includes.slice(0, 3).map((item) => (
              <li key={item} className="flex gap-2.5 text-small text-ink-2">
                <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-signal" />
                <T>{item}</T>
              </li>
            ))}
          </ul>
          <button
            type="button"
            tabIndex={flipped ? -1 : 0}
            onClick={() => setFlipped(true)}
            aria-label={`${c.why}: ${s.name}`}
            className="mt-6 inline-flex items-center gap-2 text-small font-semibold text-accent-text"
          >
            <ArrowsClockwise className="size-4 transition-transform duration-500 group-hover/flip:rotate-180" aria-hidden />
            {c.why}
          </button>
        </article>

        {/* Back */}
        <div aria-hidden={!flipped} className="flip-face flip-back on-dark relative overflow-hidden rounded-xl bg-brand-deep p-6 text-brand-ink sm:p-7">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-cyan/20 blur-[60px]" />
          <div className="relative flex h-full flex-col">
            <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
              {c.why}
              <button type="button" tabIndex={flipped ? 0 : -1} onClick={() => setFlipped(false)} aria-label={c.flipBack} className="text-white/60 hover:text-white">
                <ArrowsClockwise className="size-4" aria-hidden />
              </button>
            </p>
            <p className="mt-3 font-display text-[20px] font-semibold leading-snug">{s.impact}</p>
            <div className="mt-auto grid min-w-0 gap-2 pt-6">
              <a
                href={s.reel.href}
                {...extProps(s.reel.href)}
                tabIndex={flipped ? 0 : -1}
                className="cta-glow flex min-w-0 items-center gap-3 rounded-lg border border-white/15 bg-white/5 p-2.5 pr-4 transition-colors hover:border-cyan/60"
              >
                <span aria-hidden className="grid aspect-[9/16] w-8 shrink-0 place-items-center rounded-[6px] bg-[linear-gradient(160deg,#0099ff,#00e5ff)] text-[11px] text-brand-deep">
                  ▶
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-small font-semibold">{c.watch}</span>
                  <span className="block truncate text-tiny text-white/60">{s.reel.title}</span>
                </span>
                <InstagramLogo className="size-4 shrink-0 text-white/70" aria-hidden />
              </a>
              <Link href={serviceHref(s.slug)} tabIndex={flipped ? 0 : -1} className="inline-flex items-center gap-2 py-1 text-small font-semibold text-cyan hover:underline">
                {c.details} <Arrow className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
