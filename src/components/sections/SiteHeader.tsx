"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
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
      <span className="font-display text-[19px] font-semibold leading-none tracking-[-0.02em]">
        AI Growth <span className="text-ink-2">Pilot</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const isCurrent = (href: string) => href !== "/" && !href.includes("#") && pathname.startsWith(href);

  // Mobile menu: focus first link on open, close on Esc and return focus
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close menu after navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-4">
      <div className="container-site flex items-center justify-between gap-4">
        <div className={`rounded-full px-2 py-1.5 transition-colors ${scrolled ? "bg-bg/85 backdrop-blur-md" : ""}`}>
          <Logo />
        </div>

        {/* Floating pill nav */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-1 rounded-full bg-ink p-1.5 text-bg shadow-[0_16px_40px_-18px_rgb(0_0_0/0.55)] lg:flex"
        >
          {site.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isCurrent(l.href) ? "page" : undefined}
              className="rounded-full px-4 py-2.5 text-[15px] font-medium text-bg/80 transition-colors hover:bg-bg/12 hover:text-bg aria-[current=page]:bg-bg/15 aria-[current=page]:text-bg"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href={site.primaryCta.href}>{site.primaryCta.label}</ButtonLink>
        </div>

        <button
          ref={btnRef}
          type="button"
          className="grid size-12 place-items-center rounded-full bg-ink text-bg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="container-site mt-3 lg:hidden">
          <nav ref={menuRef} aria-label="Mobile" className="panel flex flex-col p-5">
            {site.nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className="border-b border-line py-3.5 aria-[current=page]:text-brand font-display text-2xl font-semibold last-of-type:border-0"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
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
