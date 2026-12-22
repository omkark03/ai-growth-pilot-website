// Sends one email through Resend's API. Server only: the key comes from the
// RESEND_API_KEY environment variable in Vercel and never reaches the browser.
// Only import this from server code (app/api).

export type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string };

export function mailConfig() {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.AUDIT_TO_EMAIL; // inbox that receives leads
  const from = process.env.AUDIT_FROM_EMAIL; // sender on the verified domain
  return key && to && from ? { key, to, from } : null;
}

export async function sendMail(key: string, from: string, m: Mail): Promise<boolean> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [m.to], subject: m.subject, html: m.html, text: m.text, reply_to: m.replyTo }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text().catch(() => ""));
  return res.ok;
}
