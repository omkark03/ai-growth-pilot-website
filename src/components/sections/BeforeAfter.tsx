"use client";

import { useRef, useState, type PointerEvent } from "react";

/** Old site (dated on purpose). Sizes in cqw so it scales with the frame. */
function OldSite() {
  return (
    <div className="absolute inset-0 bg-[#d8d8d8] font-serif text-[#000]" style={{ fontSize: "1.45cqw" }}>
      <div className="bg-[#000080] px-[2cqw] py-[1.2cqw] text-center text-[#ffff00]" style={{ fontSize: "2.6cqw", fontFamily: "Times New Roman, serif" }}>
        ★ Welcome to NORTHLINE PLUMBING &amp; HEATING ★
      </div>
      <div className="flex gap-[1.5cqw] bg-[#c0c0c0] px-[2cqw] py-[0.6cqw] text-[#0000ee] underline">
        {["Home", "About Us", "Services", "Coupons!!", "Contact Us", "Links"].map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_2.2fr] gap-[1.5cqw] p-[2cqw]">
        <div className="grid content-start gap-[1cqw]">
          <div className="grid aspect-[4/3] place-items-center border-2 border-[#808080] bg-[#a9b8c9] text-[#333]">[ stock photo ]</div>
          <div className="border border-[#808080] bg-white p-[1cqw]">Hits: 004817</div>
          <div className="border border-[#808080] bg-white p-[1cqw] text-[#ff0000]">Best viewed in Internet Explorer</div>
        </div>
        <div className="bg-white p-[1.5cqw] leading-tight">
          <p className="font-bold" style={{ fontSize: "2.2cqw" }}>
            Family Owned and Operated Since 1987!!!
          </p>
          <p className="mt-[1cqw]">
            We are a full service plumbing company serving the greater area with residential and commercial plumbing services including drains, water heaters, sump pumps, backflow, renovations, emergency service and much more. Please call our office during business hours Monday to Friday 8:30am to 4:30pm for a quote. We accept cash and cheque.
          </p>
          <p className="mt-[1cqw] text-[#0000ee] underline">Click here for more information</p>
          <p className="mt-[1cqw]">Phone: 905-555-0199 &nbsp; Fax: 905-555-0198</p>
        </div>
      </div>
    </div>
  );
}

/** New site: clean, fast, clear actions. */
function NewSite() {
  return (
    <div className="absolute inset-0 bg-[#f6f4ef] text-[#14212b]" style={{ fontSize: "1.45cqw" }}>
      <div className="flex items-center justify-between px-[3cqw] py-[1.8cqw]">
        <span className="font-display font-bold" style={{ fontSize: "2cqw" }}>
          Northline <span className="text-[#1f6f8b]">Plumbing</span>
        </span>
        <span className="flex items-center gap-[2.2cqw] text-[#46525c]">
          <span>Services</span>
          <span>Reviews</span>
          <span>Areas</span>
          <span className="rounded-[0.8cqw] bg-[#14212b] px-[1.6cqw] py-[0.8cqw] text-white">Call 24/7</span>
        </span>
      </div>
      <div className="mx-[3cqw] grid grid-cols-[1.3fr_1fr] gap-[3cqw] rounded-[1.6cqw] bg-gradient-to-br from-[#16384a] to-[#0f2533] p-[4cqw] text-white">
        <div>
          <p className="opacity-70">Mississauga · Brampton · Oakville</p>
          <p className="mt-[1cqw] font-display font-bold leading-[1.02] tracking-[-0.03em]" style={{ fontSize: "4.6cqw" }}>
            Leaks fixed today.
            <br />
            Not next week.
          </p>
          <p className="mt-[1.4cqw] max-w-[90%] opacity-80">Licensed plumbers on call 24/7. Upfront prices before we start.</p>
          <div className="mt-[2.2cqw] flex gap-[1cqw]">
            <span className="rounded-[0.8cqw] bg-[#f2b33d] px-[2cqw] py-[1cqw] font-bold text-[#14212b]">Call now</span>
            <span className="rounded-[0.8cqw] border border-white/40 px-[2cqw] py-[1cqw]">Get a quote</span>
          </div>
        </div>
        <div className="grid content-end gap-[1cqw]">
          <div className="rounded-[1cqw] bg-white/10 p-[1.5cqw]">
            <p className="text-[#f2b33d]">★★★★★</p>
            <p className="mt-[0.4cqw]">4.9 from 212 Google reviews</p>
          </div>
          <div className="rounded-[1cqw] bg-white/10 p-[1.5cqw]">Same-day service · 7 days a week</div>
        </div>
      </div>
      <div className="mx-[3cqw] mt-[2cqw] grid grid-cols-4 gap-[1.2cqw]">
        {["Leaks & bursts", "Drains", "Water heaters", "Sump pumps"].map((s) => (
          <div key={s} className="rounded-[1cqw] border border-[#e6e1d6] bg-white p-[1.4cqw] font-semibold">
            {s}
          </div>
        ))}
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
