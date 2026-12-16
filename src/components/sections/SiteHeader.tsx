"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { products, productHref } from "@/content/products";
import { T } from "@/components/ui/T";
import { ButtonLink } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label={`${site.name} home`}>
      <BrandLogo height={34} />
    </Link>
  );
}

const mobileLink = "block py-3.5 font-display text-2xl font-semibold aria-[current=page]:text-brand";

const pillLink =
  "rounded-full px-4 py-2.5 text-[15px] font-medium text-bg/80 transition-colors hover:bg-bg/12 hover:text-bg aria-[current=page]:bg-bg/15 aria-[current=page]:text-bg";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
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
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
          {site.nav.map((l) =>
            l.menu ? (
              <div key={l.href} className="group/menu relative">
                <Link href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined} className={`${pillLink} inline-flex items-center gap-1.5`}>
                  {l.label}
                  <svg viewBox="0 0 12 12" className="size-3 opacity-60 transition-transform duration-200 group-hover/menu:rotate-180 group-focus-within/menu:rotate-180" fill="none" aria-hidden>
                    <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                {/* Hover/focus menu. pt-3 bridges the gap so the pointer can travel into it. */}
                <div className="invisible absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility,transform] delay-100 duration-200 group-hover/menu:visible group-hover/menu:opacity-100 group-hover/menu:delay-0 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
                  <div className="rounded-lg border border-line bg-surface p-2 text-ink shadow-lg">
                    {products.map((p) => (
                      <Link key={p.slug} href={productHref(p.slug)} className="block rounded-md px-4 py-3 transition-colors hover:bg-bg-alt focus-visible:bg-bg-alt">
                        <span className="block font-display text-[16px] font-semibold"><T>{p.name}</T></span>
                        <span className="mt-0.5 block text-small text-ink-2"><T>{p.line}</T></span>
                      </Link>
                    ))}
                    <Link href={l.href} className="mt-1 flex items-center justify-between border-t border-line px-4 pb-2 pt-3 text-small font-semibold text-ink-2 hover:text-ink">
                      All products <span aria-hidden>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={l.href} href={l.href} className={pillLink}>
                {l.label}
              </Link>
            ),
          )}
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
            {site.nav.map((l) =>
              l.menu ? (
                <div key={l.href} className="border-b border-line">
                  <div className="flex items-center justify-between">
                    <Link href={l.href} onClick={() => setOpen(false)} className={mobileLink}>
                      {l.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={productsOpen}
                      aria-controls="mobile-products"
                      aria-label={productsOpen ? "Hide products" : "Show products"}
                      onClick={() => setProductsOpen((v) => !v)}
                      className="grid size-11 place-items-center rounded-full text-ink-2 hover:bg-bg-alt"
                    >
                      <svg viewBox="0 0 12 12" className={`size-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} fill="none" aria-hidden>
                        <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  {productsOpen && (
                    <ul id="mobile-products" className="grid gap-1 pb-3">
                      {products.map((p) => (
                        <li key={p.slug}>
                          <Link href={productHref(p.slug)} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-lead">
                            <T>{p.name}</T>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`${mobileLink} border-b border-line`}>
                  {l.label}
                </Link>
              ),
            )}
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
