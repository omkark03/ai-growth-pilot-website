"use client";

import { useEffect, useState } from "react";

const themes = [
  { id: "neutral", label: "Neutral" },
  { id: "premium", label: "Premium Intelligence" },
  { id: "coral", label: "Coral Mint" },
];

/** Review-only bar: palette switch + placeholder highlight. Remove before launch. */
export function PreviewBar() {
  const [theme, setTheme] = useState("neutral");
  const [hidePh, setHidePh] = useState(false);

  useEffect(() => {
    // ?theme=premium in the URL wins, then the last choice
    const q = new URLSearchParams(location.search).get("theme");
    const t = q || localStorage.getItem("agp-theme");
    if (t && themes.some((x) => x.id === t)) setTheme(t);
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    if (theme === "neutral") el.removeAttribute("data-theme");
    else el.setAttribute("data-theme", theme);
    localStorage.setItem("agp-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-hide-ph", hidePh);
  }, [hidePh]);

  return (
    <div className="bg-[#111] text-[13px] text-white">
      <div className="container-site flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
        <span className="opacity-70">Preview · placeholder content</span>
        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-1 opacity-70">Palette:</span>
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              aria-pressed={theme === t.id}
              className={`rounded-md px-2.5 py-1 ${theme === t.id ? "bg-white text-black" : "opacity-75 hover:opacity-100"}`}
            >
              {t.label}
            </button>
          ))}
          <label className="ml-3 flex cursor-pointer items-center gap-1.5 opacity-80">
            <input type="checkbox" checked={!hidePh} onChange={(e) => setHidePh(!e.target.checked)} />
            Highlight placeholders
          </label>
        </div>
      </div>
    </div>
  );
}
