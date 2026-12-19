import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Email marketing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "email-marketing",
  name: "Email marketing",
  group: "ads-leads",
  line: "Emails that bring past customers back, written and timed with AI.",
  aiEdge: ["AI subject lines and drafts, human checked", "Lists split by what each customer bought", "Send times picked by the platform's AI"],
  impact: "Your past customers are your easiest sales. A simple email keeps you top of mind for repeat visits and referrals.",
  reel: { title: "Is email marketing still worth it?", href: defaultReel },
  intro: "[[Newsletters and automated emails that bring past customers back: reminders, offers, reviews and seasonal campaigns. Set up once, working every month.]]",
  includes: ["List setup and sign-up forms", "Monthly newsletters", "Automated follow-ups", "Open and click reporting"],
  forWho: "[[Who it's for: Businesses with past customers who would buy again if reminded.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. First campaign in 2 weeks.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[First campaign in 2 weeks. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
