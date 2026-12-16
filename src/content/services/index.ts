// Services: one file per service (edit that file to change its page).
// Groups decide how services are shown on the home page.
import type { Group, GroupId, Service } from "./types";
import websiteDesign from "./website-design";
import localSeo from "./local-seo";
import seoGeoAeo from "./seo-geo-aeo";
import contentMarketing from "./content-marketing";
import onlineReputationManagement from "./online-reputation-management";
import socialMediaManagement from "./social-media-management";
import socialMediaMarketing from "./social-media-marketing";
import influencerMarketing from "./influencer-marketing";
import videoEditing from "./video-editing";
import leadGeneration from "./lead-generation";
import emailMarketing from "./email-marketing";
import whatsappMarketing from "./whatsapp-marketing";
import ecommerceMarketing from "./ecommerce-marketing";
import branding from "./branding";
import graphicDesign from "./graphic-design";
import aiAutomation from "./ai-automation";

export type { Group, GroupId, Service };

export const groups: Group[] = [
  { id: "websites", name: "Websites", line: "Where it all starts. Every other service plugs into it." },
  { id: "get-found", name: "Get found", line: "Show up on Google, in Maps and in AI answers." },
  { id: "social", name: "Social and content", line: "Posts, reels and creators that keep you top of mind." },
  { id: "ads-leads", name: "Ads and leads", line: "Paid reach and follow-ups that turn into enquiries." },
  { id: "brand", name: "Brand and creative", line: "A look people remember, on everything you print and post." },
  { id: "ai", name: "AI and automation", line: "Workflows that answer, follow up and book while you work." },
];

/** All services, in display order. */
export const services: Service[] = [
  websiteDesign,
  localSeo,
  seoGeoAeo,
  contentMarketing,
  onlineReputationManagement,
  socialMediaManagement,
  socialMediaMarketing,
  influencerMarketing,
  videoEditing,
  leadGeneration,
  emailMarketing,
  whatsappMarketing,
  ecommerceMarketing,
  branding,
  graphicDesign,
  aiAutomation,
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesIn = (group: GroupId) => services.filter((s) => s.group === group);
export const serviceHref = (slug: string) => `/services/${slug}`;
