// Site-wide text: name, navigation, footer. Links and contact details live in links.ts.
import { routes } from "./links";
import { groups } from "./services";

export const site = {
  name: "AI Growth Pilot",
  tagline: "Websites and local marketing that bring in real customers.",

  // Nav links scroll to sections on the home page. Products is the one exception:
  // it opens /products, and its hover menu lists each product (from products.ts).
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Products", href: routes.products, menu: "products" },
    { label: "About", href: "/#about" },
  ],
  primaryCta: { label: "Book a free call", href: routes.contact },
  secondaryCta: { label: "Check your growth", href: routes.growthCheck },

  footer: {
    title: "Let's get you found.",
    titleAccent: "And booked.",
    emailPlaceholder: "Enter your email",
    emailButton: "Book a free call",
    columns: [
      { title: "Services", links: groups.map((g) => ({ label: g.name, href: `${routes.services}#${g.id}` })) },
      {
        title: "Company",
        links: [
          { label: "About", href: routes.about },
          { label: "Products", href: routes.products },
          { label: "Contact", href: routes.contact },
          { label: "Check your growth", href: routes.growthCheck },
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
