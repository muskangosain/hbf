/**
 * Temple page content, from the founder's text (December 2026): the seven
 * temples Shri Banke Bihari Ji has sat in since 1543, the need for an eighth,
 * and the daily darshan timings.
 *
 * Hindi is kept as he wrote it, with light corrections: WhatsApp * marks
 * removed; रूपी, श्रीरूपानंदजी, अलग-अलग, पाँचवीं. `{years}` counts from
 * APPEARANCE_YEAR and `{years:1864}` from the present temple's founding, so
 * "483" and "162" stay true in later years.
 */

import type { Chapter } from "@/content/chapter";

export const APPEARANCE_YEAR = 1543;
export const PRESENT_TEMPLE_YEAR = 1864;

export const SALUTATION = "कुँजबिहारी श्रीहरिदास";

/** His headline for the piece. */
export const HEADLINE = {
  hindi:
    "बीते {years} वर्षों में कुँजभवन से लेकर हवेली शैली में निर्मित सात विभिन्न मंदिरों में विराज चुके हैं भगवान श्रीबाँकेबिहारीजी महाराज",
  english:
    "In {years} years, Shri Banke Bihari Ji Maharaj has sat in seven different temples, from a bower of creepers to the haveli-style mandir of today.",
} as const;

export const SEVEN_TEMPLES: Chapter = {
  id: "seven-temples",
  hindi: "सात मंदिरों की यात्रा",
  title: "Seven temples in Bihari Ji's story",
  text: [
    "ईसवी सन 1543 में प्रादुर्भावित हुए भगवान श्रीबाँकेबिहारीजी महाराज बीते {years} वर्षों में कुँजभवन से लेकर हवेली शैली में निर्मित वर्तमान मंदिर तक कुल सात बार अलग-अलग स्थानों पर बने विभिन्न मंदिरों में विराजमान होकर दर्शन दे चुके हैं।",
    "सर्वप्रथम अपने प्रागट्यकाल से 64 साल बाद अर्थात वर्ष 1607 ई. तक कुँजभवन - लतामंडप रूपी पहले मंदिर में विराजित रहने के बाद बाँकेबिहारीजी 1719 तक रंगमहल स्थित दूसरे मंदिर में विराजमान रहे। उसी वर्ष करौली की रानी के प्रेमाग्रह पर उनके साथ चले गए ठाकुरजी सन 1721 तक करौली स्थित तीसरे मंदिर में एवं 1769 तक भरतपुर में बने चौथे मंदिर में दर्शन प्रदान करते रहे। वर्ष 1769 में 11 अप्रैल को अमरशहीद पूज्य गोस्वामी श्रीरूपानंदजी महाराज ठाकुरजी को वापस वृंदावन लेकर आए। उस समय निधिवन में पाँचवीं बार मंदिर बनाया गया, जिसमें भगवान सन 1787 तक विराजित रहे।",
    "इसके बाद सन 1787 ईसवी में बिहारीजी को लेकर सेवायतगण पुराने शहर के पास दुष्यंतपुर (दुसायत) में आ गए तथा दान में मिली भूमि पर छठी बार एक छोटा सा मंदिर बनाकर उसके आसपास रहने लगे, इसी क्षेत्र को अब बिहारीपुरा कहा जाता है। वर्ष 1864 ई. में बिहारीजी के मौजूदा सातवें मंदिर का निर्माण हुआ। मिट्टी के टीलेनुमा भूखंड पर बने इस मंदिर में भगवान बीते {years:1864} साल से विराजमान हैं।",
  ],
  english: [
    "Shri Banke Bihari Ji Maharaj appeared in 1543. In the {years} years since, he has given darshan from seven different temples, built in different places, from a kunj bhavan to the haveli-style mandir of today.",
    "For the first sixty-four years after his appearance, until 1607, Banke Bihari Ji stayed in his first temple, a kunj bhavan, a bower of creepers. Until 1719 he sat in a second temple at Rang Mahal. That year, at the loving request of the queen of Karauli, Thakur Ji went with her, and gave darshan from a third temple at Karauli until 1721, and from a fourth at Bharatpur until 1769. On 11 April 1769, Amar Shaheed Pujya Goswami Shri Rupanand Ji Maharaj brought Thakur Ji back to Vrindavan. A fifth temple was then built in Nidhivan, where he stayed until 1787.",
    "In 1787 the sewayats brought Bihari Ji to Dushyantpur (Dusayat), near the old town. On land given in charity they built a sixth, small temple and made their homes around it; this area is now called Biharipura. Bihari Ji's present, seventh temple was built in 1864. He has sat in this temple, raised on a mound of earth, for the last {years:1864} years.",
  ],
};

