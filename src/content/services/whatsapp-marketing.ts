import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// WhatsApp marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "whatsapp-marketing",
  name: "WhatsApp marketing",
  group: "ads-leads",
  line: "Reach customers where they reply fastest, with an AI assistant on WhatsApp.",
  aiEdge: ["AI chatbot answers common questions and books on WhatsApp", "AI-drafted broadcast messages", "Smart auto-replies after hours"],
  impact: "WhatsApp messages get read within minutes. It's the fastest way to confirm, remind and bring customers back.",
  reel: { title: "How businesses use WhatsApp to get bookings", href: defaultReel },
  intro: "[[Reach customers where they reply fastest. We set up WhatsApp Business, quick replies, catalogues, broadcast campaigns and click-to-WhatsApp ads.]]",
  includes: ["WhatsApp Business setup", "Broadcast campaigns", "Quick replies and catalogues", "Click-to-WhatsApp ads"],
  forWho: "[[Who it's for: Businesses whose customers prefer messaging to calling or email.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. Set up in 1 week.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[Set up in 1 week. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
