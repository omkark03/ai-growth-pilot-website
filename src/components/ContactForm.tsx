"use client";

import { useEffect, useState, type FormEvent } from "react";
import { contactPage as c } from "@/content/contact";
import { Input, Textarea, Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

type Field = "name" | "email" | "mobile" | "service" | "message";
type Errors = Partial<Record<Field, string>>;
const f = c.form;

/** Enquiry form. TODO(phase 1): send via server action + email to Amit and auto-reply (Resend). */
export function ContactForm() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  // Pre-fill from the footer email box (/contact?email=...)
  useEffect(() => {
    const e = new URLSearchParams(location.search).get("email");
    if (e) setEmail(e.slice(0, 120));
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: Field) => String(d.get(k) || "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = f.errors.name;
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) next.email = f.errors.email;
    if (v("mobile").replace(/\D/g, "").length < 7) next.mobile = f.errors.mobile;
    if (!v("service")) next.service = f.errors.service;
    if (v("message").length < 5) next.message = f.errors.message;
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setState("sending");
    setTimeout(() => setState("sent"), 900);
  }

  if (state === "sent")
    return (
      <div className="self-start rounded-xl border border-line bg-surface p-8 shadow-md" role="status">
        <p className="font-display text-h3 font-semibold">{c.success.title}</p>
        <p className="mt-2 text-body text-ink-2">{c.success.body}</p>
      </div>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="grid content-start gap-4 self-start rounded-xl border border-line bg-surface p-5 shadow-md sm:grid-cols-2 sm:p-7">
      <Input id="c-name" name="name" label={f.name} autoComplete="name" maxLength={80} error={errors.name} />
      <Input id="c-email" name="email" type="email" label={f.email} autoComplete="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
      <Input id="c-mobile" name="mobile" type="tel" label={f.mobile} autoComplete="tel" inputMode="tel" maxLength={30} error={errors.mobile} />
      <Select id="c-service" name="service" label={f.service} placeholder={f.servicePlaceholder} options={f.services} defaultValue="" error={errors.service} />
      <div className="sm:col-span-2">
        <Textarea id="c-msg" name="message" label={f.message} maxLength={2000} placeholder={f.messagePlaceholder} error={errors.message} />
      </div>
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
