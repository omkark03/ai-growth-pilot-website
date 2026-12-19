import Image from "next/image";
import type { CSSProperties } from "react";
import { phoneSamples } from "@/content/home-samples";
import { AutoScroll } from "../AutoScroll";
import { Bookmark, Chevron, Comment, Dots, Heart, Send } from "../icons";
import { Avatar, IgTabBar, IgTop, Plus } from "./insta";

// Ads and leads: a sponsored post in the Instagram feed, then the lead lands
// in the CRM as a phone notification.

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const storyBg = ["#d6c3ad", "#2f4858", "#9c6644", "#6d597a", "#b56576"];

export function InstaAd() {
  const c = phoneSamples.ads;
  return (
    <div className="absolute inset-0 flex flex-col bg-white text-[#0a0a0a]">
      <div className="h-[44px] shrink-0" />
      <IgTop>
        <Plus className="size-[22px]" />
        <span className="flex gap-4">
          <Heart className="size-[22px]" />
          <Send className="size-[22px]" />
        </span>
      </IgTop>
      <AutoScroll once delay={0.5} dur={1.6}>
        {/* stories */}
        <div className="flex gap-3 overflow-hidden px-3 pb-2.5 pt-1">
          {c.stories.map((s, i) => (
            <span key={s} className="flex w-[56px] shrink-0 flex-col items-center gap-1 text-[10px] text-[#262626]">
              <Avatar text={s.slice(0, 1).toUpperCase()} size={52} ring={i > 0} bg={storyBg[i]} />
              <span className="w-full truncate text-center">{s}</span>
            </span>
          ))}
        </div>
        {/* sponsored post */}
        <div className="border-t border-[#efefef]">
          <div className="flex items-center gap-2 px-3 py-2">
            <Avatar text={c.initials} img={c.logo} size={30} />
            <span className="flex-1 leading-tight">
              <b className="block text-[12.5px] font-semibold">{c.handle}</b>
              <span className="text-[11px] text-[#262626]">Sponsored</span>
            </span>
            <Dots className="size-[18px]" />
          </div>
          <div className="relative aspect-square overflow-hidden bg-[#0e2a47] text-white">
            <Image src={c.creative.image} alt="" fill sizes="270px" className="object-cover object-[62%_50%]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(8_18_30/0.85))]" />
            <div className="absolute inset-x-4 bottom-4 [text-shadow:0_1px_10px_rgb(0_0_0/0.35)]">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#fdba74]">{c.creative.kicker}</p>
              <p className="mt-1 text-[25px] font-bold leading-none tracking-[-0.02em]">{c.creative.title}</p>
              <p className="mt-1 flex items-baseline gap-2">
                <span className="text-[44px] font-extrabold leading-none tracking-[-0.03em] text-[#fb923c]">{c.creative.price}</span>
                <span className="text-[11.5px] text-white/80">{c.creative.note}</span>
              </p>
            </div>
            <span className="ps-heart absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-lg" style={d(2000)}>
              <Heart filled className="size-[78px]" />
            </span>
          </div>
          <div className="ps-cta flex items-center justify-between px-3 py-2.5 text-[12.5px] font-semibold" style={d(2400)}>
            {c.cta}
            <Chevron dir="right" className="size-[14px]" />
          </div>
          <div className="flex items-center gap-3.5 px-3 pt-2">
            <span className="ps-like" style={d(2000)}>
              <Heart className="size-[23px]" />
            </span>
            <Comment className="size-[22px]" />
            <Send className="size-[22px]" />
            <Bookmark className="ml-auto size-[22px]" />
          </div>
          <div className="px-3 pt-1.5 text-[12px] leading-[1.35]">
            <p className="font-semibold">{c.likes}</p>
            <p>
              <b className="font-semibold">{c.handle}</b> {c.caption}
            </p>
            <p className="pt-0.5 text-[#737373]">{c.comments}</p>
          </div>
        </div>
      </AutoScroll>
      <IgTabBar me="Y" />
      {/* lead notification */}
      <div className="ps-drop absolute inset-x-2 top-[48px] z-10 rounded-[20px] bg-white/85 p-3 shadow-[0_12px_32px_-10px_rgb(0_0_0/0.35)] ring-1 ring-black/5 backdrop-blur-xl" style={d(3200)}>
        <div className="flex gap-2.5">
          <span className="grid size-[36px] shrink-0 place-items-center rounded-[9px] bg-[#0a1a2c]">
            <Image src="/brand/mark-dark.svg" alt="" width={24} height={24} />
          </span>
          <div className="min-w-0 flex-1 text-[12px] leading-[1.3]">
            <p className="flex justify-between text-[10.5px] text-[#6b6b6b]">
              <span className="font-semibold tracking-[0.04em]">{c.notice.app}</span>
              {c.notice.when}
            </p>
            <p className="font-semibold">{c.notice.title}</p>
            <p className="text-[#333]">{c.notice.body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
