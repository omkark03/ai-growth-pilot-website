"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Field";

/** Live button: click to see the loading state, then success. */
export function LoadingButtonDemo() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        loading={state === "loading"}
        onClick={() => {
          setState("loading");
          setTimeout(() => setState("done"), 1400);
        }}
      >
        {state === "loading" ? "Sending…" : state === "done" ? "Sent" : "Click me"}
      </Button>
      {state === "done" && (
        <button type="button" className="text-small text-ink-2 underline underline-offset-4" onClick={() => setState("idle")}>
          Reset
        </button>
      )}
    </div>
  );
}

/** Live form: validates on submit, then live as you fix it. */
export function FormDemo() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(fd: FormData) {
    const e: Record<string, string> = {};
    if (!String(fd.get("name") || "").trim()) e.name = "Please enter your name.";
    const email = String(fd.get("email") || "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter an email like you@business.com.";
    return e;
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate(new FormData(ev.currentTarget));
    setErrors(e);
    if (Object.keys(e).length) {
      (ev.currentTarget.elements.namedItem(Object.keys(e)[0]) as HTMLElement)?.focus();
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  }

  if (sent)
    return (
      <div role="status" className="rounded-lg border border-line bg-surface p-6">
        <p className="font-display text-h3 font-semibold">Thanks, we got it.</p>
        <p className="mt-2 text-ink-2">Success state: say what happens next and when. “We’ll reply within one business day.”</p>
        <button type="button" onClick={() => setSent(false)} className="mt-4 text-small underline underline-offset-4">
          Show the form again
        </button>
      </div>
    );

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onChange={(ev) => {
        if (Object.keys(errors).length) setErrors(validate(new FormData(ev.currentTarget)));
      }}
      className="grid gap-4 rounded-lg border border-line bg-surface p-6 sm:grid-cols-2"
    >
      <Input id="demo-name" name="name" label="Your name" autoComplete="name" error={errors.name} />
      <Input id="demo-email" name="email" type="email" label="Email" autoComplete="email" hint="We never share it." error={errors.email} />
      <div className="sm:col-span-2">
        <Select id="demo-need" name="need" label="What do you need?" options={["A new website", "More Google calls", "Ads", "Not sure yet"]} />
      </div>
      <div className="sm:col-span-2">
        <Textarea id="demo-msg" name="msg" label="Message (optional)" placeholder="Tell us a little about your business" />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" loading={loading}>
          {loading ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
