// HTML + plain-text versions of the contact form emails. Text lives in content/emails.ts.
import { emails } from "@/content/emails";
import type { ContactData, ContactField } from "@/lib/contact-form";

const C = { navy: "#0a1a2c", ink: "#1b2a3a", muted: "#5a6d82", line: "#dce4ec", blue: "#006fbf", bg: "#f5f8fa" };
const FONT = "-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
const firstName = (d: ContactData) => d.name.split(/\s+/)[0];

function shell(inner: string) {
  return `<div style="background:${C.bg};padding:32px 16px;font-family:${FONT}">
  <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid ${C.line};border-radius:16px;overflow:hidden">
    <div style="background:${C.navy};padding:18px 28px;color:#fff;font-size:15px;font-weight:700;letter-spacing:.02em">${emails.brand}</div>
    <div style="padding:28px">${inner}</div>
  </div></div>`;
}

const ORDER: ContactField[] = ["name", "email", "mobile", "service"];

export function leadEmail(d: ContactData) {
  const t = emails.lead;
  const rows = ORDER.map((k) => {
    const v = esc(d[k]);
    const val = k === "email" ? `<a href="mailto:${v}" style="color:${C.blue}">${v}</a>` : k === "mobile" ? `<a href="tel:${esc(d.mobile.replace(/[^\d+]/g, ""))}" style="color:${C.blue}">${v}</a>` : v;
    return `<tr><td style="padding:7px 16px 7px 0;color:${C.muted};font-size:13px;white-space:nowrap;vertical-align:top">${t.labels[k]}</td><td style="padding:7px 0;color:${C.ink};font-size:14px">${val}</td></tr>`;
  }).join("");
  const html = shell(`<h1 style="margin:0 0 18px;font-size:20px;color:${C.ink}">${t.heading}</h1>
    <table style="border-collapse:collapse;width:100%">${rows}</table>
    <p style="margin:20px 0 6px;color:${C.muted};font-size:13px">${t.labels.message}</p>
    <p style="margin:0;color:${C.ink};font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(d.message)}</p>
    <p style="margin:24px 0 0;padding-top:16px;border-top:1px solid ${C.line};color:${C.muted};font-size:12px">${t.footer}</p>`);
  const text = [t.heading, "", ...ORDER.map((k) => `${t.labels[k]}: ${d[k]}`), "", `${t.labels.message}:`, d.message, "", t.footer].join("\n");
  return { subject: fill(t.subject, { service: d.service, fullName: d.name }), html, text };
}

export function autoReplyEmail(d: ContactData) {
  const t = emails.autoReply;
  const greeting = fill(t.greeting, { name: firstName(d) });
  const p = (s: string) => `<p style="margin:0 0 14px;color:${C.ink};font-size:15px;line-height:1.6">${s}</p>`;
  const btn = (b: { label: string; href: string }, solid: boolean) =>
    `<a href="${esc(b.href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 20px;border-radius:999px;font-size:14px;font-weight:600;text-decoration:none;${solid ? `background:${C.navy};color:#fff` : `border:1px solid ${C.line};color:${C.navy}`}">${b.label}</a>`;
  const html = shell(`${p(esc(greeting))}${t.body.map((s) => p(s)).join("")}
    <p style="margin:20px 0 10px;color:${C.muted};font-size:13px">${t.soonerLabel}</p>
    <div>${btn(t.book, true)}${btn(t.whatsapp, false)}</div>
    <p style="margin:22px 0 0;color:${C.ink};font-size:15px;line-height:1.6">${t.signoff.join("<br>")}</p>
    <div style="margin-top:24px;padding:14px 16px;background:${C.bg};border-radius:10px">
      <p style="margin:0 0 6px;color:${C.muted};font-size:12px">${t.yourMessage}</p>
      <p style="margin:0;color:${C.ink};font-size:13px;line-height:1.6;white-space:pre-wrap">${esc(d.message)}</p>
    </div>`);
  const text = [greeting, "", ...t.body, "", t.soonerLabel, `${t.book.label}: ${t.book.href}`, `${t.whatsapp.label}: ${t.whatsapp.href}`, "", ...t.signoff, "", `${t.yourMessage}:`, d.message].join("\n");
  return { subject: t.subject, html, text };
}
