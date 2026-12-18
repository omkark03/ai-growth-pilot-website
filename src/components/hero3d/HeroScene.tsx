"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { motion } from "@/components/motion/config";

/**
 * 3D eagle for the hero. The still logo shows first (and stays if WebGL is missing);
 * three.js loads after the page is ready, then fades in. Pauses when off screen.
 */
export function HeroScene({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let api: { play(): void; pause(): void; dispose(): void; point(x: number, y: number): void; scrollTo(v: number): void } | undefined;
    let cancelled = false;
    const cleanups: (() => void)[] = [];

    const boot = async () => {
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) return; // keep the still logo
      const { createHeroScene } = await import("./scene");
      if (cancelled) return;
      const lg = window.matchMedia("(min-width: 1024px)").matches;
      api = await createHeroScene(el, {
        lite: !lg || navigator.hardwareConcurrency <= 4,
        still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        shiftX: lg ? 0.5 : 0,
      });
      if (cancelled) return api.dispose();
      setReady(true);

      const hero = el.closest("section") ?? el;
      const onMove = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        api?.point(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
      };
      const onScroll = () => {
        const r = hero.getBoundingClientRect();
        api?.scrollTo(Math.min(1, Math.max(0, -r.top / r.height)));
      };
      hero.addEventListener("pointermove", onMove as EventListener, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? api?.play() : api?.pause()));
      io.observe(el);
      const onVis = () => (document.hidden ? api?.pause() : api?.play());
      document.addEventListener("visibilitychange", onVis);
      cleanups.push(() => {
        hero.removeEventListener("pointermove", onMove as EventListener);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("visibilitychange", onVis);
        io.disconnect();
      });
    };

    // Start the 3D only after the page is loaded and quiet: on the first scroll, touch,
    // mouse move or key press, or a few seconds after load. The still logo shows until then.
    const events = ["pointermove", "pointerdown", "scroll", "keydown", "touchstart"] as const;
    let timer = 0;
    const start = () => {
      events.forEach((ev) => window.removeEventListener(ev, start));
      window.clearTimeout(timer);
      if (!cancelled) void boot();
    };
    const arm = () => {
      events.forEach((ev) => window.addEventListener(ev, start, { once: true, passive: true }));
      timer = window.setTimeout(start, motion.heroBootMs);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    cleanups.push(() => {
      events.forEach((ev) => window.removeEventListener(ev, start));
      window.removeEventListener("load", arm);
      window.clearTimeout(timer);
    });

    return () => {
      cancelled = true;
      cleanups.forEach((f) => f());
      api?.dispose();
    };
  }, []);

  return (
    <div className="absolute inset-0" role="img" aria-label={label}>
      <img
        src="/brand/mark-dark.svg"
        alt=""
        width={520}
        height={520}
        fetchPriority="high"
        className={`absolute right-[8%] top-1/2 hidden w-[34%] max-w-[520px] -translate-y-1/2 transition-opacity duration-700 lg:block ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <img
        src="/brand/mark-dark.svg"
        alt=""
        width={340}
        height={340}
        fetchPriority="high"
        className={`absolute left-1/2 top-[8%] w-[62%] max-w-[340px] -translate-x-1/2 transition-opacity duration-700 lg:hidden ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <canvas ref={canvas} className={`absolute inset-0 size-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
