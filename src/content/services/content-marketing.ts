import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Content marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "content-marketing",
  name: "Content marketing",
  group: "get-found",
  line: "AI-assisted articles that answer what your customers ask, checked by a real writer.",
  aiEdge: ["AI finds the questions people ask about your trade", "Faster drafts, human edit for accuracy and your voice", "Every article shaped to be quoted in AI answers"],
  impact: "Helpful content answers buyers' questions before they ask, so they arrive already trusting you. Google ranks you higher for it too.",
  reel: { title: "Why content still wins customers", href: defaultReel },
  intro: "[[Helpful articles, guides and pages that answer the exact questions your customers ask before they buy. Every piece is written to rank on Google, show up in AI answers and turn readers into enquiries.]]",
  includes: ["Content plan from real customer questions", "Blog posts and guides", "Service and FAQ pages", "Repurposed for social"],
  forWho: "[[Who it's for: Businesses with expertise to share and customers who research before they call.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. First pieces live in 2 weeks.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[First pieces live in 2 weeks. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
