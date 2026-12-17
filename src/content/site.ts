// Site-wide text: name, navigation, footer. Links and contact details live in links.ts.
import { routes } from "./links";
import { stages, stageHref } from "./services/journey";

export const site = {
  // 404 page (app/not-found.tsx)
  notFound: {
    code: "404",
    title: "This page took a {{wrong turn.}}",
    body: "The link may be old, or the page has moved. Here are the places most people are looking for.",
    home: "Back to home",
    links: [
      { label: "Services", href: routes.services },
      { label: "Products", href: routes.products },
      { label: "Blog", href: routes.blog },
      { label: "Contact", href: routes.contact },
    ],
  },

  name: "AI Growth Pilot",
  tagline: "Websites and growth marketing that bring in real customers.",

  // Services, Products and About open their own pages; Work scrolls to results on the home page.
  // Products also has a hover menu listing each product (from products.ts).
  nav: [
    { label: "Services", href: routes.services },
    { label: "Work", href: "/#work" },
    { label: "Products", href: routes.products, menu: "products" },
    { label: "About", href: routes.about },
    { label: "Blog", href: routes.blog },
  ],
  primaryCta: { label: "Book a free call", href: routes.contact }, // navbar button: contact page (Omkar 17 Dec)
  secondaryCta: { label: "Check your growth", href: routes.growthCheck },

  footer: {
    title: "Let's get you found.",
    titleAccent: "And {{booked.}}", // {{...}} = accent words (blue to cyan)
    wordmark: "AI Growth Pilot", // giant name across the bottom of every page
    copyright: "AI Growth Pilot. All rights reserved.", // the year is added automatically
    meta: ["[[Registered in Ontario, Canada]]", "Built in Toronto, Canada"],
    backToTop: "Back to top",
    emailPlaceholder: "Enter your email",
    emailButton: "Book a free call",
    columns: [
      { title: "Services", links: stages.map((s) => ({ label: s.name, href: stageHref(s.id) })) },
      {
        title: "Company",
        links: [
          { label: "About", href: routes.about },
          { label: "Products", href: routes.products },
          { label: "Blog", href: routes.blog },
          { label: "Contact", href: routes.contact },
          { label: "Check your growth", href: routes.growthCheck },
          { label: "Hackathon", href: routes.hackathon },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms of Service", href: "/terms" },
          { label: "Cookie Policy", href: "/cookies" },
          { label: "Accessibility", href: "/accessibility" },
        ],
      },
    ],
  },
};
