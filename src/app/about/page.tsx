import type { Metadata } from "next";
import Link from "next/link";
import { ChapterSection, Fact } from "@/components/chapter-section";
import { PageHeader } from "@/components/page-header";
import { YearsSince } from "@/components/year";
import {
  APPEARANCE,
  APPEARANCE_YEAR,
  BIHARI_JI,
  BIHARI_JI_CHAPTERS,
  EVERY_FORM,
  FORMS,
  PRAGATYOTSAV,
  UTSAV_DAY,
} from "@/content/about";
import { NAV_ITEMS } from "@/lib/nav";

const item = NAV_ITEMS.find((i) => i.href === "/about")!;

export const metadata: Metadata = {
  title: item.title,
  description:
    "Who Shri Banke Bihari Ji Maharaj is, in the founder's words: his appearance in Nidhivan in 1543 through Swami Haridas Ji, how his appearance day is celebrated, and the forms in which devotees find him.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        hindi={item.hindi}
        title={item.title}
        intro="The trust takes its name from Shri Haridas Bihari: Swami Shri Haridas Ji Maharaj, and his beloved Shri Banke Bihari Ji Maharaj, who appeared through his worship in Nidhivan. Here, in the founder's words, is who they are."
      />
      <BihariJiIntro />
      <Appearance />
      <Pragatyotsav />
      <EveryForm />
    </>
  );
}

function EveryForm() {
  return (
    <ChapterSection chapter={EVERY_FORM} tone="cream">
      <ul className="mt-12 flex flex-wrap gap-3">
        {FORMS.map((form) => (
          <li
            key={form.title}
            className="inline-flex items-baseline gap-2.5 rounded-full border border-cream-300 bg-cream-50 px-5 py-2.5 shadow-soft"
          >
            <span className="devanagari text-xl text-saffron-600">{form.hindi}</span>
            <span className="font-medium text-forest-800">{form.title}</span>
          </li>
        ))}
      </ul>
      <Link
        href="/stories"
        className="mt-8 inline-flex items-center gap-2 font-semibold text-forest-800 underline decoration-marigold-400 decoration-2 underline-offset-4 transition hover:text-forest-600"
      >
        Read his leelas, each with its source
        <span aria-hidden>→</span>
      </Link>
    </ChapterSection>
  );
}

function Pragatyotsav() {
  return (
    <ChapterSection chapter={PRAGATYOTSAV} tone="paper">
      <ol className="mt-12 grid gap-4 sm:grid-cols-3">
        {UTSAV_DAY.map((part, i) => (
          <li
            key={part.title}
            className="grid grid-rows-subgrid row-span-4 gap-y-0 rounded-card border border-border bg-cream-50 p-6 shadow-soft"
          >
            <span className="font-display text-sm font-semibold tracking-[0.2em] text-marigold-600">
              0{i + 1}
            </span>
            <p className="devanagari mt-3 text-lg text-saffron-600">{part.hindi}</p>
            <h3 className="mt-1 text-xl">{part.title}</h3>
            <p className="mt-3 text-[0.95rem] text-ink-500">{part.text}</p>
          </li>
        ))}
      </ol>
      <Link
        href="/festivals"
        className="mt-8 inline-flex items-center gap-2 font-semibold text-forest-800 underline decoration-marigold-400 decoration-2 underline-offset-4 transition hover:text-forest-600"
      >
        See this year&apos;s festival dates
        <span aria-hidden>→</span>
      </Link>
    </ChapterSection>
  );
}

function Appearance() {
  return (
    <ChapterSection chapter={APPEARANCE} tone="cream" yearsFrom={APPEARANCE_YEAR}>
      <dl className="mt-12 grid gap-4 sm:grid-cols-2">
        <Fact hindi="प्रागट्य वर्ष" label="Appeared in">
          <span className="font-display text-3xl font-semibold text-forest-800">
            {APPEARANCE_YEAR}
          </span>
          <span className="mt-1 block text-[0.95rem] text-ink-500">
            <YearsSince from={APPEARANCE_YEAR} /> years ago
          </span>
        </Fact>
        <Fact hindi="तिथि" label="Tithi">
          <span lang="hi" className="text-xl font-medium text-forest-800">
            बिहार पंचमी
          </span>
          <span className="mt-1 block text-[0.95rem] text-ink-500">
            Margashirsha Shukla Panchami
          </span>
        </Fact>
        <Fact hindi="स्थान" label="Place">
          <span lang="hi" className="text-xl font-medium text-forest-800">
            निधिवन
          </span>
          <span className="mt-1 block text-[0.95rem] text-ink-500">Nidhivan, Vrindavan</span>
        </Fact>
        <Fact hindi="उपासना" label="Through the worship of">
          <span lang="hi" className="text-xl font-medium text-forest-800">
            श्रीस्वामीहरिदासजी महाराज
          </span>
          <span className="mt-1 block text-[0.95rem] text-ink-500">
            Sangeet Samrat Swami Shri Haridas Ji Maharaj
          </span>
        </Fact>
      </dl>
    </ChapterSection>
  );
}

function BihariJiIntro() {
  return (
    <section
      id="bihari-ji"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <p className="devanagari text-2xl text-saffron-600 sm:text-3xl">{BIHARI_JI.hindi}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">{BIHARI_JI.name}</h2>
          <span aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-marigold-400" />
          <p className="mt-6 max-w-md text-lg text-ink-500">{BIHARI_JI.intro}</p>
        </div>

        <nav aria-label="Chapters on Bihari Ji" className="lg:self-center">
          <p className="text-sm font-semibold tracking-wide text-ink-300 uppercase">
            On this page
          </p>
          <ol className="mt-3 divide-y divide-cream-300 rounded-card border border-border bg-cream-50 shadow-soft">
            {BIHARI_JI_CHAPTERS.map((chapter, i) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  className="flex items-center gap-4 px-5 py-4 transition hover:bg-cream-100 sm:gap-6 sm:px-6"
                >
                  <span className="font-display text-sm font-semibold tracking-[0.2em] text-marigold-600">
                    0{i + 1}
                  </span>
                  <span className="flex-1">
                    <span className="devanagari block text-lg text-saffron-600">
                      {chapter.hindi}
                    </span>
                    <span className="block font-display text-xl font-semibold text-forest-800">
                      {chapter.title}
                    </span>
                  </span>
                  <span aria-hidden className="text-forest-800">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
