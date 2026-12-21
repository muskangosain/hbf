/**
 * Sewa list as provided by the founder (November 2026), organised for the site.
 * Amounts are in rupees. Unless marked `exact`, each is a starting contribution
 * ("से शुरु") and larger offerings are welcome.
 */

export type Sewa = {
  id: string;
  name: string;
  hindi: string;
  about: string;
  /** Amount in rupees. `null` when it depends on the occasion. */
  amount: number | null;
  /** The amount is a fixed figure rather than a starting one. */
  exact?: boolean;
  /** How the amount is counted. */
  per?: "day" | "person";
  /** Charge payable on top of the amount. */
  extra?: string;
  /** Short qualifier shown as a tag on the card. */
  tag?: string;
  /** One of the grand sewas, given a highlighted row in the list. */
  featured?: boolean;
};

export type SewaGroup = {
  id: string;
  hindi: string;
  title: string;
  intro: string;
  sewas: readonly Sewa[];
};

export type SewaCategory = {
  id: string;
  hindi: string;
  /** Short Hindi label for jump links. */
  hindiShort: string;
  title: string;
  intro: string;
  groups: readonly SewaGroup[];
};

/** Sewa offered to Thakur Ji Maharaj, in the devotee's name. */
export const THAKUR_JI_SEWA: SewaCategory = {
  id: "thakur-ji",
  hindi: "ठाकुर जी महाराज की मुख्य सेवाएं",
  hindiShort: "ठाकुर जी की सेवा",
  title: "Sewa for Thakur Ji Maharaj",
  intro:
    "Thakur Ji's day moves from shringar to bhog, aarti and rest. Each of these sewas can be offered in your name on a date of your choosing. Every amount is a starting contribution; larger offerings are always welcome.",
  groups: [
    {
      id: "shringar",
      hindi: "श्रृंगार एवं पोशाक",
      title: "Shringar and poshak",
      intro: "The daily adornment of Thakur Ji, from tulsi and chandan to a new poshak.",
      sewas: [
        {
          id: "tulsi-chandan",
          name: "Tulsi Chandan Sewa",
          hindi: "तुलसी चन्दन सेवा",
          about: "Tulsi leaves and sandalwood paste offered to Thakur Ji.",
          amount: 151,
          per: "day",
        },
        {
          id: "itra-gulabjal-abhishek",
          name: "Itra Gulabjal Abhishek Sewa",
          hindi: "इत्र गुलाबजल अभिषेक सेवा",
          about: "Abhishek of Thakur Ji with attar and rose water.",
          amount: 501,
          per: "day",
        },
        {
          id: "shringar",
          name: "Shringar Sewa",
          hindi: "श्रृंगार सेवा",
          about: "Thakur Ji's full adornment for the day, offered in your name.",
          amount: 7100,
        },
        {
          id: "poshak",
          name: "Poshak Sewa",
          hindi: "पोशाक सेवा",
          about: "A new poshak, the dress Thakur Ji wears for the day.",
          amount: 11000,
        },
      ],
    },
    {
      id: "bhog",
      hindi: "भोग सेवा",
      title: "Bhog sewa",
      intro: "Thakur Ji's meals through the day, from the first bhog of the morning to the last at night.",
      sewas: [
        {
          id: "bal-bhog",
          name: "Bal Bhog Sewa",
          hindi: "बाल भोग सेवा",
          about: "The first offering of the morning, when Thakur Ji wakes.",
          amount: 1100,
        },
        {
          id: "shringar-bhog",
          name: "Shringar Bhog Sewa",
          hindi: "श्रृंगार भोग सेवा",
          about: "Bhog offered after the morning shringar.",
          amount: 2100,
        },
        {
          id: "rajbhog",
          name: "Rajbhog Sewa",
          hindi: "राजभोग सेवा",
          about: "The principal midday feast offered to Thakur Ji.",
          amount: 5100,
        },
        {
          id: "utthapan-bhog",
          name: "Utthapan Bhog Sewa",
          hindi: "उत्थापन भोग सेवा",
          about: "Bhog offered when Thakur Ji rises from the afternoon rest.",
          amount: 2100,
        },
        {
          id: "shayan-bhog",
          name: "Shayan Bhog Sewa",
          hindi: "शयन भोग सेवा",
          about: "The last bhog of the day, before Thakur Ji rests for the night.",
          amount: 5100,
        },
        {
          id: "dudh-bhog-paan",
          name: "Dudh Bhog and Paan Beera Sewa",
          hindi: "दूध भोग एवं पान बीड़ा सेवा",
          about: "Milk and a paan beera offered to Thakur Ji.",
          amount: 251,
        },
        {
          id: "ratri-laddu-bhog-paan",
          name: "Ratri Laddu Bhog and Paan Beera Sewa",
          hindi: "रात्रि लड्डू भोग एवं पान बीड़ा सेवा",
          about: "Laddus and a paan beera offered to Thakur Ji at night.",
          amount: 501,
        },
        {
          id: "chhappan-bhog",
          name: "Chhappan Bhog Sewa",
          hindi: "छप्पन भोग सेवा",
          about: "Fifty-six delicacies offered to Thakur Ji in a grand feast.",
          amount: 21000,
          featured: true,
        },
      ],
    },
    {
      id: "aarti",
      hindi: "आरती सेवा",
      title: "Aarti sewa",
      intro: "The aartis that mark Thakur Ji's day, offered in your name.",
      sewas: [
        {
          id: "shringar-bhog-aarti",
          name: "Shringar Bhog Aarti Sewa",
          hindi: "श्रृंगार भोग आरती सेवा",
          about: "The aarti after the morning shringar bhog.",
          amount: 1100,
        },
        {
          id: "rajbhog-aarti",
          name: "Rajbhog Aarti Sewa",
          hindi: "राजभोग आरती सेवा",
          about: "The aarti at the midday rajbhog.",
          amount: 1100,
        },
        {
          id: "shayan-bhog-aarti",
          name: "Shayan Bhog Aarti Sewa",
          hindi: "शयन भोग आरती सेवा",
          about: "The evening aarti before Thakur Ji rests.",
          amount: 1100,
        },
        {
          id: "vishesh-mangala-aarti",
          name: "Vishesh Mangala Aarti Sewa",
          hindi: "विशेष मंगला आरती सेवा",
          about: "The rare Mangala Aarti of Thakur Ji, held once a year.",
          amount: 11000,
          tag: "Janmashtami night only",
          featured: true,
        },
      ],
    },
    {
      id: "pushp",
      hindi: "पुष्प सेवा",
      title: "Pushp sewa",
      intro: "Flowers for Thakur Ji, from a simple pushparchana to the famed phool bangla.",
      sewas: [
        {
          id: "pushparchana",
          name: "Pushparchana Sewa",
          hindi: "पुष्पार्चना सेवा",
          about: "Flowers offered at the lotus feet of Thakur Ji.",
          amount: 1100,
        },
        {
          id: "pushp-sajavat",
          name: "Pushp Sajavat Sewa",
          hindi: "पुष्प सजावट सेवा",
          about: "Floral decoration of Thakur Ji's sanctum.",
          amount: 51000,
          exact: true,
          extra: "temple committee fee",
        },
        {
          id: "phool-bangla",
          name: "Phool Bangla Sewa",
          hindi: "फूल बंगला सेवा",
          about: "A bungalow of fresh flowers built around Thakur Ji, the grandest sewa of all.",
          amount: 551000,
          exact: true,
          extra: "temple committee fee",
          featured: true,
        },
      ],
    },
    {
      id: "utsav",
      hindi: "देहरी, भंडारा एवं उत्सव",
      title: "Dehri, bhandara and festivals",
      intro: "Sewa at the sacred threshold, prasad for devotees, and sewa on festival days.",
      sewas: [
        {
          id: "dehri-itra",
          name: "Dehri Itra Sewa",
          hindi: "देहरी इत्र सेवा",
          about: "Attar offered at the dehri, the sacred threshold of Thakur Ji's sanctum.",
          amount: 1100,
          exact: true,
          per: "person",
        },
        {
          id: "dehri-pujan",
          name: "Dehri Pujan",
          hindi: "देहरी पूजन",
          about: "Puja of the dehri, the sacred threshold of Thakur Ji's sanctum.",
          amount: 21000,
        },
        {
          id: "bhandara",
          name: "Bhandara Sewa",
          hindi: "भंडारा सेवा",
          about: "A prasad feast served to devotees and sadhus in your name.",
          amount: 701,
          per: "person",
        },
        {
          id: "vishesh-utsav",
          name: "Vishesh Utsav Sewa",
          hindi: "विशेष उत्सवों की सेवा",
          about: "Sewa on festival days, arranged according to the festival being celebrated.",
          amount: null,
        },
      ],
    },
  ],
};

