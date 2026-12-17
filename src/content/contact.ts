// Contact page text. [[...]] = dummy text to replace before launch.
export const contactPage = {
  title: "Let's {{talk.}}",
  quiet: "We reply within one business day.",
  intro: "Tell us a little about your business. We'll look at your website and Google profile before we call, so the first conversation is useful.",
  needs: ["A new website", "Get found on Google", "Social media and content", "Ads and leads", "Branding and design", "AI and automation", "Not sure yet"],
  budgets: ["Under $1,000", "$1,000 to $3,000", "$3,000 to $7,500", "$7,500+", "Monthly retainer"],
  success: { title: "Thanks, we've got it.", body: "Amit will reply within one business day. Want to talk sooner? Book a call or message us on WhatsApp." },
  ways: [
    { id: "book", label: "Book a 15-min call", detail: "[[Pick a time that suits you]]" },
    { id: "whatsapp", label: "WhatsApp", detail: "[[Usually replies within the hour]]" },
    { id: "email", label: "Email", detail: "" },
    { id: "phone", label: "Phone", detail: "" },
  ] as const,
  next: [
    { name: "We review your business", body: "Website, Google profile and competitors, before we speak." },
    { name: "A free 20-minute call", body: "We share the three things we'd fix first. No hard sell." },
    { name: "A clear quote", body: "Fixed price and timeline, in writing, within two days." },
  ],
};
