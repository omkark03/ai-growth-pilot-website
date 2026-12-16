"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";

export function Logo() {
  // Placeholder wordmark until Amit's logo files arrive (swap for <Image src="/logo.svg" />).
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <span aria-hidden className="grid size-9 place-items-center rounded-[10px] bg-brand text-brand-ink">
        <svg viewBox="0 0 24 24" className="size-5" fill="none">
          <path d="M4 17l5-5 4 3 7-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="7" r="1.6" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-[19px] leading-none tracking-[-0.01em]">
        AI Growth <span className="text-accent-text">Pilot</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-200 ${
        scrolled || open ? "border-b border-line bg-bg/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {site.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[15px] text-ink-2 transition-colors hover:bg-tint hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href={site.secondaryCta.href} variant="ghost" className="px-3">
            {site.secondaryCta.label}
          </ButtonLink>
          <ButtonLink href={site.primaryCta.href}>{site.primaryCta.label}</ButtonLink>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line bg-surface lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-bg lg:hidden">
          <nav aria-label="Mobile" className="container-site flex flex-col py-4">
            {site.nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-display text-2xl"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={site.primaryCta.href} onClick={() => setOpen(false)}>
                {site.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={site.secondaryCta.href} variant="secondary" onClick={() => setOpen(false)}>
                {site.secondaryCta.label}
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
