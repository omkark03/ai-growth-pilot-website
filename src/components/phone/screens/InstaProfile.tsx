import { phoneSamples } from "@/content/home-samples";
import { AutoScroll } from "../AutoScroll";
import { Chevron, Grid, Lock, Menu, Reels, Tag } from "../icons";
import { Avatar, IgTabBar, Plus, Verified } from "./insta";

// Social: a real Instagram profile for a salon, with the salon's photos.
/* eslint-disable @next/next/no-img-element -- small decorative images inside the phone mock */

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
          <Avatar text={c.initials} img={c.logo} size={74} ring />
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
          {c.highlights.map((h) => (
            <span key={h.label} className="flex w-[54px] shrink-0 flex-col items-center gap-1 text-[10.5px]">
              <span className="rounded-full border border-[#dbdbdb] p-[2.5px]">
                <img src={h.image} alt="" loading="lazy" className="block size-[48px] rounded-full object-cover" />
              </span>
              {h.label}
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
          {c.posts.map((p, i) => (
            <div key={p.image} className="relative grid aspect-[3/4] place-items-center overflow-hidden px-1.5 text-center">
              <img src={p.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
              {i === 0 && (
                <span className="absolute inset-x-1 bottom-1.5 flex justify-around text-[8.5px] font-bold tracking-[0.08em] text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.5)]">
                  <span>BEFORE</span>
                  <span>AFTER</span>
                </span>
              )}
              {p.text && <span className="relative text-[11px] font-bold leading-tight text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">{p.text}</span>}
              {p.reel && <Reels className="absolute right-1.5 top-1.5 size-[14px] text-white drop-shadow" />}
            </div>
          ))}
        </div>
      </AutoScroll>
      <IgTabBar me={c.initials} />
    </div>
  );
}
