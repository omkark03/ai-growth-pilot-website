import type { ReactNode } from "react";

/**
 * Labels are plain text, never coloured pills (pills read as "AI template").
 * - status: small solid dot + text (availability, live things)
 * - meta:   short hairline + text (section kicker, category)
 * - plain:  just quiet small text
 */
export function Label({ kind = "plain", children, className = "" }: { kind?: "status" | "meta" | "plain"; children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-small text-ink-2 ${className}`}>
      {kind === "status" && <span aria-hidden className="size-1.5 rounded-full bg-brand" />}
      {kind === "meta" && <span aria-hidden className="h-px w-5 bg-ink-3" />}
      {children}
    </span>
  );
}

/** Inline list separated by middots: "Website design · Local SEO · Ads". */
export function InlineList({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-ink-2 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden className="text-ink-3">·</span>}
          {it}
        </li>
      ))}
    </ul>
  );
}

/** @deprecated kept so old imports compile; renders a Label. */
export function Badge({ tone, children }: { tone?: string; children: ReactNode }) {
  return <Label kind={tone === "live" ? "status" : "plain"}>{children}</Label>;
}
