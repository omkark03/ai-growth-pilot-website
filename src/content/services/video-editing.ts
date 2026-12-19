import type { Service } from "./types";
import { defaultReel } from "@/content/links";

// Video editing: page content. [[...]] = placeholder text, replace with final copy.
const service: Service = {
  slug: "video-editing",
  name: "Video editing",
  group: "social",
  line: "Short videos and reels, edited with AI to be watched to the end.",
  aiEdge: ["AI captions and subtitles in minutes", "AI cuts one long video into many reels", "AI voice-over and avatar options"],
  impact: "Video is what people stop scrolling for. Short, clear clips explain your service faster than any page of text.",
  reel: { title: "Why short video sells", href: defaultReel },
  intro: "[[Short videos and reels edited to be watched to the end: hooks, captions, music and your branding. Send us your raw clips and get scroll-stopping videos back.]]",
  includes: ["Reels and shorts", "Captions and subtitles", "Brand intro and outro", "Edits from your raw clips"],
  forWho: "[[Who it's for: Businesses that film on their phones but don't have time to edit.]]",
  steps: [
    { name: "We look at where you are", body: "[[A free review of where you stand today, what competitors are doing and the quickest wins.]]" },
    { name: "We set it up", body: "[[We set everything up and show you before it goes live. 48-hour turnaround per video.]]" },
    { name: "We run and report", body: "[[We run it, improve it every month and send a short report in plain words.]]" },
  ],
  faq: [
    { q: "[[How long before I see results?]]", a: "[[48-hour turnaround per video. We share early signs in your first monthly report.]]" },
    { q: "[[How much does it cost?]]", a: "[[It depends on your goals and how much you need. You get a fixed quote after a free call.]]" },
    { q: "[[Do I need a contract?]]", a: "[[No long contracts. Monthly services are month to month after the first 3 months.]]" },
  ],
};

export default service;
