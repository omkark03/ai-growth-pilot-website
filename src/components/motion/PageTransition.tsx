"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, reducedMotion } from "./config";

type Phase = "idle" | "cover" | "reveal";

/**
 * Page change: a navy panel with a cyan edge slides over, the route changes underneath, the panel slides away.
 * Also runs the first-visit intro (eagle + 0 to 100 counter) when the head script marked <html class="intro">.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const waiting = useRef(false);
  const counter = useRef<HTMLSpanElement>(null);

  // First-visit intro
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro")) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / motion.introMs);
      if (counter.current) counter.current.textContent = String(Math.round(100 * (1 - Math.pow(1 - t, 2)))).padStart(3, "0");
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        html.classList.add("intro-out");
        setTimeout(() => html.classList.remove("intro", "intro-out"), 800);
        try {
          sessionStorage.setItem(motion.introKey, "1");
        } catch {}
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Intercept internal links (capture phase, before Next's Link handles the click)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || reducedMotion()) return;
      e.preventDefault();
      waiting.current = true;
      setPhase("cover");
      setTimeout(() => router.push(url.pathname + url.search + url.hash), motion.wipeCover);
      // Safety: never leave the panel up
      setTimeout(() => {
        if (waiting.current) {
          waiting.current = false;
          setPhase("reveal");
        }
      }, 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Route changed: reveal the new page
  useEffect(() => {
    if (!waiting.current) return;
    waiting.current = false;
    if (!location.hash) window.__lenis?.scrollTo(0, { immediate: true });
    setPhase("reveal");
  }, [pathname]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const t = setTimeout(() => setPhase("idle"), motion.wipeReveal);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <>
      <div aria-hidden className="wipe" data-phase={phase}>
        <img src="/brand/mark-dark.svg" alt="" width={200} height={150} className="wipe-mark" />
      </div>
      <div aria-hidden className="intro-screen">
        <div className="intro-mark">
          <img src="/brand/mark-dark.svg" alt="" />
        </div>
        <span ref={counter} className="intro-count">000</span>
        <span className="intro-line" />
      </div>
    </>
  );
}

/** Runs before paint: shows the intro on the first page of a visit only. */
export const introScript = `try{if(!sessionStorage.getItem("${motion.introKey}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro")}catch(e){}`;
