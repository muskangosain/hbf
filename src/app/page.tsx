import Link from "next/link";
import { DONATE, NAV_ITEMS } from "@/lib/nav";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero placeholder. The real hero section replaces this. */}
      <section className="relative overflow-hidden border-b border-cream-300">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_20%,theme(--color-marigold-100)_0%,transparent_60%),radial-gradient(50%_70%_at_10%_90%,theme(--color-forest-100)_0%,transparent_60%)]"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <p className="devanagari text-2xl leading-relaxed text-saffron-600 sm:text-3xl">
            {SITE.shloka[0]}
            <br />
            {SITE.shloka[1]}
          </p>
          <h1 className="mt-6 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">{SITE.name}</h1>
          <p className="mt-6 max-w-xl text-xl text-ink-500">{SITE.tagline}.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={DONATE.href}
              className="rounded-full bg-marigold-400 px-7 py-3.5 text-base font-semibold text-ink-900 shadow-soft transition hover:bg-marigold-500"
            >
              {DONATE.label} · {DONATE.hindi}
            </Link>
            <Link
              href="/sewa"
              className="rounded-full border-2 border-forest-700 px-7 py-3.5 text-base font-semibold text-forest-700 transition hover:bg-forest-50"
            >
              Offer Sewa
            </Link>
          </div>
        </div>
      </section>

      {/* Section index. Each card links to a page that will be built in turn. */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl">Explore</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {NAV_ITEMS.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-card border border-border bg-cream-50 p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-sm font-semibold tracking-widest text-marigold-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="devanagari text-lg text-earth-500">{item.hindi}</span>
              </div>
              <h3 className="mt-3 text-xl transition group-hover:text-forest-600">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-500">{item.blurb}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
