import Image from "next/image";
import { SITE, TAGLINE_BACKGROUND } from "@/lib/site";

/** Section 2: the foundation's tagline over a background image. */
export function TaglineBand() {
  return (
    <section className="relative isolate overflow-hidden border-y border-cream-300">
      {TAGLINE_BACKGROUND ? (
        <Image
          src={TAGLINE_BACKGROUND.src}
          alt={TAGLINE_BACKGROUND.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      ) : (
        <TaglinePlaceholder />
      )}

      <div
        aria-hidden
        className="absolute inset-0 bg-cream-100/70"
      />

      <div className="relative mx-auto w-full max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <span aria-hidden className="mx-auto block h-1 w-16 rounded-full bg-marigold-400" />
        <p className="devanagari mt-8 text-4xl leading-tight text-saffron-600 sm:text-5xl lg:text-6xl">
          {SITE.taglineHindi}
        </p>
        <p className="mt-5 font-display text-2xl font-medium text-forest-800 italic sm:text-3xl">
          {SITE.tagline}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-500">
          In the devotional tradition of Swami Shri Haridas Ji, the foundation
          serves Thakur Shri Banke Bihari Ji Maharaj and the people of Vrindavan
          through sewa, satsang and charitable work.
        </p>
      </div>
    </section>
  );
}

/** Shown until the real background PNG is provided. */
function TaglinePlaceholder() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-cream-200 bg-[radial-gradient(45%_70%_at_20%_30%,theme(--color-marigold-200)_0%,transparent_60%),radial-gradient(40%_60%_at_85%_75%,theme(--color-forest-100)_0%,transparent_60%),radial-gradient(30%_40%_at_60%_10%,theme(--color-lotus-100)_0%,transparent_60%)]"
    >
      <span className="absolute top-4 right-4 rounded-full border border-earth-300 bg-cream-50/80 px-3 py-1 text-xs font-medium tracking-wide text-earth-600 sm:right-6 lg:right-8">
        Background PNG placeholder
      </span>
    </div>
  );
}
