/**
 * Site-wide constants: identity, contact, socials, community links, media.
 * Anything marked `null` or empty is a placeholder waiting on real data.
 */

export const SITE = {
  name: "Shri Haridas Bihari Trust",
  /** The live address; links in shares, the sitemap and search results use it. */
  url: "https://www.haridasbiharitrust.com",
  nameHindi: "श्री हरिदास बिहारी ट्रस्ट",
  wordmarkHindi: "श्री हरिदास बिहारी",
  tagline: "Seva, satsang and service in Vrindavan",
  taglineHindi: "सेवा, सत्संग और समर्पण",
  /** Founder's slogan, shown above the name in the hero, one line per entry. */
  slogan: ["भगवान एवं भक्त सेवा करना", "समाज का कर्तव्य है"],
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
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/shriharidasbihari" },
  { key: "x", label: "X", href: "https://x.com/haridasbihari" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1LsKJhQL6T/" },
  { key: "whatsapp", label: "WhatsApp", href: "https://wa.me/918899445522" },
  { key: "gmail", label: "Gmail", href: "mailto:haridasbiharitrust@gmail.com" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@shriharidasbiharitrust" },
] as const;

export type Contact = {
  /** Display form, e.g. "+91 98765 43210". */
  phones: string[];
  email: string;
  /** WhatsApp number with country code; the wa.me link is derived from it. */
  whatsapp: string;
};

export const CONTACT: Contact = {
  phones: ["+91 98978 08500"],
  email: "haridasbiharitrust@gmail.com",
  whatsapp: "+91 88994 45522",
};

/** Direct chat link to the trust's WhatsApp number. */
export const WHATSAPP_CHAT_URL = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`;

/** Chat link that opens with `message` already typed in. */
export function whatsappChatUrl(message: string) {
  return `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(message)}`;
}

/** tel: link for the trust's call number. */
export const CALL_URL = `tel:${CONTACT.phones[0].replace(/\s/g, "")}`;

/** WhatsApp community invite link for the newsletter. Empty until provided. */
export const WHATSAPP_COMMUNITY_URL: string = "";

export type ImageAsset = {
  src: string;
  alt: string;
  /** CSS object-position for the crop focus when the image is cropped to fit, e.g. "50% 40%". */
  position?: string;
  /** In a page banner, show it in an arched frame beside the title instead of behind it (for portrait photos). */
  frame?: "arch";
};

/** Hero banner image. `null` renders the placeholder frame. Source: public/hero-original.jpeg. */
export const HERO_IMAGE: ImageAsset | null = {
  src: "/hero.jpg",
  alt: "Painting of Swami Shri Haridas Ji playing the tanpura with Thakur Shri Banke Bihari Ji, seated in a Vrindavan grove between Goswami Hit Harivansh Mahaprabhu Ji and Swami Hariram Vyas Ji.",
};

/** Background PNG for the tagline band. `null` renders the placeholder pattern. */
export const TAGLINE_BACKGROUND: ImageAsset | null = null;

/** Gallery images; the first leads as a wide tile. Empty renders placeholder tiles. */
export const GALLERY_IMAGES: readonly ImageAsset[] = [
  {
    src: "/gallery/bhandara.jpg",
    alt: "Devotees seated in rows on the floor of the trust's hall as a bhandara meal is served.",
  },
  {
    src: "/gallery/bhog.jpg",
    alt: "Trays of peda and dry fruits laid out beside a lit diya as bhog is prepared for Thakur Ji.",
  },
  {
    src: "/gallery/vastra-vitaran.jpg",
    alt: "Shawls and warm clothing handed to families from the back of a van on a winter morning.",
  },
  {
    src: "/gallery/prasad.jpg",
    alt: "A box of prasad placed in the hands of an elderly devotee at an evening gathering.",
    position: "50% 55%",
  },
  {
    src: "/gallery/pathshala.jpg",
    alt: "Children sitting on a mat with their books during a lesson in a village classroom.",
  },
  {
    src: "/gallery/vivah.jpg",
    alt: "A bride and groom with their family at a wedding ceremony.",
    position: "50% 40%",
  },
  {
    src: "/gallery/udghatan-1997.jpg",
    alt: "A young speaker at the microphone before a garlanded Ganesh image at the inauguration of a temple clean-up sewa, 16 April 1997.",
  },
];

function galleryImage(src: string, position?: string): ImageAsset | null {
  const img = GALLERY_IMAGES.find((g) => g.src === src);
  return img ? { ...img, ...(position ? { position } : {}) } : null;
}

/** The founder carrying the aarti, from Muskan's Drive folder (December 2026). */
export const AARTI_IMAGE: ImageAsset = {
  src: "/media/aarti.jpg",
  alt: "The founder, in white with a maroon-bordered angavastra, carrying a lit aarti thali through a doorway.",
  position: "50% 30%",
  frame: "arch",
};

/**
 * The founder being interviewed by news crews, from the same folder. The
 * first leads as a tall tile. Channel names and dates are not confirmed yet,
 * so captions stay general (an NDTV microphone is visible in the first).
 */
export const MEDIA_IMAGES: readonly ImageAsset[] = [
  {
    src: "/media/interview-ndtv.jpg",
    alt: "The founder, in white with a red-bordered angavastra, answering a reporter's question into an NDTV microphone.",
    position: "50% 30%",
  },
  {
    src: "/media/interview-doorway.jpg",
    alt: "A reporter interviewing the founder beside an old carved metal doorway.",
    position: "50% 40%",
  },
  {
    src: "/media/interview-crew.jpg",
    alt: "A camera crew filming an interview with the founder, seated on an orange gaddi.",
    position: "15% 50%",
  },
  {
    src: "/media/interview-lane.jpg",
    alt: "Reporters with phones and a microphone interviewing the founder in an old lane of wooden havelis.",
    position: "60% 50%",
  },
];

/** Photo behind each inner page's banner. Pages left out get the jaali. */
export const PAGE_BANNERS: Partial<Record<string, ImageAsset | null>> = {
  "/temple": AARTI_IMAGE,
  "/about": HERO_IMAGE && { ...HERO_IMAGE, position: "50% 22%" },
  "/history": galleryImage("/gallery/udghatan-1997.jpg", "50% 35%"),
  "/sewa": galleryImage("/gallery/bhog.jpg", "50% 60%"),
  "/donate": galleryImage("/gallery/bhandara.jpg", "50% 45%"),
};

export type VideoAsset = {
  /** MP4 under public/, H.264 so it plays everywhere. */
  src: string;
  /** Still frame shown until the visitor presses play. */
  poster: string;
  title: string;
};

/** Gallery videos hosted with the site. Empty renders placeholder tiles. */
export const GALLERY_VIDEOS: readonly VideoAsset[] = [
  {
    src: "/videos/sewa-hall.mp4",
    poster: "/videos/sewa-hall.jpg",
    title: "Sewa in the trust's hall, Vrindavan",
  },
  {
    src: "/videos/gau-sewa.mp4",
    poster: "/videos/gau-sewa.jpg",
    title: "Gau sewa: feeding a cow in Vrindavan",
  },
];
