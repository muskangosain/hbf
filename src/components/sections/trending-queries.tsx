import { FaqBot } from "@/components/faq-bot";
import { Flourish, Jaali, PeacockFeather } from "@/components/ornaments";

/** Section 3: trending queries with a chat-style FAQ bot. */
export function TrendingQueries() {
  return (
    <section id="queries" className="relative isolate overflow-clip bg-forest-50">
      <Jaali className="-z-10 text-forest-300/20" />
      <PeacockFeather className="absolute -bottom-6 left-[38%] -z-10 hidden h-80 rotate-[18deg] opacity-80 lg:block" />
      <div className="reveal mx-auto grid w-full max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:items-start lg:gap-16 lg:px-8 lg:py-28">
        <div className="lg:sticky lg:top-28">
          <p className="devanagari text-2xl text-saffron-600">जिज्ञासा</p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">Trending queries</h2>
          <Flourish className="mt-6" />
          <p className="mt-6 max-w-md text-lg text-ink-500">
            The questions devotees ask most, answered in English and Hindi.
            Pick one of the trending questions or type your own.
          </p>
          <p className="mt-4 max-w-md text-sm text-ink-300">
            Answers come from the trust&rsquo;s own notes and are reviewed by
            the founder. For anything personal, reach us on WhatsApp below.
          </p>
        </div>
        <FaqBot />
      </div>
    </section>
  );
}
