/**
 * History of the trust, as written by the founder (December 2026).
 * The Hindi is his, with spelling lightly normalised; the English is a
 * rendering for readers who do not read Hindi. `{years}` in either text is
 * replaced with the years since FOUNDED_YEAR when rendered.
 */

export const FOUNDED_YEAR = 2000;

/** The salutation the founder opens his writing with. */
export const SALUTATION = "कुँजबिहारी श्रीहरिदास";

export const FOUNDER = {
  hindi: "आचार्य प्रहलाद बल्लभ गोस्वामी जी महाराज",
  name: "Acharya Prahlad Ballabh Goswami Ji Maharaj",
  rolesHindi: "श्रीहरिदास पीठाधीश्वर, श्रीबाँकेबिहारीजी महाराज के सेवायत एवं इतिहासकार",
  roles: "Shri Haridas Peethadhishwar, sevayat of Shri Banke Bihari Ji Maharaj, and historian",
} as const;

/** The name the trust was registered under. */
export const REGISTERED_NAME = {
  hindi: "श्रीहरिदासबिहारी फाउंडेशन भारत ट्रस्ट®",
  name: "Shri Haridas Bihari Foundation Bharat Trust®",
} as const;

export type Chapter = {
  id: string;
  /** Short Devanagari heading. */
  hindi: string;
  title: string;
  /** The founder's own words. */
  text: string;
  /** English rendering of `text`. */
  english: string;
};

export const FOUNDING: Chapter = {
  id: "founding",
  hindi: "स्थापना",
  title: "How the trust began",
  text: "धर्मधुरी श्रीधाम वृन्दावन में विराजमान रसिक शिरोमणि श्रीस्वामीहरिदासजी महाराज एवं उनके आराध्य परम कृपालु श्रीबाँकेबिहारीजी महाराज के रस-यश के प्रचार-प्रसार तथा प्रभु-भक्त सेवा कार्यों हेतु वर्ष 2000 ई. में श्रीहरिदास पीठाधीश्वर व श्रीबाँकेबिहारीजी महाराज के सेवायत इतिहासकार आचार्य प्रहलाद बल्लभ गोस्वामी जी महाराज द्वारा श्रीहरिदासबिहारी फाउंडेशन भारत ट्रस्ट® का गठन किया गया था।",
  english:
    "In the year 2000, in Shri Dham Vrindavan, the seat of dharma, Acharya Prahlad Ballabh Goswami Ji Maharaj, Shri Haridas Peethadhishwar, sevayat of Shri Banke Bihari Ji Maharaj and a historian, formed the Shri Haridas Bihari Foundation Bharat Trust®. Its purpose: to spread the ras and glory of Rasik Shiromani Shri Swami Haridas Ji Maharaj and of his beloved, the ever-gracious Shri Banke Bihari Ji Maharaj, and to serve the Lord and his devotees.",
};

export const YEARS_OF_SEWA: Chapter = {
  id: "years-of-sewa",
  hindi: "सेवा के वर्ष",
  title: "The years since",
  text: "अस्तित्व प्राप्त करते ही फाउंडेशन परिवार भगवान व भक्तों की सेवार्थ इस कदर तल्लीन हो गया कि {years} साल कब निकल गए, मालूम ही नहीं पड़ा। इस मध्य आराध्य और भक्तों की सेवा के साथ ही साथ ज़रूरतमंद वर्गों की सेवा में जुटे फाउंडेशन परिवार ने सत्कार्यों की शृंखला से संबद्ध रहते हुए इतने अधिक बहुरंगी सेवा प्रकल्प चलाए हैं, जिन्हें सूचीबद्ध करना भी असम्भव सा है।",
  english:
    "From the moment it came into being, the trust family grew so absorbed in serving the Lord and his devotees that {years} years slipped by unnoticed. In that time, alongside the sewa of Thakur Ji and his bhakts, the family has served those in need through one good work after another: sewa projects so many and so varied that listing them all is near impossible.",
};

export const JOIN: Chapter = {
  id: "join",
  hindi: "आप भी जुड़िए",
  title: "Join the family",
  text: "आइए, आप भी फाउंडेशन परिवार से जुड़ कर भगवान, भक्त, वंचित समूह व ज़रूरतमंद वर्गों की सेवा का लाभ उठाइए, ताकि ब्रजधाम के रसीले इतिहास में युगों-युगों तक आपकी उपस्थिति बनी रहे।",
  english:
    "Come, join the family. Share in the sewa of the Lord, his devotees, and the deprived and needy, so that your presence endures in the sweet history of Braj Dham for ages to come.",
};

/** Who the trust's sewa reaches, in the founder's words. */
export const SERVED = [
  {
    hindi: "आराध्य",
    title: "Thakur Ji",
    text: "Shringar, bhog, aarti and utsav for Shri Banke Bihari Ji Maharaj.",
  },
  {
    hindi: "भक्त",
    title: "Devotees",
    text: "Water, prasad, shelter and care for the pilgrims who come to Vrindavan.",
  },
  {
    hindi: "ज़रूरतमंद",
    title: "Those in need",
    text: "Clothing, aid and health camps for the deprived families of Braj.",
  },
] as const;
