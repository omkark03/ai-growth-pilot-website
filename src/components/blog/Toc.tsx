"use client";

import { useEffect, useState } from "react";

/** "On this page": links to each H2, highlights the one being read. */
export function Toc({ items, label }: { items: { id: string; text: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{label}</p>
      <ul className="mt-4 grid gap-0.5 border-l border-line">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-small leading-snug text-ink-3 transition-colors hover:text-ink aria-[current=true]:border-accent aria-[current=true]:text-ink"
            >
              {i.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
