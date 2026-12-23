/**
 * Blog posts. The first is the founder's own writing; the rest are
 * placeholders that stand in until more of his writing arrives or the CMS is
 * connected (see src/lib/blog.ts).
 */

/**
 * A paragraph of the founder's Hindi, a verse he quotes (one line per entry),
 * or a heading he puts inside the text (with its English).
 */
export type HindiBlock =
  | string
  | { verse: readonly string[] }
  | { heading: string; english: string };

export type Post = {
  slug: string;
  title: string;
  titleHi: string;
  /** Second headline line, for posts the founder writes with one. */
  subtitle?: string;
  subtitleHi?: string;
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
    slug: "bihar-panchami-appearance-day",
    title: "Bihar Panchami: the appearance day of Shri Banke Bihari Ji",
    titleHi: "बिहारपंचमी को मनाते हैं श्रीबाँकेबिहारीजी महाराज का प्रादुर्भावोत्सव",
    subtitle: "The grand procession of Shri Swami Haridas Ji from Nidhivan Raj to Bihari Ji's temple",
    subtitleHi: "निधिवनराज से बिहारीजी मंदिर तक निकलती है श्रीस्वामीहरिदास महाराज की भव्य शोभायात्रा",
    excerpt:
      "How the appearance day of Shri Banke Bihari Ji is kept: the abhishek in Nidhivan, Swami Haridas Ji's silver-chariot procession to the temple, and how the festival has grown since 1955. With a word on the Thakur who becomes whatever you seek in him.",
    date: "2026-12-23",
    dateLabel: "23 December 2026",
    readingMinutes: 5,
    author: AUTHOR,
    // Sent by the founder (December 2026). Hindi kept as he wrote it, with the
    // same light corrections as on the About page: WhatsApp * marks removed;
    // मार्गशीर्ष, स्वरूप/रूप, इन्हें, गवाह, हाज़िर, विंध्याचल, ट्रस्ट, सजे-धजे,
    // पहुँचती, मूँगदाल, प्रबंध कमेटी.
    hindi: {
      opening: "कुँजबिहारी श्रीहरिदास",
      blocks: [
        "प्रतिवर्ष बिहारपंचमी (मार्गशीर्ष शुक्ल पक्षीय पंचमी) पर्व पर भगवान श्रीबाँकेबिहारीजी महाराज का प्रादुर्भावोत्सव परम्परागत स्वरूप में मनाया जाता है। इस मौके पर श्रीस्वामीहरिदासजी महाराज भव्य शोभायात्रा के साथ नगर भ्रमण करते हुए अपने लाड़ले ठाकुर श्रीबाँकेबिहारीजी महाराज को प्रादुर्भावोत्सव की बधाई देने बिहारीजी मंदिर पधारते हैं। पर्व पर बाँकेबिहारी, निधिवनराज, हरिदासपीठ मंदिर सहित श्रीहरिदासबिहारीजी महाराज की रसोपासना से जुड़े अनेक स्थानों में विविध प्रकार के सुखद समारोह सम्पन्न होते हैं।",
        "ज्ञात हो कि पूर्व में श्रीरामजानकी के विवाहदिवस के रूप में विवाहपंचमी के नाम से पुकारी जाने वाली इस तिथि को भगवान श्रीबाँकेबिहारीजी का प्रागट्य होने से इस पर्व को बिहारपंचमी कहा जाने लगा तथा परम्परानुसार प्रतिवर्ष महोत्सव आयोजित होने लगा। इस उत्सव को व्यापकता देने हेतु अब से लगभग सात दशक पूर्व सन 1955 ई. में बिहारीजी मंदिर की तत्कालीन प्रबंध कमेटी, सेवायत समाज एवं भक्त समुदाय द्वारा पूज्य गोस्वामी श्रीछबीलेबल्लभाचार्यजी महाराज के संयोजन में श्रीबाँकेबिहारी समारोह परिषद की स्थापना करके इस उत्सव को व्यापक तरीके से मनाने की शुरुआत की गई थी। उक्त महोत्सवीय परम्परा निरंतर विस्तारित होती हुई आज श्रेष्ठतम स्थान पर स्थापित हो चुकी है।",
        "श्रीहरिदासबिहारी रसोपासना के सर्वप्रमुख बिहारपंचमी पर्व पर भगवान श्रीबाँकेबिहारीजी महाराज के निधिवनराज स्थित प्रादुर्भाव स्थल का पंचगव्य पदार्थों से दिव्याभिषेक करके विशेष आरती उतारी जाती है। उत्सवीय वेला में पीतवस्त्राभूषणों से सजे-धजे ठाकुरजी को शुद्ध देशी घी से निर्मित बादाम, मूँगदाल व सूजी का मोहनभोग - हलुआ एवं मेवा पदार्थों की चाव का विशेष भोग धराया जाता है।",
        "पर्व पर चाँदी के रथ में विराजमान करके श्रीस्वामीहरिदासजी महाराज के चित्रपट की भव्य शोभायात्रा नगर भ्रमण करते हुए दोपहर करीब एक बजे अपने आराध्य श्रीबाँकेबिहारीजी महाराज को प्रादुर्भावोत्सव की बधाई देने श्रीबिहारीजी मंदिर पहुँचती है। मंदिर में श्रीहरिदासबिहारीजी महाराज को संयुक्त रूप से भोगराग धराने के उपरांत राजभोग आरती उतार कर भक्तों को उपहार वितरित किए जाते हैं। इस अवसर पर श्रीहरिदासपीठ मंदिर में श्रीहरिदासबिहारी फाउंडेशन भारत ट्रस्ट के तत्वावधान में परम्परागत बधाई महोत्सव का आयोजन प्रत्येक वर्ष भव्य रूप से सम्पन्न होता है।",
        {
          heading: "श्रीबाँकेबिहारीजी को जिस रूप में चाहोगे, उसी रूप में पाओगे",
          english: "In whatever form you seek Shri Banke Bihari Ji, in that form you will find him",
        },
        "परमाराध्य श्रीबाँकेबिहारीजी महाराज की सबसे बड़ी विशेषता है कि आप इन्हें जिस रूप में चाहोगे, उसी रूप में अपने साथ पाओगे। तभी तो कोई इन्हें अपना भाई मानता है, कोई पिता। कोई पुत्र मानता है, तो कोई सखा। कोई भगवान मानता है, तो कोई मालिक।",
        "और भगवान श्रीबाँकेबिहारीजी भी ऐसे अद्भुत ठाकुर हैं कि, कभी तो अपने भक्त की गवाही देने गवाहबिहारी स्वरूप में अदालत में हाज़िर हो जाते हैं और कभी दहीबड़ा खाने के लिए दुकानदार के पास अपने हाथ में पहना हुआ स्वर्ण कंगन गिरवी रख आते हैं। कभी करौली की रानी के साथ उनके घर चल देते हैं, तो कभी स्वप्न में दर्शन देकर विंध्याचल राज्य की रानी को वृन्दावन बुलाकर मोरनी का हार चढ़वाते हैं।",
      ],
      signature: "प्रवगो",
    },
    body: [
      "Every year on Bihar Panchami, the fifth day of the bright half of Margashirsha, the appearance day of Bhagwan Shri Banke Bihari Ji Maharaj is celebrated in its traditional form. On this day Shri Swami Haridas Ji Maharaj comes in a grand procession through the town to Bihari Ji's temple, to greet his beloved Thakur, Shri Banke Bihari Ji Maharaj, on his appearance day. Joyful celebrations of many kinds take place at Banke Bihari, Nidhivan Raj, the Haridas Peeth temple and many other places bound up with the rasa worship of Shri Haridas Bihari Ji Maharaj.",
      "This date was once known as Vivah Panchami, the wedding day of Shri Ram and Janaki. Because Bhagwan Shri Banke Bihari Ji appeared on it, the festival came to be called Bihar Panchami, and by tradition a mahotsav began to be held on it every year. To celebrate it more widely, about seven decades ago, in 1955, the temple's managing committee of the time, the sewayat community and the devotees founded the Shri Banke Bihari Samaroh Parishad under the guidance of Pujya Goswami Shri Chhabile Ballabhacharya Ji Maharaj, and began to celebrate the festival on a grand scale. That tradition has kept on growing, and today it stands among the very finest.",
      "On Bihar Panchami, the foremost festival of the rasa worship of Shri Haridas Bihari, the spot in Nidhivan Raj where Shri Banke Bihari Ji Maharaj appeared is bathed in panchagavya, the five gifts of the cow, and a special aarti is performed. In that festive hour Thakur Ji, dressed and adorned in yellow, is offered a special bhog: mohan bhog, a halwa of almonds, moong dal and suji made in pure desi ghee, with dry fruits.",
      "Seated in a silver chariot, the portrait of Shri Swami Haridas Ji Maharaj is carried in a grand procession through the town, reaching Shri Bihari Ji's temple at about one in the afternoon to greet his beloved Shri Banke Bihari Ji Maharaj on his appearance day. In the temple, bhog is offered to Shri Haridas Bihari Ji Maharaj together, the Rajbhog aarti is performed, and gifts are given out to the devotees. On this occasion, every year, the trust holds its traditional Badhai Mahotsav at the Shri Haridas Peeth temple, in grand style.",
      "The greatest quality of our supreme beloved, Shri Banke Bihari Ji Maharaj, is this: in whatever form you want him, in that very form you will find him at your side. That is why one devotee takes him for a brother and another for a father; one for a son, another for a friend; one for God, and another for his master.",
      "And Bhagwan Shri Banke Bihari Ji is such a wondrous Thakur that at times he appears in court as Gavah Bihari, the witness, to testify for his devotee, and at times he leaves the gold bangle from his own wrist in pledge with a shopkeeper for a plate of dahi bada. At times he walks home with the queen of Karauli, and at times he gives darshan in a dream and calls the queen of Vindhyachal to Vrindavan to offer him the morni necklace.",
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
] as const;
