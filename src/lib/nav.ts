export type NavItem = {
  href: "/about" | "/history" | "/stories" | "/sewa" | "/temple" | "/festivals" | "/donate";
  label: string;
  hindi: string;
  /** Full title used on the page itself, when longer than the nav label. */
  title: string;
  blurb: string;
};

/**
 * Site navigation, in the order decided for the menu.
 * Donate is rendered as the call-to-action button, not a plain link.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  {
    href: "/about",
    label: "About",
    hindi: "परिचय",
    title: "About Shri Haridas Bihari",
    blurb: "Who Shri Haridas Bihari is, and the devotion the foundation carries forward.",
  },
  {
    href: "/history",
    label: "History",
    hindi: "इतिहास",
    title: "History of the Foundation",
    blurb: "How the foundation began, and the path it has walked since.",
  },
  {
    href: "/stories",
    label: "Stories",
    hindi: "कथाएँ",
    title: "Stories",
    blurb: "Leelas and accounts from Vrindavan, each with its source.",
  },
  {
    href: "/sewa",
    label: "Sewa",
    hindi: "सेवा",
    title: "Sewa Offered",
    blurb: "Ways to offer sewa to Thakur Ji through the foundation.",
  },
  {
    href: "/temple",
    label: "Temple",
    hindi: "मंदिर",
    title: "The Temple and Its History",
    blurb: "Shri Banke Bihari Mandir, Vrindavan: its appearance, timings and story.",
  },
  {
    href: "/festivals",
    label: "Festivals",
    hindi: "उत्सव",
    title: "Upcoming Festivals",
    blurb: "The festival calendar for the year ahead.",
  },
  {
    href: "/donate",
    label: "Donate",
    hindi: "दान",
    title: "Donate",
    blurb: "Support the foundation's sewa and charitable work.",
  },
] as const;

export const DONATE = NAV_ITEMS[NAV_ITEMS.length - 1];
export const MENU_ITEMS = NAV_ITEMS.filter((item) => item.href !== "/donate");

export const SITE = {
  name: "Shri Haridas Bihari Foundation",
  nameHindi: "श्री हरिदास बिहारी फ़ाउंडेशन",
  wordmarkHindi: "श्री हरिदास बिहारी",
  tagline: "Seva, satsang and service in Vrindavan",
  shloka: ["नमः कुञ्ज बिहारिण्यै, नमः कुञ्ज बिहारिणे।", "स्वामी श्री हरिदासाय, गुरूणां गुरुवे नमः।।"],
  address: "Vrindavan, Mathura, Uttar Pradesh",
} as const;
