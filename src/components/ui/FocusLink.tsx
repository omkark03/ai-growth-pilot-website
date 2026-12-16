"use client";

import type { ReactNode } from "react";

/** In-page link that scrolls to a target and then focuses a field inside it. */
export function FocusLink({
  href,
  focusId,
  className,
  children,
}: {
  href: string;
  focusId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        const target = document.querySelector(href);
        const field = document.getElementById(focusId);
        if (!target || !field) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        setTimeout(() => field.focus({ preventScroll: true }), reduce ? 0 : 500);
        history.replaceState(null, "", href);
      }}
    >
      {children}
    </a>
  );
}
