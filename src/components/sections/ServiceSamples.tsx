import Image from "next/image";
import type { GroupId } from "@/content/services";
import { PhoneX, ChatCircleText, ArrowBendUpLeft, CalendarCheck } from "@phosphor-icons/react/dist/ssr";
import { Stars, GoogleG } from "@/components/ui/Stars";

// Real-looking sample work, one per service group. All decorative (aria-hidden):
// the group text next to it carries the meaning. Sample businesses are not clients.

function Websites() {
  return (
    <div className="media-reveal parallax relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-xl">
      <Image src="/images/sample-website-phone.webp" alt="" fill sizes="(min-width: 1024px) 420px, 90vw" className="object-cover" />
    </div>
  );
}

function GetFound() {
  return (
    <div className="mx-auto w-full max-w-[28rem] overflow-hidden rounded-xl border border-line bg-surface text-[13px] shadow-lg">
      {/* map strip */}
      <svg viewBox="0 0 400 140" className="block w-full bg-[#eef1ec]">
        <path d="M0 95 C80 80 120 120 200 100 S330 60 400 75" stroke="#fff" strokeWidth="12" fill="none" />
        <path d="M120 0 L150 140 M290 0 L260 140" stroke="#fff" strokeWidth="8" />
        <path d="M0 30 H400" stroke="#fff" strokeWidth="5" />
        <rect x="310" y="95" width="70" height="40" rx="6" fill="#d7e8d0" />
        {[
          [205, 62, true],
          [90, 50, false],
          [330, 40, false],
        ].map(([x, y, main], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M0 0 C-11 -13 -11 -26 0 -26 C11 -26 11 -13 0 0Z" fill={main ? "#ea4335" : "#9aa3a8"} />
            <circle cy="-17" r="4" fill="#fff" />
          </g>
        ))}
      </svg>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <GoogleG className="size-4" />
        <span className="text-ink-2">dentist near me</span>
      </div>
      <ol>
        {[
          { n: "Bright Smile Dental", r: 4.8, c: 318, d: "Open · Closes 7 PM", top: true },
          { n: "Lakeshore Family Dentistry", r: 4.5, c: 96, d: "Open · Closes 6 PM" },
          { n: "Oak Dental Care", r: 4.3, c: 54, d: "Closes soon" },
        ].map((b) => (
          <li key={b.n} className={`flex items-start justify-between gap-3 border-b border-line px-4 py-3 last:border-0 ${b.top ? "bg-tint/40" : ""}`}>
            <div>
              <p className="font-semibold">{b.n}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-ink-2">
                {b.r} <Stars value={b.r} className="size-3" /> ({b.c})
              </p>
              <p className="mt-0.5 text-tiny text-ink-3">{b.d}</p>
            </div>
            {b.top && (
              <span className="flex gap-1.5 pt-1">
                {["Website", "Call"].map((a) => (
                  <span key={a} className="rounded-full border border-line px-2.5 py-1 text-tiny text-[#1a73e8]">
                    {a}
                  </span>
                ))}
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="m-3 rounded-lg bg-bg-alt p-3">
        <p className="text-tiny text-ink-3">AI answer</p>
        <p className="mt-1 text-ink-2">
          For a family dentist in Oakville, <span className="font-semibold text-ink">Bright Smile Dental</span> is highly rated, with 318 reviews and evening hours.
        </p>
      </div>
    </div>
  );
}

function Social() {
  const tiles = [
    ["#d9c7b8", "Before / After"],
    ["#2c2a28", "Balayage"],
    ["#c9b29b", ""],
    ["#e8ddd2", "Book via link in bio"],
    ["#a58a74", ""],
    ["#3d3936", "Meet Sara"],
    ["#efe6dc", "Holiday hours"],
    ["#b89f8a", ""],
    ["#5a504a", "Reel · 12.4k"],
  ];
  return (
    <div className="mx-auto w-full max-w-[24rem] overflow-hidden rounded-[28px] border-[7px] border-[#1b1b1a] bg-white text-[12px] text-[#111] shadow-lg">
      <div className="flex items-center gap-4 px-4 pb-3 pt-5">
        <span className="rounded-full bg-[conic-gradient(#f9ce34,#ee2a7b,#6228d7,#f9ce34)] p-[2.5px]">
          <span className="grid size-14 place-items-center rounded-full border-2 border-white bg-[#2c2a28] font-display text-lg font-semibold text-white">S9</span>
        </span>
        <div className="grid flex-1 grid-cols-3 text-center">
          {[
            ["214", "posts"],
            ["8,940", "followers"],
            ["312", "following"],
          ].map(([n, l]) => (
            <span key={l}>
              <b className="block text-[14px]">{n}</b>
              {l}
            </span>
          ))}
        </div>
      </div>
      <p className="px-4 font-semibold">Studio Nine Salon</p>
      <p className="px-4 pb-3 text-[#555]">Colour · Cuts · Queen St W, Toronto</p>
      <div className="grid grid-cols-3 gap-[2px]">
        {tiles.map(([bg, t], i) => (
          <div key={i} className="relative grid aspect-square place-items-center p-2 text-center font-display text-[13px] font-semibold leading-tight" style={{ background: bg, color: i % 3 === 1 || i === 5 || i === 8 ? "#fff" : "#2c2a28" }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function AdsLeads() {
  return (
    <div className="relative mx-auto w-full max-w-[25rem]">
      <div className="overflow-hidden rounded-xl border border-line bg-white text-[13px] text-[#1c1e21] shadow-lg">
        <div className="flex items-center gap-2.5 p-3.5">
          <span className="grid size-9 place-items-center rounded-full bg-[#0f3d32] text-[12px] font-semibold text-white">PS</span>
          <span>
            <b className="block">Priya Shah, Realtor</b>
            <span className="text-tiny text-[#65676b]">Sponsored</span>
          </span>
        </div>
        <p className="px-3.5 pb-3">Thinking of selling in Brampton? Find out what your home is worth in 60 seconds. Free, no obligation.</p>
        <div className="grid aspect-[1.4] place-items-center bg-[#e9e2d4] p-8 text-center">
          <p className="font-display text-[30px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0f3d32]">
            What&apos;s your
            <br />
            home worth?
          </p>
        </div>
        <div className="flex items-center justify-between bg-[#f0f2f5] px-3.5 py-3">
          <span>
            <span className="block text-tiny uppercase text-[#65676b]">priyashah.ca</span>
            <b>Free home valuation</b>
          </span>
          <span className="rounded-md bg-[#e4e6eb] px-3 py-2 font-semibold">Learn more</span>
        </div>
      </div>
      <div className="pop-in absolute -bottom-6 -left-4 w-[17rem] rounded-lg bg-surface p-3.5 text-[13px] shadow-lg sm:-left-10" style={{ ["--d" as string]: "300ms" }}>
        <p className="flex justify-between text-tiny text-ink-3">
          <span>New lead · Facebook</span>
          <span>2 min ago</span>
        </p>
        <p className="mt-1 font-semibold">Raj K. wants a home valuation</p>
        <p className="text-ink-2">3 bed semi · Springdale · selling in spring</p>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <div className="media-reveal parallax relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-xl">
      <Image src="/images/sample-brand-flatlay.webp" alt="" fill sizes="(min-width: 1024px) 560px, 90vw" className="object-cover" />
    </div>
  );
}

function Ai() {
  const steps = [
    { Icon: PhoneX, tag: "Trigger", title: "Missed call", body: "(905) 555-0172 · 7:48 PM" },
    { Icon: ChatCircleText, tag: "AI agent", title: "Text sent in 30 seconds", body: "“Sorry we missed you! Want to book a physio visit?”" },
    { Icon: ArrowBendUpLeft, tag: "Reply", title: "“Yes, lower back pain, evenings?”", body: "AI checks the calendar" },
    { Icon: CalendarCheck, tag: "Calendar", title: "Booked: Fri 6:30 PM", body: "Added to calendar · reminder set", done: true },
  ];
  return (
    <div className="dot-grid mx-auto w-full max-w-[26rem] rounded-xl border border-line p-6">
      <ol className="relative grid gap-5">
        <span className="absolute bottom-6 left-[19px] top-6 w-px bg-line" />
        <span className="flow-dot absolute left-[16px] top-6 size-[7px] rounded-full bg-brand" />
        {steps.map((s) => (
          <li key={s.tag} className="relative flex gap-4">
            <span className={`relative z-10 mt-1 grid size-10 shrink-0 place-items-center rounded-md border text-tiny font-semibold ${s.done ? "border-brand bg-brand text-brand-ink" : "border-line bg-surface text-ink-2"}`}>
              <s.Icon className="size-[18px]" />
            </span>
            <div className="flex-1 rounded-lg border border-line bg-surface px-4 py-3 text-[13px] shadow-sm">
              <p className="text-tiny text-ink-3">{s.tag}</p>
              <p className="mt-0.5 font-semibold">{s.title}</p>
              <p className="text-ink-2">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const samples: Record<GroupId, () => React.JSX.Element> = {
  websites: Websites,
  "get-found": GetFound,
  social: Social,
  "ads-leads": AdsLeads,
  brand: Brand,
  ai: Ai,
};
