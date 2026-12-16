"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

type Consent = { analytics: boolean; decided: true };
const KEY = "agp-consent";

/**
 * Cookie consent (Phase 1 D5/E3): Accept / Reject / Settings.
 * Analytics (GA4, Consent Mode v2) must only load when consent.analytics === true.
 * Dispatches "agp-consent" on window so the analytics loader can react.
 */
export function CookieBar() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener("agp-cookie-settings", reopen);
    return () => window.removeEventListener("agp-cookie-settings", reopen);
  }, []);

  function save(c: Consent) {
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch {}
    window.dispatchEvent(new CustomEvent("agp-consent", { detail: c }));
    setOpen(false);
    setSettings(false);
  }

  if (!open) return null;
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed bottom-4 left-4 z-50 w-[min(420px,calc(100%-2rem))] rounded-lg border border-line bg-surface p-5 shadow-lg"
    >
      <p id="cookie-title" className="font-display text-[18px] font-semibold">Cookies</p>
      <p className="mt-2 text-small text-ink-2">
        We use essential cookies to run the site, and analytics cookies only if you allow them.{" "}
        <Link href="/cookies" className="underline underline-offset-2">Cookie policy</Link>
      </p>
      {settings && (
        <div className="mt-4 grid gap-3 rounded-md bg-bg-alt p-4 text-small">
          <label className="flex items-center justify-between gap-4">
            <span>
              <span className="block font-medium">Essential</span>
              <span className="text-ink-2">Needed for the site to work</span>
            </span>
            <input type="checkbox" checked disabled className="size-5 accent-[var(--brand)]" />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <span>
              <span className="block font-medium">Analytics</span>
              <span className="text-ink-2">Helps us see which pages work</span>
            </span>
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="size-5 accent-[var(--brand)]" />
          </label>
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {settings ? (
          <Button size="sm" onClick={() => save({ analytics, decided: true })}>Save choices</Button>
        ) : (
          <>
            <Button size="sm" onClick={() => save({ analytics: true, decided: true })}>Accept all</Button>
            <Button size="sm" variant="secondary" onClick={() => save({ analytics: false, decided: true })}>Reject</Button>
            <Button size="sm" variant="ghost" onClick={() => setSettings(true)}>Settings</Button>
          </>
        )}
      </div>
    </div>
  );
}

/** Footer link that reopens the cookie choices. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("agp-cookie-settings"))} className={className}>
      Cookie settings
    </button>
  );
}
