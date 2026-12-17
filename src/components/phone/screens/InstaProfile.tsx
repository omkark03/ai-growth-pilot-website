import type { CSSProperties } from "react";
import { phoneSamples } from "@/content/home-samples";
import { AutoScroll } from "../AutoScroll";
import { Chevron, Grid, Lock, Menu, Reels, Tag } from "../icons";
import { Avatar, IgTabBar, Plus, Verified } from "./insta";

// Social: a real Instagram profile for a salon. Grid "photos" are drawn with
// layered gradients (hair colour, salon light) so they read as photos at this size.

const strands = "repeating-linear-gradient(100deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 6px)";
const shade = "radial-gradient(120% 80% at 70% 20%, rgb(255 255 255 / 0.35), transparent 55%)";
const tiles: string[] = [
  `${strands}, linear-gradient(90deg, #4a3428 0 49.5%, #fff 49.5% 50.5%, transparent 50.5%), linear-gradient(165deg, #3b2a20, #8a5f3d 45%, #d9b583 80%, #f1dcb8)`,
  `${shade}, radial-gradient(circle at 50% 38%, #e8c7a8 0 15%, transparent 15.5%), radial-gradient(ellipse 45% 55% at 50% 45%, #2a1d16 0 70%, transparent 71%), linear-gradient(#d7cfc6, #b9ada0)`,
  `${strands}, ${shade}, linear-gradient(160deg, #2f2119, #6b4a32 35%, #b98a5a 65%, #ecd2a6)`,
  `radial-gradient(circle at 30% 30%, #fff8ec 0 8%, transparent 9%), radial-gradient(circle at 72% 30%, #fff8ec 0 8%, transparent 9%), linear-gradient(180deg, #e9d9c6 0 55%, #3a3430 55% 58%, #c9b29b 58%)`,
  `linear-gradient(#f4ece2, #e7dccf)`,
  `${strands}, ${shade}, linear-gradient(150deg, #1d1716, #4a2f2b 40%, #8f4f44 70%, #c98b73)`,
  `${shade}, radial-gradient(circle at 50% 36%, #d9a985 0 14%, transparent 14.5%), radial-gradient(ellipse 48% 60% at 50% 42%, #b9875a 0 70%, transparent 71%), linear-gradient(#efe5da, #d8c8b6)`,
  `linear-gradient(90deg, transparent 0 18%, #c7b8a5 18% 22%, transparent 22% 60%, #c7b8a5 60% 64%, transparent 64%), linear-gradient(180deg, #a8b9c2 0 40%, #6f5a49 40% 44%, #d6c7b3 44%)`,
  `${strands}, ${shade}, linear-gradient(170deg, #5d4636, #a17c57 50%, #e0c39b)`,
];
const dark = [false, false, true, false, false, true, false, false, true];
const reel = [1, 5];

export function InstaProfile() {
  const c = phoneSamples.social;
  return (
    <div className="absolute inset-0 flex flex-col bg-white text-[#0a0a0a]">
      <div className="h-[44px] shrink-0" />
      <div className="flex h-[40px] shrink-0 items-center justify-between px-3.5">
        <span className="flex items-center gap-1 text-[17px] font-bold tracking-[-0.01em]">
          <Lock className="size-[11px]" />
          {c.handle}
          <Chevron className="size-[12px]" />
        </span>
        <span className="flex gap-4">
          <Plus className="size-[22px]" />
          <Menu className="size-[22px]" />
        </span>
      </div>
      <AutoScroll dur={14} delay={1.8}>
        <div className="flex items-center gap-3 px-3.5 pt-2">
          <Avatar text={c.initials} size={74} ring />
          <div className="grid flex-1 grid-cols-3 text-center text-[10.5px] leading-tight">
            {c.stats.map(([n, l]) => (
              <span key={l}>
                <b className="block text-[14px] font-semibold">{n}</b>
                {l}
              </span>
            ))}
          </div>
        </div>
        <div className="px-3.5 pt-2.5 text-[12px] leading-[1.35]">
          <p className="flex items-center gap-1 font-semibold">
            {c.name} <Verified />
          </p>
          <p className="text-[#737373]">{c.category}</p>
          {c.bio.map((b) => (
            <p key={b}>{b}</p>
          ))}
          <p className="font-semibold text-[#00376b]">{c.link}</p>
        </div>
        <div className="flex gap-1.5 px-3.5 pt-3">
          {c.buttons.map((b, i) => (
            <span key={b} className={`flex-1 rounded-lg py-[7px] text-center text-[12.5px] font-semibold ${i === 0 ? "bg-[#0095f6] text-white" : "bg-[#efefef]"}`}>
              {b}
            </span>
          ))}
        </div>
        <div className="flex gap-3.5 overflow-hidden px-3.5 pb-1 pt-4">
          {c.highlights.map((h, i) => (
            <span key={h} className="flex w-[54px] shrink-0 flex-col items-center gap-1 text-[10.5px]">
              <span className="rounded-full border border-[#dbdbdb] p-[2.5px]">
                <span className="block size-[48px] rounded-full" style={{ background: tiles[(i * 2) % tiles.length] }} />
              </span>
              {h}
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 border-b border-[#efefef] text-[#737373]">
          <span className="flex justify-center border-b-[1.5px] border-[#0a0a0a] pb-2 text-[#0a0a0a]">
            <Grid className="size-[21px]" />
          </span>
          <span className="flex justify-center pb-2">
            <Reels className="size-[21px]" />
          </span>
          <span className="flex justify-center pb-2">
            <Tag className="size-[21px]" />
          </span>
        </div>
        <div className="grid grid-cols-3 gap-[1.5px] pb-1">
          {tiles.map((bg, i) => (
            <div key={i} className="relative grid aspect-[3/4] place-items-center px-1.5 text-center" style={{ background: bg } as CSSProperties}>
              {i === 0 && (
                <span className="absolute inset-x-1 bottom-1.5 flex justify-around text-[8.5px] font-bold tracking-[0.08em] text-white">
                  <span>BEFORE</span>
                  <span>AFTER</span>
                </span>
              )}
              {i > 0 && c.tiles[i] && (
                <span className={`rounded px-1.5 py-0.5 text-[11px] font-bold leading-tight ${dark[i] ? "text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.45)]" : "bg-white/85 text-[#2c2a28]"}`}>{c.tiles[i]}</span>
              )}
              {reel.includes(i) && <Reels className="absolute right-1.5 top-1.5 size-[14px] text-white drop-shadow" />}
            </div>
          ))}
        </div>
      </AutoScroll>
      <IgTabBar me={c.initials} />
    </div>
  );
}
