import type { Metadata } from "next";
import Link from "next/link";
import { DonateUpi } from "@/components/donate-upi";
import { PageHeader } from "@/components/page-header";
import { CAUSES } from "@/content/donate";
import { NAV_ITEMS } from "@/lib/nav";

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
    </>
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
      </div>
    </section>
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
