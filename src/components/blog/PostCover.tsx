/* eslint-disable @next/next/no-img-element */
import type { Post } from "@/content/blog";

/**
 * Post cover. A drawn scene (sizes in cqw, so it scales with the card) until real photos
 * are added: set `cover: { src, alt }` in the post file and the image is used instead.
 */
export function PostCover({ post, className = "" }: { post: Post; className?: string }) {
  const c = post.cover;
  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-lg [container-type:inline-size] ${className}`}>
      {"src" in c ? <img src={c.src} alt={c.alt} className="absolute inset-0 size-full object-cover" /> : <Art kind={c.art} />}
    </div>
  );
}

function Art({ kind }: { kind: "backlinks" | "maps" | "reviews" }) {
  return (
    <div aria-hidden className="absolute inset-0 bg-[linear-gradient(135deg,#eaf0f5,#e0f1ff)] text-ink" style={{ fontSize: "2.4cqw" }}>
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(10_26_44/0.12)_1px,transparent_1.2px)] [background-size:3.2cqw_3.2cqw]" />
      {kind === "backlinks" && <Backlinks />}
      {kind === "maps" && <Maps />}
      {kind === "reviews" && <Reviews />}
    </div>
  );
}

const card = "absolute rounded-[1.6cqw] bg-white shadow-[0_1.5cqw_3cqw_-1.5cqw_rgb(10_26_44/0.35)]";

function Backlinks() {
  const sources: [string, string, number, number, boolean][] = [
    ["Local news", "torontolife", 6, 10, true],
    ["Supplier", "partner page", 6, 40, true],
    ["Chamber", "member list", 6, 70, true],
    ["Link farm", "500 links $49", 66, 12, false],
    ["Directory", "trade listing", 66, 68, true],
  ];
  return (
    <>
      <svg viewBox="0 0 100 62.5" className="absolute inset-0 size-full" preserveAspectRatio="none">
        {sources.map(([, , x, y, ok]) => (
          <line key={y + x} x1={x < 50 ? 30 : 66} y1={(y + 8) * 0.625} x2={50} y2={31} stroke={ok ? "#0099ff" : "#b42318"} strokeWidth="0.35" strokeDasharray={ok ? "0" : "1.2 1"} />
        ))}
      </svg>
      {sources.map(([name, sub, x, y, ok]) => (
        <div key={name} className={`${card} px-[1.6cqw] py-[1cqw]`} style={{ left: `${x}%`, top: `${y}%`, width: "28%" }}>
          <p className="flex items-center justify-between font-semibold">
            {name}
            <span className={`grid size-[2.6cqw] place-items-center rounded-full text-white ${ok ? "bg-[#1f7a4d]" : "bg-[#b42318]"}`} style={{ fontSize: "1.6cqw" }}>
              {ok ? "✓" : "✕"}
            </span>
          </p>
          <p className="text-ink-3" style={{ fontSize: "1.8cqw" }}>
            {sub}
          </p>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 grid size-[16cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-center font-display font-semibold text-white shadow-lg" style={{ fontSize: "2.2cqw" }}>
        your
        <br />
        site
      </div>
    </>
  );
}

function Maps() {
  const results: [string, string, boolean][] = [
    ["Northline Plumbing", "4.9 ★ (212)", true],
    ["City Plumbing", "4.6 ★ (88)", false],
    ["FlowRight", "4.4 ★ (41)", false],
  ];
  return (
    <>
      <svg viewBox="0 0 100 62.5" className="absolute inset-0 size-full" preserveAspectRatio="none">
        <path d="M-5 40 C 25 30, 45 55, 105 20" stroke="#fff" strokeWidth="3" fill="none" />
        <path d="M30 -5 C 35 25, 28 45, 40 70" stroke="#fff" strokeWidth="2.2" fill="none" />
        <path d="M70 -5 L 62 70" stroke="#fff" strokeWidth="1.6" fill="none" />
      </svg>
      {[
        [22, 30, true],
        [48, 52, false],
        [60, 22, false],
      ].map(([x, y, me], k) => (
        <span key={k} className={`absolute grid size-[5cqw] -translate-x-1/2 -translate-y-full place-items-center rounded-full rounded-br-none rotate-45 ${me ? "bg-accent" : "bg-ink-3"}`} style={{ left: `${x}%`, top: `${y}%` }}>
          <i className="size-[1.6cqw] -rotate-45 rounded-full bg-white" />
        </span>
      ))}
      <div className={`${card} right-[5%] top-[12%] w-[42%] p-[1.6cqw]`}>
        <p className="rounded-full border border-line px-[1.4cqw] py-[0.6cqw] text-ink-3" style={{ fontSize: "1.8cqw" }}>
          plumber near me
        </p>
        {results.map(([n, r, me], k) => (
          <p key={n} className={`mt-[1cqw] flex items-center gap-[1cqw] rounded-[1cqw] px-[1cqw] py-[0.7cqw] ${me ? "bg-tint" : ""}`} style={{ fontSize: "1.9cqw" }}>
            <b className={`grid size-[2.8cqw] shrink-0 place-items-center rounded-full text-white ${me ? "bg-accent" : "bg-ink-3"}`}>{"ABC"[k]}</b>
            <span className="min-w-0 flex-1 truncate font-semibold">{n}</span>
            <span className="text-ink-3">{r}</span>
          </p>
        ))}
      </div>
    </>
  );
}

function Reviews() {
  return (
    <>
      <div className={`${card} left-[8%] top-[16%] w-[46%] p-[2.2cqw]`}>
        <p className="font-display font-semibold" style={{ fontSize: "5.5cqw", lineHeight: 1 }}>
          4.9
        </p>
        <p className="mt-[0.6cqw] text-[#f4b400]" style={{ fontSize: "3cqw" }}>
          ★★★★★
        </p>
        <p className="text-ink-3">128 Google reviews</p>
        <div className="mt-[1.6cqw] grid gap-[0.7cqw]">
          {[92, 6, 2].map((w, k) => (
            <span key={k} className="flex items-center gap-[1cqw]" style={{ fontSize: "1.7cqw" }}>
              {5 - k}
              <i className="h-[1cqw] flex-1 rounded-full bg-bg-alt">
                <i className="block h-full rounded-full bg-[#f4b400]" style={{ width: `${w}%` }} />
              </i>
            </span>
          ))}
        </div>
      </div>
      <div className={`${card} right-[7%] top-[24%] w-[38%] p-[1.6cqw]`} style={{ fontSize: "1.9cqw" }}>
        <p className="text-ink-3">Text message · now</p>
        <p className="mt-[0.8cqw] rounded-[1.2cqw] rounded-tl-none bg-bg-alt px-[1.4cqw] py-[1cqw]">Thanks again for today, Priya! Mind leaving us a quick review?</p>
        <p className="mt-[0.8cqw] font-semibold text-accent-text">g.page/r/northline</p>
      </div>
      <div className={`${card} bottom-[10%] right-[16%] flex items-center gap-[1cqw] px-[1.6cqw] py-[1cqw]`} style={{ fontSize: "1.9cqw" }}>
        <span className="text-[#f4b400]">★★★★★</span> New review from Priya S.
      </div>
    </>
  );
}
