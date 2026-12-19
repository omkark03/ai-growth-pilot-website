"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef, useState, type PointerEvent } from "react";

const PHOTO = "/images/sample-website-phone.webp";

/** Old site, the way many local sites still look (built ~2016). Sizes in cqw so it scales with the frame. */
function OldSite() {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-white text-[#333]" style={{ fontSize: "1.3cqw", fontFamily: "Arial, Helvetica, sans-serif" }}>
      {/* top strip + navbar */}
      <div className="flex justify-between bg-[#2e6da4] px-[2.5cqw] py-[0.5cqw] text-white" style={{ fontSize: "1.1cqw" }}>
        <span>Serving the GTA since 1998!!</span>
        <span>Call Us: 905-555-0199</span>
      </div>
      <div className="flex items-center justify-between bg-[#222] px-[2.5cqw] py-[1.3cqw] text-[#9d9d9d]">
        <span className="text-white" style={{ fontSize: "1.9cqw", fontFamily: "Georgia, serif" }}>
          Northline Plumbing &amp; Heating
        </span>
        <span className="flex gap-[1.6cqw]">
          <span className="text-white">Home</span>
          <span>About Us</span>
          <span>Services</span>
          <span>Gallery</span>
          <span>Testimonials</span>
          <span>Contact</span>
        </span>
      </div>
      {/* carousel */}
      <div className="relative h-[34%] shrink-0 overflow-hidden">
        <img src={PHOTO} alt="" className="absolute inset-0 size-full object-cover object-[10%_45%] saturate-[1.4] contrast-[0.85] sepia-[0.15]" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 grid place-items-center text-center text-white">
          <div>
            <p className="font-bold italic" style={{ fontSize: "3.2cqw", textShadow: "2px 2px 4px rgba(0,0,0,.8)" }}>
              Quality Plumbing Services You Can Trust!
            </p>
            <span className="mt-[1.4cqw] inline-block rounded-[0.4cqw] border border-[#2e6da4] bg-[#337ab7] px-[2cqw] py-[0.7cqw]">Read More &raquo;</span>
          </div>
        </div>
        <span className="absolute left-[2cqw] top-1/2 -translate-y-1/2 text-white/80" style={{ fontSize: "4cqw" }}>&lsaquo;</span>
        <span className="absolute right-[2cqw] top-1/2 -translate-y-1/2 text-white/80" style={{ fontSize: "4cqw" }}>&rsaquo;</span>
        <span className="absolute bottom-[1.2cqw] left-1/2 flex -translate-x-1/2 gap-[0.8cqw]">
          {[1, 0, 0, 0].map((on, k) => (
            <i key={k} className={`size-[1cqw] rounded-full border border-white ${on ? "bg-white" : ""}`} />
          ))}
        </span>
      </div>
      {/* welcome text */}
      <div className="px-[3cqw] pt-[2cqw] text-center">
        <p className="text-[#337ab7]" style={{ fontSize: "2.3cqw", fontFamily: "Georgia, serif" }}>
          Welcome to Northline Plumbing &amp; Heating
        </p>
        <p className="mx-auto mt-[0.8cqw] max-w-[80%] text-[#666]">
          We are a family owned and operated company. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Click here to learn more about our company and our services!!
        </p>
      </div>
      <div className="grid grid-cols-3 gap-[2.5cqw] px-[3cqw] py-[2cqw] text-center">
        {["Residential", "Commercial", "24 Hr Emergency"].map((t) => (
          <div key={t}>
            <span className="mx-auto grid size-[4.6cqw] place-items-center rounded-full bg-[#337ab7] text-white" style={{ fontSize: "2cqw" }}>
              &#10003;
            </span>
            <p className="mt-[0.8cqw] font-bold" style={{ fontSize: "1.6cqw" }}>
              {t}
            </p>
            <p className="mt-[0.5cqw] text-[#666]">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do.</p>
            <p className="mt-[0.5cqw] text-[#337ab7] underline">Learn More &raquo;</p>
          </div>
        ))}
      </div>
      <div className="mt-auto bg-[#222] px-[3cqw] py-[1.2cqw] text-center text-[#999]">
        &copy; 2016 Northline Plumbing &amp; Heating | 905-555-0199 | Website by WebPro | Visitors: 004213
      </div>
    </div>
  );
}

/**
 * New site: full-bleed photo, bold promise, one-tap actions, live proof and an AI chat.
 * The photo subject sits on the left and the promise on the right, so at the default
 * slider position the new headline is what you see next to the old site.
 */
