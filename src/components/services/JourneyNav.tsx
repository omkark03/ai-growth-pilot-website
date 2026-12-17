"use client";

import { useEffect, useRef, useState } from "react";

type NavStage = { id: string; name: string };

/**
 * Sticky stage map for the services journey.
 * Reads scroll position, fills the journey line (#journey-fill) and marks the current stage.
 */
export function JourneyNav({ stages, label }: { stages: NavStage[]; label: string }) {
  const [active, setActive] = useState(0);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const track = document.getElementById("journey-track");
    const fill = document.getElementById("journey-fill");
    const sections = stages.map((s) => document.getElementById(`stage-${s.id}`));
    if (!track || !fill) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const mid = window.innerHeight * 0.55;
      const t = track.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mid - t.top) / t.height));
      fill.style.setProperty("--p", String(p));

      let current = 0;
      sections.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= mid) current = i;
        const local = Math.min(1, Math.max(0, (mid - r.top) / r.height));
        const bar = bars.current[i];
        if (bar) bar.style.transform = `scaleX(${local})`;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [stages]);

  return (
    <nav aria-label={label} className="sticky top-[90px] z-30 sm:top-[94px]">
      <div className="rounded-[16px] border border-ink/[0.06] bg-surface/90 p-1.5 shadow-[0_8px_30px_-12px_rgba(10,26,44,0.18)] backdrop-blur">
      <ol className="grid grid-cols-5 gap-1">
        {stages.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.id}>
              <a
                href={`#stage-${s.id}`}
                aria-current={on ? "step" : undefined}
                className={`group relative flex h-full flex-col justify-center gap-0.5 overflow-hidden rounded-[11px] px-2 py-2 transition-colors max-md:items-center sm:px-3 ${
                  on ? "bg-brand text-brand-ink" : "text-ink-2 hover:bg-bg"
                }`}
              >
                <span className={`font-mono text-[10.5px] tracking-[0.12em] ${on ? "text-cyan" : "text-ink-3"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[13px] font-semibold leading-tight max-md:sr-only">{s.name}</span>
                <span aria-hidden className="absolute inset-x-2 bottom-1 h-[2px] overflow-hidden rounded-full bg-ink/[0.07]">
                  <span
                    ref={(el) => {
                      bars.current[i] = el;
                    }}
                    className="block h-full origin-left scale-x-0 bg-[image:var(--grad-accent)]"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <p aria-hidden className="px-2 pb-1 pt-2 text-[13px] font-semibold text-ink md:hidden">
        <span className="font-mono text-[10.5px] tracking-[0.12em] text-accent-text">{String(active + 1).padStart(2, "0")}</span> {stages[active]?.name}
      </p>
      </div>
    </nav>
  );
}
