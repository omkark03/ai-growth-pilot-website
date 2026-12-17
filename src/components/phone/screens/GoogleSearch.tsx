import type { CSSProperties } from "react";
import { phoneSamples } from "@/content/home-samples";
import { Stars, GoogleG } from "@/components/ui/Stars";
import { AutoScroll } from "../AutoScroll";
import { Directions, Globe, Lock, Mic, Phone, Search, Sparkle } from "../icons";

// Get found: Google in Chrome. The query types itself, then the AI answer
// and the Maps pack load with the client at #1.

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function MapPack() {
  return (
    <svg viewBox="0 0 270 120" className="block w-full bg-[#e8ecef]">
      <rect width="270" height="120" fill="#eef0ea" />
      <path d="M0 78 C70 66 110 98 170 84 S250 54 270 60" stroke="#fff" strokeWidth="10" fill="none" />
      <path d="M86 0 L112 120 M210 0 L188 120" stroke="#fff" strokeWidth="6" />
      <path d="M0 26 H270" stroke="#fde9a8" strokeWidth="5" />
      <rect x="222" y="84" width="40" height="28" rx="4" fill="#cfe5c6" />
      <path d="M0 104 C40 98 60 112 100 108" stroke="#aad3f0" strokeWidth="8" fill="none" />
      {[
        [138, 58, 1],
        [60, 44, 2],
        [236, 40, 3],
      ].map(([x, y, n]) => (
        <g key={n} transform={`translate(${x} ${y})`}>
          <path d="M0 0 C-10 -12 -10 -24 0 -24 C10 -24 10 -12 0 0Z" fill={n === 1 ? "#ea4335" : "#ea4335"} opacity={n === 1 ? 1 : 0.75} />
          <text y="-13" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function GoogleSearch() {
  const c = phoneSamples.getFound;
  const top = c.places[0];
  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      {/* Chrome address bar */}
      <div className="shrink-0 bg-white px-3 pb-2 pt-[46px]">
        <div className="flex h-[34px] items-center justify-center gap-1 rounded-full bg-[#f1f3f4] text-[13px] text-[#3c4043]">
          <Lock className="size-[10px]" />
          google.com
        </div>
      </div>
      <AutoScroll dur={9} delay={4.2} once>
        <div className="px-3">
          {/* Google header */}
          <div className="flex items-center justify-between py-2">
            <span className="text-[22px] font-medium tracking-[-0.04em]">
              <span className="text-[#4285f4]">G</span>
              <span className="text-[#ea4335]">o</span>
              <span className="text-[#fbbc05]">o</span>
              <span className="text-[#4285f4]">g</span>
              <span className="text-[#34a853]">l</span>
              <span className="text-[#ea4335]">e</span>
            </span>
            <span className="grid size-[26px] place-items-center rounded-full bg-[#1a73e8] text-[11px] font-semibold text-white">A</span>
          </div>
          {/* search box */}
          <div className="flex h-[42px] items-center gap-2 rounded-full px-3.5 shadow-[0_1px_6px_rgb(32_33_36/0.28)]">
            <Search className="size-[15px] text-[#9aa0a6]" />
            <span className="flex-1 text-[14px] text-[#202124]">
              <span className="ps-type inline-block whitespace-nowrap align-bottom" style={{ "--n": c.query.length } as CSSProperties}>
                {c.query}
              </span>
              <span className="ps-caret ml-px inline-block h-[15px] w-[1.5px] translate-y-[2px] bg-[#1a73e8]" />
            </span>
            <Mic className="size-[16px] text-[#4285f4]" />
          </div>
          {/* tabs */}
          <div className="ps-in mt-3 flex gap-4 border-b border-[#ebebeb] text-[12.5px] text-[#5f6368]" style={d(1500)}>
            {c.tabs.map((t, i) => (
              <span key={t} className={`pb-2 ${i === 0 ? "border-b-[3px] border-[#1a73e8] font-medium text-[#1a73e8]" : ""}`}>
                {t}
              </span>
            ))}
          </div>
          {/* AI overview */}
          <div className="ps-in mt-3 rounded-2xl bg-[#f1f4fb] p-3" style={d(1800)}>
            <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#202124]">
              <Sparkle className="size-[15px]" />
              {c.aiLabel}
            </p>
            <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#3c4043]">
              <b className="font-semibold text-[#202124]">{top.name}</b> {c.aiAnswer}
            </p>
          </div>
          {/* Maps pack */}
          <div className="ps-in mt-3 overflow-hidden rounded-2xl border border-[#ebebeb]" style={d(2400)}>
            <MapPack />
            <ol>
              {c.places.map((p, i) => (
                <li key={p.name} className={`border-t border-[#ebebeb] px-3 py-2.5 ${i === 0 ? "bg-[#f8fbff]" : ""}`}>
                  <p className="text-[14px] font-medium text-[#1f1f1f]">{p.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#4d5156]">
                    {p.rating} <Stars value={p.rating} className="size-[10px]" /> ({p.count})
                  </p>
                  <p className="text-[12px] text-[#4d5156]">{p.meta}</p>
                  <p className="text-[12px]">
                    <span className={p.hours.startsWith("Open") ? "text-[#188038]" : "text-[#d93025]"}>{p.hours.split(" · ")[0]}</span>
                    <span className="text-[#4d5156]"> · {p.hours.split(" · ")[1]}</span>
                  </p>
                  {i === 0 && (
                    <div className="mt-2 flex gap-1.5">
                      {c.actions.map((a, k) => {
                        const Icon = [Globe, Directions, Phone][k];
                        return (
                          <span key={a} className="flex items-center gap-1 rounded-full border border-[#dadce0] px-2.5 py-1 text-[11.5px] font-medium text-[#0b57d0]">
                            <Icon className="size-[12px]" />
                            {a}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <p className="ps-in mt-3 flex items-center gap-2 pb-6 text-[12px] text-[#4d5156]" style={d(2800)}>
            <GoogleG className="size-[14px]" /> {top.name} · {c.place}
          </p>
        </div>
      </AutoScroll>
      <div className="h-[22px] shrink-0" />
    </div>
  );
}
