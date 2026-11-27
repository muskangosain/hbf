import { WhatsappIcon } from "@/components/icons";
import { CLOTHING_SEWA, formatInr, type Sewa } from "@/content/sewa";
import { SITE, whatsappChatUrl } from "@/lib/site";

/** WhatsApp link with the sewa already named in the message. */
export function offerUrl(name: string, hindi: string) {
  return whatsappChatUrl(
    `Radhe Radhe 🙏 I would like to offer ${name} (${hindi}) through ${SITE.name}. Please share the details.`,
  );
}

export function SewaCard({ sewa }: { sewa: Sewa }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-border bg-cream-50 p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
      <p className="devanagari text-xl leading-snug text-saffron-600">{sewa.hindi}</p>
      <h4 className="mt-1 text-lg leading-snug">{sewa.name}</h4>
      <p className="mt-3 text-[0.95rem] text-ink-500">{sewa.about}</p>
      {sewa.tag && <Tag>{sewa.tag}</Tag>}
      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <Amount sewa={sewa} />
        <OfferButton name={sewa.name} hindi={sewa.hindi} />
      </div>
    </article>
  );
}

/** One wide card for the seasonal clothing list. */
export function ClothingCard() {
  const c = CLOTHING_SEWA;
  return (
    <article className="rounded-card border border-border bg-cream-50 p-6 shadow-soft sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="devanagari text-xl leading-snug text-saffron-600">{c.hindi}</p>
          <h4 className="mt-1 text-xl leading-snug">{c.title}</h4>
          <p className="mt-3 max-w-xl text-[0.95rem] text-ink-500">{c.about}</p>
          <Tag>{c.tag}</Tag>
          <ul className="mt-6 flex flex-wrap gap-2">
            {c.items.map((item) => (
              <li
                key={item.name}
                className="inline-flex items-baseline gap-1.5 rounded-full border border-cream-300 bg-cream-100 px-3 py-1 text-sm text-ink-700"
              >
                {item.name}
                <span className="devanagari text-earth-500">{item.hindi}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-row items-end justify-between gap-4 border-t border-cream-300 pt-6 lg:flex-col lg:items-end lg:justify-end lg:border-t-0 lg:pt-0 lg:text-right">
          <Amount sewa={{ amount: c.amount }} />
          <OfferButton name={c.title} hindi={c.hindi} />
        </div>
      </div>
    </article>
  );
}

function Amount({ sewa }: { sewa: Pick<Sewa, "amount" | "exact" | "per" | "extra"> }) {
  if (sewa.amount === null) {
    return (
      <p className="font-display text-lg font-semibold leading-tight text-forest-800">
        Priced by occasion
      </p>
    );
  }
  return (
    <p className="leading-tight">
      {!sewa.exact && (
        <span className="block text-xs font-semibold tracking-wide text-ink-300 uppercase">
          from
        </span>
      )}
      <span className="font-display text-2xl font-semibold text-forest-800">
        {formatInr(sewa.amount)}
      </span>
      {sewa.per && <span className="text-sm text-ink-500"> / {sewa.per}</span>}
      {sewa.extra && (
        <span className="mt-0.5 block text-xs text-earth-500">+ {sewa.extra}</span>
      )}
    </p>
  );
}

function OfferButton({ name, hindi }: { name: string; hindi: string }) {
  return (
    <a
      href={offerUrl(name, hindi)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Offer ${name} on WhatsApp`}
      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest-700 px-4 py-2 text-sm font-semibold text-cream-50 transition hover:bg-forest-800"
    >
      <WhatsappIcon className="size-4" />
      Offer
    </a>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-3 inline-flex w-fit rounded-full bg-lotus-100 px-3 py-1 text-xs font-semibold text-lotus-700">
      {children}
    </p>
  );
}