function NewSite() {
  const amber = "linear-gradient(135deg,#ffcf5c,#ff9f1c)";
  const glass = "border border-white/15 bg-white/10 backdrop-blur-md";
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#071a24] text-white" style={{ fontSize: "1.3cqw" }}>
      <img src={PHOTO} alt="" className="absolute inset-0 size-full object-cover object-[18%_35%]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,26,36,0.15)_0%,rgba(7,26,36,0.55)_38%,rgba(7,26,36,0.94)_58%,#071a24_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#071a24] to-transparent" />
      <div className="absolute right-[-10%] top-[-20%] size-[45cqw] rounded-full bg-[#ff9f1c]/20 blur-[6cqw]" />

      {/* nav */}
      <div className="relative flex items-center justify-between px-[3cqw] py-[1.8cqw]">
        <span className="flex items-center gap-[0.9cqw] font-display font-bold tracking-[-0.02em]" style={{ fontSize: "1.9cqw" }}>
          <span className="grid size-[2.9cqw] place-items-center rounded-[0.8cqw] text-[#071a24]" style={{ background: amber, fontSize: "1.5cqw" }}>
            N
          </span>
          Northline
        </span>
        <span className={`flex items-center gap-[2.2cqw] rounded-full py-[0.6cqw] pl-[2.2cqw] pr-[0.6cqw] ${glass}`}>
          <span className="text-white/75">Services</span>
          <span className="text-white/75">Reviews</span>
          <span className="text-white/75">Areas</span>
          <span className="rounded-full px-[1.8cqw] py-[0.8cqw] font-semibold text-[#071a24]" style={{ background: amber }}>
            Book online
          </span>
        </span>
      </div>

      {/* hero copy, right side */}
      <div className="relative ml-auto mr-[3cqw] mt-[2.5cqw] w-[49%]">
        <p className={`inline-flex items-center gap-[0.8cqw] rounded-full px-[1.3cqw] py-[0.5cqw] text-white/85 ${glass}`}>
          <i className="relative size-[0.9cqw] rounded-full bg-[#34d399] shadow-[0_0_0_0.4cqw_rgba(52,211,153,0.25)]" /> 3 plumbers on call now in Mississauga
        </p>
        <p className="mt-[1.6cqw] font-display font-bold leading-[0.98] tracking-[-0.035em]" style={{ fontSize: "5.2cqw" }}>
          Leaks fixed <span className="bg-clip-text text-transparent" style={{ backgroundImage: amber }}>today.</span>
          <span className="block text-white/55">Not next week.</span>
        </p>
        <p className="mt-[1.5cqw] max-w-[90%] text-white/75" style={{ fontSize: "1.5cqw" }}>
          Licensed plumbers, upfront prices and a 2-year guarantee on every job.
        </p>
        <div className="mt-[2cqw] flex gap-[1.2cqw]">
          <span className="flex items-center gap-[0.8cqw] rounded-full px-[2.4cqw] py-[1.2cqw] font-bold text-[#071a24] shadow-[0_1cqw_3cqw_-1cqw_rgba(255,159,28,0.8)]" style={{ background: amber }}>
            <svg viewBox="0 0 16 16" className="size-[1.4cqw]" fill="currentColor" aria-hidden>
              <path d="M3.6 1.5l2.3.4 1 3-1.6 1.3a9 9 0 004.5 4.5l1.3-1.6 3 1 .4 2.3c-.1.9-.9 1.6-1.8 1.6A11.9 11.9 0 012 3.3c0-.9.7-1.7 1.6-1.8z" />
            </svg>
            Call now
          </span>
          <span className={`rounded-full px-[2.4cqw] py-[1.2cqw] font-semibold ${glass}`}>Get a free quote</span>
        </div>
        <div className="mt-[2cqw] flex items-center gap-[1.4cqw] text-white/70">
          <span className="flex">
            {["#f97316", "#38bdf8", "#a78bfa", "#34d399"].map((c, k) => (
              <i key={c} className="size-[2.6cqw] rounded-full border-[0.25cqw] border-[#071a24]" style={{ background: c, marginLeft: k ? "-0.9cqw" : 0 }} />
            ))}
          </span>
          <span>
            <span className="text-[#ffcf5c]">&#9733;&#9733;&#9733;&#9733;&#9733;</span> <b className="text-white">4.9</b> from 212 Google reviews
          </span>
        </div>
      </div>

      {/* floating proof on the photo side */}
      <div className={`absolute left-[3cqw] top-[36%] w-[21cqw] rounded-[1.4cqw] p-[1.4cqw] ${glass}`}>
        <p className="text-white/70">Booked this week</p>
        <p className="font-display font-bold" style={{ fontSize: "2.6cqw" }}>
          46 jobs <span className="text-[#34d399]" style={{ fontSize: "1.3cqw" }}>+38%</span>
        </p>
        <div className="mt-[0.8cqw] flex h-[4cqw] items-end gap-[0.6cqw]">
          {[35, 50, 42, 64, 58, 80, 100].map((h, k) => (
            <i key={k} className="flex-1 rounded-t-[0.3cqw]" style={{ height: `${h}%`, background: k === 6 ? amber : "rgba(255,255,255,0.25)" }} />
          ))}
        </div>
      </div>

      {/* AI chat bubble */}
      <div className="absolute bottom-[3cqw] right-[3cqw] flex items-end gap-[1cqw]">
        <div className="max-w-[26cqw] rounded-[1.4cqw] rounded-br-[0.3cqw] bg-white px-[1.5cqw] py-[1.1cqw] text-[#071a24] shadow-[0_1.5cqw_3cqw_-1cqw_rgba(0,0,0,0.5)]">
          <p className="font-semibold" style={{ fontSize: "1.1cqw", color: "#ff9f1c" }}>
            AI assistant · replies in seconds
          </p>
          <p className="mt-[0.3cqw]">Hi! I can get a plumber to you tonight. Want the 7:30 PM slot?</p>
        </div>
        <span className="grid size-[4.2cqw] shrink-0 place-items-center rounded-full font-display font-bold text-[#071a24]" style={{ background: amber, fontSize: "1.6cqw" }}>
          N
        </span>
      </div>

      {/* trust strip */}
      <div className="absolute bottom-[3cqw] left-[3cqw] flex gap-[2.2cqw] text-white/70">
        {["Licensed and insured", "Upfront prices", "2-year guarantee"].map((t) => (
          <span key={t} className="flex items-center gap-[0.6cqw]">
            <span className="text-[#ffcf5c]">&#10003;</span> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Drag (or use arrow keys) to compare the old site with the new one. */
export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(46);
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
        <span className="rounded-sm bg-ink/80 px-2 py-0.5 text-tiny text-white">{before}</span>
        <span className="flex-1 truncate rounded-full bg-bg-alt px-3 py-1 text-center text-tiny text-ink-3">northlineplumbing.ca</span>
        <span className="rounded-sm bg-accent-text px-2 py-0.5 text-tiny text-white">{after}</span>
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
