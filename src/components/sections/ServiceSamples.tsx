import type { GroupId } from "@/content/services";
import { SafariSite } from "@/components/phone/screens/SafariSite";
import { GoogleSearch } from "@/components/phone/screens/GoogleSearch";
import { InstaProfile } from "@/components/phone/screens/InstaProfile";
import { InstaAd } from "@/components/phone/screens/InstaAd";
import { InstaPost } from "@/components/phone/screens/InstaPost";
import { TextChat } from "@/components/phone/screens/TextChat";

// One phone screen per service group (the sample business text lives in content/home-samples.ts).
// Decorative (aria-hidden where used): the group text next to it carries the meaning.

export const samples: Record<GroupId, () => React.JSX.Element> = {
  websites: SafariSite,
  "get-found": GoogleSearch,
  social: InstaProfile,
  "ads-leads": InstaAd,
  brand: InstaPost,
  ai: TextChat,
};
