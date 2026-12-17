"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/content/products";
import { routes } from "@/content/links";
import { T } from "@/components/ui/T";

/** Plans with a monthly / yearly switch. Prices and features come from content/products.ts. */
export function Pricing({ pricing: c }: { pricing: NonNullable<Product["pricing"]> }) {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="anchor">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">{c.label}</p>
        <h2 id="pricing-title" data-anim="rise" className="mt-3 font-display text-h2 font-semibold">
          <T>{c.title}</T>
        </h2>
        <p className="mt-3 text-lead text-ink-2">{c.intro}</p>
        <div role="group" aria-label="Billing period" className="mt-7 inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1">
          {[false, true].map((y) => (
            <button
              key={String(y)}
              type="button"
              aria-pressed={yearly === y}
              onClick={() => setYearly(y)}
              className={`h-10 rounded-full px-5 text-small font-semibold transition-colors ${yearly === y ? "bg-brand text-brand-ink" : "text-ink-2 hover:text-ink"}`}
            >
              {y ? "Yearly" : "Monthly"}
            </button>
          ))}
        </div>
        <p className="mt-2 text-tiny text-accent-text">{c.yearlyNote}</p>
      </div>

      <ul className="mt-10 grid gap-5 lg:grid-cols-3">
        {c.plans.map((pl) => (
          <li
            key={pl.name}
            className={`glow-card flex flex-col rounded-xl border p-7 ${pl.featured ? "on-dark border-brand bg-brand-deep text-brand-ink shadow-xl" : "border-line bg-surface"}`}
          >
            <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className={pl.featured ? "text-cyan" : "text-ink-3"}>{pl.name} plan</span>
              {pl.featured && <span className="text-cyan">Most popular</span>}
            </p>
            <p className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-[44px] font-semibold leading-none tracking-[-0.03em]">
                <T>{yearly ? pl.yearly : pl.monthly}</T>
              </span>
              <span className={pl.featured ? "text-white/70" : "text-ink-3"}>{pl.per}</span>
            </p>
            <p className={`mt-1 text-small ${pl.featured ? "text-white/70" : "text-ink-3"}`}>
              <T>{pl.note}</T>
            </p>
            <ul className="mt-6 grid gap-2 text-small">
              {pl.points.map((pt) => (
                <li key={pt} className="flex gap-2.5">
                  <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-signal" />
                  {pt}
                </li>
              ))}
            </ul>
            <Link
              href={routes.contact}
              className={`magnetic mt-auto inline-flex h-12 items-center justify-center rounded-full font-semibold ${pl.featured ? "bg-accent text-white" : "border border-line hover:border-ink-3"}`}
              style={{ marginTop: "1.75rem" }}
            >
              Get started
            </Link>
          </li>
        ))}
      </ul>

      <details className="group mt-8 rounded-xl border border-line bg-surface">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-[18px] font-semibold [&::-webkit-details-marker]:hidden">
          {c.allTitle} ({c.all.length})
          <span aria-hidden className="text-ink-3 transition-transform group-open:rotate-45">+</span>
        </summary>
        <ul className="grid gap-x-6 gap-y-2 px-6 pb-6 text-small text-ink-2 sm:grid-cols-2 lg:grid-cols-3">
          {c.all.map((f) => (
            <li key={f} className="flex gap-2.5">
              <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-signal" />
              {f}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
