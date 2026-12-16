"use client";

import { useEffect, useState, type FormEvent } from "react";
import { contactPage as c } from "@/content/contact";
import { Input, Textarea, Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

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
    const f = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(f.get("name") || "").trim()) next.name = "Please add your name";
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email") || ""))) next.email = "Enter an email like you@business.com";
    if (String(f.get("message") || "").trim().length < 5) next.message = "Tell us a little about what you need";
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
      <div className="rounded-xl border border-line bg-surface p-8 shadow-md" role="status">
        <p className="font-display text-h3 font-semibold">{c.success.title}</p>
        <p className="mt-2 text-body text-ink-2">{c.success.body}</p>
      </div>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-xl border border-line bg-surface p-6 shadow-md sm:grid-cols-2 sm:p-8">
      <Input id="c-name" name="name" label="Your name" autoComplete="name" maxLength={80} error={errors.name} />
      <Input id="c-email" name="email" type="email" label="Email" autoComplete="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
      <Input id="c-phone" name="phone" type="tel" label="Phone (optional)" autoComplete="tel" maxLength={30} />
      <Input id="c-biz" name="business" label="Business name" autoComplete="organization" maxLength={100} />
      <Select id="c-need" name="need" label="What do you need?" options={c.needs} />
      <Select id="c-budget" name="budget" label="Budget" options={c.budgets} />
      <div className="sm:col-span-2">
        <Input id="c-site" name="website" label="Website (if you have one)" inputMode="url" maxLength={200} placeholder="yourbusiness.com" />
      </div>
      <div className="sm:col-span-2">
        <Textarea id="c-msg" name="message" label="Message" maxLength={2000} placeholder="A few lines about your business and goals" error={errors.message} />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" size="lg" loading={state === "sending"}>
          Send enquiry
        </Button>
        <p className="text-tiny text-ink-3">
          By sending this you agree to our <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
        </p>
      </div>
    </form>
  );
}
