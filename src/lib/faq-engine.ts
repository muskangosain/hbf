import type { Faq } from "@/content/faq";

/**
 * Zero-cost question matcher for the Trending Queries bot.
 *
 * Pure function, no network. To upgrade to a real model later, keep the
 * `answer()` signature and have it call a server route instead; the bot UI
 * does not care where the answer comes from.
 *
 * Matching: query and keywords go through the same normalisation
 * (lower-case, Devanagari nukta/chandrabindu folding, Hinglish synonyms,
 * light suffix stemming). A keyword shared by several entries is worth less
 * than one unique to a single entry, and each query word counts only once
 * per entry, against its best keyword.
 *
 * A reply needs at least one topical word. Everyday words ("today", "price",
 * "best", "book"…) add to a real question's score but cannot make a match on
 * their own, so off-topic questions get no answer instead of a wrong one.
 */

const STOP_WORDS = new Set([
  // English
  "the", "is", "a", "an", "of", "to", "in", "for", "what", "how", "can", "i",
  "do", "does", "are", "and", "at", "on", "me", "my", "we", "you", "your",
  "it", "be", "with", "about", "there", "any", "please", "pls", "tell", "us",
  "will", "would", "could", "should", "want", "need", "like", "get", "know",
  "if", "or", "so", "this", "that", "by", "from", "have", "has", "am", "was", "were",
  "which", "why", "much", "many", "when",
  // Hinglish
  "ka", "ki", "ke", "hai", "hain", "kya", "mein", "se", "ko", "ho", "hota",
  "hoti", "hote", "karein", "kare", "karna", "karu", "karun", "mujhe", "hum",
  "aap", "bataye", "batao", "bataiye", "koi", "ji", "shri", "sri", "bhi",
  "toh", "ya", "aur", "par", "kaise", "liye", "chahiye",
  // Devanagari
  "का", "की", "के", "है", "हैं", "क्या", "में", "से", "को", "हो", "होता", "होती",
  "होते", "करें", "करे", "करना", "मुझे", "हम", "आप", "बताएं", "बताओ", "बताइए",
  "कोई", "जी", "श्री", "भी", "तो", "या", "और", "पर", "मैं", "सकता", "सकती",
  "हूँ", "हूं", "कृपया", "लिए", "एक", "कैसे", "चाहिए", "थे", "था", "थी", "कब",
]);

/**
 * Words that appear in keywords but are too common to identify a question by
 * themselves: "cricket score today" must not get the darshan-timings answer.
 */
const GENERIC_WORDS = [
  "today", "now", "tomorrow", "best", "good", "price", "cost", "fee", "fees", "free",
  "book", "booking", "who", "time", "date", "day", "number", "near", "far",
  "phone", "mobile",
  "delhi", "agra", "online", "help", "information", "info", "details",
  "आज", "कल", "अभी", "कौन", "समय", "दिन", "तारीख", "कीमत", "दाम", "दिल्ली",
];

/** Spelling variants folded to one form before stemming. */
const SYNONYMS: Record<string, string> = {
  seva: "sewa",
  sevaa: "sewa",
  arti: "aarti",
  aarthi: "aarti",
  pooja: "puja",
  mandir: "temple",
  samay: "time",
  bheed: "crowd",
  bhid: "crowd",
  bheedh: "crowd",
  daan: "donate",
  dan: "donate",
  kab: "when",
  kahan: "where",
  kaha: "where",
  kahaan: "where",
  thakurji: "thakur",
  bihariji: "bihari",
  vrindaban: "vrindavan",
  brindavan: "vrindavan",
  brindaban: "vrindavan",
  mathura: "mathura",
  darshans: "darshan",
};

const SUFFIXES = ["ing", "ed", "es", "s", "e"] as const;

/** Words the stemmer must leave alone ("banke" would become "bank"). */
const NO_STEM = new Set(["banke"]);

/** Light stemmer for English and romanised Hindi. Applied twice so "timings" and "timing" meet. */
function stem(token: string): string {
  if (NO_STEM.has(token)) return token;
  let t = token;
  for (let pass = 0; pass < 2; pass++) {
    if (t.length <= 4 || !/^[a-z]+$/.test(t)) return t;
    for (const suffix of SUFFIXES) {
      if (t.endsWith(suffix) && t.length - suffix.length >= 3 && !(suffix === "s" && t.endsWith("ss"))) {
        t = t.slice(0, -suffix.length);
        break;
      }
    }
  }
  return t;
}

