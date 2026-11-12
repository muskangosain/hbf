/**
 * Site-wide constants: identity, contact, socials, community links, media.
 * Anything marked `null` or empty is a placeholder waiting on real data.
 */

export const SITE = {
  name: "Shri Haridas Bihari Foundation",
  nameHindi: "श्री हरिदास बिहारी फ़ाउंडेशन",
  wordmarkHindi: "श्री हरिदास बिहारी",
  tagline: "Seva, satsang and service in Vrindavan",
  taglineHindi: "सेवा, सत्संग और समर्पण",
  shloka: ["नमः कुञ्ज बिहारिण्यै, नमः कुञ्ज बिहारिणे।", "स्वामी श्री हरिदासाय, गुरूणां गुरुवे नमः।।"],
  address: "Vrindavan, Mathura, Uttar Pradesh",
} as const;

export type SocialKey = "instagram" | "x" | "facebook" | "whatsapp" | "gmail" | "youtube";

export type Social = {
  key: SocialKey;
  label: string;
  /** Empty string means not yet provided; rendered as a disabled placeholder. */
  href: string;
};

export const SOCIALS: readonly Social[] = [
  { key: "instagram", label: "Instagram", href: "" },
  { key: "x", label: "X", href: "" },
  { key: "facebook", label: "Facebook", href: "" },
  { key: "whatsapp", label: "WhatsApp", href: "" },
  { key: "gmail", label: "Gmail", href: "" },
  { key: "youtube", label: "YouTube", href: "" },
] as const;

export type Contact = {
  /** Display form, e.g. "+91 98765 43210". Empty until provided. */
  phone: string;
  email: string;
  /** WhatsApp number with country code; wa.me link is derived from it. */
  whatsapp: string;
};

export const CONTACT: Contact = {
  phone: "",
  email: "",
  whatsapp: "",
};

/** WhatsApp community invite link for the newsletter. Empty until provided. */
export const WHATSAPP_COMMUNITY_URL: string = "";

export type ImageAsset = { src: string; alt: string };

/** Hero banner image. `null` renders the placeholder frame. */
export const HERO_IMAGE: ImageAsset | null = null;

/** Background PNG for the tagline band. `null` renders the placeholder pattern. */
export const TAGLINE_BACKGROUND: ImageAsset | null = null;

/** Gallery images. Empty renders placeholder tiles. */
export const GALLERY_IMAGES: readonly ImageAsset[] = [];

export type VideoAsset = { youtubeId: string; title: string };

/** Gallery videos as YouTube IDs. Empty renders placeholder tiles. */
export const GALLERY_VIDEOS: readonly VideoAsset[] = [];
