"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sets --p (0..1) on its box as it scrolls through the screen, and marks each child
 * [data-at] step "is-lit" once the line reaches it. Styles: .jf-* in globals.css.
 */
export function JourneyFill({ className, children }: { className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-at]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the box top reaches 80% of the screen, 1 when its bottom reaches 55%
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.25)));
      el.style.setProperty("--p", p.toFixed(3));
      steps.forEach((s) => s.classList.toggle("is-lit", p >= Number(s.dataset.at) - 0.001));
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={box} className={className}>
      {children}
    </div>
  );
}
