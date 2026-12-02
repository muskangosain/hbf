import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { YearsSince } from "@/components/year";
import {
  FOUNDED_YEAR,
  FOUNDER,
  FOUNDING,
  JOIN,
  REGISTERED_NAME,
  SALUTATION,
  SERVED,
  YEARS_OF_SEWA,
  type Chapter,
} from "@/content/history";
import { DONATE, NAV_ITEMS } from "@/lib/nav";
import { SITE } from "@/lib/site";

const item = NAV_ITEMS.find((i) => i.href === "/history")!;

export const metadata: Metadata = {
  title: item.title,
  description: `How ${SITE.name} was founded in Vrindavan in ${FOUNDED_YEAR} by ${FOUNDER.name}, and the sewa that has filled the years since.`,
};

export default function HistoryPage() {
  return (
    <>
      <PageHeader
        hindi={item.hindi}
        title={item.title}
        intro="The story of the trust in the founder's own words: how it began in Vrindavan, and the sewa that has filled the years since."
      />
      <Founding />
      <YearsOfSewa />
      <Invitation />
    </>
  );
}

function Founding() {
  return (
    <ChapterSection chapter={FOUNDING} tone="cream" opening={SALUTATION}>
      <dl className="mt-12 grid gap-4 sm:grid-cols-3">
        <Fact hindi="स्थापना वर्ष" label="Founded">
          <span className="font-display text-3xl font-semibold text-forest-800">
            {FOUNDED_YEAR}
          </span>
          <span className="mt-1 block text-[0.95rem] text-ink-500">{SITE.address}</span>
        </Fact>
        <Fact hindi="संस्थापक" label="Founder">
          <span className="font-display text-xl font-semibold text-forest-800">
            {FOUNDER.name}
          </span>
          <span className="mt-1 block text-[0.95rem] text-ink-500">{FOUNDER.roles}</span>
        </Fact>
        <Fact hindi="पंजीकृत नाम" label="Registered as">
          <span lang="hi" className="text-xl font-medium text-forest-800">
            {REGISTERED_NAME.hindi}
          </span>
          <span className="mt-1 block text-[0.95rem] text-ink-500">{REGISTERED_NAME.name}</span>
        </Fact>
      </dl>
    </ChapterSection>
  );
}

function YearsOfSewa() {
  return (
    <ChapterSection chapter={YEARS_OF_SEWA} tone="paper">
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-card border border-border bg-cream-50 p-6 shadow-soft sm:p-8">
        <p className="font-display text-6xl leading-none font-semibold text-forest-800 sm:text-7xl">
          <YearsSince from={FOUNDED_YEAR} />
        </p>
        <div>
          <p className="devanagari text-xl text-saffron-600">{FOUNDED_YEAR} से निरंतर सेवा</p>
          <p className="text-lg text-ink-500">years of sewa, and counting.</p>
        </div>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {SERVED.map((who) => (
          <li key={who.title} className="rounded-card border border-border bg-cream-50 p-6 shadow-soft">
            <p className="devanagari text-lg text-saffron-600">{who.hindi}</p>
            <h3 className="mt-1 text-xl">{who.title}</h3>
            <p className="mt-3 text-[0.95rem] text-ink-500">{who.text}</p>
          </li>
        ))}
      </ul>
      <Link
        href="/sewa"
        className="mt-8 inline-flex items-center gap-2 font-semibold text-forest-800 underline decoration-marigold-400 decoration-2 underline-offset-4 transition hover:text-forest-600"
      >
        See the sewa offered today
        <span aria-hidden>→</span>
      </Link>
    </ChapterSection>
  );
}

function Invitation() {
  return (
    <section id={JOIN.id} className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-card bg-forest-800 px-6 py-12 text-cream-50 shadow-lift sm:px-12 lg:px-16 lg:py-16">
        <span
          aria-hidden
          className="devanagari absolute -right-4 -bottom-14 hidden text-[12rem] leading-none text-forest-700/40 select-none lg:block"
        >
          परिवार
        </span>
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="devanagari text-2xl text-marigold-300">{JOIN.hindi}</p>
            <h2 className="mt-2 text-3xl text-cream-50 sm:text-4xl">{JOIN.title}</h2>
            <p
              lang="hi"
              className="mt-6 text-xl leading-relaxed text-cream-50 sm:text-2xl sm:leading-relaxed"
            >
              {JOIN.text}
            </p>
            <p lang="en" className="mt-5 max-w-xl text-lg text-cream-200">
              {JOIN.english}
            </p>
          </div>
          <div className="grid max-w-sm grid-cols-2 gap-3 lg:ml-auto lg:w-full">
            <Link
              href="/sewa"
              className="inline-flex items-center justify-center rounded-full bg-marigold-400 px-7 py-4 text-lg font-semibold text-ink-900 shadow-lift transition hover:bg-marigold-300"
            >
              Offer Sewa
            </Link>
            <Link
              href={DONATE.href}
              className="inline-flex items-center justify-center rounded-full bg-cream-50 px-7 py-4 text-lg font-semibold text-forest-800 shadow-lift transition hover:bg-cream-200"
            >
              {DONATE.label} · {DONATE.hindi}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ hindi, label, children }: { hindi: string; label: string; children: ReactNode }) {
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

/** Replaces `{years}` in the founder's text with the years since founding. */
function withYears(text: string) {
  return text
    .split("{years}")
    .flatMap((part, i) => (i === 0 ? [part] : [<YearsSince key={i} from={FOUNDED_YEAR} />, part]));
}

/** A chapter of the founder's text with its English rendering alongside. */
function ChapterSection({
  chapter,
  tone,
  opening,
  children,
}: {
  chapter: Chapter;
  tone: "cream" | "paper";
  /** Salutation line shown above the founder's words. */
  opening?: string;
  children?: ReactNode;
}) {
  return (
    <section
      id={chapter.id}
      className={`scroll-mt-24 border-t border-cream-300 ${tone === "cream" ? "bg-cream-50/60" : ""}`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="devanagari text-2xl text-saffron-600 sm:text-3xl">{chapter.hindi}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">{chapter.title}</h2>
            <span aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-marigold-400" />
          </div>

          <div>
            {opening && (
              <p lang="hi" className="devanagari mb-5 text-xl text-earth-500">
                {opening}
              </p>
            )}
            <p
              lang="hi"
              className="border-l-4 border-marigold-400 pl-5 text-xl leading-relaxed text-forest-900 sm:pl-6 sm:text-2xl sm:leading-relaxed"
            >
              {withYears(chapter.text)}
            </p>
            <p lang="en" className="mt-8 max-w-2xl text-lg text-ink-500">
              {withYears(chapter.english)}
            </p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
