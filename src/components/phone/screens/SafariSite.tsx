import { phoneSamples } from "@/content/home-samples";
import { Stars } from "@/components/ui/Stars";
import { AutoScroll } from "../AutoScroll";
import { Chevron, Dots, Lock, Menu, Search } from "../icons";

// Websites: a realtor's site in Safari (full-photo hero, real listing photos), scrolling by itself.
/* eslint-disable @next/next/no-img-element -- small decorative images inside the phone mock */

export function SafariSite() {
  const c = phoneSamples.websites;
  return (
    <div className="sb-light absolute inset-0 flex flex-col bg-[#f7f5f1]">
      {/* Safari tints the status area with the page's top colour */}
      <div className="h-[44px] shrink-0 bg-[#1a2630]" />
      <AutoScroll dur={18} delay={1.4}>
        {/* hero: full-bleed photo, white logo + menu over it */}
        <div className="relative h-[400px] overflow-hidden">
          <img src={c.hero.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[60%_50%]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_20_30/0.55)_0%,rgb(10_20_30/0.05)_35%,rgb(10_20_30/0.25)_60%,rgb(10_20_30/0.8)_100%)]" />
          <div className="relative flex items-center justify-between px-4 pt-3 text-white">
            <span className="font-serif text-[17px] italic tracking-[-0.01em]">{c.logo}</span>
            <Menu className="size-[20px]" />
          </div>
          <div className="absolute inset-x-4 bottom-5 text-white">
            <p className="text-[25px] font-medium leading-[1.08] tracking-[-0.03em]">
              {c.hero.title} <em className="font-serif font-normal">{c.hero.accent}</em>
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.hero.chips.map((t) => (
                <span key={t} className="rounded-full border border-white/30 bg-white/15 px-2.5 py-1 text-[10.5px] backdrop-blur-md">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-3.5 pr-1.5 text-[11.5px] text-[#6b7280]">
              <span className="flex-1">{c.hero.search}</span>
              <span className="grid size-[28px] place-items-center rounded-full bg-[#14212e] text-white">
                <Search className="size-[13px]" />
              </span>
            </div>
          </div>
        </div>

        {/* listings */}
        <div className="px-4 pb-2 pt-6">
          <div className="flex items-baseline justify-between">
            <p className="text-[19px] font-medium tracking-[-0.02em] text-[#14212e]">{c.listingsTitle}</p>
            <span className="text-[11px] text-[#6b7280] underline underline-offset-2">View all</span>
          </div>
          <div className="mt-3 grid gap-5">
            {c.listings.map((l) => (
              <div key={l.street}>
                <div className="relative h-[150px] overflow-hidden rounded-[14px]">
                  <img src={l.image} alt="" loading="lazy" className="size-full object-cover" />
                  {l.tag && <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-[#14212e] backdrop-blur">{l.tag}</span>}
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <p className="text-[15px] font-semibold text-[#111]">{l.price}</p>
                  <p className="text-[10.5px] text-[#4b5563]">{l.spec}</p>
                </div>
                <p className="text-[11px] text-[#6b7280]">{l.street}</p>
              </div>
            ))}
          </div>
        </div>

        {/* agent + review */}
        <div className="mx-4 mt-5 flex items-center gap-3 rounded-[14px] bg-white p-3">
          <img src={c.agent.photo} alt="" loading="lazy" className="size-[46px] rounded-full object-cover object-top" />
          <div>
            <p className="text-[13px] font-semibold text-[#14212e]">{c.agent.name}</p>
            <p className="text-[10.5px] text-[#6b7280]">{c.agent.role}</p>
          </div>
        </div>
        <div className="mx-4 mt-3 rounded-[14px] bg-white p-4">
          <Stars value={5} className="size-[12px]" />
          <p className="mt-2 font-serif text-[14px] italic leading-snug text-[#1f2937]">&ldquo;{c.review.text}&rdquo;</p>
          <p className="mt-2 text-[11px] font-semibold text-[#14212e]">{c.review.name}</p>
        </div>
        {/* cta */}
        <div className="mx-4 my-5 rounded-[14px] bg-[#14212e] p-4 text-white">
          <p className="text-[17px] font-medium tracking-[-0.02em]">{c.cta.title}</p>
          <span className="mt-3 block rounded-full bg-white py-2.5 text-center text-[12.5px] font-semibold text-[#14212e]">{c.cta.button}</span>
        </div>
        <div className="h-6" />
      </AutoScroll>
      {/* Safari bottom bar */}
      <div className="shrink-0 border-t border-black/[0.06] bg-[#f6f6f7]/95 px-3 pb-[22px] pt-2 backdrop-blur">
        <div className="flex items-center gap-2">
          <Chevron dir="left" className="size-[18px] text-[#007aff]" />
          <div className="flex h-[36px] flex-1 items-center justify-center gap-1 rounded-[12px] bg-white text-[13px] text-[#111] shadow-[0_1px_3px_rgb(0_0_0/0.12)]">
            <Lock className="size-[10px] text-[#555]" />
            {c.url}
          </div>
          <Dots className="size-[18px] text-[#007aff]" />
        </div>
      </div>
    </div>
  );
}
