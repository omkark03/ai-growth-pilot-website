// Legal pages. DRAFT TEXT: must be reviewed by a lawyer before launch (see docs/REQUIREMENTS.md).
// Facts in [[...]] (company name, address, dates) are dummy and must be replaced.
import { contact } from "./links";

export type LegalDoc = { title: string; updated: string; intro: string; sections: { h: string; p: string[] }[] };

const company = "[[AI Growth Pilot Inc.]]";
const email = contact.email;
const address = "[[100 King St W, Suite 0000, Toronto, ON M5X 1A9, Canada]]";

export const legal: Record<"privacy" | "terms" | "cookies" | "accessibility", LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    updated: "[[16 December 2026]]",
    intro: `This policy explains what personal information ${company} ("we", "us") collects through this website, why, and the choices you have. We follow Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable US state privacy laws.`,
    sections: [
      { h: "What we collect", p: ["Information you give us: your name, email, phone number, business name, website address and anything you write in a form, the growth check or the chat.", "Information collected automatically, only if you allow analytics cookies: pages visited, device and browser type, approximate location (city level) and how you arrived on the site."] },
      { h: "Why we use it", p: ["To reply to your enquiry, run the growth check you asked for, book calls, send the report you requested and provide our services.", "To understand how the site is used and improve it (analytics, only with your consent).", "We do not sell your personal information, and we do not share it for cross-context advertising."] },
      { h: "Who we share it with", p: ["Service providers that help us run the site and our business, such as website hosting, email delivery, scheduling and analytics providers. They may only use your information to provide their service to us.", "Some providers store data outside Canada, including in the United States. When that happens, your information may be accessible to authorities in that country under its laws."] },
      { h: "How long we keep it", p: ["Enquiries and growth checks: up to 24 months after our last contact, unless you become a client. Client records: as long as needed for the contract and legal requirements (usually 7 years for financial records)."] },
      { h: "Your choices and rights", p: ["You can ask to see, correct or delete the personal information we hold about you, withdraw consent, or opt out of marketing emails at any time. California residents can also ask what we have collected and ask us to delete it.", `To make a request, email ${email}. We reply within 30 days.`] },
      { h: "Security", p: ["We use encryption in transit (HTTPS), access controls and reputable providers. No system is perfectly secure, so we also keep only what we need."] },
      { h: "Contact", p: [`Privacy questions or complaints: ${email}, or by mail to ${address}. If you are not satisfied with our answer, you can contact the Office of the Privacy Commissioner of Canada.`] },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "[[16 December 2026]]",
    intro: `These terms apply to your use of this website, run by ${company}. By using the site you agree to them. Work we do for clients is covered by a separate written agreement.`,
    sections: [
      { h: "Using this site", p: ["You may use the site to learn about our services, run the free growth check and contact us. Don't misuse it: no attempts to break, overload or scrape it, and no unlawful content in forms or chat."] },
      { h: "Free growth check and chat", p: ["The growth check and the AI assistant give general information based on public data and what you enter. They are not professional advice, and results can be incomplete. Please don't share sensitive personal information in them."] },
      { h: "Prices and offers", p: ["Prices shown are starting points in Canadian dollars and can change. Your final price and scope are set out in a written quote or agreement."] },
      { h: "Content and trademarks", p: ["The text, design, graphics and code on this site belong to us or our licensors. Sample projects shown are illustrative unless marked as client work. You may not copy or reuse them without permission."] },
      { h: "Links to other sites", p: ["We link to sites such as Instagram, Google and WhatsApp. We don't control them and are not responsible for their content or privacy practices."] },
      { h: "Liability", p: ["The site is provided as is. To the extent the law allows, we are not liable for indirect or consequential losses from using the site. Nothing in these terms limits rights you have under consumer protection law."] },
      { h: "Governing law", p: ["These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there."] },
      { h: "Contact", p: [`Questions about these terms: ${email}.`] },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    updated: "[[16 December 2026]]",
    intro: "Cookies are small files a website stores in your browser. This page explains which ones we use and how to control them.",
    sections: [
      { h: "Essential (always on)", p: ["Needed for the site to work, such as remembering your cookie choice. They don't track you across other sites."] },
      { h: "Analytics (only if you allow)", p: ["Google Analytics 4 helps us understand which pages are useful. It runs only after you click \"Accept all\" or switch analytics on in Settings. We use Google Consent Mode, so nothing is stored for analytics before you agree."] },
      { h: "Changing your choice", p: ["Use the \"Cookie settings\" link in the footer to change your choice at any time, or clear cookies in your browser settings."] },
      { h: "Contact", p: [`Questions: ${email}.`] },
    ],
  },
  accessibility: {
    title: "Accessibility",
    updated: "[[16 December 2026]]",
    intro: "We want everyone to be able to use this website, including people who use screen readers, keyboards or zoom.",
    sections: [
      { h: "Our standard", p: ["We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 level AA, in line with Ontario's AODA requirements."] },
      { h: "What we do", p: ["Readable colour contrast, keyboard access to every link and form, visible focus, text alternatives for images, and reduced motion if your device asks for it."] },
      { h: "Feedback", p: [`If something on the site is hard to use, email ${email} or call ${contact.phone}. We will reply within 2 business days and can provide the information in another format.`] },
    ],
  },
};
