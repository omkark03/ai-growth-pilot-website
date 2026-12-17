import type { CSSProperties } from "react";
import { phoneSamples } from "@/content/home-samples";
import { AutoScroll } from "../AutoScroll";
import { Chevron, Mic, Phone } from "../icons";

// AI and automation: a missed call turns into a booking by text, on the customer's phone.

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const STEP = 1100;

export function TextChat() {
  const c = phoneSamples.ai;
  const last = c.thread.length * STEP + 400;
  return (
    <div className="absolute inset-0 flex flex-col bg-white text-[#0a0a0a]">
      {/* header */}
      <div className="shrink-0 border-b border-black/[0.06] bg-[#f6f6f7]/95 pb-2 pt-[46px]">
        <div className="relative flex flex-col items-center">
          <Chevron dir="left" className="absolute left-3 top-3 size-[22px] text-[#007aff]" />
          <span className="grid size-[40px] place-items-center rounded-full bg-gradient-to-b from-[#a5abb6] to-[#868c97] text-[14px] font-semibold text-white">{c.initials}</span>
          <span className="mt-1 flex items-center gap-0.5 text-[11px]">
            {c.contact}
            <Chevron dir="right" className="size-[9px] text-[#8e8e93]" />
          </span>
        </div>
      </div>
      <AutoScroll dur={5} delay={2.6} once>
        <div className="flex flex-col gap-1.5 px-3 pb-4 pt-3 text-[13px] leading-[1.3]">
          <p className="text-center text-[10.5px] text-[#8e8e93]">{c.stamp}</p>
          <p className="mx-auto my-1 flex items-center gap-1.5 rounded-full bg-[#f2f2f7] px-3 py-1 text-[11px] text-[#ff3b30]">
            <Phone className="size-[11px]" />
            {c.missed}
          </p>
          {c.thread.map((m, i) => (
            <p
              key={i}
              style={d(400 + i * STEP)}
              className={`ps-in max-w-[78%] rounded-[17px] px-3 py-[7px] ${m.from === "out" ? "self-end bg-[#34c759] text-white" : "self-start bg-[#e9e9eb]"}`}
            >
              {m.text}
            </p>
          ))}
          <div style={d(last)} className="ps-in mt-1 flex items-center gap-3 self-start rounded-2xl border border-black/[0.08] bg-white p-2.5 shadow-[0_4px_14px_-8px_rgb(0_0_0/0.3)]">
            <span className="w-[42px] overflow-hidden rounded-lg text-center shadow-sm ring-1 ring-black/5">
              <span className="block bg-[#ff3b30] text-[9px] font-semibold uppercase text-white">{c.booked.dow}</span>
              <span className="block py-0.5 text-[17px] font-semibold">{c.booked.day}</span>
            </span>
            <span className="text-[11.5px] leading-tight">
              <b className="block text-[12.5px] font-semibold">{c.booked.title}</b>
              {c.booked.when}
              <span className="block text-[#8e8e93]">{c.booked.where}</span>
            </span>
          </div>
        </div>
      </AutoScroll>
      {/* input */}
      <div className="flex shrink-0 items-center gap-2 px-3 pb-[24px] pt-2">
        <span className="grid size-[30px] place-items-center rounded-full bg-[#f2f2f7] text-[20px] leading-none text-[#8e8e93]">+</span>
        <span className="flex h-[32px] flex-1 items-center justify-between rounded-full border border-[#d1d1d6] px-3 text-[13px] text-[#b0b0b5]">
          {c.input}
          <Mic className="size-[15px] text-[#8e8e93]" />
        </span>
      </div>
    </div>
  );
}
