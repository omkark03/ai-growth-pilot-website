import Image from "next/image";
import type { CSSProperties } from "react";
import { phoneSamples } from "@/content/home-samples";
import { Bookmark, Chevron, Comment, Dots, Heart, Send } from "../icons";
import { Avatar, IgTabBar, Verified } from "./insta";

// Brand and creative: the new brand shown the way customers meet it, as a post.

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function InstaPost() {
  const c = phoneSamples.brand;
  return (
    <div className="absolute inset-0 flex flex-col bg-white text-[#0a0a0a]">
      <div className="h-[44px] shrink-0" />
      <div className="relative flex h-[42px] shrink-0 items-center justify-center">
        <Chevron dir="left" className="absolute left-3 size-[22px]" />
        <span className="text-center leading-tight">
          <span className="block text-[10.5px] uppercase tracking-[0.06em] text-[#737373]">{c.handle}</span>
          <b className="text-[14px] font-semibold">Posts</b>
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">
        <div className="flex items-center gap-2 px-3 py-2">
          <Avatar text={c.initials} size={32} ring bg="#1f3b36" />
          <span className="flex-1 leading-tight">
            <b className="flex items-center gap-1 text-[12.5px] font-semibold">
              {c.handle} <Verified className="size-[12px]" />
            </b>
            <span className="text-[11px]">{c.location}</span>
          </span>
          <Dots className="size-[18px]" />
        </div>
        <div className="relative aspect-square overflow-hidden">
          <Image src="/images/sample-brand-flatlay.webp" alt="" fill sizes="270px" className="object-cover" />
          <span className="ps-heart absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-lg" style={d(1200)}>
            <Heart filled className="size-[84px]" />
          </span>
          <span className="absolute right-2.5 top-2.5 rounded-full bg-black/60 px-2 py-0.5 text-[10.5px] font-medium text-white">1/6</span>
        </div>
        <div className="flex items-center gap-3.5 px-3 pt-2.5">
          <span className="ps-like" style={d(1200)}>
            <Heart className="size-[23px]" />
          </span>
          <Comment className="size-[22px]" />
          <Send className="size-[22px]" />
          <span className="mx-auto flex gap-1">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className={`size-[5px] rounded-full ${i === 0 ? "bg-[#0095f6]" : "bg-[#c7c7c7]"}`} />
            ))}
          </span>
          <Bookmark className="size-[22px]" />
        </div>
        <div className="px-3 pt-1.5 text-[12px] leading-[1.35]">
          <p className="font-semibold">{c.likes}</p>
          <p>
            <b className="font-semibold">{c.handle}</b> {c.caption}
          </p>
          <p className="pt-0.5">
            <b className="font-semibold">{c.comment[0]}</b> {c.comment[1]}
          </p>
          <p className="pt-0.5 text-[10.5px] text-[#737373]">{c.when}</p>
        </div>
      </div>
      <IgTabBar me="Y" />
    </div>
  );
}
