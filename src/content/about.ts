/**
 * About Shri Banke Bihari Ji Maharaj, as written by the founder (December 2026).
 * The Hindi is his, with spelling lightly normalised; the English is a
 * rendering for readers who do not read Hindi. `{years}` in either text is
 * replaced with the years since APPEARANCE_YEAR when rendered.
 */
import type { Chapter } from "./chapter";

/** The year Shri Banke Bihari Ji appeared in Nidhivan, per the founder. */
export const APPEARANCE_YEAR = 1543;

export const BIHARI_JI = {
  hindi: "श्रीबाँकेबिहारीजी महाराज",
  name: "Shri Banke Bihari Ji Maharaj",
  intro:
    "The Thakur of Vrindavan, beloved of all: the divine couple Shyama-Shyam in one form, who came forth from the earth of Nidhivan at the prayer of Swami Shri Haridas Ji Maharaj. The founder, a sevayat of Bihari Ji, writes about him here.",
} as const;

export const APPEARANCE: Chapter = {
  id: "appearance",
  hindi: "प्रादुर्भाव",
  title: "His appearance on Bihar Panchami",
  text: "जन-जन के आराध्य भगवान श्रीबाँकेबिहारीजी महाराज का प्रादुर्भाव अब से {years} वर्ष पूर्व बिहारपंचमी पर्व के दिन हुआ था। वर्ष 1543 ई. में मार्गशीर्ष माह की शुक्ल पक्षीय पंचमी तिथि की भोरवेला में संगीतसम्राट श्रीस्वामीहरिदासजी महाराज की निकुंज उपासना के फलस्वरूप निधिवनराज की पवित्र धरणी से युगलजोड़ी के रूप में आराध्यप्रभु श्यामा-श्याम का प्रागट्य हुआ था। श्रीहरिदासजी की लोकहितकारी प्रार्थना पर एकाकार हुए उन्हीं युगलसरकार को वर्तमान में भगवान श्रीबाँकेबिहारीजी महाराज के शुभनाम से जाना जाता है।",
  english:
    "Shri Banke Bihari Ji Maharaj, beloved of one and all, appeared {years} years ago on the day of Bihar Panchami. In the year 1543, in the early hours of the fifth day of the bright fortnight of Margashirsha, the nikunj worship of Sangeet Samrat Shri Swami Haridas Ji Maharaj bore fruit: from the sacred earth of Nidhivan the beloved Lord came forth as the divine couple, Shyama-Shyam. At Shri Haridas Ji's prayer for the good of the world the couple became one, and it is that united Yugal Sarkar who is known today by the auspicious name Shri Banke Bihari Ji Maharaj.",
};

export const PRAGATYOTSAV: Chapter = {
  id: "pragatyotsav",
  hindi: "प्रागट्योत्सव",
  title: "How his appearance day is celebrated",
  text: [
    "प्रतिवर्ष भगवान श्रीबाँकेबिहारी प्रागट्योत्सव पर प्रातःकाल निधिवन स्थित श्रीबाँकेबिहारीजी प्रादुर्भावस्थल का पंचगव्य पदार्थों से दिव्य अभिषेक करके विशेष आरती उतारी जाती है। उत्सवीय वेला में पीत वस्त्राभूषणों से सजे-सँवरे ठाकुरजी को शुद्ध देशी घी से निर्मित मूँगदाल व सूजी का मोहनभोग (हलुआ) एवं मेवा पदार्थों का विशेष भोग धराया जाता है।",
    "इसके बाद श्रीस्वामीहरिदासजी महाराज के चित्रपट की भव्य शोभायात्रा नगर भ्रमण करते हुए दोपहर करीब एक बजे अपने आराध्य श्रीबाँकेबिहारीजी महाराज को प्रादुर्भावोत्सव की बधाई देने श्रीबिहारीजी मंदिर पहुँचती है। यहाँ श्रीहरिदासबिहारीजी महाराज को संयुक्त रूप से भोगराग धराने के उपरांत राजभोग आरती उतार कर भक्तों को उपहार वितरित किए जाते हैं। इस मौके पर श्रीहरिदासपीठ मंदिर में श्रीहरिदासबिहारी फाउंडेशन भारत ट्रस्ट द्वारा परम्परागत बधाई महोत्सव का आयोजन भव्य रूप से किया जाता है।",
  ],
  english: [
    "Every year on the Pragatyotsav of Shri Banke Bihari Ji, at dawn, the spot in Nidhivan where he appeared is bathed in panchagavya, the five gifts of the cow, and a special aarti is performed. In that festive hour Thakur Ji, dressed and adorned in yellow, is offered a special bhog: mohan bhog, a halwa of moong dal and suji made in pure desi ghee, with dry fruits.",
    "Then a grand procession bearing the portrait of Shri Swami Haridas Ji Maharaj winds through the town and reaches Shri Bihari Ji's temple at about one in the afternoon, to greet his beloved Shri Banke Bihari Ji Maharaj on his appearance day. There bhog is offered to Shri Haridas Bihari Ji Maharaj together, the Rajbhog aarti is performed, and gifts are given out to the devotees. On this occasion the trust holds its traditional Badhai Mahotsav at the Shri Haridas Peeth temple, in grand style.",
  ],
};

