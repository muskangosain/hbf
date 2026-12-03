/**
 * Curated questions and answers for the Trending Queries bot.
 *
 * Draft content. Facts about timings, festivals and temple practice
 * are taken from public temple information and must be verified by the
 * founder before launch. Edit freely; the bot reads only this file.
 *
 * Keywords: lower-case words and phrases, English, Hinglish and Devanagari.
 * The matcher folds spelling variants (seva/sewa, arti/aarti, kab/when) and
 * light plurals itself, so list the base form once. A keyword listed by
 * several entries counts less for each, so keep each entry's list specific.
 * Order matters only for exact ties: the earlier entry wins.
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
    keywords: [
      "timing", "timings", "time", "darshan", "open", "opening", "close", "closing", "closed",
      "aarti", "hours", "khulta", "khulega", "khulne", "band", "bandh", "schedule",
      "shringar aarti", "rajbhog", "shayan", "evening", "morning", "today", "baje", "kitne baje",
      "समय", "दर्शन", "खुलता", "खुलेगा", "खुलने", "बंद", "आरती", "घंटे", "सुबह", "शाम", "आज",
      "बजे", "कितने बजे",
    ],
    link: { href: "/temple", label: "Temple timings and history" },
  },
  {
    id: "least-crowded",
    q: "When is the temple least crowded?",
    qHi: "मंदिर में भीड़ कब कम होती है?",
    a: "Weekday mornings are the quietest, especially the first hour after the doors open, and the last hour before evening closing. Weekends, long holidays and festival days such as Holi, Janmashtami and Bihar Panchami are the busiest. For a peaceful darshan, come on a weekday and arrive early.",
    aHi: "सप्ताह के दिनों में सुबह, विशेषकर पट खुलने के पहले घंटे में, और शाम को बंद होने से पहले का अंतिम घंटा सबसे शांत रहता है। सप्ताहांत, लंबी छुट्टियों और होली, जन्माष्टमी व बिहार पंचमी जैसे उत्सवों पर सबसे अधिक भीड़ होती है। शांत दर्शन के लिए सप्ताह के किसी दिन जल्दी पहुँचें।",
    keywords: [
      "crowd", "crowded", "less crowd", "rush", "quiet", "peaceful", "empty", "best time",
      "best day", "good time", "weekday", "weekend", "avoid", "busy", "kam", "kam bheed",
      "chhutti", "vacation",
      "भीड़", "कम भीड़", "शांत", "शांति", "सबसे अच्छा समय", "छुट्टी",
    ],
    link: { href: "/temple", label: "Temple timings and history" },
  },
  {
    id: "mangala-aarti",
    q: "Is there a Mangala Aarti at Banke Bihari Ji?",
    qHi: "क्या बांके बिहारी जी की मंगला आरती होती है?",
    a: "No daily Mangala Aarti is held. By tradition Thakur Ji is not woken early, in the belief that he returns late from his nightly raas. The only Mangala Aarti of the year is on Janmashtami.",
    aHi: "प्रतिदिन मंगला आरती नहीं होती। परंपरा के अनुसार ठाकुर जी को प्रातः जल्दी नहीं जगाया जाता, क्योंकि माना जाता है कि वे रात्रि रास से देर से लौटते हैं। वर्ष में केवल जन्माष्टमी पर मंगला आरती होती है।",
    keywords: [
      "mangala", "mangla", "mangala aarti", "morning aarti", "subah", "subah ki aarti", "early",
      "wake", "jagana", "jagaya", "uthna",
      "मंगला", "मंगला आरती", "सुबह की आरती", "जगाया", "जगाते", "जल्दी",
    ],
  },
  {
    id: "location",
    q: "Where is Shri Banke Bihari Mandir?",
    qHi: "श्री बांके बिहारी मंदिर कहाँ है?",
    a: "In the old town of Vrindavan, Mathura district, Uttar Pradesh. Cars and buses stop at the outer roads, and the last stretch through the lanes is on foot or by e-rickshaw. From Mathura or the Vrindavan bus stand, any auto or e-rickshaw driver will take you to Banke Bihari Ji.",
    aHi: "वृंदावन के पुराने नगर में, मथुरा ज़िला, उत्तर प्रदेश। कार और बसें बाहरी सड़कों पर रुकती हैं, और गलियों का अंतिम भाग पैदल या ई-रिक्शा से तय होता है। मथुरा या वृंदावन बस स्टैंड से कोई भी ऑटो या ई-रिक्शा आपको बांके बिहारी जी तक पहुँचा देगा।",
    keywords: [
      "where", "located", "location", "address", "map", "lane", "gali", "parking", "park",
      "old town", "pata",
      "कहाँ", "कहां", "पता", "स्थान", "पार्किंग", "मानचित्र", "गली",
    ],
    link: { href: "/temple", label: "Temple timings and history" },
  },
  {
    id: "how-to-reach",
    q: "How do I reach Vrindavan?",
    qHi: "वृंदावन कैसे पहुँचें?",
    a: "Vrindavan is about 12 km from Mathura Junction, the nearest major railway station. By road it sits just off the Yamuna Expressway, roughly 150 km from Delhi and 70 km from Agra. The nearest airports are Agra and Delhi (IGI). Autos and e-rickshaws run between Mathura and Vrindavan through the day.",
    aHi: "वृंदावन, मथुरा जंक्शन (निकटतम बड़ा रेलवे स्टेशन) से लगभग 12 किमी दूर है। सड़क मार्ग से यह यमुना एक्सप्रेसवे के पास है, दिल्ली से लगभग 150 किमी और आगरा से 70 किमी। निकटतम हवाई अड्डे आगरा और दिल्ली (IGI) हैं। मथुरा से वृंदावन के लिए ऑटो और ई-रिक्शा दिनभर चलते हैं।",
    keywords: [
      "reach", "travel", "train", "station", "railway", "mathura", "airport", "flight", "delhi",
      "agra", "road", "bus", "expressway", "pahunche", "pahunchna", "pahuche", "distance", "far",
      "route", "directions", "metro", "cab", "taxi", "car", "km", "kilometre", "kilometer",
      "jaana", "jaye", "jayein", "nearest",
      "पहुँचें", "पहुंचे", "पहुँचना", "जाएं", "ट्रेन", "रेल", "स्टेशन", "मथुरा", "दिल्ली", "आगरा",
      "हवाई", "एयरपोर्ट", "बस", "टैक्सी", "दूरी", "रास्ता",
    ],
  },
  {
    id: "stay",
    q: "Where can I stay in Vrindavan?",
    qHi: "वृंदावन में कहाँ ठहरें?",
    a: "Vrindavan has dharamshalas, ashram guest houses and hotels for every budget, many within walking distance of the mandir. Book ahead for weekends and festivals. For a suggestion, message the trust on WhatsApp with your dates.",
    aHi: "वृंदावन में हर बजट के लिए धर्मशालाएँ, आश्रम अतिथि गृह और होटल हैं, कई मंदिर से पैदल दूरी पर। सप्ताहांत और उत्सवों के लिए पहले से बुक करें। सुझाव के लिए अपनी तिथियों के साथ ट्रस्ट को WhatsApp पर संदेश भेजें।",
    keywords: [
      "stay", "hotel", "dharamshala", "dharmshala", "dharamsala", "guest house", "guesthouse",
      "ashram", "room", "accommodation", "lodging", "lodge", "rukna", "rukne", "ruke", "rehna",
      "thehre", "thahre", "where",
      "ठहरें", "ठहरना", "ठहरने", "रुकना", "रुकने", "रुकें", "होटल", "धर्मशाला", "आश्रम", "कमरा", "कमरे",
      "कहाँ", "कहां",
    ],
  },
  {
    id: "entry-fee",
    q: "Is there an entry fee or ticket for darshan?",
    qHi: "क्या दर्शन के लिए कोई टिकट या शुल्क है?",
    a: "No. Darshan at Shri Banke Bihari Mandir is free and open to everyone; there is no ticket. Offerings and sewa are entirely voluntary.",
    aHi: "नहीं। श्री बांके बिहारी मंदिर में दर्शन निःशुल्क है और सबके लिए खुला है; कोई टिकट नहीं है। भेंट और सेवा पूर्णतः स्वैच्छिक हैं।",
    keywords: [
      "fee", "ticket", "entry", "entry fee", "cost", "charge", "free", "paid", "vip", "shulk",
      "lagta",
      "टिकट", "शुल्क", "प्रवेश", "मुफ्त", "निःशुल्क", "निशुल्क", "फ्री", "वीआईपी", "लगता",
    ],
  },
  {
    id: "offer-sewa",
    q: "How can I offer sewa to Thakur Ji through the trust?",
    qHi: "ट्रस्ट के माध्यम से ठाकुर जी की सेवा कैसे करें?",
    a: "The Sewa page lists every sewa with its starting amount: Tulsi Chandan from ₹151 a day, Dudh Bhog from ₹251, Rajbhog from ₹5,100, Shringar from ₹7,100, Poshak from ₹11,000, and larger offerings such as Chhappan Bhog and Phool Bangla. It also lists sewa for devotees and those in need, from water and meals to clothing and wheelchairs. Tap Offer on any sewa to message us on WhatsApp.",
    aHi: "सेवा पृष्ठ पर हर सेवा उसकी प्रारंभिक राशि के साथ दी गई है: तुलसी चन्दन 151 रुपये प्रतिदिन से, दूध भोग 251 से, राजभोग 5,100 से, श्रृंगार 7,100 से, पोशाक 11,000 से, और छप्पन भोग व फूल बंगला जैसी बड़ी सेवाएँ। भक्तों और ज़रूरतमंदों के लिए जल, भोजन, वस्त्र और व्हीलचेयर जैसी सेवाएँ भी हैं। किसी भी सेवा पर Offer दबाकर हमें WhatsApp पर संदेश भेजें।",
    keywords: [
      "sewa", "offer", "sponsor", "flowers", "phool", "phool bangla", "shringar", "poshak", "bhog",
      "rajbhog", "chhappan", "chappan", "56", "tulsi", "chandan", "abhishek", "itra", "itr", "ittar",
      "bhandara", "aarti sewa", "contribute", "service", "volunteer", "price", "rate", "kitna",
      "kitne", "amount", "list",
      "सेवा", "सेवाएं", "सेवाएँ", "भोग", "श्रृंगार", "शृंगार", "पोशाक", "पुष्प", "फूल", "फूल बंगला",
      "छप्पन", "भंडारा", "कीमत", "कितना", "कितने", "राशि", "दर", "तुलसी", "चंदन", "चन्दन", "इत्र",
    ],
    link: { href: "/sewa", label: "See sewa offerings" },
  },
  {
    id: "book-puja",
    q: "Can I book a puja or bhog online?",
    qHi: "क्या मैं पूजा या भोग ऑनलाइन बुक कर सकता/सकती हूँ?",
    a: "Yes. Choose a sewa on the Sewa page and tap Offer; it opens WhatsApp with the sewa name already filled in. We confirm the date with you and share how to send the offering. Online card payment is on the way.",
    aHi: "हाँ। सेवा पृष्ठ पर कोई सेवा चुनें और Offer दबाएँ; इससे WhatsApp खुलता है जिसमें सेवा का नाम पहले से लिखा होता है। हम आपसे तिथि की पुष्टि करते हैं और भेंट भेजने का तरीका बताते हैं। ऑनलाइन कार्ड भुगतान शीघ्र आ रहा है।",
    keywords: [
      "book", "booking", "puja", "online", "archana", "reserve", "order", "prasad", "advance",
      "name", "naam", "naam se",
      "बुक", "बुकिंग", "पूजा", "ऑनलाइन", "नाम से", "अर्चना", "प्रसाद",
    ],
    link: { href: "/sewa", label: "See sewa offerings" },
  },
  {
    id: "donate",
    q: "How can I donate to the trust?",
    qHi: "ट्रस्ट को दान कैसे करें?",
    a: "You can donate by UPI or bank transfer. The Donate page has the UPI ID, a QR code to scan, and the bank account details, each with a copy button. Cheques and in-person donations are received at Vrindavan. After paying, send a screenshot on WhatsApp and the trust will confirm it and send a receipt.",
    aHi: "आप UPI या बैंक हस्तांतरण से दान कर सकते हैं। दान पृष्ठ पर UPI ID, स्कैन करने के लिए QR कोड और बैंक खाते का विवरण दिया गया है। चेक या नकद दान वृन्दावन में स्वीकार किए जाते हैं। भुगतान के बाद WhatsApp पर स्क्रीनशॉट भेजें, ट्रस्ट पुष्टि करके रसीद भेजेगा।",
    keywords: [
      "donate", "donation", "upi", "bank", "account", "money", "paise", "paisa", "pay", "payment",
      "qr", "80g", "receipt", "tax", "deduction", "cheque", "check", "transfer", "neft", "gpay",
      "phonepe", "paytm", "fund", "chanda",
      "दान", "पैसे", "पैसा", "बैंक", "खाता", "रसीद", "टैक्स", "यूपीआई", "भुगतान", "चंदा",
    ],
    link: { href: "/donate", label: "Go to Donate" },
  },
  {
    id: "temple-etiquette",
    q: "What should I keep in mind when visiting the temple?",
    qHi: "मंदिर दर्शन के समय किन बातों का ध्यान रखें?",
    a: "Dress modestly. Photography and mobile phones are not allowed inside the sanctum. Footwear is removed outside. The temple gets very crowded on weekends and festivals, so keep belongings close, stay with children, and arrive early. Follow the sewayats' instructions for darshan.",
    aHi: "शालीन वस्त्र पहनें। गर्भगृह में फ़ोटोग्राफ़ी और मोबाइल की अनुमति नहीं है। जूते बाहर उतारें। सप्ताहांत और उत्सवों पर बहुत भीड़ होती है, इसलिए सामान संभालकर रखें, बच्चों के साथ रहें और जल्दी पहुँचें। दर्शन के लिए सेवायतों के निर्देशों का पालन करें।",
    keywords: [
      "rules", "rule", "dress", "dress code", "code", "dos", "donts", "photography", "photo",
      "picture", "mobile", "camera", "shoes", "footwear", "chappal", "niyam", "kapde", "kapda",
      "etiquette", "allowed", "prohibited", "permitted", "permission", "bag", "wear", "pehne",
      "pehnna", "inside", "carry", "andar", "children", "bachche",
      "नियम", "फोटो", "फ़ोटो", "तस्वीर", "मोबाइल", "कैमरा", "जूते", "चप्पल", "कपड़े", "पहनें", "पहन",
      "अनुमति", "मना", "अंदर", "बच्चे",
    ],
  },
  {
    id: "festivals",
    q: "Which festivals are celebrated at Banke Bihari Ji?",
    qHi: "बांके बिहारी जी के मुख्य उत्सव कौन से हैं?",
    a: "The grandest days are Bihar Panchami, Thakur Ji's appearance day; Holi, with Phoolon ki Holi and Rangbharni Ekadashi; Janmashtami, with the only Mangala Aarti of the year; Jhulan Yatra in Shravan; Radhashtami; Akshaya Tritiya, the one day of charan darshan; and Sharad Purnima, when Thakur Ji holds the bansi. The Festivals page has this year's dates.",
    aHi: "सबसे बड़े उत्सव हैं: बिहार पंचमी, ठाकुर जी का प्राकट्य दिवस; होली, फूलों की होली और रंगभरनी एकादशी सहित; जन्माष्टमी, वर्ष की एकमात्र मंगला आरती के साथ; श्रावण में झूलन यात्रा; राधाष्टमी; अक्षय तृतीया, वर्ष का एकमात्र चरण दर्शन; और शरद पूर्णिमा, जब ठाकुर जी बंसी धारण करते हैं। उत्सव पृष्ठ पर इस वर्ष की तिथियाँ हैं।",
    keywords: [
      "festival", "utsav", "tyohar", "tyohaar", "holi", "janmashtami", "jhulan", "jhula",
      "radhashtami", "radha ashtami", "akshaya tritiya", "sharad purnima", "diwali", "deepawali",
      "govardhan", "celebrate", "celebrated", "celebration", "event", "calendar", "date", "dates",
      "charan darshan", "bansi darshan", "phoolon ki holi", "rangbharni", "ekadashi",
      "उत्सव", "त्योहार", "त्यौहार", "होली", "जन्माष्टमी", "झूलन", "राधाष्टमी", "अक्षय तृतीया",
      "शरद पूर्णिमा", "दिवाली", "कैलेंडर", "तिथि", "तिथियाँ", "चरण दर्शन", "बंसी",
    ],
    link: { href: "/festivals", label: "See the festival calendar" },
  },
  {
    id: "bihar-panchami",
    q: "When is Bihar Panchami?",
    qHi: "बिहार पंचमी कब है?",
    a: "Bihar Panchami marks the appearance day of Thakur Shri Banke Bihari Ji, revealed by Swami Shri Haridas Ji in Nidhivan. It falls on Margashirsha Shukla Panchami, which in 2026 is Monday, 14 December. The Festivals page has the full year's calendar.",
    aHi: "बिहार पंचमी ठाकुर श्री बांके बिहारी जी का प्राकट्य दिवस है, जब स्वामी श्री हरिदास जी ने उन्हें निधिवन में प्रकट किया। यह मार्गशीर्ष शुक्ल पंचमी को आता है, जो 2026 में सोमवार, 14 दिसंबर को है। उत्सव पृष्ठ पर पूरे वर्ष का कैलेंडर है।",
    keywords: [
      "bihar panchami", "panchami", "appearance", "appearance day", "prakatya", "prakat",
      "prakatya diwas", "birthday", "december",
      "बिहार पंचमी", "पंचमी", "प्राकट्य", "प्राकट्य दिवस", "दिसंबर", "जन्मदिन",
    ],
    link: { href: "/festivals", label: "See the festival calendar" },
  },
  {
    id: "nidhivan",
    q: "What is Nidhivan?",
    qHi: "निधिवन क्या है?",
    a: "Nidhivan is the sacred grove in Vrindavan where Swami Shri Haridas Ji's devotion brought Thakur Shri Banke Bihari Ji to appear, and where Swami Ji's samadhi stands. It is open to visitors by day. After the evening aarti the grove is closed and no one stays inside, in the belief that Shri Radha and Krishna perform the raas there at night.",
    aHi: "निधिवन वृंदावन का वह पावन कुंज है जहाँ स्वामी श्री हरिदास जी की भक्ति से ठाकुर श्री बांके बिहारी जी प्रकट हुए, और जहाँ स्वामी जी की समाधि है। दिन में यह दर्शनार्थियों के लिए खुला रहता है। सायं आरती के बाद कुंज बंद हो जाता है और कोई भीतर नहीं रहता, क्योंकि माना जाता है कि रात्रि में श्री राधा-कृष्ण वहाँ रास करते हैं।",
    keywords: [
      "nidhivan", "nidhi van", "nidhiban", "grove", "raas", "raas leela", "raasleela", "samadhi",
      "night", "raat",
      "निधिवन", "निधि वन", "रास", "रासलीला", "समाधि", "रात",
    ],
    link: { href: "/stories", label: "Read the stories" },
  },
  {
    id: "swami-haridas",
    q: "Who was Swami Shri Haridas Ji?",
    qHi: "स्वामी श्री हरिदास जी कौन थे?",
    a: "Swami Shri Haridas Ji was a 16th-century saint, poet and musician of Vrindavan, and the guru of Tansen. Through his devotion, Thakur Shri Banke Bihari Ji appeared in Nidhivan. His compositions, the Kelimal, are still sung in the Haridasi tradition. The About page has more.",
    aHi: "स्वामी श्री हरिदास जी सोलहवीं शताब्दी के वृंदावन के संत, कवि और संगीतज्ञ थे, और तानसेन के गुरु थे। उनकी भक्ति से ठाकुर श्री बांके बिहारी जी निधिवन में प्रकट हुए। उनकी रचनाएँ, केलिमाल, आज भी हरिदासी परंपरा में गाई जाती हैं। परिचय पृष्ठ पर और जानें।",
    keywords: [
      "haridas", "swami", "saint", "sant", "tansen", "guru", "kelimal", "haridasi", "history",
      "itihas", "who was", "kaun the", "temple history", "poet", "musician",
      "हरिदास", "स्वामी", "संत", "तानसेन", "गुरु", "केलिमाल", "इतिहास", "कौन थे", "कवि",
    ],
    link: { href: "/about", label: "About Shri Haridas Bihari" },
  },
  {
    id: "about-trust",
    q: "What is Shri Haridas Bihari Trust?",
    qHi: "श्री हरिदास बिहारी ट्रस्ट क्या है?",
    a: "A charitable trust in Vrindavan devoted to the sewa of Thakur Shri Banke Bihari Ji and to service in his name: bhog, shringar and festival sewa at the mandir, satsang, and help for devotees and those in need through water, food, clothing and aid. Its name joins Swami Shri Haridas Ji and Bihari Ji, whom he revealed.",
    aHi: "वृंदावन का एक परोपकारी ट्रस्ट, जो ठाकुर श्री बांके बिहारी जी की सेवा और उनके नाम पर सेवा को समर्पित है: मंदिर में भोग, श्रृंगार और उत्सव सेवा, सत्संग, और जल, भोजन, वस्त्र व सहायता के माध्यम से भक्तों और ज़रूरतमंदों की सहायता। इसका नाम स्वामी श्री हरिदास जी और उनके द्वारा प्रकट बिहारी जी को जोड़ता है।",
    keywords: [
      "trust", "foundation", "charity", "charitable", "ngo", "organisation", "organization", "work",
      "kaam", "mission", "purpose", "aim", "objective", "means", "meaning", "matlab",
      "ट्रस्ट", "फ़ाउंडेशन", "फाउंडेशन", "संस्था", "उद्देश्य", "कार्य", "काम", "मतलब",
    ],
    link: { href: "/about", label: "About Shri Haridas Bihari" },
  },
  {
    id: "founder",
    q: "Who runs Shri Haridas Bihari Trust?",
    qHi: "श्री हरिदास बिहारी ट्रस्ट कौन चलाता है?",
    a: "The trust is led by its founder, a sewayat of Shri Banke Bihari Mandir. More about him and the trust's journey is on the About and History pages.",
    aHi: "ट्रस्ट का नेतृत्व इसके संस्थापक करते हैं, जो श्री बांके बिहारी मंदिर के सेवायत हैं। उनके और ट्रस्ट की यात्रा के बारे में परिचय और इतिहास पृष्ठों पर पढ़ें।",
    keywords: [
      "founder", "who runs", "runs", "run", "head", "president", "priest", "goswami", "sewayat",
      "pujari", "kaun chalata", "chalata", "chalate", "team", "management", "members",
      "संस्थापक", "कौन चलाता", "चलाता", "चलाते", "सेवायत", "पुजारी", "गोस्वामी", "ट्रस्टी", "प्रमुख",
      "अध्यक्ष",
    ],
    link: { href: "/history", label: "History of the trust" },
  },
  {
    id: "assistance",
    q: "Is help available for elderly or disabled visitors?",
    qHi: "क्या बुज़ुर्ग या दिव्यांग दर्शनार्थियों के लिए सहायता उपलब्ध है?",
    a: "Yes. Darshan assistance for elderly and differently-abled devotees can be arranged with advance notice. Message the trust on WhatsApp with your visit date so we can guide you.",
    aHi: "हाँ। बुज़ुर्ग और दिव्यांग भक्तों के लिए दर्शन सहायता पूर्व सूचना पर व्यवस्थित की जा सकती है। अपनी यात्रा की तिथि के साथ ट्रस्ट को WhatsApp पर संदेश भेजें, हम मार्गदर्शन करेंगे।",
    keywords: [
      "wheelchair", "elderly", "old", "disabled", "assistance", "help", "senior", "buzurg",
      "bujurg", "viklang", "sahayata", "divyang", "handicap", "handicapped", "aged", "parents",
      "mother", "father", "walk", "walking", "stairs",
      "व्हीलचेयर", "बुज़ुर्ग", "बुजुर्ग", "दिव्यांग", "विकलांग", "सहायता", "मदद", "माता", "पिता",
    ],
  },
  {
    id: "contact",
    q: "How can I contact the trust?",
    qHi: "ट्रस्ट से संपर्क कैसे करें?",
    a: "Use the contact section at the bottom of this page. WhatsApp is the fastest way to reach us; email and phone are listed there too.",
    aHi: "इस पृष्ठ के नीचे संपर्क अनुभाग देखें। WhatsApp हम तक पहुँचने का सबसे तेज़ तरीका है; ईमेल और फ़ोन भी वहाँ दिए गए हैं।",
    keywords: [
      "contact", "phone", "number", "email", "mail", "whatsapp", "call", "sampark", "baat",
      "helpline", "talk", "speak",
      "संपर्क", "फोन", "नंबर", "ईमेल", "व्हाट्सएप", "व्हाट्सऐप", "वॉट्सऐप", "कॉल", "बात",
    ],
  },
  {
    id: "live-darshan",
    q: "Can I watch darshan online?",
    qHi: "क्या मैं ऑनलाइन दर्शन देख सकता/सकती हूँ?",
    a: "Live darshan is streamed on the temple's official YouTube channel during opening hours. The trust's own videos are in the Gallery below.",
    aHi: "मंदिर के आधिकारिक YouTube चैनल पर दर्शन के समय लाइव दर्शन प्रसारित होता है। ट्रस्ट के अपने वीडियो नीचे गैलरी में हैं।",
    keywords: [
      "live", "online darshan", "youtube", "stream", "streaming", "video", "watch", "dekh",
      "dekhna", "dekhe", "dekhein", "virtual", "ghar baithe", "ghar se", "tv", "channel",
      "लाइव", "यूट्यूब", "वीडियो", "ऑनलाइन दर्शन", "देख", "देखना", "देखें", "घर बैठे", "चैनल",
    ],
  },
] as const;

/** Shown as quick-pick chips above the bot, in this order. */
export const TRENDING_IDS: readonly string[] = [
  "darshan-timings",
  "least-crowded",
  "how-to-reach",
  "offer-sewa",
  "festivals",
  "donate",
];
