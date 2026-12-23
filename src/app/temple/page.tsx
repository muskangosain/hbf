import type { Metadata } from "next";
import { ChapterSection, withYears } from "@/components/chapter-section";
import { PageHeader } from "@/components/page-header";
import { YearsSince } from "@/components/year";
import {
  APPEARANCE_YEAR,
  EIGHTH_TEMPLE,
  HEADLINE,
  SALUTATION,
  SEVEN_TEMPLES,
  TEMPLES,
  type TempleStop,
} from "@/content/temple";
import { NAV_ITEMS } from "@/lib/nav";
import { PAGE_BANNERS } from "@/lib/site";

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