export const EVERY_FORM: Chapter = {
  id: "every-form",
  hindi: "जिस रूप में चाहोगे",
  title: "In whatever form you seek him",
  text: [
    "परम आराध्य श्रीबाँकेबिहारीजी महाराज की सबसे बड़ी विशेषता है कि आप इन्हें जिस रूप में चाहोगे, उसी रूप में अपने साथ पाओगे। तभी तो... कोई इन्हें अपना भाई मानता है, कोई पिता। कोई पुत्र मानता है, तो कोई सखा। कोई भगवान मानता है, तो कोई मालिक।",
    "और बिहारीजी भी ऐसे अद्भुत ठाकुर हैं कि... कभी तो अपने भक्त की गवाही देने गवाहबिहारी स्वरूप में अदालत में हाज़िर हो जाते हैं, तथा कभी दहीबड़ा खाने के लिए दुकानदार के पास अपने हाथ में पहना हुआ स्वर्ण कंगन गिरवी रख आते हैं। कभी करौली की रानी के साथ उनके घर चल देते हैं, तो कभी स्वप्न में दर्शन देकर विंध्याचल राज्य की रानी को वृन्दावन बुलाकर मोरनी का हार चढ़वाते हैं।",
  ],
  english: [
    "The greatest quality of our supreme beloved, Shri Banke Bihari Ji Maharaj, is this: in whatever form you want him, in that very form you will find him at your side. That is why one devotee takes him for a brother and another for a father; one for a son, another for a friend; one for God, and another for his master.",
    "And Bihari Ji is such a wondrous Thakur that at times he appears in court as Gavah Bihari, the witness, to testify for his devotee, and at times he leaves the gold bangle from his own wrist in pledge with a shopkeeper for a plate of dahi bada. At times he walks home with the queen of Karauli, and at times he gives darshan in a dream and calls the queen of Vindhyachal to Vrindavan to offer him the morni necklace.",
  ],
};

/** The chapters on Bihari Ji, in reading order. */
export const BIHARI_JI_CHAPTERS = [APPEARANCE, PRAGATYOTSAV, EVERY_FORM] as const;

/** The day of the Pragatyotsav as the founder describes it, in order. */
export const UTSAV_DAY = [
  {
    hindi: "भोर, निधिवन",
    title: "Dawn at Nidhivan",
    text: "The appearance spot is bathed in panchagavya and a special aarti is performed. Thakur Ji, in yellow, is offered moong dal and suji halwa with dry fruits.",
  },
  {
    hindi: "दोपहर, श्रीबिहारीजी मंदिर",
    title: "Midday at the temple",
    text: "Swami Haridas Ji's portrait arrives in procession at about one o'clock to greet Bihari Ji. Bhog is offered to both together, Rajbhog aarti follows, and gifts go out to devotees.",
  },
  {
    hindi: "श्रीहरिदासपीठ",
    title: "Badhai Mahotsav",
    text: "The trust hosts its traditional badhai celebration at the Shri Haridas Peeth temple, in grand style.",
  },
] as const;

/** The forms in which devotees know him, from the founder's text. */
export const FORMS = [
  { hindi: "भाई", title: "Brother" },
  { hindi: "पिता", title: "Father" },
  { hindi: "पुत्र", title: "Son" },
  { hindi: "सखा", title: "Friend" },
  { hindi: "भगवान", title: "God" },
  { hindi: "मालिक", title: "Master" },
] as const;