function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFC")
    .replace(/़/g, "") // nukta: फ़ → फ, ज़ → ज
    .replace(/ँ/g, "ं") // chandrabindu → anusvara
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ");
}

export function tokenize(text: string): string[] {
  return normalise(text)
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
    .map((t) => stem(SYNONYMS[t] ?? t))
    .filter((t) => t.length > 0 && !STOP_WORDS.has(t));
}

/** GENERIC_WORDS through the same normalisation as queries and keywords. */
let genericTokens: Set<string> | null = null;
function isGeneric(token: string) {
  genericTokens ??= new Set(GENERIC_WORDS.flatMap((w) => tokenize(w)));
  return genericTokens.has(token);
}

type Prepared = {
  faq: Faq;
  /** Single words from keywords, plus every word of each phrase keyword. */
  words: Set<string>;
  /** Normalised multi-word keywords, as space-joined token strings. */
  phrases: string[];
  /** Words from the entry's own question text, English and Hindi. */
  question: Set<string>;
};

const cache = new WeakMap<readonly Faq[], { items: Prepared[]; idf: Map<string, number> }>();

function prepare(faqs: readonly Faq[]) {
  const hit = cache.get(faqs);
  if (hit) return hit;

  const items: Prepared[] = faqs.map((faq) => {
    const words = new Set<string>();
    const phrases: string[] = [];
    for (const keyword of faq.keywords) {
      const tokens = tokenize(keyword);
      if (tokens.length === 0) continue;
      tokens.forEach((t) => words.add(t));
      if (tokens.length > 1) phrases.push(tokens.join(" "));
    }
    return { faq, words, phrases, question: new Set(tokenize(`${faq.q} ${faq.qHi}`)) };
  });

  // Inverse document frequency: a term listed by many entries is a weak signal.
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const term of [...item.words, ...item.phrases]) {
      counts.set(term, (counts.get(term) ?? 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  for (const [term, n] of counts) idf.set(term, 1 / Math.sqrt(n));

  const prepared = { items, idf };
  cache.set(faqs, prepared);
  return prepared;
}

/** Score of an entry for a query, and whether any topical (non-generic) word matched. */
function score(tokens: string[], item: Prepared, idf: Map<string, number>) {
  let total = 0;
  let topical = false;

  for (const token of tokens) {
    let best = 0;
    for (const word of item.words) {
      const weight = idf.get(word) ?? 1;
      if (word === token) {
        best = Math.max(best, 3 * weight);
      } else if (
        token.length >= 4 &&
        word.length >= 4 &&
        (word.startsWith(token) || token.startsWith(word))
      ) {
        best = Math.max(best, 1.5 * weight);
      }
    }
    // Only a keyword hit makes a question topical; the question-text bonus breaks ties.
    if (best > 0 && !isGeneric(token)) topical = true;
    if (item.question.has(token)) best += 1;
    total += best;
  }

  const joined = ` ${tokens.join(" ")} `;
  for (const phrase of item.phrases) {
    if (joined.includes(` ${phrase} `)) {
      total += 3 * (idf.get(phrase) ?? 1);
      // A whole keyword phrase ("best time", "phone number") is specific enough.
      topical = true;
    }
  }

  return { total, topical };
}

export type FaqMatch = { faq: Faq; score: number };

/** Every entry scored against a query, best first. Exposed for tests and tuning. */
export function rank(query: string, faqs: readonly Faq[]): FaqMatch[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const { items, idf } = prepare(faqs);
  return items
    .map((item) => ({ item, ...score(tokens, item, idf) }))
    .filter((m) => m.total > 0 && m.topical)
    .map((m) => ({ faq: m.item.faq, score: m.total }))
    .sort((a, b) => b.score - a.score);
}

/** Best-matching FAQ for a free-text query, or null when nothing is close enough. */
export function answer(query: string, faqs: readonly Faq[], threshold = 2.5): FaqMatch | null {
  const [best] = rank(query, faqs);
  return best && best.score >= threshold ? best : null;
}
