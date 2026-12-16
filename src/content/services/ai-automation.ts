import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// AI automation: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "ai-automation",
  name: "AI automation",
  group: "ai",
  line: "n8n and AI workflows that answer, follow up and book for you.",
  reel: { title: "What AI automation can do for your business", href: defaultReel },
  intro: "[[Two or three sentences on what ai automation is, who it helps and the result a local business can expect.]]",
  includes: ["Missed-call text back", "AI chat on website and WhatsApp", "n8n workflows between your tools", "CRM and booking automations"],
  forWho: "[[Who this is for: the kind of business and the problem they have before working with us.]]",
  steps: [
    { name: "We look at where you are", body: "[[What we check first and what you get from that review.]]" },
    { name: "We set it up", body: "[[What we build or change, and how long it takes.]]" },
    { name: "We run and report", body: "[[What happens every month and how you see results.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Answer.]]" },
    { q: "[[How much does it cost?]]", a: "[[Answer.]]" },
    { q: "[[Do I need a contract?]]", a: "[[Answer.]]" },
  ],
};

export default service;
