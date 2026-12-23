import type { ReactNode } from "react";
import { Flourish, Jaali } from "@/components/ornaments";
import { YearsSince } from "@/components/year";
import type { Chapter } from "@/content/chapter";

/**
 * Replaces `{years}` in the founder's text with the years since `from`, and
 * `{years:1864}` with the years since that year, so the counts stay true.
 */
export function withYears(text: string, from?: number): ReactNode {
  const parts = text.split(/\{years(?::(\d{4}))?\}/);
  if (parts.length === 1) return text;
  // split() with a capture group interleaves: text, year?, text, year?, text…
  const out: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 2) {
    out.push(parts[i]);
    if (i + 1 < parts.length) {
      const since = parts[i + 1] ? Number(parts[i + 1]) : from;
      out.push(since === undefined ? "{years}" : <YearsSince key={i} from={since} />);
    }
  }
  return out;
}

function paragraphs(text: Chapter["text"]) {
  return typeof text === "string" ? [text] : text;
}

/** A chapter of the founder's text with its English rendering alongside. */
export function ChapterSection({
  chapter,
  tone,
  opening,
  yearsFrom,
  children,
}: {
  chapter: Chapter;
  tone: "cream" | "paper";
  /** Salutation line shown above the founder's words. */
  opening?: string;
  /** Year that `{years}` in the text counts from. */
  yearsFrom?: number;
  children?: ReactNode;
}) {
  return (
    <section
      id={chapter.id}
      className={`relative isolate scroll-mt-24 overflow-clip border-t ${
        tone === "cream" ? "border-cream-300 bg-cream-50/60" : "border-marigold-200 bg-marigold-50"
      }`}
    >
      {tone === "paper" && <Jaali className="-z-10 text-marigold-400/[0.13]" />}
      <div className="reveal mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="devanagari text-2xl text-saffron-600 sm:text-3xl">{chapter.hindi}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">{chapter.title}</h2>
            <Flourish className="mt-6" />
          </div>

          <div>
            {opening && (
              <p lang="hi" className="devanagari mb-5 text-xl text-earth-500">
                {opening}
              </p>
            )}
            <div
              lang="hi"
              className="space-y-5 border-l-4 border-marigold-400 pl-5 text-xl leading-relaxed text-forest-900 sm:pl-6 sm:text-2xl sm:leading-relaxed"
            >
              {paragraphs(chapter.text).map((p, i) => (
                <p key={i}>{withYears(p, yearsFrom)}</p>
              ))}
            </div>
            <div lang="en" className="mt-8 max-w-2xl space-y-4 text-lg text-ink-500">
              {paragraphs(chapter.english).map((p, i) => (
                <p key={i}>{withYears(p, yearsFrom)}</p>
              ))}
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/** A labelled fact card shown beneath a chapter. */
export function Fact({ hindi, label, children }: { hindi: string; label: string; children: ReactNode }) {
  return (
    <div className="rounded-card border border-border bg-cream-50 p-6 shadow-soft">
      <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="devanagari text-lg text-saffron-600">{hindi}</span>
        <span className="text-sm font-medium tracking-wide text-earth-500">{label}</span>
      </dt>
      <dd className="mt-3">{children}</dd>
    </div>
  );
}
