/**
 * Blog posts. The first is the founder's own writing; the rest are
 * placeholders that stand in until more of his writing arrives or the CMS is
 * connected (see src/lib/blog.ts).
 */

/** A paragraph of the founder's Hindi, or a verse he quotes, one line per entry. */
export type HindiBlock = string | { verse: readonly string[] };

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
  /** English text. For the founder's own posts, the English rendering of his Hindi. */
  body: readonly string[];
  /** The founder's words in Hindi, shown above the English rendering. */
  hindi?: {
    /** Salutation he writes above the text. */
    opening?: string;
    blocks: readonly HindiBlock[];
    /** His sign-off. */
    signature?: string;
  };
  /** English rendering of a quoted verse, shown under it in the English text. */
  verseEnglish?: string;
};

export const AUTHOR = "Founder, Shri Haridas Bihari Trust";

export const POSTS: readonly Post[] = [
  {
    slug: "finest-sewa-richest-bhog-briefest-darshan",
    title: "The finest sewa, the richest bhog, the briefest darshan",
    titleHi: "सर्वोत्तम सेवा, उच्चतम भोग व न्यूनतम दर्शन की परिपाटी पर आधारित है श्रीबाँकेबिहारीजी की उपासनापद्धति",
    excerpt:
      "Shri Banke Bihari Ji is worshipped in the way of the sakhis: the finest sewa, the richest bhog and the briefest darshan. The founder on the joy of serving only for the Beloved's joy, and on how Thakur Ji's day unfolds from the morning abhishek to his rest at night.",
    date: "2026-12-23",
    dateLabel: "23 December 2026",
    readingMinutes: 4,
    author: AUTHOR,
    // Sent by the founder (December 2026). Hindi kept as he wrote it; only
    // WhatsApp formatting marks removed and तत्पश्चात् / होती हैं corrected.
    hindi: {
      opening: "कुँजबिहारी श्रीहरिदास",
      blocks: [
        "भगवान श्रीबाँकेबिहारी महाराज की अनन्यरसिक सखीभावी उपासनापद्धति सर्वोत्तम सेवा, उच्चतम भोग व न्यूनतम दर्शन वेला की परिपाटी पर आधारित होने के चलते विलक्षण रसरीति की परिचायक है। श्रीहरिदासजी द्वारा प्रवर्तित सखीसम्प्रदाय में तत्सुख सुखिया भाव से अपने आराध्य को सर्वोच्च सुख पहुंचाना ही उपासक का एकमात्र ध्येय है। प्रभुजी की इस अनूठी सेवापद्धति के संदर्भ में प्राचीन वाणीग्रंथों में वर्णित है कि -",
        {
          verse: [
            "ललितासखी उपासना ज्यों सिंहनी कौ खीर।",
            "ज्यों सिंहनी कौ खीर रहे कुंदन के वासन,",
            "या बच्चा के पेट और घट करै विनाशन॥",
          ],
        },
        "ठाकुर बाँकेबिहारी मंदिर में श्रृंगार भोग, राजभोग और शयन भोग शाखाओं के अंतर्गत एक दिन में तीन वक़्त की सेवाएं होती हैं। पुरातन सेवाक्रम के अनुसार ठाकुरजी के सेवायतगण रोज सुबह सूर्योदय के बाद से ही ठाकुरजी के नित्यसेवा क्रम की शुरुआत करते हैं। सर्वप्रथम भगवान को यमुनाजल से आचमन कराकर इत्र से मालिश करके उठाने के बाद अभिषेक (स्नान) कराते हैं। बालभोग व श्रृंगार के बाद श्रृंगारभोग आरती होती है और फिर कुछ देर दर्शन कराकर राजभोग धराते हैं। तत्पश्चात् राजभोग आरती उतार कर शैया पर शयन कराकर इत्र से मालिश करने के तदुपरांत कई घंटों तक ठाकुरजी को आराम कराते हैं।",
        "शाम को पुनः आचमन, मालिश, श्रृंगार, शयनभोग, शयन आरती, दूधभोग, रात्रिभोग, मालिश सेवा के बाद ठाकुरजी को शयन करा देते हैं। पूरे दिन की पांच भोग एवं तीन आरती सेवा वाली दर्शन अवधि में मौसम के अनुसार ही समस्त सेवाएं सम्पन्न होती हैं। सर्वोत्तम भोग, उच्चतम सेवा तथा न्यूनतम दर्शन अवधि की परिचायक इन सभी सेवाओं में ठाकुरजी की किशोर अवस्था वाली रुचियों का खास ख्याल रखा जाता है। इस अनुपम उपासना पद्धति के पालन के साथ ही साथ संयमित प्रबंधन द्वारा श्रीहरिदासबिहारीजी महाराज के रस - यश का प्रसार करते रहना निकुंजोपासक सेवायतों का एकमेव उद्देश्य होता है।",
      ],
      signature: "प्रवगो",
    },
    verseEnglish:
      "The upasana of Lalita Sakhi is like a lioness's milk: it stays only in a vessel of pure gold, or in her own cub; any other vessel it destroys.",
    body: [
      "The worship of Bhagwan Shri Banke Bihari Maharaj follows the way of the ananya rasik sakhis, and rests on a custom of the finest sewa, the richest bhog and the briefest time for darshan. That is what makes it a sign of a rare way of rasa. In the Sakhi Sampradaya begun by Shri Haridas Ji, the worshipper has a single aim: to give the Beloved the highest joy, and to find his own joy only in that joy. Of this singular way of sewa, the old vani granths say:",
      "At Thakur Banke Bihari Mandir, sewa is offered three times a day, in the shringar bhog, rajbhog and shayan bhog parts of the day. Following the ancient order, Thakur Ji's sewayats begin his daily sewa every morning after sunrise. First they offer him Yamuna jal for achaman, massage him with itra to wake him, and bathe him in abhishek. After bal bhog and shringar comes the shringar bhog aarti; then, after darshan for a little while, rajbhog is offered. After the rajbhog aarti he is laid on his shaiya, massaged again with itra, and left to rest for several hours.",
      "In the evening come achaman again, massage, shringar, shayan bhog, the shayan aarti, dudh bhog, ratri bhog and a last massage, after which Thakur Ji is put to sleep. Through a day of five bhogs and three aartis, every sewa follows the season. In all of them, the finest bhog, the highest sewa and the briefest darshan, special care is taken of Thakur Ji's tastes as a kishore, a youth. To keep this matchless way of worship, and through restrained and careful management to go on spreading the rasa and glory of Shri Haridas Bihari Ji Maharaj, is the one aim of the sewayats who worship in the nikunj.",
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
      "Through the trust we try to make that kind of sewa possible for people who cannot be in Vrindavan every day. When you sponsor bhog or shringar, we offer it in your name. When you support our satsang, you are sitting in it with us. That is what the Sewa page is for.",
      "This is a placeholder post. The founder's own writing will replace it once the blog is connected.",
    ],
  },
  {
    slug: "preparing-for-bihar-panchami",
    title: "Preparing for Bihar Panchami",
    titleHi: "बिहार पंचमी की तैयारी",
    excerpt:
      "Bihar Panchami is the day Thakur Ji appeared to Swami Shri Haridas Ji in Nidhivan. Here is how the trust prepares for it, and how you can take part wherever you are.",
    date: "2026-10-05",
    dateLabel: "5 October 2026",
    readingMinutes: 3,
    author: AUTHOR,
    body: [
      "Margashirsha Shukla Panchami is the appearance day of Thakur Shri Banke Bihari Ji. In 2026 it falls on Monday, 14 December. For the sewayats it is the most intimate festival of the year, more so even than Holi or Janmashtami.",
      "In the days before, the procession route from Nidhivan to the mandir is cleaned and decorated. Samaj gayan, the singing of Swami Haridas Ji's compositions, continues late into the night. The trust arranges prasad distribution along the route and helps elderly devotees find a place to sit.",
      "If you cannot be in Vrindavan, you can still take part: sponsor a share of the prasad, or join the WhatsApp community for the live updates and photographs on the day.",
      "This is a placeholder post. The founder's own writing will replace it once the blog is connected.",
    ],
  },
] as const;
