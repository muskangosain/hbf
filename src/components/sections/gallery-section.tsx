import { Gallery } from "@/components/gallery";
import { Flourish } from "@/components/ornaments";

/** Section 6: gallery with image and video tabs. */
export function GallerySection() {
  return (
    <section id="gallery" className="border-y border-cream-300 bg-cream-50/60">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="devanagari text-2xl text-saffron-600">झलकियाँ</p>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">Gallery</h2>
        <Flourish className="mt-6" />
        <p className="mt-6 max-w-xl text-lg text-ink-500">
          Glimpses of Thakur Ji, the mandir, festivals and the trust&rsquo;s
          sewa, in photographs and video.
        </p>
        <div className="mt-10">
          <Gallery />
        </div>
      </div>
    </section>
  );
}
