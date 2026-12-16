"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ChartLineUp, SquaresFour, CalendarBlank, WhatsappLogo, PaperPlaneRight, X, ArrowRight } from "@phosphor-icons/react";
import { contact, routes } from "@/content/links";
import { chat } from "@/content/chat";

type Msg = { from: "bot" | "me"; text: string };

const actions = [
  { icon: ChartLineUp, label: chat.actions.check, href: routes.growthCheck },
  { icon: SquaresFour, label: chat.actions.services, href: routes.services },
  { icon: CalendarBlank, label: chat.actions.book, href: routes.contact },
  { icon: WhatsappLogo, label: chat.actions.whatsapp, href: contact.whatsappHref, external: true },
];

function Mark({ className = "size-7" }: { className?: string }) {
  return (
    <>
      <img src="/brand/mark-premium.png" alt="" className={`logo-premium ${className}`} />
      <img src="/brand/mark-coral.png" alt="" className={`logo-coral ${className}`} />
      <img src="/brand/mark-neutral.png" alt="" className={`logo-neutral ${className}`} />
    </>
  );
}

/**
 * Site-wide chat (Phase 1 A6). Until the real assistant (Claude API, answers from Amit's info,
 * lead capture) is connected, typed messages get an honest holding reply with next steps.
 */
export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);

  // A gentle hello once per visit, a few seconds in
  useEffect(() => {
    if (sessionStorage.getItem("agp-chat-teaser")) return;
    const t = setTimeout(() => setTeaser(true), 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    setTeaser(false);
    sessionStorage.setItem("agp-chat-teaser", "1");
    panel.current?.querySelector<HTMLElement>("input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [msgs, typing]);

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("msg") as HTMLInputElement;
    const text = input.value.trim().slice(0, 500);
    if (!text) return;
    input.value = "";
    setMsgs((m) => [...m, { from: "me", text }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: chat.holdingReply }]);
    }, 1100);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div
          ref={panel}
          id="chat-panel"
          role="dialog"
          aria-label="Chat with AI Growth Pilot"
          className="pop-in flex max-h-[min(640px,calc(100svh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-lg"
        >
          {/* Header */}
          <div className="relative bg-[radial-gradient(120%_140%_at_0%_0%,var(--brand)_0%,var(--brand-deep)_70%)] px-5 pb-6 pt-5 text-brand-ink">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-white">
                <Mark />
              </span>
              <div className="flex-1">
                <p className="font-display text-[17px] font-semibold">{chat.name}</p>
                <p className="flex items-center gap-1.5 text-tiny opacity-85">
                  <span aria-hidden className="size-1.5 rounded-full bg-[#4ade80]" /> {chat.status}
                </p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid size-9 place-items-center rounded-full hover:bg-white/15">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <p className="mt-5 font-display text-[22px] font-semibold leading-tight tracking-[-0.02em]">{chat.hello}</p>
            <p className="mt-1 text-small opacity-80">{chat.sub}</p>
          </div>

          {/* Body */}
          <div className="-mt-3 flex-1 overflow-y-auto rounded-t-xl bg-surface px-4 pb-3 pt-4">
            <ul className="grid gap-1.5">
              {actions.map(({ icon: Icon, label, href, external }) => (
                <li key={label}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-3 rounded-md border border-line px-3.5 py-3 text-small font-medium transition-colors hover:border-ink-3 hover:bg-bg"
                  >
                    <span className="grid size-8 place-items-center rounded-sm bg-bg-alt text-brand">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <span className="flex-1">{label}</span>
                    <ArrowRight className="size-3.5 text-ink-3 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 grid gap-2" aria-live="polite">
              {msgs.map((m, i) => (
                <p
                  key={i}
                  className={`w-fit max-w-[85%] rounded-lg px-3.5 py-2.5 text-small ${m.from === "me" ? "ml-auto rounded-br-xs bg-brand text-brand-ink" : "rounded-bl-xs bg-bg-alt"}`}
                >
                  {m.text}
                </p>
              ))}
              {typing && (
                <p className="flex w-fit gap-1 rounded-lg rounded-bl-xs bg-bg-alt px-3.5 py-3" aria-label="Typing">
                  {[0, 1, 2].map((d) => (
                    <i key={d} className="size-1.5 animate-bounce rounded-full bg-ink-3 motion-reduce:animate-none" style={{ animationDelay: `${d * 120}ms` }} />
                  ))}
                </p>
              )}
              <div ref={end} />
            </div>
          </div>

          {/* Composer */}
          <form onSubmit={send} className="border-t border-line p-3">
            <div className="flex items-center gap-2 rounded-full border border-line bg-bg pl-4 pr-1.5 focus-within:border-brand focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--focus)]">
              <label htmlFor="chat-msg" className="sr-only">
                Your message
              </label>
              <input id="chat-msg" name="msg" maxLength={500} autoComplete="off" placeholder={chat.placeholder} className="h-11 min-w-0 flex-1 bg-transparent text-small placeholder:text-ink-3 focus-visible:outline-none" />
              <button type="submit" aria-label="Send" className="grid size-9 place-items-center rounded-full bg-brand text-brand-ink hover:bg-brand-deep">
                <PaperPlaneRight className="size-4" weight="fill" aria-hidden />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-ink-3">{chat.footer}</p>
          </form>
        </div>
      )}

      {teaser && !open && (
        <div className="pop-in relative max-w-[16rem] rounded-lg rounded-br-xs border border-line bg-surface p-4 pr-9 text-small shadow-lg">
          <button type="button" aria-label="Dismiss" onClick={() => { setTeaser(false); sessionStorage.setItem("agp-chat-teaser", "1"); }} className="absolute right-2 top-2 grid size-7 place-items-center rounded-full text-ink-3 hover:bg-bg-alt">
            <X className="size-3.5" aria-hidden />
          </button>
          <button type="button" onClick={() => setOpen(true)} className="text-left">
            <span className="block font-semibold">{chat.teaserTitle}</span>
            <span className="text-ink-2">{chat.teaserBody}</span>
          </button>
        </div>
      )}

      <button
        ref={btn}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : "Open chat"}
        className="relative grid size-16 place-items-center rounded-full bg-brand text-brand-ink shadow-lg ring-4 ring-bg transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {open ? (
          <X className="size-6" aria-hidden />
        ) : (
          <>
            <span className="grid size-11 place-items-center rounded-full bg-white">
              <Mark className="size-8" />
            </span>
            <span aria-hidden className="absolute right-0.5 top-0.5 size-3.5 rounded-full border-2 border-bg bg-[#4ade80]" />
          </>
        )}
      </button>
    </div>
  );
}
