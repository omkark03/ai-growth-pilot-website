// Contact form endpoint: checks the form, emails the lead to Amit, then sends the person an auto-reply.
import { NextResponse } from "next/server";
import { HONEYPOT, readContact, validateContact } from "@/lib/contact-form";
import { mailConfig, sendMail } from "@/lib/email/resend";
import { autoReplyEmail, leadEmail } from "@/lib/email/templates";

// Light spam brake: at most 5 sends per visitor per 10 minutes (per server instance).
const WINDOW_MS = 10 * 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json")) return fail("bad_request", 415);
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return fail("bad_request", 400);

  // Bots fill the hidden field: pretend it worked and send nothing.
  if (String(body[HONEYPOT] ?? "")) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return fail("rate_limited", 429);

  const data = readContact((k) => body[k]);
  const errors = validateContact(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "invalid", errors }, { status: 422 });

  const cfg = mailConfig();
  if (!cfg) {
    console.error("Contact form: RESEND_API_KEY, AUDIT_TO_EMAIL or AUDIT_FROM_EMAIL is missing");
    return fail("not_configured", 503);
  }

  try {
    const sent = await sendMail(cfg.key, cfg.from, { to: cfg.to, replyTo: data.email, ...leadEmail(data) });
    if (!sent) return fail("send_failed", 502);
    // The lead is safe with Amit; a failed auto-reply should not show an error to the person.
    await sendMail(cfg.key, cfg.from, { to: data.email, replyTo: cfg.to, ...autoReplyEmail(data) }).catch(() => false);
  } catch (err) {
    console.error("Contact form send failed", err);
    return fail("send_failed", 502);
  }
  return NextResponse.json({ ok: true });
}
