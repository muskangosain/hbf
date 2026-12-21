import type { Metadata } from "next";
import { Flourish, Jaali, Toran } from "@/components/ornaments";
import Image from "next/image";
import { PhoneIcon, WhatsappIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { Amount, OfferButton, SewaRow, Tag } from "@/components/sewa-card";
import {
  CLOTHING_SEWA,
  MANAVTA_SEWA,
  SEWA_CAMPS,
  SEWA_CATEGORIES,
  THAKUR_JI_SEWA,
  type SewaCategory,
  type SewaGroup,
} from "@/content/sewa";
import { NAV_ITEMS } from "@/lib/nav";
import { CALL_URL, CONTACT, GALLERY_IMAGES, type ImageAsset, whatsappChatUrl, PAGE_BANNERS } from "@/lib/site";

const item = NAV_ITEMS.find((i) => i.href === "/sewa")!;

export const metadata: Metadata = {
  title: item.title,
  description:
    "Offer bhog, shringar, aarti, pushp and festival sewa to Thakur Ji in your name, or sewa for devotees and those in need, through the trust in Vrindavan.",
};

const GENERAL_MESSAGE = "Radhe Radhe 🙏 I would like to offer a sewa through the trust. Please guide me.";

const STEPS = [
  {
    hindi: "सेवा चुनें",
    title: "Choose a sewa",
    text: "Browse the list below. Every amount is a starting contribution, and larger offerings are welcome.",
  },
  {
    hindi: "संदेश या कॉल करें",
    title: "Message or call us",
    text: "Send the sewa name, your name, and the date you would like it offered. WhatsApp is quickest.",
  },
  {
    hindi: "सेवा अर्पित होती है",
    title: "Sewa is offered",
    text: "The trust confirms the date, shares how to send your offering, and performs the sewa in your name.",
  },
] as const;

export default function SewaPage() {
  return (
    <>
      <PageHeader
        image={PAGE_BANNERS["/sewa"]}
        hindi={item.hindi}
        title={item.title}
        intro="Every sewa here is offered in your name through the trust in Vrindavan: for Thakur Ji Maharaj, and for the devotees and people of Braj who need it most."
      />
      <HowToOffer />
      <CategorySection category={THAKUR_JI_SEWA} tone="cream" />
      <CategorySection category={MANAVTA_SEWA} tone="paper">
        <ClothingGroup />
        <CampsNote />
      </CategorySection>
      <OtherSewa />
    </>
  );
}

function HowToOffer() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <p className="devanagari text-2xl text-saffron-600">सेवा कैसे करें</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">How to offer sewa</h2>
          <Flourish className="mt-6" />
          <p className="mt-6 max-w-md text-lg text-ink-500">
            There is no form to fill. Pick a sewa, send us a message, and the
            trust arranges the rest.
          </p>
          <div className="mt-8 grid max-w-sm grid-cols-2 gap-3">
            <a
              href={whatsappChatUrl(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${CONTACT.whatsapp}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-marigold-400 px-6 py-3 font-semibold text-ink-900 shadow-soft transition hover:bg-marigold-500"
            >
              <WhatsappIcon className="size-5" />
              WhatsApp
            </a>
            <a
              href={CALL_URL}
              aria-label={`Call ${CONTACT.phones[0]}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-6 py-3 font-semibold text-cream-50 shadow-soft transition hover:bg-forest-800"
            >
              <PhoneIcon className="size-5" />
              Call
            </a>
          </div>
        </div>

        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-rows-subgrid row-span-4 gap-y-0 rounded-card border border-border bg-cream-50 p-6 shadow-soft"
            >
              <span className="font-display text-sm font-semibold tracking-[0.2em] text-marigold-600">
                0{i + 1}
              </span>
              <p className="devanagari mt-3 text-lg text-saffron-600">{step.hindi}</p>
              <h3 className="mt-1 text-xl">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] text-ink-500">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <nav aria-label="Sewa sections" className="mt-12 flex flex-wrap gap-3">
        {SEWA_CATEGORIES.map((cat) => (
          <a
            key={cat.id}
            href={`#${cat.id}`}
            className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-4 py-2 text-sm font-medium text-forest-800 transition hover:border-forest-300 hover:bg-forest-50"
          >
            <span className="devanagari text-base text-saffron-600">{cat.hindiShort}</span>
            {cat.title}
            <span aria-hidden>↓</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

function CategorySection({
  category,
  tone,
  children,
}: {
  category: SewaCategory;
  tone: "cream" | "paper";
  children?: React.ReactNode;
}) {
  return (
    <section
      id={category.id}
      className={`relative isolate scroll-mt-24 overflow-clip border-t ${
        tone === "cream" ? "border-cream-300 bg-cream-50/60" : "border-marigold-200 bg-marigold-50"
      }`}
    >
      {tone === "paper" && <Jaali className="-z-10 text-marigold-400/[0.13]" />}
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <p className="devanagari text-2xl text-saffron-600 sm:text-3xl">{category.hindi}</p>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">{category.title}</h2>
        <Flourish className="mt-6" />
        <p className="mt-6 max-w-2xl text-lg text-ink-500">{category.intro}</p>

        <nav aria-label={`${category.title} groups`} className="mt-8 flex flex-wrap gap-2">
          {category.groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-cream-300 bg-cream-50 px-3.5 py-1.5 text-sm text-forest-800 transition hover:border-forest-300 hover:bg-forest-50"
            >
              {g.title}
            </a>
          ))}
        </nav>

        <div className="mt-6">
          {category.groups.map((group) => (
            <Group key={group.id} group={group} />
          ))}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Photos from the gallery that show a group's sewa being done, keyed by group id. */
const GROUP_PHOTOS: Record<string, ImageAsset | undefined> = {
  bhog: photo("/gallery/bhog.jpg"),
  utsav: photo("/gallery/bhandara.jpg"),
  "anna-jal": photo("/gallery/prasad.jpg"),
  [CLOTHING_SEWA.id]: photo("/gallery/vastra-vitaran.jpg"),
};

function photo(src: string) {
  return GALLERY_IMAGES.find((img) => img.src === src);
}

/**
 * A group sits in two columns on wide screens: its heading (and photo, when
 * there is one) stays in view on the left while the list scrolls on the right.
 */
function GroupLayout({
  id,
  hindi,
  title,
  intro,
  count,
  children,
}: {
  id: string;
  hindi: string;
  title: string;
  intro: string;
  count?: number;
  children: React.ReactNode;
}) {
  const img = GROUP_PHOTOS[id];
  return (
    <div
      id={id}
      className="grid scroll-mt-24 gap-8 border-t border-cream-300 py-14 first:border-t-0 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16 lg:py-16"
    >
      <header className="lg:sticky lg:top-28 lg:self-start">
        <p className="devanagari text-xl text-saffron-600">{hindi}</p>
        <h3 className="mt-1 text-2xl sm:text-3xl">{title}</h3>
        <p className="mt-3 text-ink-500">{intro}</p>
        {count !== undefined && (
          <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-marigold-700 uppercase">
            {count} sewas
          </p>
        )}
        {img && (
          <div className="relative mt-6 hidden aspect-[4/3] overflow-hidden rounded-card shadow-soft sm:block">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 22rem, 100vw"
              className="object-cover"
              style={img.position ? { objectPosition: img.position } : undefined}
            />
          </div>
        )}
      </header>
      <div>{children}</div>
    </div>
  );
}

function Group({ group }: { group: SewaGroup }) {
  return (
    <GroupLayout
      id={group.id}
      hindi={group.hindi}
      title={group.title}
      intro={group.intro}
      count={group.sewas.length}
    >
      <ul>
        {group.sewas.map((sewa) => (
          <SewaRow key={sewa.id} sewa={sewa} />
        ))}
      </ul>
    </GroupLayout>
  );
}

function ClothingGroup() {
  const c = CLOTHING_SEWA;
  return (
    <GroupLayout id={c.id} hindi={c.hindi} title={c.title} intro={c.about}>
      <Tag>{c.tag}</Tag>
      <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-ink-300 uppercase">
        What can be given
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
        {c.items.map((item) => (
          <li
            key={item.name}
            className="flex items-baseline justify-between gap-2 border-b border-cream-300 py-2.5 text-ink-700"
          >
            {item.name}
            <span className="devanagari text-earth-500">{item.hindi}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between gap-4 rounded-card bg-cream-100 px-5 py-4">
        <Amount sewa={{ amount: c.amount }} />
        <OfferButton name={c.title} hindi={c.hindi} />
      </div>
    </GroupLayout>
  );
}

function CampsNote() {
  return (
    <div className="mt-4 rounded-card border border-dashed border-earth-300 bg-cream-100 p-6 sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="devanagari text-xl text-saffron-600">{SEWA_CAMPS.hindi}</p>
          <h4 className="mt-1 text-xl">{SEWA_CAMPS.title}</h4>
          <p className="mt-3 max-w-2xl text-[0.95rem] text-ink-500">{SEWA_CAMPS.about}</p>
        </div>
        <a
          href={whatsappChatUrl(
            "Radhe Radhe 🙏 I would like to support a health check-up or sewa camp. Please share the details.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-marigold-400 px-5 py-2.5 text-sm font-semibold text-ink-900 shadow-soft ring-1 ring-marigold-500/40 transition hover:-translate-y-0.5 hover:bg-marigold-500 hover:shadow-lift"
        >
          <WhatsappIcon className="size-4" />
          Ask about camps
        </a>
      </div>
    </div>
  );
}

function OtherSewa() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="reveal relative isolate overflow-hidden rounded-card bg-forest-800 px-6 pt-16 pb-12 text-cream-50 shadow-lift sm:px-12 lg:px-16 lg:pt-20 lg:pb-16">
        <Toran className="absolute top-0 right-0 left-0" />
        <Jaali className="-z-10 text-marigold-300/[0.07]" />
        <span
          aria-hidden
          className="devanagari absolute -right-4 -bottom-14 hidden text-[12rem] leading-none text-forest-700/40 select-none lg:block"
        >
          सेवा
        </span>
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="devanagari text-2xl text-marigold-300">
              अन्य सेवाएं भक्तों की इच्छा अनुसार
            </p>
            <h2 className="mt-2 text-3xl text-cream-50 sm:text-4xl">
              Have another sewa in mind?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-cream-200">
              Any sewa a devotee wishes to offer, for Thakur Ji or for those in
              need, the trust will arrange as far as it is able. Tell us
              what you have in mind.
            </p>
          </div>
          <div className="grid max-w-sm grid-cols-2 gap-3 lg:ml-auto lg:w-full">
            <a
              href={whatsappChatUrl(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${CONTACT.whatsapp}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-marigold-400 px-5 py-4 text-lg font-semibold text-ink-900 shadow-lift transition hover:bg-marigold-300 sm:px-7"
            >
              <WhatsappIcon className="size-6 shrink-0" />
              WhatsApp
            </a>
            <a
              href={CALL_URL}
              aria-label={`Call ${CONTACT.phones[0]}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cream-50 px-5 py-4 text-lg font-semibold text-forest-800 shadow-lift transition hover:bg-cream-200 sm:px-7"
            >
              <PhoneIcon className="size-6 shrink-0" />
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
