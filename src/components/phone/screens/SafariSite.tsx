import { phoneSamples } from "@/content/home-samples";
import { Stars } from "@/components/ui/Stars";
import { AutoScroll } from "../AutoScroll";
import { House } from "./House";
import { Chevron, Dots, Lock, Menu, Search } from "../icons";

// Websites: a realtor's site in Safari, scrolling by itself.

export function SafariSite() {
  const c = phoneSamples.websites;
  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <div className="h-[44px] shrink-0 bg-white" />
      <AutoScroll dur={18} delay={1.4}>
        {/* site header */}
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
          <span className="text-[12px] font-bold tracking-[0.18em] text-[#16324f]">{c.logo}</span>
          <Menu className="size-[20px] text-[#16324f]" />
        </div>
        {/* hero */}
        <div className="relative h-[230px]">
          <House />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d30]/90 via-[#0b1d30]/45 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 text-white">
            <p className="text-[21px] font-semibold leading-[1.12] tracking-[-0.02em]">{c.hero.title}</p>
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2.5 text-[11.5px] text-[#6b7280]">
              <Search className="size-[14px] text-[#16324f]" />
              {c.hero.search}
            </div>
          </div>
        </div>
        {/* listings */}
        <div className="px-4 pb-2 pt-5">
          <p className="text-[15px] font-semibold text-[#16324f]">{c.listingsTitle}</p>
          <div className="mt-3 grid gap-4">
            {c.listings.map((l, i) => (
              <div key={l.street} className="overflow-hidden rounded-xl border border-black/[0.07] shadow-[0_4px_14px_-8px_rgb(0_0_0/0.25)]">
                <div className="relative h-[120px]">
                  <House variant={i} />
                  {l.tag && <span className="absolute left-2 top-2 rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#16324f]">{l.tag}</span>}
                </div>
                <div className="px-3 py-2.5">
                  <p className="text-[15px] font-bold text-[#111]">{l.price}</p>
                  <p className="text-[11px] text-[#4b5563]">{l.spec}</p>
                  <p className="mt-0.5 text-[11px] text-[#6b7280]">{l.street}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* review */}
        <div className="mx-4 mt-4 rounded-xl bg-[#f4f6f8] p-4">
          <Stars value={5} className="size-[12px]" />
          <p className="mt-2 text-[12.5px] leading-snug text-[#1f2937]">&ldquo;{c.review.text}&rdquo;</p>
          <p className="mt-2 text-[11px] font-semibold text-[#16324f]">{c.review.name}</p>
        </div>
        {/* cta */}
        <div className="mx-4 my-5 rounded-xl bg-[#16324f] p-4 text-white">
          <p className="text-[16px] font-semibold">{c.cta.title}</p>
          <span className="mt-3 block rounded-lg bg-white py-2.5 text-center text-[12.5px] font-semibold text-[#16324f]">{c.cta.button}</span>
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
