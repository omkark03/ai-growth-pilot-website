"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

const SPEED = [-28, 22, -12]; // px each column drifts across the section

/** Masonry of review cards in 3 columns that drift gently at different speeds while scrolling. */
export function ReviewWall({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const cols = [0, 1, 2].map((c) => items.filter((_, i) => i % 3 === c));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrap.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height))) - 0.5;
      el.querySelectorAll<HTMLElement>("[data-col]").forEach((col, i) => (col.style.transform = `translateY(${p * SPEED[i] * 2}px)`));
      frame = 0;
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={wrap} className="mt-12 grid items-start gap-4 md:grid-cols-3">
      {cols.map((col, i) => (
        <div key={i} data-col className="grid gap-4 will-change-transform">
          {col}
        </div>
      ))}
    </div>
  );
}
