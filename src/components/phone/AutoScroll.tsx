"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Slowly scrolls its content inside a fixed viewport, like a thumb reading the page.
 * Measures how far it can travel and hands that to the CSS animation (--dist).
 * Runs only while the parent .phone-screen has .is-on, and never with reduced motion.
 */
export function AutoScroll({
  children,
  delay = 1.2,
  dur = 16,
  once = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  dur?: number;
  once?: boolean;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => i.style.setProperty("--dist", `${Math.max(0, i.scrollHeight - o.clientHeight)}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);

  const style = { "--delay": `${delay}s`, "--dur": `${dur}s` } as CSSProperties;
  return (
    <div ref={outer} className={`relative min-h-0 flex-1 overflow-hidden ${className}`}>
      <div ref={inner} style={style} className={once ? "ps-scroll-once" : "ps-scroll"}>
        {children}
      </div>
    </div>
  );
}
