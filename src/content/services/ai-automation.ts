import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// AI automation: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "ai-automation",
  name: "AI automation",
  group: "ai",
  line: "n8n and AI workflows that answer, follow up and book for you.",
  aiEdge: ["Missed call to text to booking, automatically", "AI reads emails and forms and fills your CRM", "Custom AI assistants trained on your business info"],
  impact: "Every lead that waits loses interest. Automations reply, follow up and book in seconds, even at 10 PM.",
  reel: { title: "What AI automation can do for your business", href: defaultReel },
  intro: "[[AI and n8n workflows that do the busywork for you: text back missed calls, answer questions on your site and WhatsApp, follow up with leads, book appointments and update your CRM.]]",
  includes: ["Missed-call text back", "AI chat on website and WhatsApp", "n8n workflows between your tools", "CRM and booking automations"],
  forWho: "[[Who it's for: Busy owners who miss calls, forget follow-ups or copy data between tools by hand.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. First workflow live in 1 to 2 weeks.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[First workflow live in 1 to 2 weeks. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
