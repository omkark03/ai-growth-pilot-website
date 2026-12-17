"use client";

import { useState } from "react";
import { LinkSimple, Check } from "@phosphor-icons/react";

/** Copies the current page URL. */
export function CopyLink() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(location.href);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          /* clipboard blocked: nothing to do */
        }
      }}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-small font-medium text-ink-2 transition-colors hover:border-ink-3 hover:text-ink"
    >
      {done ? <Check className="size-4 text-success" aria-hidden /> : <LinkSimple className="size-4" aria-hidden />}
      <span aria-live="polite">{done ? "Copied" : "Copy link"}</span>
    </button>
  );
}
