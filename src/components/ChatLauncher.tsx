"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const quick = [
  { label: "What do you offer?", href: "/services" },
  { label: "How much is a website?", href: "/#plans" },
  { label: "Book a call", href: "/contact" },
];

/**
 * Site-wide chat button (Phase 1 A6). This is the shell: the real assistant
 * (Claude API, answers from Amit's info, lead capture) plugs into the panel body.
 */
export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <div ref={panel} id="chat-panel" role="dialog" aria-label="Chat with AI Growth Pilot" className="w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-lg border border-line bg-surface shadow-lg">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <span className="grid size-9 place-items-center rounded-full bg-bg-alt">
              <img src="/brand/mark-premium.png" alt="" className="logo-premium size-7" />
              <img src="/brand/mark-coral.png" alt="" className="logo-coral size-7" />
              <img src="/brand/mark-neutral.png" alt="" className="logo-neutral size-7" />
            </span>
            <div className="flex-1">
              <p className="text-small font-semibold">AI Growth Pilot</p>
              <p className="flex items-center gap-1.5 text-tiny text-ink-2">
                <span aria-hidden className="size-1.5 rounded-full bg-success" /> Usually replies in a minute
              </p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid size-9 place-items-center rounded-full hover:bg-bg-alt">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="grid gap-3 p-4">
            <p className="w-fit max-w-[85%] rounded-lg rounded-bl-xs bg-bg-alt px-4 py-2.5 text-small">
              Hi! I can answer questions about our websites and marketing, or help you book a call. What can I help with?
            </p>
            <div className="flex flex-wrap gap-2">
              {quick.map((q) => (
                <Link key={q.label} href={q.href} onClick={() => setOpen(false)} className="rounded-full border border-line px-3 py-2 text-small transition-colors hover:border-ink-3 hover:bg-bg">
                  {q.label}
                </Link>
              ))}
            </div>
            <p className="text-tiny text-ink-3">Preview: typed answers arrive with the AI assistant build.</p>
          </div>
        </div>
      )}
      <button
        ref={btn}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-panel"
        className="flex h-14 items-center gap-2 rounded-full bg-brand pl-4 pr-5 text-[15px] font-semibold text-brand-ink shadow-lg transition-[background-color,transform] duration-150 hover:bg-brand-deep active:scale-[0.98]"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
          <path d="M4 5h16v11H9l-5 4V5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
        {open ? "Close" : "Chat with us"}
      </button>
    </div>
  );
}
