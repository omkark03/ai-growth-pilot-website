import type { GroupId } from "@/content/services";
import { phoneSamples } from "@/content/home-samples";
import { SafariSite } from "@/components/phone/screens/SafariSite";
import { GoogleSearch } from "@/components/phone/screens/GoogleSearch";
import { InstaProfile } from "@/components/phone/screens/InstaProfile";
import { InstaAd } from "@/components/phone/screens/InstaAd";
import { InstaPost } from "@/components/phone/screens/InstaPost";
import { TextChat } from "@/components/phone/screens/TextChat";

// One phone screen per service group, plus the sample business it shows.
// Decorative (aria-hidden where used): the group text next to it carries the meaning.

export const samples: Record<GroupId, { Screen: () => React.JSX.Element; business: string; place: string }> = {
  websites: { Screen: SafariSite, ...phoneSamples.websites },
  "get-found": { Screen: GoogleSearch, ...phoneSamples.getFound },
  social: { Screen: InstaProfile, ...phoneSamples.social },
  "ads-leads": { Screen: InstaAd, ...phoneSamples.ads },
  brand: { Screen: InstaPost, ...phoneSamples.brand },
  ai: { Screen: TextChat, ...phoneSamples.ai },
};
