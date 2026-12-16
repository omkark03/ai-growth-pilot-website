// Planned sections for every Phase 1 page. Pages render these as
// labelled placeholders until each section is built.

export type Planned = { id: string; name: string; note?: string };

export const pages: Record<string, { title: string; intro: string; sections: Planned[] }> = {
  services: {
    title: "Services",
    intro: "Every service in its own block, website design first, so a visitor knows exactly what they get.",
    sections: [
      { id: "s-hero", name: "Hero: headline, intro, book-a-call button" },
      { id: "s-nav", name: "Service jump links (sticky chips)" },
      { id: "s-web", name: "Website design (lead service): what's included, examples, timeline" },
      { id: "s-blocks", name: "Growth services: Local SEO + Google profile, Google Ads, Meta Ads, Reviews, Social, AI follow-up" },
      { id: "s-why", name: "Why us (3-4 real differences)" },
      { id: "s-process", name: "Our process (4 steps)" },
      { id: "s-packages", name: "Ways to start (packages / starting prices, optional)" },
      { id: "s-faq", name: "FAQ (contracts, timelines, reporting)" },
      { id: "s-cta", name: "Call to action" },
    ],
  },
  products: {
    title: "Product",
    intro: "Launch page for Amit's product (name and details to come).",
    sections: [
      { id: "p-hero", name: "Hero: product name, promise, screenshot, demo/waitlist button" },
      { id: "p-problem", name: "The problem it solves" },
      { id: "p-features", name: "Features (4-6)" },
      { id: "p-how", name: "How it works (3 steps)" },
      { id: "p-who", name: "Who it's for" },
      { id: "p-pricing", name: "Pricing (optional)" },
      { id: "p-faq", name: "FAQ" },
      { id: "p-form", name: "Waitlist / demo form" },
    ],
  },
  "ai-chatbot": {
    title: "AI Assistant",
    intro: "Meet the site's AI assistant, and sell AI chat as a service to local businesses.",
    sections: [
      { id: "b-hero", name: "Hero: meet the assistant + live chat demo" },
      { id: "b-asks", name: "What you can ask it (quick buttons)" },
      { id: "b-biz", name: "Want one for your business? (use cases: after-hours leads, FAQs, bookings)" },
      { id: "b-how", name: "How it works + human hand-off" },
      { id: "b-cta", name: "Call to action" },
    ],
  },
  about: {
    title: "About",
    intro: "Who Amit is and why a local business should trust AI Growth Pilot. Uses Amit's workspace photo.",
    sections: [
      { id: "a-hero", name: "Hero with Amit's workspace photo" },
      { id: "a-story", name: "Story: why AI Growth Pilot exists" },
      { id: "a-values", name: "How we work / what we believe (3)" },
      { id: "a-creds", name: "Experience, numbers and certifications (real only)" },
      { id: "a-areas", name: "Where we work (Canada + US)" },
      { id: "a-cta", name: "Call to action" },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Form, booking link and direct contact. Every lead emailed to Amit + auto-reply to the visitor.",
    sections: [
      { id: "c-hero", name: "Hero + contact form (name, business, email, phone, website, need, budget, message)" },
      { id: "c-ways", name: "Other ways: book a call, WhatsApp, email, phone" },
      { id: "c-next", name: "What happens after you send (3 steps)" },
      { id: "c-faq", name: "Short FAQ" },
    ],
  },
};
