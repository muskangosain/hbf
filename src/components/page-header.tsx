import Image from "next/image";
import { Flourish, Jaali, Mandala, Toran } from "@/components/ornaments";
import type { ImageAsset } from "@/lib/site";

type PageHeaderProps = {
  hindi: string;
  title: string;
  intro?: string;
  /** Photo behind the banner. Without one, a jaali and a turning mandala fill it. */
  image?: ImageAsset | null;
};

/**
 * The banner every inner page opens with: a toran across the top, the page's
 * Hindi and English names over a dark photo or a lattice, and a marigold edge.
 */
export function PageHeader({ hindi, title, intro, image }: PageHeaderProps) {
  const framed = image?.frame === "arch" ? image : null;
  const behind = framed ? null : image;
  return (
    <section className="relative isolate overflow-hidden bg-forest-900 text-cream-50">
      {behind ? (
        <Image
          src={behind.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="ken-burns -z-10 object-cover opacity-70"
          style={behind.position ? { objectPosition: behind.position } : undefined}
        />
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_85%_40%,var(--color-forest-600)_0%,transparent_70%),radial-gradient(40%_60%_at_5%_100%,var(--color-marigold-800)_0%,transparent_70%)]"
          />
          <div
            aria-hidden
            className="absolute top-1/2 -right-32 hidden size-[34rem] -translate-y-1/2 md:block lg:right-0"
          >
            <Mandala className="slow-spin size-full text-marigold-300/20" />
          </div>
        </>
      )}

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-r from-forest-900 via-forest-900/85 to-forest-900/35"
      />
      <Jaali className="-z-10 text-marigold-300/[0.06]" />

      <Toran />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8 lg:pt-20 lg:pb-24">
        <div>
          <p className="devanagari text-2xl text-marigold-300 sm:text-3xl">{hindi}</p>
          <h1 className="mt-3 max-w-3xl text-4xl text-cream-50 sm:text-5xl lg:text-6xl">{title}</h1>
          <Flourish tone="dark" className="mt-7" />
          {intro && <p className="mt-6 max-w-2xl text-lg text-cream-200">{intro}</p>}
        </div>
        {framed && (
          <div className="arch relative hidden h-96 w-72 overflow-hidden shadow-lift ring-4 ring-marigold-400/70 ring-offset-4 ring-offset-forest-900 lg:block">
            <Image
              src={framed.src}
              alt={framed.alt}
              fill
              priority
              sizes="18rem"
              className="object-cover"
              style={framed.position ? { objectPosition: framed.position } : undefined}
            />
          </div>
        )}
      </div>

      <div
        aria-hidden
        className="h-1.5 bg-linear-to-r from-saffron-500 via-marigold-400 to-saffron-500"
      />
    </section>
  );
}

/** Placeholder body for a page whose content has not been written yet. */
export function ComingSoon({ what }: { what: string }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-card border border-marigold-200 bg-cream-50 p-8 text-center shadow-soft sm:p-14">
        <Jaali className="text-marigold-400/10" />
        <div className="relative">
          <p className="devanagari text-3xl text-saffron-600">शीघ्र ही</p>
          <p className="mt-3 font-display text-2xl text-forest-800">{what} is being written.</p>
          <Flourish align="center" className="mt-5" />
          <p className="mx-auto mt-5 max-w-md text-ink-500">
            This page is on its way. Until then, reach the trust on WhatsApp for
            anything you need.
          </p>
        </div>
      </div>
    </section>
  );
}
