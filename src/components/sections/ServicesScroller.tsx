"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { PhoneFrame } from "@/components/phone/PhoneFrame";

export type ScrollerGroup = {
  id: string;
  name: string;
  line: string;
  services: { name: string; href: string }[];
  sample: ReactNode;
};

function AllButton({ all, className = "" }: { all: { label: string; href: string }; className?: string }) {
  return (
    <Link href={all.href} className={`cta-glow inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-brand-ink hover:bg-brand-deep ${className}`}>
      {all.label} <Arrow />
    </Link>
  );
}

function ServiceLinks({ items }: { items: ScrollerGroup["services"] }) {
  return (
    <ul className="mt-4 grid gap-1">
      {items.map((s) => (
        <li key={s.href}>
          <Link href={s.href} className="group inline-flex items-center gap-2 py-1 text-body font-medium text-ink underline decoration-line underline-offset-4 hover:text-brand lg:no-underline">
            {s.name}
            <Arrow className="size-3.5 opacity-0 transition-[opacity,transform] group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ServicesScroller({ groups, all }: { groups: ScrollerGroup[]; all: { label: string; href: string } }) {
  const [active, setActive] = useState(groups[0].id);
  const [seen, setSeen] = useState<Record<string, boolean>>({});
  // Build the phone screens only once the section is close, and only for the layout in use
  // (one sticky phone on desktop, one phone per group on mobile). Frames keep their size meanwhile.
  const [layout, setLayout] = useState<"desk" | "mob" | null>(null);
  const [near, setNear] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panels = useRef<Record<string, HTMLElement | null>>({});
  const phones = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const pick = () => setLayout(mq.matches ? "desk" : "mob");
    pick();
    mq.addEventListener("change", pick);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: "800px 0px" });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", pick);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    // The panel crossing the middle of the screen is the active group (drives the desktop phone)
    const mid = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace("sample-", ""))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    Object.values(panels.current).forEach((el) => el && mid.observe(el));
    // Mobile: each phone plays while it is mostly on screen
    const vis = new IntersectionObserver(
      (entries) => setSeen((prev) => entries.reduce((acc, e) => ({ ...acc, [(e.target as HTMLElement).dataset.id!]: e.isIntersecting }), prev)),
      { threshold: 0.5 },
    );
    Object.values(phones.current).forEach((el) => el && vis.observe(el));
    return () => {
      mid.disconnect();
      vis.disconnect();
    };
  }, []);

  // Glide to a group's panel through Lenis (same easing as the rest of the page)
  const go = (id: string) => {
    const el = panels.current[id];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = -(window.innerHeight - el.offsetHeight) / 2;
    if (window.__lenis && !reduce) window.__lenis.scrollTo(el, { offset, duration: 1.1 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  return (
    <div ref={root} className="mt-14 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
      {/* Desktop: sticky group list */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
        <ul className="grid gap-1">
          {groups.map((g) => {
            const on = g.id === active;
            return (
              <li key={g.id} className={`border-l-2 pl-6 transition-colors duration-300 ${on ? "border-brand" : "border-line"}`}>
                <button
                  type="button"
                  onClick={() => go(g.id)}
                  aria-current={on ? "true" : undefined}
                  className={`py-2 text-left font-display text-[clamp(1.5rem,2.2vw,2rem)] font-semibold tracking-[-0.02em] transition-colors duration-300 ${on ? "text-ink" : "text-ink-3 hover:text-ink-2"}`}
                >
                  {g.name}
                </button>
                {/* Open/close by animating the row height, so the list never jumps */}
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} inert={!on}>
                  <div className="overflow-hidden">
                    <div className="pb-4">
                      <p className="max-w-sm text-body text-ink-2">{g.line}</p>
                      <ServiceLinks items={g.services} />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <AllButton all={all} className="mt-8" />
        </div>
      </div>

      <div className="lg:grid">
        {/* Desktop: one sticky phone, its screen switches with the active group */}
        <div className="hidden lg:block lg:[grid-area:1/1]" aria-hidden>
          <div className="sticky top-24 flex h-[calc(100svh-6rem)] min-h-[680px] flex-col items-center justify-center">
            <div className="phone-glow relative">
              <PhoneFrame>
                {near &&
                  layout === "desk" &&
                  groups.map((g) => (
                  <div
                    key={g.id}
                    className={`phone-screen absolute inset-0 transition-opacity duration-700 ease-[var(--ease)] ${g.id === active ? "is-on opacity-100" : "pointer-events-none opacity-0"}`}
                  >
                    {g.sample}
                  </div>
                  ))}
              </PhoneFrame>
            </div>
          </div>
        </div>

        {/* One panel per group: the scroll steps on desktop, the full block on mobile */}
        <div className="grid gap-16 lg:gap-0 lg:pb-[16vh] lg:[grid-area:1/1]">
          {groups.map((g) => (
            <article
              key={g.id}
              id={`sample-${g.id}`}
              ref={(el) => {
                panels.current[g.id] = el;
              }}
              aria-labelledby={`grp-${g.id}`}
              className="lg:h-[72vh]"
            >
              <div className="mb-8 lg:hidden">
                <h3 id={`grp-${g.id}`} className="font-display text-h3 font-semibold">
                  {g.name}
                </h3>
                <p className="mt-1 text-body text-ink-2">{g.line}</p>
                <ServiceLinks items={g.services} />
              </div>
              <div
                className="lg:hidden"
                aria-hidden
                data-id={g.id}
                ref={(el) => {
                  phones.current[g.id] = el;
                }}
              >
                <div className="phone-glow relative mx-auto w-fit">
                  <PhoneFrame>
                    {near && layout === "mob" && <div className={`phone-screen absolute inset-0 ${seen[g.id] ? "is-on" : ""}`}>{g.sample}</div>}
                  </PhoneFrame>
                </div>
              </div>
            </article>
          ))}
          <div className="text-center lg:hidden">
            <AllButton all={all} />
          </div>
        </div>
      </div>
    </div>
  );
}
