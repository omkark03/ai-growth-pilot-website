"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactPage as c } from "@/content/contact";
import { Input, Textarea, Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { contact, routes, extProps } from "@/content/links";
import { T } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";
import { HONEYPOT, readContact, validateContact, type ContactErrors } from "@/lib/contact-form";

const f = c.form;

/** Enquiry form. Posts to /api/contact, which emails the lead to Amit and sends an auto-reply. */
export function ContactForm() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [sendError, setSendError] = useState("");
  const thanks = useRef<HTMLDivElement>(null);

  // Focus the thank-you message so screen readers announce it and it scrolls into view
  useEffect(() => {
    if (state === "sent") thanks.current?.focus();
  }, [state]);

  // Pre-fill from the footer email box (/contact?email=...)
  useEffect(() => {
    const e = new URLSearchParams(location.search).get("email");
    if (e) setEmail(e.slice(0, 120));
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const data = readContact((k) => d.get(k));
    const next = validateContact(data);
    setErrors(next);
    setSendError("");
    if (Object.keys(next).length) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, [HONEYPOT]: d.get(HONEYPOT) ?? "" }),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (out.ok) return setState("sent");
      if (out.errors) setErrors(out.errors);
      setSendError(out.error === "rate_limited" ? f.rateLimited : f.sendError);
    } catch {
      setSendError(f.sendError);
    }
    setState("idle");
  }

  if (state === "sent") {
    const t = c.success;
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="on-dark relative flex flex-col justify-center overflow-hidden rounded-xl bg-brand-deep p-8 text-brand-ink shadow-md outline-none sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-cyan/20 blur-[80px]" />
        <div className="relative">
          <svg viewBox="0 0 48 48" className="thanks-tick size-14" fill="none" aria-hidden>
            <circle cx="24" cy="24" r="22" stroke="#00e5ff" strokeWidth="2" pathLength={1} />
            <path d="M14 25l7 7 13-15" stroke="#00e5ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
          </svg>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">{t.label}</p>
          <p className="mt-2 font-display text-[clamp(28px,3vw,40px)] font-semibold leading-tight">
            <T>{t.title}</T>
          </p>
          <p className="mt-3 max-w-md text-body text-white/75">{t.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={routes.book} {...extProps(routes.book)} className="cta-glow inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-white">
              {t.book} <Arrow />
            </a>
            <a href={contact.whatsappHref} {...extProps(contact.whatsappHref)} className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 font-semibold hover:border-white/60">
              {t.whatsapp}
            </a>
          </div>
          <button type="button" onClick={() => setState("idle")} className="mt-6 text-small font-semibold text-white/60 underline underline-offset-4 hover:text-white">
            {t.again}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid content-start gap-4 rounded-xl border border-line bg-surface p-5 shadow-md sm:grid-cols-2 sm:p-7">
      <Input id="c-name" name="name" label={f.name} autoComplete="name" maxLength={80} error={errors.name} />
      <Input id="c-email" name="email" type="email" label={f.email} autoComplete="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
      <Input id="c-mobile" name="mobile" type="tel" label={f.mobile} autoComplete="tel" inputMode="tel" maxLength={30} error={errors.mobile} />
      <Select id="c-service" name="service" label={f.service} placeholder={f.servicePlaceholder} options={f.services} defaultValue="" error={errors.service} />
      {/* Spam trap: hidden from people and screen readers, bots fill it in */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="c-hp">Company website</label>
        <input id="c-hp" name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <Textarea id="c-msg" name="message" label={f.message} maxLength={2000} placeholder={f.messagePlaceholder} error={errors.message} />
      </div>
      {sendError && (
        <p role="alert" className="rounded-md border border-danger/30 bg-danger/5 px-4 py-3 text-small text-danger sm:col-span-2">
          {sendError}{" "}
          <a href={`mailto:${contact.email}`} className="font-semibold underline underline-offset-2">
            {contact.email}
          </a>
          .
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" size="lg" loading={state === "sending"}>
          {f.submit}
        </Button>
        <p className="text-tiny text-ink-3">
          {f.consent} <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
        </p>
      </div>
    </form>
  );
}
