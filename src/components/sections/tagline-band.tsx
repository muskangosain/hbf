import Image from "next/image";
import { Flourish, Jaali, Lotus, Mandala } from "@/components/ornaments";
import { SITE, TAGLINE_BACKGROUND } from "@/lib/site";

const PILLARS = [
  { hindi: "सेवा", title: "Sewa", text: "For Thakur Ji, and for those in need" },
  { hindi: "सत्संग", title: "Satsang", text: "Katha, kirtan and the company of devotees" },
  { hindi: "समर्पण", title: "Samarpan", text: "A life given to Shri Haridas Bihari" },
] as const;

/** Section 2: the trust's tagline over a lattice and a slowly turning mandala. */
export function TaglineBand() {
  return (
    <section className="relative isolate overflow-hidden bg-marigold-50">
      {TAGLINE_BACKGROUND ? (
        <>
          <Image
            src={TAGLINE_BACKGROUND.src}
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover object-center"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-cream-100/75" />
        </>
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_50%_50%,var(--color-cream-50)_0%,transparent_75%)]"
          />
          <Jaali className="-z-10 text-marigold-500/[0.12]" />
        </>
      )}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2"
      >
        <Mandala className="slow-spin size-full text-saffron-400/20" />
      </div>

      <div className="reveal mx-auto w-full max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <Lotus className="mx-auto h-8 w-16" />
        <p className="devanagari mt-6 text-5xl leading-tight text-saffron-600 sm:text-6xl lg:text-7xl">
          {SITE.taglineHindi}
        </p>
        <p className="mt-4 font-display text-2xl font-medium text-forest-800 italic sm:text-3xl">
          {SITE.tagline}
        </p>
        <Flourish align="center" className="mt-7" />
        <p className="mx-auto mt-7 max-w-2xl text-lg text-ink-500">
          In the devotional tradition of Swami Shri Haridas Ji, the trust
          serves Thakur Shri Banke Bihari Ji Maharaj and the people of Vrindavan
          through sewa, satsang and charitable work.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {PILLARS.map((p) => (
            <li
              key={p.title}
              className="arch border border-marigold-200 bg-cream-50/85 px-6 pt-10 pb-7 shadow-soft backdrop-blur-sm"
            >
              <p className="devanagari text-3xl text-saffron-600">{p.hindi}</p>
              <p className="mt-1 font-display text-lg font-semibold text-forest-800">{p.title}</p>
              <p className="mt-2 text-[0.95rem] text-ink-500">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
