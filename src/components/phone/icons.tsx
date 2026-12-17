// Small app-UI glyphs drawn to match iOS / Instagram / Chrome at phone size.
type P = { className?: string };
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Heart = ({ className = "size-[22px]", filled = false }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} {...s} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />
  </svg>
);
export const Comment = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M20.5 12a8.5 8.5 0 1 1-3.2-6.6A8.4 8.4 0 0 1 20.5 12Zm0 0v8.5l-3.1-2" />
  </svg>
);
export const Send = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M21.5 3.5 10.5 13M21.5 3.5 15 21l-4.5-8-8-4.5 19-5Z" />
  </svg>
);
export const Bookmark = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M19 21 12 15.5 5 21V3.5h14Z" />
  </svg>
);
export const Plus = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <path d="M12 8v8M8 12h8" />
  </svg>
);
export const Menu = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);
export const Home = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M3.5 10.5 12 3l8.5 7.5V21h-5.5v-6h-6v6H3.5Z" />
  </svg>
);
export const Search = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </svg>
);
export const Reels = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <path d="M3 8.5h18M9 3l3 5.5M14.5 3l3 5.5M10 12v5l4.5-2.5Z" />
  </svg>
);
export const Grid = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="1" />
    <path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17" />
  </svg>
);
export const Tag = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <circle cx="12" cy="10" r="3" />
    <path d="M6.5 19c1-2.6 3-4 5.5-4s4.5 1.4 5.5 4" />
  </svg>
);
export const Chevron = ({ className = "size-[14px]", dir = "down" }: P & { dir?: "down" | "left" | "right" }) => (
  <svg viewBox="0 0 24 24" className={className} {...s} strokeWidth={2.4}>
    <path d={dir === "down" ? "m6 9 6 6 6-6" : dir === "left" ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} />
  </svg>
);
export const Dots = ({ className = "size-[20px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <circle cx="5" cy="12" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </svg>
);
export const Lock = ({ className = "size-[11px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M7 10V7.5a5 5 0 0 1 10 0V10h1a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 18 21H6a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 6 10Zm2 0h6V7.5a3 3 0 0 0-6 0Z" />
  </svg>
);
export const Mic = ({ className = "size-[18px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  </svg>
);
export const Phone = ({ className = "size-[14px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M6.6 3.2c.6-.3 1.3-.1 1.6.5l1.6 3.3c.3.6.1 1.2-.4 1.6L8 9.8a11 11 0 0 0 6.2 6.2l1.2-1.4c.4-.5 1.1-.7 1.6-.4l3.3 1.6c.6.3.8 1 .5 1.6l-.9 1.9c-.4.8-1.2 1.3-2.1 1.2C10.4 19.8 4.2 13.6 3.5 6.2c-.1-.9.4-1.7 1.2-2.1Z" />
  </svg>
);
export const Directions = ({ className = "size-[14px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12.7 2.3a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4ZM14 14.5V12h-3.5v3h-2v-4a1 1 0 0 1 1-1H14V7.5l3.5 3.5Z" />
  </svg>
);
export const Globe = ({ className = "size-[14px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" />
  </svg>
);
export const Sparkle = ({ className = "size-[16px]" }: P) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="#4285f4" d="M12 2c.6 4.9 3.1 7.4 8 8-4.9.6-7.4 3.1-8 8-.6-4.9-3.1-7.4-8-8 4.9-.6 7.4-3.1 8-8Z" />
    <path fill="#c58af9" opacity="0.7" d="M12 10c.25 1.4.9 2 2 2-1.1.2-1.75.6-2 2-.25-1.4-.9-1.8-2-2 1.1-.1 1.75-.6 2-2Z" />
  </svg>
);
