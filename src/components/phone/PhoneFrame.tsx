import type { ReactNode } from "react";
import { phoneSamples } from "@/content/home-samples";

// A realistic iPhone: bezel, side buttons, Dynamic Island, status bar, home bar.
// Screens fill it edge to edge and leave the top 44px for the status bar.
// A screen with a dark top adds the class "sb-light" to its root: the status bar turns white (globals.css).

function StatusBar() {
  return (
    <div className="status-bar pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[44px] items-center justify-between pl-[26px] pr-[22px] pt-[2px] text-[14px] font-semibold tracking-[-0.01em] text-black">
      <span>{phoneSamples.time}</span>
      <span className="flex items-center gap-[5px]">
        <svg viewBox="0 0 18 12" className="h-[11px] w-[17px]" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[11px] w-[15px]" fill="currentColor">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.2A10 10 0 0 0 8 .5 10 10 0 0 0 .8 3.4L2 4.6a8.4 8.4 0 0 1 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2A6.8 6.8 0 0 0 8 3.9c-1.8 0-3.5.7-4.8 1.9L4.4 7c1-.9 2.2-1.4 3.6-1.4Zm0 3.4c.5 0 1 .2 1.3.5L8 11 6.7 9.5c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 27 13" className="h-[12px] w-[25px]">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="19" height="9" rx="2" fill="currentColor" />
          <path d="M24.5 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative h-[592px] w-[286px] shrink-0 rounded-[50px] bg-[#0e0f11] p-[9px] shadow-[0_50px_90px_-40px_rgb(6_20_35/0.55),0_18px_36px_-18px_rgb(6_20_35/0.35)] ring-1 ring-[#2a2c30] ${className}`}>
      {/* side buttons */}
      <span className="absolute -left-[3px] top-[104px] h-[26px] w-[3px] rounded-l-sm bg-[#1d1f22]" />
      <span className="absolute -left-[3px] top-[148px] h-[48px] w-[3px] rounded-l-sm bg-[#1d1f22]" />
      <span className="absolute -left-[3px] top-[206px] h-[48px] w-[3px] rounded-l-sm bg-[#1d1f22]" />
      <span className="absolute -right-[3px] top-[170px] h-[74px] w-[3px] rounded-r-sm bg-[#1d1f22]" />
      <div className="relative isolate h-full w-full overflow-hidden rounded-[41px] bg-white text-[#0a0a0a]">
        {children}
        <StatusBar />
        <span className="absolute left-1/2 top-[9px] z-30 h-[25px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
        <span className="absolute bottom-[7px] left-1/2 z-30 h-[4px] w-[100px] -translate-x-1/2 rounded-full bg-black/85" />
      </div>
    </div>
  );
}
