/**
 * Placeholder blog posts.
 *
 * These stand in until the founder's own writing is connected through the
 * CMS (see src/lib/blog.ts). Replace or delete freely; nothing else depends
 * on the specific posts here.
 */

export type Post = {
  slug: string;
  title: string;
  titleHi: string;
  excerpt: string;
  /** ISO date, used for ordering. */
  date: string;
  /** Preformatted for display so rendering stays deterministic. */
  dateLabel: string;
  readingMinutes: number;
  author: string;
  body: readonly string[];
};

export const AUTHOR = "Founder, Shri Haridas Bihari Foundation";

export const POSTS: readonly Post[] = [
  {
    slug: "why-bihari-ji-is-never-woken-early",
    title: "Why Bihari Ji is never woken early",
    titleHi: "बिहारी जी को प्रातः जल्दी क्यों नहीं जगाया जाता",
    excerpt:
      "Devotees often ask why there is no Mangala Aarti at Shri Banke Bihari Mandir. The answer lies in how the sewayats have always understood Thakur Ji: not as a deity to be served by the clock, but as a child of the house.",
    date: "2026-11-01",
    dateLabel: "1 November 2026",
    readingMinutes: 3,
    author: AUTHOR,
    body: [
      "Devotees who come from other temples are often surprised. Almost every mandir in Braj begins its day with Mangala Aarti before sunrise. At Shri Banke Bihari Mandir, the doors stay closed until well after the sun is up. There is no daily Mangala Aarti at all.",
      "The sewayats explain it the way it was explained to them as children. Thakur Ji spends his nights in raas. He returns late and tired. Who would wake a child who has only just fallen asleep? So the mandir waits, and the first darshan of the day is Shringar, when he is already dressed and ready to receive everyone.",
      "The one exception is Janmashtami. On the night of his appearance, the whole of Vrindavan stays awake, and so does he. That is the only Mangala Aarti of the year, and devotees travel from across the world to witness it.",
      "This is a placeholder post. The founder's own writing will replace it once the blog is connected.",
    ],
  },
  {
    slug: "what-sewa-means-to-me",
    title: "What sewa means to me",
    titleHi: "सेवा का मेरे लिए क्या अर्थ है",
    excerpt:
      "Sewa is not a task on a list. It is the quiet act of putting Thakur Ji first, whether that means arranging flowers at dawn or sitting with a devotee who has travelled a long way and is overwhelmed.",
    date: "2026-10-18",
    dateLabel: "18 October 2026",
    readingMinutes: 4,
    author: AUTHOR,
    body: [
      "People sometimes think sewa means the big offerings: a grand bhog, a new shringar, a donation with a plaque. Those are welcome, and they matter. But the sewa I was taught starts much smaller.",
      "It starts with noticing. Noticing that the flowers at the threshold have wilted. Noticing the elderly woman who has been standing in the queue for an hour and cannot see over the crowd. Noticing that a child has lost his family in the rush and is too frightened to cry.",
      "Through the foundation we try to make that kind of sewa possible for people who cannot be in Vrindavan every day. When you sponsor bhog or shringar, we offer it in your name. When you support our satsang, you are sitting in it with us. That is what the Sewa page is for.",
      "This is a placeholder post. The founder's own writing will replace it once the blog is connected.",
    ],
  },
  {
    slug: "preparing-for-bihar-panchami",
    title: "Preparing for Bihar Panchami",
    titleHi: "बिहार पंचमी की तैयारी",
    excerpt:
      "Bihar Panchami is the day Thakur Ji appeared to Swami Shri Haridas Ji in Nidhivan. Here is how the foundation prepares for it, and how you can take part wherever you are.",
    date: "2026-10-05",
    dateLabel: "5 October 2026",
    readingMinutes: 3,
    author: AUTHOR,
    body: [
      "Margashirsha Shukla Panchami is the appearance day of Thakur Shri Banke Bihari Ji. In 2026 it falls on Monday, 14 December. For the sewayats it is the most intimate festival of the year, more so even than Holi or Janmashtami.",
      "In the days before, the procession route from Nidhivan to the mandir is cleaned and decorated. Samaj gayan, the singing of Swami Haridas Ji's compositions, continues late into the night. The foundation arranges prasad distribution along the route and helps elderly devotees find a place to sit.",
      "If you cannot be in Vrindavan, you can still take part: sponsor a share of the prasad, or join the WhatsApp community for the live updates and photographs on the day.",
      "This is a placeholder post. The founder's own writing will replace it once the blog is connected.",
    ],
  },
] as const;