/** Sewa the trust carries out for devotees and those in need. */
export const MANAVTA_SEWA: SewaCategory = {
  id: "manavta",
  hindi: "भक्तों व पीड़ित मानवता की सेवाएं",
  hindiShort: "मानवता की सेवा",
  title: "Sewa for devotees and those in need",
  intro:
    "Beyond the temple, the trust serves the devotees who come to Vrindavan and the people of Braj who have the least: water and food, clothing for the season, and aid for those who cannot afford it. Each of these also goes out in your name.",
  groups: [
    {
      id: "anna-jal",
      hindi: "अन्न-जल सेवा",
      title: "Food and water",
      intro: "Refreshment and meals for devotees, served through the day.",
      sewas: [
        {
          id: "jal",
          name: "Dainik Jal Sewa",
          hindi: "दैनिक जल सेवा",
          about: "Drinking water for devotees, for a day.",
          amount: 1100,
        },
        {
          id: "chai-doodh",
          name: "Chai and Doodh Sewa",
          hindi: "चाय / दूध सेवा",
          about: "Tea or milk served to devotees.",
          amount: 2100,
        },
        {
          id: "sheetal-peya",
          name: "Sheetal Peya Sewa",
          hindi: "कोल्ड ड्रिंक / लस्सी एवं शीतल पेय सेवा",
          about: "Cold drinks, lassi and other cooling refreshments in the heat.",
          amount: 2100,
        },
        {
          id: "nashta",
          name: "Nashta Vitaran Sewa",
          hindi: "नाश्ता वितरण सेवा",
          about: "Breakfast distributed to devotees and those in need.",
          amount: 2100,
        },
        {
          id: "bhojan",
          name: "Bhojan Sewa",
          hindi: "भोजन सेवा",
          about: "A full meal served to devotees and those in need.",
          amount: 5100,
        },
      ],
    },
    {
      id: "sahayata",
      hindi: "सहायता सेवा",
      title: "Aid and equipment",
      intro: "Practical help for a family or an individual who needs it.",
      sewas: [
        {
          id: "ceiling-fan",
          name: "Ceiling Fan Sewa",
          hindi: "सीलिंग फैन सेवा",
          about: "A ceiling fan for a family, through the summer heat.",
          amount: 2000,
          tag: "Summer",
        },
        {
          id: "silai-machine",
          name: "Silai Machine Sewa",
          hindi: "सिलाई मशीन सेवा",
          about: "A sewing machine, so that someone can earn a living.",
          amount: 5000,
        },
        {
          id: "wheelchair",
          name: "Wheelchair Sewa",
          hindi: "व्हील चेयर सेवा",
          about: "A wheelchair for someone who cannot walk.",
          amount: 7000,
        },
        {
          id: "baisakhi",
          name: "Baisakhi Sewa",
          hindi: "बैसाखी सेवा",
          about: "Crutches for someone who needs support to walk.",
          amount: 1000,
        },
      ],
    },
  ],
};

