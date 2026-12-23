import type { Metadata } from "next";
import Link from "next/link";
import { ChapterSection, withYears } from "@/components/chapter-section";
import { WhatsappIcon } from "@/components/icons";
import { Flourish, Jaali, Toran } from "@/components/ornaments";
import { PageHeader } from "@/components/page-header";
import { YearsSince } from "@/components/year";
import {
  APPEARANCE_YEAR,
  DARSHAN_SEASONS,
  EIGHTH_TEMPLE,
  HEADLINE,
  SALUTATION,
  SEVEN_TEMPLES,
  TEMPLES,
  type DarshanSeason,
  type TempleStop,
} from "@/content/temple";
import { NAV_ITEMS } from "@/lib/nav";
import { PAGE_BANNERS, whatsappChatUrl } from "@/lib/site";

const item = NAV_ITEMS.find((i) => i.href === "/temple")!;

export const metadata: Metadata = {
  title: item.title,
  description:
    "The seven temples Shri Banke Bihari Ji has sat in since 1543, from a bower of creepers to today's haveli-style mandir, and the daily darshan timings, in the founder's words.",
};

export default function TemplePage() {
  return (
    <>
      <PageHeader
        image={PAGE_BANNERS["/temple"]}
        hindi={item.hindi}
        title={item.title}
        intro={
          <>
            <p lang="hi" className="text-xl leading-relaxed text-cream-50">
              {withYears(HEADLINE.hindi, APPEARANCE_YEAR)}
            </p>
            <p className="mt-3">{withYears(HEADLINE.english, APPEARANCE_YEAR)}</p>
          </>
        }
      />
      <SevenTemples />
      <EighthTemple />
      <DarshanTimings />
      <PlanVisit />
    </>
  );
}

function SevenTemples() {
  return (
    <ChapterSection chapter={SEVEN_TEMPLES} tone="cream" opening={SALUTATION} yearsFrom={APPEARANCE_YEAR}>
      <h3 className="mt-14 text-2xl">The seven temples at a glance</h3>
      <ol className="relative mt-8 space-y-6 border-l-2 border-marigold-300 pl-8">
        {TEMPLES.map((t, i) => (
          <TempleRow key={t.from} stop={t} index={i + 1} />
        ))}
      </ol>
    </ChapterSection>
  );
}

function TempleRow({ stop, index }: { stop: TempleStop; index: number }) {
  const current = stop.to === null;
  return (
    <li className="relative">
      <span
        aria-hidden
        className={`absolute top-1 -left-[2.95rem] flex size-9 items-center justify-center rounded-full font-display text-sm font-semibold ring-4 ring-cream-50 ${
          current ? "bg-marigold-400 text-ink-900" : "bg-forest-700 text-cream-50"
        }`}
      >
        {index}
      </span>
      <div
        className={`rounded-card border p-5 shadow-soft ${
          current ? "border-marigold-300 bg-marigold-50" : "border-border bg-cream-50"
        }`}
      >
        <p className="font-display text-sm font-semibold tracking-wide text-marigold-700">
          {stop.from} – {stop.to ?? "today"}
          <span className="font-sans font-normal text-ink-300">
            {" "}
            · {stop.to === null ? <YearsSince from={stop.from} /> : stop.to - stop.from} years
          </span>
        </p>
        <p lang="hi" className="devanagari mt-2 text-xl text-saffron-600">
          {stop.hindi}
        </p>
        <p className="font-display text-lg font-semibold text-forest-800">{stop.place}</p>
        <p className="mt-1 text-[0.95rem] text-ink-500">{stop.note}</p>
      </div>
    </li>
  );
}

/** The founder's call for a larger temple, with the seven before it as a row of steps. */
function EighthTemple() {
  return (
    <ChapterSection chapter={EIGHTH_TEMPLE} tone="paper">
      <ol aria-label="Eight temples" className="mt-10 flex flex-wrap items-center gap-2">
        {TEMPLES.map((t, i) => (
          <li
            key={t.from}
            title={`${t.place}, from ${t.from}`}
            className="flex size-10 items-center justify-center rounded-full bg-forest-700 font-display text-sm font-semibold text-cream-50"
          >
            {i + 1}
          </li>
        ))}
        <li
          title="The eighth temple, yet to be built"
          className="flex h-10 items-center justify-center gap-2 rounded-full border-2 border-dashed border-marigold-500 bg-cream-50 px-4 font-display text-sm font-semibold text-marigold-700"
        >
          8 <span className="devanagari font-normal">आठवाँ मंदिर</span>
        </li>
      </ol>
    </ChapterSection>
  );
}

