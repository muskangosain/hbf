import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { DonateUpi } from "@/components/donate-upi";
import { PhoneIcon, WhatsappIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import {
  BANK,
  CAUSES,
  IN_PERSON,
  TAX_NOTE,
  receiptMessage,
  type BankDetails,
} from "@/content/donate";
import { NAV_ITEMS } from "@/lib/nav";
import { CALL_URL, CONTACT, whatsappChatUrl } from "@/lib/site";

const item = NAV_ITEMS.find((i) => i.href === "/donate")!;

export const metadata: Metadata = {
  title: item.title,
  description:
    "Support the trust's sewa in Vrindavan by UPI, bank transfer or in person: bhog for Thakur Ji, food and clothing for those in need, and health camps.",
};

export default function DonatePage() {
  return (
    <>
      <PageHeader
        hindi={item.hindi}
        title={item.title}
        intro="Every donation becomes sewa in Vrindavan: bhog and shringar for Thakur Ji, food and clothing for those in need, and care for pilgrims. Give by UPI, bank transfer or in person."
      />
      <Causes />
      <WaysToGive />
      <AfterDonate />
    </>
  );
}

function AfterDonate() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-card bg-forest-800 px-6 py-12 text-cream-50 shadow-lift sm:px-12 lg:px-16 lg:py-16">
        <span
          aria-hidden
          className="devanagari absolute -right-4 -bottom-14 hidden text-[12rem] leading-none text-forest-700/40 select-none lg:block"
        >
          दान
        </span>
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="devanagari text-2xl text-marigold-300">दान के बाद</p>
            <h2 className="mt-2 text-3xl text-cream-50 sm:text-4xl">After you donate</h2>
            <p className="mt-5 max-w-xl text-lg text-cream-200">
              Send your payment screenshot on WhatsApp with your name, and the
              sewa you would like it used for if you have one in mind. The
              trust confirms every donation and sends a receipt.
            </p>
            {TAX_NOTE && <p className="mt-4 max-w-xl text-sm text-cream-200/80">{TAX_NOTE}</p>}
          </div>
          <div className="grid max-w-sm grid-cols-2 gap-3 lg:ml-auto lg:w-full">
            <a
              href={whatsappChatUrl(receiptMessage())}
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

function WaysToGive() {
  return (
    <section id="give" className="scroll-mt-24 border-t border-cream-300 bg-cream-50/60">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <p className="devanagari text-2xl text-saffron-600 sm:text-3xl">दान कैसे करें</p>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">Ways to give</h2>
        <span aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-marigold-400" />
        <p className="mt-6 max-w-2xl text-lg text-ink-500">
          UPI is the quickest. Bank transfer works from anywhere, including
          abroad. Cheques and in-person donations are received at Vrindavan.
        </p>

        <div className="mt-12">
          <SubHeading hindi="यूपीआई" title="Give by UPI" />
          <div className="mt-6">
            <DonateUpi />
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
          <div>
            <SubHeading hindi="बैंक ट्रांसफ़र" title="Bank transfer" />
            <p className="mt-2 max-w-xl text-ink-500">
              NEFT, IMPS or RTGS from any bank, including from outside India.
              Copy each detail with one tap.
            </p>
            <BankCard />
          </div>
          <div>
            <SubHeading hindi={IN_PERSON.hindi} title={IN_PERSON.title} />
            <p className="mt-2 text-ink-500">{IN_PERSON.text}</p>
            <InPersonCard />
          </div>
        </div>
      </div>
    </section>
  );
}

const BANK_ROWS: { key: keyof BankDetails; label: string }[] = [
  { key: "accountName", label: "Account name" },
  { key: "bank", label: "Bank" },
  { key: "accountNumber", label: "Account no." },
  { key: "ifsc", label: "IFSC" },
  { key: "branch", label: "Branch" },
];

function BankCard() {
  return (
    <>
      <dl className="mt-6 divide-y divide-cream-300 rounded-card border border-border bg-cream-50 shadow-soft">
        {BANK_ROWS.map(({ key, label }) => {
          const value = BANK?.[key];
          return (
            <div key={key} className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-x-4">
              <dt className="shrink-0 text-sm font-semibold tracking-wide text-ink-300 uppercase sm:w-32">
                {label}
              </dt>
              <dd className="flex flex-1 items-center justify-between gap-3">
                {value ? (
                  <>
                    <span className="font-medium text-forest-800">{value}</span>
                    <CopyButton text={value} label={label} />
                  </>
                ) : (
                  <span className="text-ink-300">To be added</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      {BANK?.note && <p className="mt-3 text-sm text-ink-500">{BANK.note}</p>}
    </>
  );
}

function InPersonCard() {
  return (
    <div className="mt-6 rounded-card border border-border bg-cream-50 p-6 shadow-soft">
      <p className="text-[0.95rem] text-ink-500">
        Tell us when you plan to come, or send a photo of the cheque, and the
        trust will confirm receipt.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <a
          href={whatsappChatUrl(
            "Radhe Radhe 🙏 I would like to donate by cheque or in person. Please guide me.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${CONTACT.whatsapp}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-marigold-400 px-5 py-3 font-semibold text-ink-900 shadow-soft transition hover:bg-marigold-500"
        >
          <WhatsappIcon className="size-5" />
          WhatsApp
        </a>
        <a
          href={CALL_URL}
          aria-label={`Call ${CONTACT.phones[0]}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-5 py-3 font-semibold text-cream-50 shadow-soft transition hover:bg-forest-800"
        >
          <PhoneIcon className="size-5" />
          Call
        </a>
      </div>
    </div>
  );
}

function SubHeading({ hindi, title }: { hindi: string; title: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h3 className="text-2xl">{title}</h3>
      <p className="devanagari text-lg text-earth-500">{hindi}</p>
    </div>
  );
}

function Causes() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <p className="devanagari text-2xl text-saffron-600">आपका दान कहाँ जाता है</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Where your donation goes</h2>
          <span aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-marigold-400" />
          <p className="mt-6 max-w-md text-lg text-ink-500">
            The trust runs its sewa directly, so a donation turns into bhog,
            meals, clothing and care within days. To offer one particular sewa
            in your name, choose it on the Sewa page.
          </p>
          <Link
            href="/sewa"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-forest-800 underline decoration-marigold-400 decoration-2 underline-offset-4 transition hover:text-forest-600"
          >
            Offer a specific sewa
            <span aria-hidden>→</span>
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {CAUSES.map((cause) => (
            <li
              key={cause.id}
              className="flex flex-col rounded-card border border-border bg-cream-50 p-6 shadow-soft"
            >
              <p className="devanagari text-lg text-saffron-600">{cause.hindi}</p>
              <h3 className="mt-1 text-xl">{cause.title}</h3>
              <p className="mt-3 flex-1 text-[0.95rem] text-ink-500">{cause.text}</p>
              <Link
                href={cause.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 underline-offset-4 hover:underline"
              >
                See this sewa
                <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
