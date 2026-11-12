import { FaqBot } from "@/components/faq-bot";

/** Section 3: trending queries with a chat-style FAQ bot. */
export function TrendingQueries() {
  return (
    <section id="queries" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="devanagari text-2xl text-saffron-600">जिज्ञासा</p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">Trending queries</h2>
          <span aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-marigold-400" />
          <p className="mt-6 max-w-md text-lg text-ink-500">
            The questions devotees ask most, answered in English and Hindi.
            Pick one of the trending questions or type your own.
          </p>
          <p className="mt-4 max-w-md text-sm text-ink-300">
            Answers come from the foundation&rsquo;s own notes and are reviewed by
            the founder. For anything personal, reach us on WhatsApp below.
          </p>
        </div>
        <FaqBot />
      </div>
    </section>
  );
}
