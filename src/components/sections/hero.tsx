import Image from "next/image";
import Link from "next/link";
import { FallingPetals, Flourish, Toran } from "@/components/ornaments";
import { LotusMark } from "@/components/site-header";
import { DONATE } from "@/lib/nav";
import { HERO_IMAGE, SITE } from "@/lib/site";

/** Section 1: full-bleed hero banner with an image slot and the trust's name. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-900 text-cream-50">
      {HERO_IMAGE ? (
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="100vw"
          className="ken-burns object-cover object-[50%_15%]"
        />
      ) : (
        <HeroPlaceholder />
      )}

      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-forest-900 via-forest-900/55 to-forest-900/5"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-forest-900/70 via-transparent to-transparent"
      />
      <FallingPetals />
      <Toran className="absolute top-0 right-0 left-0" />

      <div className="relative mx-auto flex min-h-[clamp(560px,78vh,920px)] w-full max-w-7xl flex-col justify-end px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <p className="devanagari text-xl leading-relaxed text-marigold-300 sm:text-2xl lg:text-3xl">
          {SITE.slogan.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <h1 className="mt-6 max-w-xl text-4xl text-cream-50 sm:text-5xl lg:text-6xl">
          {SITE.name}
        </h1>
        <Flourish tone="dark" className="mt-6" />
        <p className="mt-5 max-w-xl text-lg text-cream-200 sm:text-xl">{SITE.tagline}.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href={DONATE.href}
            className="rounded-full bg-marigold-400 px-7 py-3.5 text-base font-semibold text-ink-900 shadow-lift ring-4 ring-marigold-400/25 transition hover:-translate-y-0.5 hover:bg-marigold-300"
          >
            {DONATE.label} · {DONATE.hindi}
          </Link>
          <Link
            href="/sewa"
            className="rounded-full border-2 border-cream-200/70 px-7 py-3.5 text-base font-semibold text-cream-50 backdrop-blur-sm transition hover:border-cream-50 hover:bg-cream-50/10"
          >
            Offer Sewa
          </Link>
        </div>
      </div>
      <div
        aria-hidden
        className="relative h-1.5 bg-linear-to-r from-saffron-500 via-marigold-400 to-saffron-500"
      />
    </section>
  );
}

/** Shown until the real hero image is provided. */
function HeroPlaceholder() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-[radial-gradient(70%_90%_at_75%_25%,theme(--color-forest-600)_0%,theme(--color-forest-900)_70%),radial-gradient(40%_50%_at_15%_85%,theme(--color-marigold-700)_0%,transparent_60%)]"
    >
      <LotusMark className="absolute top-1/2 right-[8%] size-[42vmin] -translate-y-1/2 text-cream-50/10" />
      <span className="absolute top-24 right-4 rounded-full border border-cream-50/30 bg-forest-900/60 px-3 py-1 text-xs font-medium tracking-wide text-cream-200 sm:right-6 lg:right-8">
        Hero image placeholder
      </span>
    </div>
  );
}
