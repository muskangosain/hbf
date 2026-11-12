import type { Faq } from "@/content/faq";

/**
 * Zero-cost question matcher for the Trending Queries bot.
 *
 * Pure function, no network. To upgrade to a real model later, keep the
 * `answer()` signature and have it call a server route instead; the bot UI
 * does not care where the answer comes from.
 */

const STOP_WORDS = new Set([
  "the", "is", "a", "an", "of", "to", "in", "for", "what", "how", "can", "i",
  "do", "does", "are", "and", "at", "on", "me", "my", "we", "you", "your",
  "it", "be", "with", "about", "there", "any", "please", "pls", "tell",
  "ka", "ki", "ke", "hai", "hain", "kya", "mein", "me", "se", "ko", "ho",
  "ji", "shri", "sri",
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function scoreFaq(tokens: string[], faq: Faq): number {
  const questionTokens = new Set(tokenize(faq.q + " " + faq.qHi));
  let score = 0;

  for (const token of tokens) {
    for (const keyword of faq.keywords) {
      if (keyword === token) {
        score += 3;
      } else if (keyword.includes(" ") && keyword.split(" ").includes(token)) {
        score += 1.5;
      } else if (keyword.startsWith(token) || token.startsWith(keyword)) {
        score += 1;
      }
    }
    if (questionTokens.has(token)) score += 1;
  }

  // Whole-phrase bonus for multi-word keywords found in the raw query.
  const raw = tokens.join(" ");
  for (const keyword of faq.keywords) {
    if (keyword.includes(" ") && raw.includes(keyword)) score += 2;
  }

  return score;
}

export type FaqMatch = { faq: Faq; score: number };

/** Best-matching FAQ for a free-text query, or null when nothing is close enough. */
export function answer(query: string, faqs: readonly Faq[], threshold = 3): FaqMatch | null {
  const tokens = tokenize(query);
  if (tokens.length === 0) return null;

  let best: FaqMatch | null = null;
  for (const faq of faqs) {
    const score = scoreFaq(tokens, faq);
    if (score > (best?.score ?? 0)) best = { faq, score };
  }

  return best && best.score >= threshold ? best : null;
}
