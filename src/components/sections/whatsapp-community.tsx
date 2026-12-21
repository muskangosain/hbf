import { WhatsappIcon } from "@/components/icons";
import { Jaali, Mandala, Toran } from "@/components/ornaments";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/site";

/** Section 5: WhatsApp community as the trust's newsletter. */
export function WhatsappCommunity() {
  const href = WHATSAPP_COMMUNITY_URL;

  return (
    <section id="community" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal relative isolate overflow-hidden rounded-card bg-forest-800 px-6 pt-16 pb-12 text-cream-50 shadow-lift sm:px-12 lg:px-16 lg:pt-20 lg:pb-16">
        <Toran className="absolute top-0 right-0 left-0" />
        <Jaali className="-z-10 text-marigold-300/[0.07]" />
        <div aria-hidden className="absolute -right-24 -bottom-24 -z-10 size-96">
          <Mandala className="slow-spin size-full text-marigold-300/20" />
        </div>

        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="devanagari text-2xl text-marigold-300">समुदाय से जुड़ें</p>
            <h2 className="mt-2 text-3xl text-cream-50 sm:text-4xl">
              Join the WhatsApp community
            </h2>
            <p className="mt-5 max-w-xl text-lg text-cream-200">
              Festival announcements, darshan timing changes, new posts from the
              founder and sewa opportunities, straight to your phone. This is
              the trust&rsquo;s newsletter.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream-300">
              <li className="flex items-center gap-2">
                <Dot /> Festival reminders
              </li>
              <li className="flex items-center gap-2">
                <Dot /> Timing changes
              </li>
              <li className="flex items-center gap-2">
                <Dot /> New posts
              </li>
              <li className="flex items-center gap-2">
                <Dot /> No spam, leave any time
              </li>
            </ul>
          </div>

          <div className="flex lg:justify-end">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-marigold-400 px-7 py-4 text-lg font-semibold text-ink-900 shadow-lift transition hover:bg-marigold-300"
              >
                <WhatsappIcon className="size-6" />
                Join on WhatsApp
              </a>
            ) : (
              <span
                aria-disabled
                className="inline-flex cursor-not-allowed items-center gap-3 rounded-full border border-cream-200/40 px-7 py-4 text-lg font-semibold text-cream-200/70"
              >
                <WhatsappIcon className="size-6" />
                Invite link coming soon
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span aria-hidden className="size-1.5 rounded-full bg-marigold-400" />;
}