/** Daily darshan timings by season, as the founder gave them. */
function DarshanTimings() {
  return (
    <section id="timings" className="relative isolate scroll-mt-24 overflow-hidden bg-forest-900 text-cream-50">
      <Jaali className="-z-10 text-marigold-300/[0.06]" />
      <div className="reveal mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <p className="devanagari text-2xl text-marigold-300 sm:text-3xl">दैनिक दर्शन समय</p>
        <h2 className="mt-2 text-3xl text-cream-50 sm:text-4xl">Daily darshan timings</h2>
        <Flourish tone="dark" className="mt-6" />
        <p className="mt-6 max-w-2xl text-lg text-cream-200">
          The mandir keeps two sets of timings in the year, changing on the day
          after Holi and the day after Deepawali.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {DARSHAN_SEASONS.map((season) => (
            <SeasonCard key={season.id} season={season} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SeasonCard({ season }: { season: DarshanSeason }) {
  return (
    <article className="rounded-card bg-cream-50 p-6 text-ink-700 shadow-lift ring-1 ring-marigold-300/40 sm:p-8">
      <p className="devanagari text-3xl text-saffron-600">{season.hindi}</p>
      <h3 className="mt-1 text-2xl">{season.title}</h3>
      <p lang="hi" className="mt-3 text-[0.95rem] text-earth-600">
        {season.periodHi}
      </p>
      <p className="text-sm text-ink-500">{season.period}</p>

      <dl className="mt-6 divide-y divide-cream-300 border-y border-cream-300">
        {season.sessions.map((s) => (
          <div key={s.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
            <dt>
              <span className="devanagari text-lg text-saffron-600">{s.hindi}</span>
              <span className="ml-2 text-sm font-medium tracking-wide text-ink-300 uppercase">{s.label}</span>
            </dt>
            <dd className="ml-auto text-right">
              <span className="block font-display text-2xl font-semibold whitespace-nowrap text-forest-800">
                {s.time}
              </span>
              <span lang="hi" className="block text-sm text-ink-500">
                {s.timeHi}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

const VISIT_MESSAGE =
  "Radhe Radhe 🙏 I am planning to come to Vrindavan for Shri Banke Bihari Ji's darshan. Please guide me.";

/** Closing band: offer a sewa, or ask the trust for help with the visit. */
function PlanVisit() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal relative isolate overflow-hidden rounded-card bg-forest-800 px-6 pt-16 pb-12 text-cream-50 shadow-lift sm:px-12 lg:px-16 lg:pt-20 lg:pb-16">
        <Toran className="absolute top-0 right-0 left-0" />
        <Jaali className="-z-10 text-marigold-300/[0.07]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="devanagari text-2xl text-marigold-300">दर्शन को पधारें</p>
            <h2 className="mt-2 text-3xl text-cream-50 sm:text-4xl">Coming for darshan?</h2>
            <p className="mt-5 max-w-xl text-lg text-cream-200">
              Message the trust before you travel, especially near festivals,
              when timings and crowds change. Or offer a sewa to Thakur Ji in
              your name on the day of your visit.
            </p>
          </div>
          <div className="grid max-w-sm gap-3 sm:grid-cols-2 lg:ml-auto lg:w-full">
            <Link
              href="/sewa"
              className="inline-flex items-center justify-center rounded-full bg-marigold-400 px-6 py-4 text-lg font-semibold text-ink-900 shadow-lift transition hover:bg-marigold-300"
            >
              Offer Sewa
            </Link>
            <a
              href={whatsappChatUrl(VISIT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream-50 px-6 py-4 text-lg font-semibold text-forest-800 shadow-lift transition hover:bg-cream-200"
            >
              <WhatsappIcon className="size-5 shrink-0" />
              Ask us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
