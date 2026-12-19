"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { products, productHref, productsIntro } from "@/content/products";
import { T, plain } from "@/components/ui/T";
import { contact, extProps } from "@/content/links";
import { Arrow } from "@/components/ui/Arrow";
import { ButtonLink } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label={`${site.name} home`}>
      <BrandLogo height={30} />
    </Link>
  );
}

const mobileLink = "block py-3.5 font-display text-2xl font-semibold aria-[current=page]:text-brand";

const navLink =
  "rounded-full px-4 py-2.5 text-[15px] font-medium text-ink-2 transition-colors hover:text-ink aria-[current=page]:text-ink";

const email = plain(contact.email);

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
      {/* One floating bar: logo, links, email, call to action */}
      <div className="container-wide">
        <div
          className={`flex h-[66px] items-center justify-between gap-4 rounded-[20px] border border-ink/[0.06] pl-5 pr-2.5 transition-[background-color,box-shadow] duration-300 sm:pl-6 ${
            scrolled || open ? "bg-surface/90 shadow-[0_18px_40px_-24px_rgb(10_26_44/0.35)] backdrop-blur-md" : "bg-surface/70 shadow-[0_10px_30px_-24px_rgb(10_26_44/0.25)] backdrop-blur-sm"
          }`}
        >
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {site.nav.map((l) =>
              l.menu ? (
                <div key={l.href} className="group/menu relative">
                  <Link href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined} className={`${navLink} inline-flex items-center gap-1.5`}>
                    {l.label}
                    <svg viewBox="0 0 12 12" className="size-3 opacity-70 transition-transform duration-200 group-hover/menu:rotate-180 group-focus-within/menu:rotate-180" fill="none" aria-hidden>
                      <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                  {/* Hover/focus menu. pt-4 bridges the gap so the pointer can travel into it. */}
                  <div className="invisible absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-4 opacity-0 transition-[opacity,visibility,transform] delay-100 duration-200 group-hover/menu:visible group-hover/menu:opacity-100 group-hover/menu:delay-0 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
                    <div className="rounded-lg border border-line bg-surface p-2 text-ink shadow-lg">
                      {products.map((p) => (
                        <Link key={p.slug} href={productHref(p.slug)} className="block rounded-md px-4 py-3 transition-colors hover:bg-bg-alt focus-visible:bg-bg-alt">
                          <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-3">{p.kicker}</span>
                          <span className="mt-0.5 flex items-baseline gap-2 font-display text-[16px] font-semibold">
                            {p.short}
                            {p.status === "soon" && <span className="font-mono text-[10.5px] font-normal uppercase tracking-[0.12em] text-accent-text">{productsIntro.soonLabel}</span>}
                          </span>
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
                <Link key={l.href} href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined} className={navLink}>
                  {l.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-5">
            <a href={`mailto:${email}`} className="hidden font-mono text-[12px] uppercase tracking-[0.14em] text-ink-3 transition-colors hover:text-ink xl:block">
              {email}
            </a>
            <Link
              href={site.primaryCta.href}
              {...extProps(site.primaryCta.href)}
              className="cta-glow group hidden h-12 items-center gap-3 rounded-full bg-ink pl-6 pr-1.5 text-[15px] font-semibold text-bg transition-colors hover:bg-brand-deep lg:inline-flex"
            >
              {site.primaryCta.label}
              <span aria-hidden className="grid size-9 place-items-center rounded-full bg-bg/15">
                <Arrow className="size-4" />
              </span>
            </Link>

            <button
              ref={btnRef}
              type="button"
              className="grid size-11 place-items-center rounded-full bg-ink text-bg lg:hidden"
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
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="container-wide mt-3 lg:hidden">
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
                            {p.short}
                            {p.status === "soon" && <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text">{productsIntro.soonLabel}</span>}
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
              <ButtonLink href={site.primaryCta.href} {...extProps(site.primaryCta.href)} onClick={() => setOpen(false)}>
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
