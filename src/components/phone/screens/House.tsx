"use client";

import { useId } from "react";

// A modern detached house, drawn. Used as the realtor's listing "photos".
// Client only for useId: the same screen renders twice (desktop + mobile phone),
// so gradient ids must be unique per copy.

type Palette = { sky: string; wall: string; wood: string; roof: string; lawn: string };
const homes: Palette[] = [
  { sky: "#cfe2f3", wall: "#f3f1ec", wood: "#b0855a", roof: "#2b2e33", lawn: "#7da35a" },
  { sky: "#f3dcc6", wall: "#e9e4dc", wood: "#8c6a4c", roof: "#3a3631", lawn: "#8aa864" },
  { sky: "#d6e6ee", wall: "#dfe3e6", wood: "#5d6670", roof: "#24272b", lawn: "#6f9a58" },
];

export function House({ variant = 0, className = "" }: { variant?: number; className?: string }) {
  const p = homes[variant % homes.length];
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 270 170" preserveAspectRatio="xMidYMid slice" className={`block h-full w-full ${className}`}>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky} />
          <stop offset="1" stopColor="#fbf7f1" />
        </linearGradient>
        <linearGradient id={`win-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3c5163" />
          <stop offset="0.55" stopColor="#22303c" />
          <stop offset="1" stopColor="#f2c98a" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <rect width="270" height="170" fill={`url(#sky-${id})`} />
      <circle cx="34" cy="96" r="30" fill="#5d7d48" />
      <circle cx="58" cy="108" r="22" fill="#6c8d52" />
      <circle cx="238" cy="92" r="34" fill="#55753f" />
      <rect x="70" y="58" width="128" height="80" fill={p.wall} />
      <rect x="150" y="30" width="78" height="108" fill={p.wall} />
      <rect x="150" y="30" width="78" height="10" fill={p.roof} />
      <rect x="64" y="52" width="92" height="8" fill={p.roof} />
      <rect x="78" y="72" width="52" height="40" fill={`url(#win-${id})`} />
      <rect x="160" y="50" width="58" height="34" fill={`url(#win-${id})`} />
      <rect x="160" y="94" width="24" height="44" fill={p.wood} />
      <rect x="190" y="94" width="28" height="30" fill={`url(#win-${id})`} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={134 + i * 2.5} y="62" width="1" height="76" fill="#000" opacity="0.08" />
      ))}
      <rect x="132" y="60" width="18" height="78" fill={p.wood} opacity="0.9" />
      <path d="M0 136 H270 V170 H0Z" fill={p.lawn} />
      <path d="M150 138 L130 170 H186 L184 138Z" fill="#c9c6c0" />
      <rect x="0" y="134" width="270" height="4" fill="#000" opacity="0.08" />
    </svg>
  );
}

