import { WhatsappIcon } from "@/components/icons";
import { formatInr, type Sewa } from "@/content/sewa";
import { SITE, whatsappChatUrl } from "@/lib/site";

/** WhatsApp link with the sewa already named in the message. */
export function offerUrl(name: string, hindi: string) {
  return whatsappChatUrl(
    `Radhe Radhe 🙏 I would like to offer ${name} (${hindi}) through ${SITE.name}. Please share the details.`,
  );
}

/**
 * One line of the sewa list, laid out like a temple offering board:
 * Hindi name, English name with a dotted leader to the amount, then a short
 * description beside the Offer link. On phones the amount drops to the last line.
 */
export function SewaRow({ sewa }: { sewa: Sewa }) {
  const areas = sewa.featured
    ? "my-4 rounded-card bg-marigold-50 px-5 py-6 ring-1 ring-marigold-200 sm:px-7"
    : "border-b border-cream-300 py-6 last:border-b-0";

  return (
    <li
      className={`grid grid-cols-[1fr_auto] gap-x-6 [grid-template-areas:'hindi_hindi'_'name_name'_'about_about'_'price_offer'] sm:[grid-template-areas:'hindi_hindi'_'name_price'_'about_offer'] ${areas}`}
    >
      <p className="devanagari text-lg leading-snug text-saffron-600 [grid-area:hindi]">
        {sewa.featured && (
          <span className="mr-2 inline-block -translate-y-0.5 rounded-full bg-marigold-400 px-2 py-0.5 align-middle font-sans text-[0.65rem] font-semibold tracking-[0.15em] text-ink-900 uppercase">
            Special
          </span>
        )}
        {sewa.hindi}
      </p>
      <div className="mt-0.5 flex items-baseline gap-3 [grid-area:name]">
        <h4 className="text-lg leading-snug">{sewa.name}</h4>
        <span aria-hidden className="hidden flex-1 border-b-2 border-dotted border-earth-300/70 sm:block" />
      </div>
      <div className="mt-1.5 [grid-area:about]">
        <p className="max-w-xl text-[0.95rem] text-ink-500">{sewa.about}</p>
        {sewa.tag && <Tag>{sewa.tag}</Tag>}
      </div>
      <div className="mt-4 self-center [grid-area:price] sm:mt-0.5 sm:self-baseline sm:text-right">
        <Amount sewa={sewa} />
      </div>
      <div className="mt-4 flex items-center justify-self-end [grid-area:offer] sm:mt-2 sm:self-start">
        <OfferButton name={sewa.name} hindi={sewa.hindi} />
      </div>
    </li>
  );
}

export function Amount({ sewa }: { sewa: Pick<Sewa, "amount" | "exact" | "per" | "extra"> }) {
  if (sewa.amount === null) {
    return (
      <p className="font-display text-lg font-semibold whitespace-nowrap text-forest-800">
        By occasion
      </p>
    );
  }
  return (
    <p className="leading-tight whitespace-nowrap">
      {!sewa.exact && <span className="mr-1 text-xs text-ink-300">from</span>}
      <span className="font-display text-xl font-semibold text-forest-800">
        {formatInr(sewa.amount)}
      </span>
      {sewa.per && <span className="text-sm text-ink-500"> / {sewa.per}</span>}
      {sewa.extra && (
        <span className="mt-0.5 block text-xs text-earth-500">+ {sewa.extra}</span>
      )}
    </p>
  );
}

export function OfferButton({ name, hindi }: { name: string; hindi: string }) {
  return (
    <a
      href={offerUrl(name, hindi)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Offer ${name} on WhatsApp`}
      className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-marigold-400 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-ink-900 shadow-soft ring-1 ring-marigold-500/40 transition hover:-translate-y-0.5 hover:bg-marigold-500 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
    >
      <WhatsappIcon className="size-4" />
      Offer sewa
      <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
    </a>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-2 inline-flex w-fit rounded-full bg-lotus-100 px-3 py-1 text-xs font-semibold text-lotus-700">
      {children}
    </p>
  );
}
