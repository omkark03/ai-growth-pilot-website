"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef, useState, type PointerEvent } from "react";

const PHOTO = "/images/sample-website-phone.webp";

/** Old site, the way many local sites still look (built ~2016). Sizes in cqw so it scales with the frame. */
function OldSite() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-white text-[#333]" style={{ fontSize: "1.35cqw", fontFamily: "'Open Sans', Arial, sans-serif" }}>
      <div className="flex items-center justify-between bg-[#222] px-[2.5cqw] py-[1.4cqw] text-[#9d9d9d]">
        <span className="text-white" style={{ fontSize: "1.9cqw" }}>
          Northline Plumbing &amp; Heating
        </span>
        <span className="flex gap-[1.8cqw]">
          <span className="text-white">Home</span>
          <span>About</span>
          <span>Services</span>
          <span>Gallery</span>
          <span>Testimonials</span>
          <span>Contact</span>
        </span>
      </div>
      {/* carousel */}
      <div className="relative h-[42%] overflow-hidden">
        <img src={PHOTO} alt="" className="absolute inset-0 size-full object-cover object-[10%_45%] saturate-[1.35] contrast-[0.9]" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 grid place-items-center text-center text-white">
          <div>
            <p className="font-light" style={{ fontSize: "3.4cqw", textShadow: "0 2px 4px rgba(0,0,0,.6)" }}>
              Quality Plumbing Services You Can Trust!
            </p>
            <span className="mt-[1.5cqw] inline-block rounded-[0.4cqw] bg-[#337ab7] px-[2cqw] py-[0.8cqw]">Read More</span>
          </div>
        </div>
        <span className="absolute left-[2cqw] top-1/2 -translate-y-1/2 text-white/80" style={{ fontSize: "4cqw" }}>‹</span>
        <span className="absolute right-[2cqw] top-1/2 -translate-y-1/2 text-white/80" style={{ fontSize: "4cqw" }}>›</span>
        <span className="absolute bottom-[1.2cqw] left-1/2 flex -translate-x-1/2 gap-[0.8cqw]">
          {[1, 0, 0, 0].map((on, k) => (
            <i key={k} className={`size-[1cqw] rounded-full border border-white ${on ? "bg-white" : ""}`} />
          ))}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-[2.5cqw] px-[3cqw] py-[2.5cqw] text-center">
        {["Residential", "Commercial", "24 Hr Emergency"].map((t) => (
          <div key={t}>
            <span className="mx-auto grid size-[5.5cqw] place-items-center rounded-full bg-[#337ab7] text-white" style={{ fontSize: "2.2cqw" }}>
              ✓
            </span>
            <p className="mt-[1cqw] font-semibold" style={{ fontSize: "1.7cqw" }}>
              {t}
            </p>
            <p className="mt-[0.6cqw] text-[#777]">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.</p>
            <p className="mt-[0.6cqw] text-[#337ab7]">Learn More »</p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-[#f5f5f5] px-[3cqw] py-[1.2cqw] text-[#999]">© 2016 Northline Plumbing &amp; Heating | Call 905-555-0199 | Website by WebPro</div>
    </div>
  );
}

/** New site: clear promise, real photo, one-tap actions, proof. */
function NewSite() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f6f4ef] text-[#14212b]" style={{ fontSize: "1.4cqw" }}>
      <div className="flex items-center justify-between px-[3.5cqw] py-[2cqw]">
        <span className="font-display font-bold" style={{ fontSize: "2.1cqw" }}>
          Northline <span className="text-[#1f6f8b]">Plumbing</span>
        </span>
        <span className="flex items-center gap-[2.4cqw] text-[#46525c]">
          <span>Services</span>
          <span>Reviews</span>
          <span>Areas</span>
          <span className="rounded-[0.9cqw] bg-[#14212b] px-[1.8cqw] py-[0.9cqw] font-semibold text-white">Call 24/7</span>
        </span>
      </div>
      <div className="grid grid-cols-[1.1fr_1fr] gap-[3cqw] px-[3.5cqw]">
        <div className="pt-[2cqw]">
          <p className="flex items-center gap-[0.8cqw] text-[#46525c]">
            <i className="size-[0.9cqw] rounded-full bg-[#1e8e3e]" /> On call now in Mississauga
          </p>
          <p className="mt-[1.4cqw] font-display font-bold leading-[1] tracking-[-0.035em]" style={{ fontSize: "5.4cqw" }}>
            Leaks fixed today. Not next week.
          </p>
          <p className="mt-[1.6cqw] text-[#46525c]" style={{ fontSize: "1.6cqw" }}>
            Licensed plumbers, upfront prices, and a 2-year guarantee on every job.
          </p>
          <div className="mt-[2.4cqw] flex gap-[1.2cqw]">
            <span className="rounded-[0.9cqw] bg-[#f2b33d] px-[2.4cqw] py-[1.2cqw] font-bold">Call now</span>
            <span className="rounded-[0.9cqw] border border-[#14212b]/20 bg-white px-[2.4cqw] py-[1.2cqw] font-semibold">Get a quote</span>
          </div>
          <div className="mt-[2.6cqw] flex items-center gap-[1.2cqw]">
            <span className="text-[#f4b400]">★★★★★</span>
            <span>
              <b>4.9</b> from 212 Google reviews
            </span>
          </div>
        </div>
        <div className="relative h-[42cqw] overflow-hidden rounded-[2cqw]">
          <img src={PHOTO} alt="" className="absolute inset-0 size-full object-cover object-[20%_30%]" />
          <div className="absolute bottom-[1.5cqw] left-[1.5cqw] rounded-[1.2cqw] bg-white/95 px-[1.6cqw] py-[1.2cqw] shadow">
            <p className="text-[#46525c]">Booked today</p>
            <p className="font-display font-bold" style={{ fontSize: "2.4cqw" }}>
              14 jobs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Drag (or use arrow keys) to compare the old site with the new one. */
export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (e: PointerEvent) => {
    if (!dragging.current || !frame.current) return;
    const r = frame.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <i key={i} className="size-2.5 rounded-full bg-line" />
          ))}
        </span>
        <span className="flex-1 truncate rounded-full bg-bg-alt px-3 py-1 text-center text-tiny text-ink-3">northlineplumbing.ca</span>
      </div>
      <div
        ref={frame}
        className="relative aspect-[16/10] cursor-ew-resize touch-pan-y select-none overflow-hidden [container-type:inline-size]"
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e);
        }}
        onPointerMove={move}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        aria-hidden
      >
        <NewSite />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <OldSite />
        </div>
        <span className="absolute bottom-3 left-3 rounded-sm bg-ink/80 px-2 py-1 text-tiny text-white">{before}</span>
        <span className="absolute bottom-3 right-3 rounded-sm bg-ink/80 px-2 py-1 text-tiny text-white">{after}</span>
        <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.15)]" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-md">
            <svg viewBox="0 0 20 20" className="size-5" fill="none">
              <path d="M7 6l-4 4 4 4M13 6l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
      {/* Keyboard / screen reader control for the same slider */}
      <label className="flex items-center gap-3 px-4 py-3 text-tiny text-ink-3">
        <span>{before}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare the old website with the new one"
          className="flex-1 accent-[var(--brand)]"
        />
        <span>{after}</span>
      </label>
    </figure>
  );
}
