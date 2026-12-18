// Site-wide effects. Each init returns a cleanup. Elements opt in with classes/attributes:
//   data-anim="rise|fade"  reveal once in view (adds .in)
//   data-count             number counts up when in view (text like "212%", "4.9", "$1.2k")
//   .glow-card / .glow-spot cyan light follows the mouse (cards: border, navy blocks: spotlight)
//   .magnetic              CTA leans toward the cursor
//   .marquee               speeds up while scrolling
import { motion, reducedMotion } from "./config";

type Cleanup = () => void;

/** Reveal + count-up for anything with data-anim / data-count not shown yet. */
export function initInView(): Cleanup {
  const els = document.querySelectorAll<HTMLElement>("[data-anim]:not(.in), [data-count]:not([data-counted])");
  if (!els.length) return () => {};
  if (reducedMotion()) {
    els.forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        if (el.hasAttribute("data-count")) countUp(el);
        if (el.hasAttribute("data-anim")) el.classList.add("in");
        io.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function countUp(el: HTMLElement) {
  el.setAttribute("data-counted", "");
  const text = el.textContent ?? "";
  const m = text.match(/-?\d[\d,]*(\.\d+)?/);
  if (!m || m.index === undefined) return;
  const target = parseFloat(m[0].replace(/,/g, ""));
  const decimals = m[1] ? m[1].length - 1 : 0;
  const before = text.slice(0, m.index);
  const after = text.slice(m.index + m[0].length);
  const fmt = (v: number) => before + v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + after;
  el.style.minWidth = `${el.offsetWidth}px`; // no layout jump while digits change
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / motion.countMs);
    el.textContent = fmt(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = text;
  };
  requestAnimationFrame(tick);
}

/** Cyan glow under the mouse + magnetic CTAs. One delegated listener for the whole site. */
export function initPointer(): Cleanup {
  if (reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  let magnet: HTMLElement | null = null;
  const release = () => {
    if (magnet) magnet.style.transform = "";
    magnet = null;
  };
  const onMove = (e: PointerEvent) => {
    const t = e.target as Element | null;
    const glow = t?.closest?.<HTMLElement>(".glow-card, .glow-spot");
    if (glow) {
      const r = glow.getBoundingClientRect();
      glow.style.setProperty("--mx", `${e.clientX - r.left}px`);
      glow.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    const m = t?.closest?.<HTMLElement>(".magnetic") ?? null;
    if (m !== magnet) release();
    if (m) {
      magnet = m;
      const r = m.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * motion.magnet;
      const dy = (e.clientY - (r.top + r.height / 2)) * motion.magnet;
      m.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    }
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", release);
  return () => {
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", release);
  };
}

/** Marquees run faster while the page scrolls, then ease back. */
export function initMarquee(): Cleanup {
  if (reducedMotion()) return () => {};
  const marquees = Array.from(document.querySelectorAll<HTMLElement>(".marquee"));
  if (!marquees.length) return () => {};
  // Speed up with scroll, then ease back. The loop runs only while there is speed to burn off.
  let last = window.scrollY;
  let boost = 0;
  let frame = 0;
  const loop = () => {
    const y = window.scrollY;
    boost = Math.max(boost * 0.92, Math.min(motion.marqueeBoost - 1, Math.abs(y - last) / 12));
    last = y;
    marquees.forEach((el) => el.getAnimations().forEach((a) => (a.playbackRate = 1 + boost)));
    frame = boost > 0.01 ? requestAnimationFrame(loop) : 0;
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(loop);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", onScroll);
    cancelAnimationFrame(frame);
  };
}
