import {
  LinkedinLogo,
  FacebookLogo,
  InstagramLogo,
  TiktokLogo,
  YoutubeLogo,
  WhatsappLogo,
  EnvelopeSimple,
} from "@phosphor-icons/react/dist/ssr";
import type { SocialId } from "@/content/links";

const icons = {
  linkedin: LinkedinLogo,
  facebook: FacebookLogo,
  instagram: InstagramLogo,
  tiktok: TiktokLogo,
  youtube: YoutubeLogo,
  whatsapp: WhatsappLogo,
  email: EnvelopeSimple,
} satisfies Record<SocialId, unknown>;

export function SocialIcon({ id, className = "size-5" }: { id: SocialId; className?: string }) {
  const Icon = icons[id];
  return <Icon className={className} weight="regular" aria-hidden />;
}
