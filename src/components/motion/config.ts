// Motion settings: every timing and strength for site-wide effects lives here.
export const motion = {
  /** Page change: navy panel covers, route changes, panel leaves. ms */
  wipeCover: 420,
  wipeReveal: 520,
  /** First visit intro: counter 0 -> 100. Shown once per browser tab session. */
  introMs: 1100,
  introKey: "agp-intro",
  /** Smooth scroll weight (0..1, lower = smoother). */
  lerp: 0.09,
  /** Header height + gap used when scrolling to #anchors. */
  anchorOffset: 96,
  /** Magnetic CTA pull (share of the cursor offset). */
  magnet: 0.28,
  /** Marquee speeds up with scroll, up to this many times. */
  marqueeBoost: 4,
  /** Count-up length for numbers. ms */
  countMs: 1400,
  heroBootMs: 6000, // 3D hero starts on first interaction, or after this long once the page has loaded
};

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
