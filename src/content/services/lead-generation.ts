import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Lead generation: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "lead-generation",
  name: "Lead generation",
  group: "ads-leads",
  line: "A steady flow of enquiries from people ready to buy.",
  reel: { title: "Where local leads really come from", href: defaultReel },
  intro: "[[Two or three sentences on what lead generation is, who it helps and the result a local business can expect.]]",
  includes: ["Google and Meta lead campaigns", "Landing pages built to convert", "Lead tracking", "Cost per lead reporting"],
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
