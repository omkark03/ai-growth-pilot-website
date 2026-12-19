import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Ecommerce marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "ecommerce-marketing",
  name: "Ecommerce marketing",
  group: "ads-leads",
  line: "More sales on Amazon, Flipkart and your own store, with AI-written listings.",
  aiEdge: ["AI-optimised product titles and descriptions", "AI product photos and backgrounds", "AI review summaries to fix what buyers complain about"],
  impact: "On Amazon and online stores, listings and ads decide who gets seen. Small fixes can move you from page 3 to the top.",
  reel: { title: "How to sell more on Amazon", href: defaultReel },
  intro: "[[More sales on Amazon, Flipkart and your own online store. We optimise listings, run marketplace ads and improve product photos and content.]]",
  includes: ["Listing optimisation", "Marketplace ads", "Product photos and A+ content", "Store and sales reporting"],
  forWho: "[[Who it's for: Brands selling products online that want better rankings and lower ad costs.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. Listing fixes in 2 weeks.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Listing fixes in 2 weeks. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
