import { Gallery } from "@/components/gallery";
import { Flourish, Jaali } from "@/components/ornaments";

/** Section 6: gallery with image and video tabs. */
export function GallerySection() {
  return (
    <section id="gallery" className="relative isolate overflow-hidden bg-forest-900 text-cream-50">
      <Jaali className="-z-10 text-marigold-300/[0.06]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_80%_0%,var(--color-forest-700)_0%,transparent_70%)]"
      />
      <div className="reveal mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="devanagari text-2xl text-marigold-300">झलकियाँ</p>
        <h2 className="mt-2 text-3xl text-cream-50 sm:text-4xl lg:text-5xl">Gallery</h2>
        <Flourish tone="dark" className="mt-6" />
        <p className="mt-6 max-w-xl text-lg text-cream-200">
          Glimpses of Thakur Ji, the mandir, festivals and the trust&rsquo;s
          sewa, in photographs and video.
        </p>
        <div className="mt-10">
          <Gallery tone="dark" />
        </div>
      </div>
    </section>
  );
}
