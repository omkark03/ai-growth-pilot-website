"use client";

import { useEffect, useState } from "react";

/** Review-only bar: placeholder highlight. Hide with NEXT_PUBLIC_PREVIEW_BAR=0 before launch. */
export function PreviewBar() {
  const [showPh, setShowPh] = useState(false); // off by default; tick the box to see what must be replaced

  useEffect(() => {
    document.documentElement.toggleAttribute("data-show-ph", showPh);
  }, [showPh]);

  return (
    <div className="bg-[#111] text-[13px] text-white">
      <div className="container-site flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
        <span className="opacity-70">Preview · placeholder content</span>
        <label className="flex cursor-pointer items-center gap-1.5 opacity-80">
          <input type="checkbox" checked={showPh} onChange={(e) => setShowPh(e.target.checked)} />
          Highlight placeholders
        </label>
      </div>
    </div>
  );
}
