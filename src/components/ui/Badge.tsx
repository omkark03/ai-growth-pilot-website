import type { ReactNode } from "react";

type Tone = "neutral" | "brand" | "outline" | "live";

const tones: Record<Tone, string> = {
  neutral: "bg-bg-alt text-ink",
  brand: "bg-tint text-brand",
  outline: "border border-line text-ink-2",
  live: "bg-bg-alt text-ink",
};

/** Small pill label. Sentence case, never tracked capitals. */
export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-tiny font-medium ${tones[tone]}`}>
      {tone === "live" && (
        <span aria-hidden className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-40 motion-reduce:hidden" />
          <span className="relative size-2 rounded-full bg-brand" />
        </span>
      )}
      {children}
    </span>
  );
}