export type ClothingItem = { name: string; hindi: string };

/** Seasonal clothing and bedding distributed to those in need. */
export const CLOTHING_SEWA = {
  id: "vastra",
  hindi: "वस्त्र वितरण सेवा",
  title: "Clothing distribution",
  about:
    "Clothing and bedding distributed to those in need, chosen for the season: light cotton in summer, woollens and quilts in winter.",
  amount: 5100,
  tag: "By season",
  items: [
    { name: "Angochha", hindi: "अंगोछा" },
    { name: "Kurta", hindi: "कुर्ता" },
    { name: "Dhoti", hindi: "धोती" },
    { name: "Saree", hindi: "साड़ी" },
    { name: "Shawl", hindi: "शॉल" },
    { name: "Sweater", hindi: "स्वेटर" },
    { name: "Socks", hindi: "मोज़े" },
    { name: "Cap", hindi: "टोपी" },
    { name: "Muffler", hindi: "मफलर" },
    { name: "Blanket", hindi: "कम्बल" },
    { name: "Quilt", hindi: "रजाई" },
    { name: "Mattress", hindi: "गद्दा" },
    { name: "Bed", hindi: "पलंग" },
  ] as readonly ClothingItem[],
} as const;

/** Camps held on special occasions, as resources allow. */
export const SEWA_CAMPS = {
  hindi: "नेत्र एवं स्वास्थ्य परीक्षण शिविर",
  title: "Eye and health check-up camps",
  about:
    "On special occasions the trust holds eye and general health check-up camps, and other sewa camps, as far as its means allow. Write to us if you would like to support one.",
} as const;

export const SEWA_CATEGORIES = [THAKUR_JI_SEWA, MANAVTA_SEWA] as const;

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** "₹5,51,000" with Indian digit grouping. */
export function formatInr(amount: number) {
  return `₹${inr.format(amount)}`;
}
