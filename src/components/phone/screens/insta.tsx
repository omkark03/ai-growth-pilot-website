import type { ReactNode } from "react";
import { Home, Plus, Reels, Search, Send } from "../icons";

// Shared Instagram pieces.

export const IG_RING = "bg-[conic-gradient(from_200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)]";

/** Round profile picture: a logo/photo when `img` is set, else initials on a colour. */
export function Avatar({ text, img, size = 32, ring = false, bg = "#2c2a28" }: { text: string; img?: string; size?: number; ring?: boolean; bg?: string }) {
  const inner = (
    <span
      className="grid place-items-center overflow-hidden rounded-full border-2 border-white bg-white font-semibold text-white"
      style={{ width: size, height: size, background: img ? undefined : bg, fontSize: Math.max(9, size * 0.3) }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {img ? <img src={img} alt="" loading="lazy" className="size-full object-contain p-[8%]" /> : text}
    </span>
  );
  return ring ? <span className={`inline-block shrink-0 rounded-full p-[2px] ${IG_RING}`}>{inner}</span> : <span className="shrink-0">{inner}</span>;
}

export function Verified({ className = "size-[13px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path fill="#0095f6" d="m12 1.5 2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3 3.2.1Z" />
      <path d="m8 12.2 2.6 2.6L16.2 9" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IgTabBar({ me }: { me: string }) {
  return (
    <div className="flex shrink-0 items-start justify-around border-t border-[#efefef] bg-white px-2 pb-[24px] pt-2.5 text-[#0a0a0a]">
      <Home className="size-[23px]" />
      <Reels className="size-[23px]" />
      <Send className="size-[23px]" />
      <Search className="size-[23px]" />
      <Avatar text={me} size={24} />
    </div>
  );
}

export function IgTop({ children }: { children: ReactNode }) {
  return <div className="flex h-[44px] shrink-0 items-center justify-between bg-white px-3.5">{children}</div>;
}

export { Plus };
