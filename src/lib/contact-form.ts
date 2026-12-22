// Contact form rules, shared by the browser (instant errors) and the server (final check).
import { contactPage } from "@/content/contact";

export type ContactField = "name" | "email" | "mobile" | "service" | "message";
export type ContactData = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

const FIELDS: ContactField[] = ["name", "email", "mobile", "service", "message"];
const MAX: Record<ContactField, number> = { name: 80, email: 120, mobile: 30, service: 80, message: 2000 };

/** Name of the hidden trap field. People never see it; bots fill it in. */
export const HONEYPOT = "company_site";

/** Trims every field and cuts it to its max length. */
export function readContact(get: (k: string) => unknown): ContactData {
  return Object.fromEntries(FIELDS.map((k) => [k, String(get(k) ?? "").trim().slice(0, MAX[k])])) as ContactData;
}

export function validateContact(d: ContactData): ContactErrors {
  const e = contactPage.form.errors;
  const out: ContactErrors = {};
  if (!d.name) out.name = e.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) out.email = e.email;
  if (d.mobile.replace(/\D/g, "").length < 7) out.mobile = e.mobile;
  if (!contactPage.form.services.includes(d.service)) out.service = e.service;
  if (d.message.length < 5) out.message = e.message;
  return out;
}
