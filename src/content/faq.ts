/**
 * Curated questions and answers for the Trending Queries bot.
 *
 * Draft content. Facts about timings, festivals and temple practice
 * are taken from public temple information and must be verified by the
 * founder before launch. Edit freely; the bot reads only this file.
 */

export type FaqLink = {
  href: "/about" | "/history" | "/stories" | "/sewa" | "/temple" | "/festivals" | "/donate";
  label: string;
};

export type Faq = {
  id: string;
  q: string;
  qHi: string;
  a: string;
  aHi: string;
  /** Lower-case words and phrases that should match this entry. */
  keywords: readonly string[];
  link?: FaqLink;
};

export const FAQS: readonly Faq[] = [
  {
    id: "darshan-timings",
    q: "What are the darshan timings at Shri Banke Bihari Mandir?",
    qHi: "श्री बांके बिहारी मंदिर में दर्शन का समय क्या है?",
    a: "Winter (mid-November to March): the mandir opens at 8:45 AM, Shringar Aarti is at 9:00 AM, Rajbhog from 12:00 to 12:30 PM, and the doors close after aarti at 1:00 PM. Evening: opens at 4:30 PM, Bhog from 7:30 to 8:00 PM, closes after aarti at 8:30 PM. Summer timings begin earlier in the morning and run later in the evening. Timings change on festival days.",
    aHi: "शीतकाल (नवंबर मध्य से मार्च): मंदिर प्रातः 8:45 बजे खुलता है, श्रृंगार आरती 9:00 बजे, राजभोग 12:00 से 12:30 बजे, और दोपहर 1:00 बजे आरती के बाद पट बंद होते हैं। सायं: 4:30 बजे खुलता है, भोग 7:30 से 8:00 बजे, 8:30 बजे आरती के बाद पट बंद। ग्रीष्मकाल में समय प्रातः पहले और सायं देर तक रहता है। उत्सव के दिनों में समय बदलता है।",
    keywords: ["timing", "timings", "time", "samay", "darshan", "open", "close", "closing", "aarti", "arti", "hours", "kab", "khulta", "band", "schedule", "shringar", "rajbhog", "bhog"],
    link: { href: "/temple", label: "Temple timings and history" },
  },
  {
    id: "mangala-aarti",
    q: "Is there a Mangala Aarti at Banke Bihari Ji?",
    qHi: "क्या बांके बिहारी जी की मंगला आरती होती है?",
    a: "No daily Mangala Aarti is held. By tradition Thakur Ji is not woken early, in the belief that he returns late from his nightly raas. The only Mangala Aarti of the year is on Janmashtami.",
    aHi: "प्रतिदिन मंगला आरती नहीं होती। परंपरा के अनुसार ठाकुर जी को प्रातः जल्दी नहीं जगाया जाता, क्योंकि माना जाता है कि वे रात्रि रास से देर से लौटते हैं। वर्ष में केवल जन्माष्टमी पर मंगला आरती होती है।",
    keywords: ["mangala", "mangla", "morning aarti", "subah", "early", "janmashtami", "wake"],
  },
  {
    id: "how-to-reach",
    q: "How do I reach Vrindavan?",
    qHi: "वृंदावन कैसे पहुँचें?",
    a: "Vrindavan is about 12 km from Mathura Junction, the nearest major railway station. By road it sits just off the Yamuna Expressway, roughly 150 km from Delhi and 70 km from Agra. The nearest airports are Agra and Delhi (IGI). Autos and e-rickshaws run between Mathura and Vrindavan through the day.",
    aHi: "वृंदावन, मथुरा जंक्शन (निकटतम बड़ा रेलवे स्टेशन) से लगभग 12 किमी दूर है। सड़क मार्ग से यह यमुना एक्सप्रेसवे के पास है, दिल्ली से लगभग 150 किमी और आगरा से 70 किमी। निकटतम हवाई अड्डे आगरा और दिल्ली (IGI) हैं। मथुरा से वृंदावन के लिए ऑटो और ई-रिक्शा दिनभर चलते हैं।",
    keywords: ["reach", "travel", "train", "station", "railway", "mathura", "airport", "flight", "delhi", "agra", "road", "bus", "expressway", "kaise pahunche", "pahunche", "pahunchna", "distance", "far", "route", "directions"],
  },
  {
    id: "offer-sewa",
    q: "How can I offer sewa to Thakur Ji through the foundation?",
    qHi: "फ़ाउंडेशन के माध्यम से ठाकुर जी की सेवा कैसे करें?",
    a: "The foundation offers several ways to serve: sponsoring bhog, flowers and shringar, supporting satsang and katha, and contributing to charitable work in Vrindavan. The Sewa page lists current offerings and how to take part.",
    aHi: "फ़ाउंडेशन सेवा के कई मार्ग प्रदान करता है: भोग, पुष्प और श्रृंगार का प्रायोजन, सत्संग और कथा में सहयोग, और वृंदावन में परोपकारी कार्यों में योगदान। सेवा पृष्ठ पर वर्तमान सेवाएँ और भाग लेने की विधि दी गई है।",
    keywords: ["sewa", "seva", "offer", "sponsor", "flowers", "phool", "shringar", "itr", "ittar", "contribute", "service", "kaise karein", "kaise kare", "volunteer"],
    link: { href: "/sewa", label: "See sewa offerings" },
  },
  {
    id: "donate",
    q: "How can I donate to the foundation?",
    qHi: "फ़ाउंडेशन को दान कैसे करें?",
    a: "You can contribute by bank transfer or UPI. The Donate page lists the account details and a UPI QR code. Online card payments will be added soon.",
    aHi: "आप बैंक हस्तांतरण या UPI से योगदान कर सकते हैं। दान पृष्ठ पर खाते का विवरण और UPI QR कोड दिया गया है। ऑनलाइन कार्ड भुगतान शीघ्र जोड़ा जाएगा।",
    keywords: ["donate", "donation", "daan", "dan", "upi", "bank", "account", "money", "paise", "pay", "payment", "qr", "contribute", "80g", "receipt"],
    link: { href: "/donate", label: "Go to Donate" },
  },
  {
    id: "temple-etiquette",
    q: "What should I keep in mind when visiting the temple?",
    qHi: "मंदिर दर्शन के समय किन बातों का ध्यान रखें?",
    a: "Dress modestly. Photography and mobile phones are not allowed inside the sanctum. Footwear is removed outside. The temple gets very crowded on weekends and festivals, so keep belongings close, stay with children, and arrive early. Follow the sewayats' instructions for darshan.",
    aHi: "शालीन वस्त्र पहनें। गर्भगृह में फ़ोटोग्राफ़ी और मोबाइल की अनुमति नहीं है। जूते बाहर उतारें। सप्ताहांत और उत्सवों पर बहुत भीड़ होती है, इसलिए सामान संभालकर रखें, बच्चों के साथ रहें और जल्दी पहुँचें। दर्शन के लिए सेवायतों के निर्देशों का पालन करें।",
    keywords: ["rules", "dress", "code", "dos", "donts", "photography", "photo", "phone", "mobile", "camera", "shoes", "footwear", "crowd", "bheed", "niyam", "kapde", "visit", "etiquette", "allowed", "prohibited"],
  },
  {
    id: "bihar-panchami",
    q: "When is Bihar Panchami?",
    qHi: "बिहार पंचमी कब है?",
    a: "Bihar Panchami marks the appearance day of Thakur Shri Banke Bihari Ji, revealed by Swami Shri Haridas Ji in Nidhivan. It falls on Margashirsha Shukla Panchami, which in 2026 is Monday, 14 December. The Festivals page has the full year's calendar.",
    aHi: "बिहार पंचमी ठाकुर श्री बांके बिहारी जी का प्राकट्य दिवस है, जब स्वामी श्री हरिदास जी ने उन्हें निधिवन में प्रकट किया। यह मार्गशीर्ष शुक्ल पंचमी को आता है, जो 2026 में सोमवार, 14 दिसंबर को है। उत्सव पृष्ठ पर पूरे वर्ष का कैलेंडर है।",
    keywords: ["bihar panchami", "panchami", "appearance", "prakatya", "prakat", "birthday", "festival", "utsav", "tyohar", "kab hai", "december", "calendar", "holi", "janmashtami", "jhulan", "events"],
    link: { href: "/festivals", label: "See the festival calendar" },
  },
  {
    id: "swami-haridas",
    q: "Who was Swami Shri Haridas Ji?",
    qHi: "स्वामी श्री हरिदास जी कौन थे?",
    a: "Swami Shri Haridas Ji was a 16th-century saint, poet and musician of Vrindavan, and the guru of Tansen. Through his devotion, Thakur Shri Banke Bihari Ji appeared in Nidhivan. His compositions, the Kelimal, are still sung in the Haridasi tradition. The About page has more.",
    aHi: "स्वामी श्री हरिदास जी सोलहवीं शताब्दी के वृंदावन के संत, कवि और संगीतज्ञ थे, और तानसेन के गुरु थे। उनकी भक्ति से ठाकुर श्री बांके बिहारी जी निधिवन में प्रकट हुए। उनकी रचनाएँ, केलिमाल, आज भी हरिदासी परंपरा में गाई जाती हैं। परिचय पृष्ठ पर और जानें।",
    keywords: ["haridas", "swami", "saint", "sant", "tansen", "nidhivan", "who", "kaun", "guru", "kelimal", "haridasi", "history", "itihas"],
    link: { href: "/about", label: "About Shri Haridas Bihari" },
  },
  {
    id: "assistance",
    q: "Is help available for elderly or disabled visitors?",
    qHi: "क्या बुज़ुर्ग या दिव्यांग दर्शनार्थियों के लिए सहायता उपलब्ध है?",
    a: "Yes. Darshan assistance for elderly and differently-abled devotees can be arranged with advance notice. Message the foundation on WhatsApp with your visit date so we can guide you.",
    aHi: "हाँ। बुज़ुर्ग और दिव्यांग भक्तों के लिए दर्शन सहायता पूर्व सूचना पर व्यवस्थित की जा सकती है। अपनी यात्रा की तिथि के साथ फ़ाउंडेशन को WhatsApp पर संदेश भेजें, हम मार्गदर्शन करेंगे।",
    keywords: ["wheelchair", "elderly", "old", "disabled", "assistance", "help", "senior", "buzurg", "viklang", "sahayata", "divyang", "handicap"],
  },
  {
    id: "book-puja",
    q: "Can I book a puja or bhog online?",
    qHi: "क्या मैं पूजा या भोग ऑनलाइन बुक कर सकता/सकती हूँ?",
    a: "Sewa bookings are being set up on the Sewa page. Until then, message the foundation on WhatsApp with the sewa you wish to offer and the date, and we will confirm it with you.",
    aHi: "सेवा बुकिंग सेवा पृष्ठ पर तैयार की जा रही है। तब तक, जो सेवा आप अर्पित करना चाहते हैं और तिथि के साथ फ़ाउंडेशन को WhatsApp पर संदेश भेजें, हम आपसे पुष्टि करेंगे।",
    keywords: ["book", "booking", "puja", "pooja", "online", "archana", "abhishek", "reserve", "order", "prasad"],
    link: { href: "/sewa", label: "See sewa offerings" },
  },
  {
    id: "founder",
    q: "Who runs Shri Haridas Bihari Foundation?",
    qHi: "श्री हरिदास बिहारी फ़ाउंडेशन कौन चलाता है?",
    a: "The foundation is led by its founder, a sewayat of Shri Banke Bihari Mandir. More about him and the foundation's journey is on the About and History pages.",
    aHi: "फ़ाउंडेशन का नेतृत्व इसके संस्थापक करते हैं, जो श्री बांके बिहारी मंदिर के सेवायत हैं। उनके और फ़ाउंडेशन की यात्रा के बारे में परिचय और इतिहास पृष्ठों पर पढ़ें।",
    keywords: ["founder", "who runs", "run", "head", "president", "priest", "goswami", "sewayat", "pujari", "about", "kaun chalata", "trustee", "team"],
    link: { href: "/history", label: "History of the foundation" },
  },
  {
    id: "contact",
    q: "How can I contact the foundation?",
    qHi: "फ़ाउंडेशन से संपर्क कैसे करें?",
    a: "Use the contact section at the bottom of this page. WhatsApp is the fastest way to reach us; email and phone are listed there too.",
    aHi: "इस पृष्ठ के नीचे संपर्क अनुभाग देखें। WhatsApp हम तक पहुँचने का सबसे तेज़ तरीका है; ईमेल और फ़ोन भी वहाँ दिए गए हैं।",
    keywords: ["contact", "phone", "number", "email", "mail", "whatsapp", "reach you", "call", "sampark", "baat", "address", "location"],
  },
  {
    id: "live-darshan",
    q: "Can I watch darshan online?",
    qHi: "क्या मैं ऑनलाइन दर्शन देख सकता/सकती हूँ?",
    a: "Live darshan is streamed on the temple's official YouTube channel during opening hours. The foundation's own videos are in the Gallery below.",
    aHi: "मंदिर के आधिकारिक YouTube चैनल पर दर्शन के समय लाइव दर्शन प्रसारित होता है। फ़ाउंडेशन के अपने वीडियो नीचे गैलरी में हैं।",
    keywords: ["live", "online darshan", "youtube", "stream", "streaming", "video", "watch", "dekh", "dekhna", "virtual"],
  },
] as const;

/** Shown as quick-pick chips above the bot, in this order. */
export const TRENDING_IDS: readonly string[] = [
  "darshan-timings",
  "how-to-reach",
  "offer-sewa",
  "bihar-panchami",
  "donate",
];
