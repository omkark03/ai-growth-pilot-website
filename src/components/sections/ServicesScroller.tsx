"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow } from "@/components/ui/Arrow";

export type ScrollerGroup = {
  id: string;
  name: string;
  line: string;
  caption: string;
  services: { name: string; href: string }[];
  sample: ReactNode;
};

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

export function ServicesScroller({ groups }: { groups: ScrollerGroup[] }) {
  const [active, setActive] = useState(groups[0].id);
  const panels = useRef<Record<string, HTMLElement | null>>({});

  // The panel crossing the middle of the screen is the active group
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace("sample-", ""))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    Object.values(panels.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panels.current[id]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  return (
    <div className="mt-14 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
      {/* Desktop: sticky group list */}
      <div className="hidden lg:block">
        <ul className="sticky top-28 grid gap-1">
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
                {on && (
                  <div className="pb-4">
                    <p className="max-w-sm text-body text-ink-2">{g.line}</p>
                    <ServiceLinks items={g.services} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Sample work: one panel per group */}
      <div className="grid gap-16 lg:gap-0">
        {groups.map((g) => (
          <article
            key={g.id}
            id={`sample-${g.id}`}
            ref={(el) => {
              panels.current[g.id] = el;
            }}
            aria-labelledby={`grp-${g.id}`}
            className="lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center lg:py-10"
          >
            <div className="mb-6 lg:hidden">
              <h3 id={`grp-${g.id}`} className="font-display text-h3 font-semibold">
                {g.name}
              </h3>
              <p className="mt-1 text-body text-ink-2">{g.line}</p>
              <ServiceLinks items={g.services} />
            </div>
            <h3 className="sr-only hidden lg:block">{g.name}</h3>
            <div aria-hidden>{g.sample}</div>
            <p className="mt-8 text-center text-tiny text-ink-3">{g.caption}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