export type TempleStop = {
  /** Years he sat there; `to: null` means to this day. */
  from: number;
  to: number | null;
  hindi: string;
  place: string;
  note: string;
};

/** The seven temples, drawn from his text, in order. */
export const TEMPLES: readonly TempleStop[] = [
  {
    from: 1543,
    to: 1607,
    hindi: "कुँजभवन - लतामंडप",
    place: "Kunj bhavan",
    note: "A bower of creepers, his first temple, for 64 years after he appeared.",
  },
  {
    from: 1607,
    to: 1719,
    hindi: "रंगमहल",
    place: "Rang Mahal",
    note: "His second temple.",
  },
  {
    from: 1719,
    to: 1721,
    hindi: "करौली",
    place: "Karauli",
    note: "He went with the queen of Karauli at her loving request.",
  },
  {
    from: 1721,
    to: 1769,
    hindi: "भरतपुर",
    place: "Bharatpur",
    note: "His fourth temple.",
  },
  {
    from: 1769,
    to: 1787,
    hindi: "निधिवन",
    place: "Nidhivan, Vrindavan",
    note: "Brought back to Vrindavan on 11 April 1769 by Amar Shaheed Pujya Goswami Shri Rupanand Ji Maharaj.",
  },
  {
    from: 1787,
    to: 1864,
    hindi: "दुष्यंतपुर (दुसायत), अब बिहारीपुरा",
    place: "Dushyantpur (Dusayat), now Biharipura",
    note: "A small temple on land given in charity; the sewayats settled around it.",
  },
  {
    from: 1864,
    to: null,
    hindi: "वर्तमान मंदिर",
    place: "The present temple",
    note: "Built in the haveli style on a mound of earth.",
  },
];

export const EIGHTH_TEMPLE: Chapter = {
  id: "eighth-temple",
  hindi: "आठवाँ मंदिर",
  title: "The need for an eighth temple",
  text: "मौजूदा दौर में निरंतर बढ़ती भक्त संख्या को देखते हुए भगवान श्रीबाँकेबिहारीजी महाराज के सुगम दर्शनों हेतु धामक्षेत्र में ही किसी खुली जगह पर आठवें विशालतम भव्य दिव्य नव्य मंदिर निर्माण की आवश्यकता महसूस हो रही है।",
  english:
    "Today, with the number of devotees growing all the time, there is a felt need for an eighth temple, the largest and grandest yet, new and divine, on open ground within the dham itself, so that everyone can have darshan of Shri Banke Bihari Ji Maharaj with ease.",
};

export type DarshanSession = {
  hindi: string;
  label: string;
  /** As he wrote it. */
  timeHi: string;
  time: string;
};

export type DarshanSeason = {
  id: string;
  hindi: string;
  title: string;
  /** When the season's timings apply, by the Hindu calendar. */
  periodHi: string;
  period: string;
  sessions: readonly DarshanSession[];
};

/** Daily darshan timings, as given by the founder. */
export const DARSHAN_SEASONS: readonly DarshanSeason[] = [
  {
    id: "winter",
    hindi: "शीतकालीन",
    title: "Winter",
    periodHi: "दीपावली बाद दौज से होली बाद एकम तक",
    period: "From Dooj after Deepawali to Ekam after Holi",
    sessions: [
      { hindi: "प्रातःकाल", label: "Morning", timeHi: "8:30 से 1:30 बजे तक", time: "8:30 am – 1:30 pm" },
      { hindi: "संध्याकाल", label: "Evening", timeHi: "4:30 से 9:30 बजे तक", time: "4:30 pm – 9:30 pm" },
    ],
  },
  {
    id: "summer",
    hindi: "ग्रीष्मकालीन",
    title: "Summer",
    periodHi: "होली बाद दौज से दीपावली बाद एकम तक",
    period: "From Dooj after Holi to Ekam after Deepawali",
    sessions: [
      { hindi: "प्रातःकाल", label: "Morning", timeHi: "7:30 से 12:30 बजे तक", time: "7:30 am – 12:30 pm" },
      { hindi: "संध्याकाल", label: "Evening", timeHi: "5:30 से 10:30 बजे तक", time: "5:30 pm – 10:30 pm" },
    ],
  },
];
