import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Lead generation: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "lead-generation",
  name: "Lead generation",
  group: "ads-leads",
  line: "A steady flow of enquiries, answered by AI in seconds so none go cold.",
  aiEdge: ["AI replies to every new lead instantly, day or night", "AI lead scoring so you call the hot ones first", "Every lead in one CRM"],
  impact: "A steady flow of enquiries means you stop riding the ups and downs of word of mouth.",
  reel: { title: "Where good leads really come from", href: defaultReel },
  intro: "[[A steady flow of enquiries from people ready to buy. We build landing pages, run Google and Meta lead campaigns and track every lead to the source and cost.]]",
  includes: ["Google and Meta lead campaigns", "Landing pages built to convert", "Lead tracking", "Cost per lead reporting"],
  forWho: "[[Who it's for: Businesses that need more booked jobs, consultations or quotes every month.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. First leads in 1 to 2 weeks.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[First leads in 1 to 2 weeks. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
