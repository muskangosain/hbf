"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { CopyButton } from "@/components/copy-button";
import { QrIcon } from "@/components/icons";
import { SUGGESTED_AMOUNTS, UPI, upiPayUrl } from "@/content/donate";
import { formatInr } from "@/content/sewa";

const subscribe = () => () => {};
/**
 * Whether this device can hand a upi:// link to a UPI app. Phones and tablets
 * can; computers have no handler for the scheme, so the browser refuses the link.
 */
const hasUpiApps = () =>
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
/** Prerender with the button, since most donors open this page on a phone. */
const hasUpiAppsOnServer = () => true;

/** UPI panel: QR, amount chips, the UPI ID, and a deep link into UPI apps. */
export function DonateUpi() {
  const [amount, setAmount] = useState<number | null>(null);
  const mobile = useSyncExternalStore(subscribe, hasUpiApps, hasUpiAppsOnServer);
  const payUrl = UPI ? upiPayUrl(UPI, amount ?? undefined) : null;

  return (
    <div className="grid gap-8 rounded-card border border-border bg-cream-50 p-6 shadow-soft sm:p-8 lg:grid-cols-[22rem_1fr] lg:items-center lg:gap-12">
      <QrPanel />

      <div>
        <p className="devanagari text-lg text-saffron-600">राशि चुनें</p>
        <p className="text-sm font-medium text-earth-500">Choose an amount, or give any amount you wish</p>
        <div role="group" aria-label="Donation amount" className="mt-4 flex flex-wrap gap-2">
          {SUGGESTED_AMOUNTS.map((value) => (
            <AmountChip
              key={value}
              active={amount === value}
              onClick={() => setAmount(amount === value ? null : value)}
            >
              {formatInr(value)}
            </AmountChip>
          ))}
          <AmountChip active={amount === null} onClick={() => setAmount(null)}>
            Any amount
          </AmountChip>
        </div>

        <dl className="mt-8">
          <dt className="text-sm font-semibold tracking-wide text-ink-300 uppercase">UPI ID</dt>
          <dd className="mt-1 flex flex-wrap items-center gap-3">
            {UPI ? (
              <>
                <span className="font-display text-xl font-semibold text-forest-800">{UPI.id}</span>
                <CopyButton text={UPI.id} label="UPI ID" />
              </>
            ) : (
              <span className="text-lg text-ink-300">To be added</span>
            )}
          </dd>
        </dl>

        {mobile ? (
          <>
            <a
              href={payUrl ?? undefined}
              aria-disabled={!payUrl}
              className={
                payUrl
                  ? "mt-8 inline-flex items-center justify-center rounded-full bg-marigold-400 px-7 py-3.5 text-base font-semibold text-ink-900 shadow-lift transition hover:bg-marigold-300"
                  : "mt-8 inline-flex cursor-not-allowed items-center justify-center rounded-full border border-dashed border-earth-300 bg-cream-100 px-7 py-3.5 text-base font-semibold text-ink-300"
              }
            >
              {amount ? `Pay ${formatInr(amount)} with a UPI app` : "Pay with a UPI app"}
            </a>
            <p className="mt-3 max-w-md text-sm text-ink-300">
              This opens GPay, PhonePe, Paytm or any UPI app with the UPI ID filled in.
              {UPI && ` The payee appears as ${UPI.payeeName}.`}
            </p>
          </>
        ) : (
          <p className="mt-8 max-w-md rounded-xl border border-dashed border-earth-300 bg-cream-100 px-5 py-4 text-sm text-ink-500">
            UPI apps open only on a phone. Scan the QR code with your phone&apos;s UPI app
            {amount ? ` and pay ${formatInr(amount)}` : ""}, or open this page on your phone to pay
            with one tap.
            {UPI && ` The payee appears as ${UPI.payeeName}.`}
          </p>
        )}
      </div>
    </div>
  );
}

function AmountChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        active
          ? "rounded-full bg-forest-700 px-4 py-2 text-sm font-semibold text-cream-50 shadow-soft"
          : "rounded-full border border-cream-300 bg-cream-50 px-4 py-2 text-sm font-semibold text-forest-800 transition hover:border-forest-300 hover:bg-forest-50"
      }
    >
      {children}
    </button>
  );
}

/**
 * The QR, large and on pure white so phone cameras lock on quickly. It is an
 * SVG, served as-is (`unoptimized`), so every module stays crisp and even.
 */
function QrPanel() {
  const qr = UPI?.qr ?? null;
  return (
    <div className="mx-auto w-full max-w-[22rem] lg:mx-0">
      <p className="mb-3 text-center text-sm font-semibold tracking-[0.15em] text-forest-800 uppercase">
        Scan to donate
      </p>
      <div className="relative aspect-square rounded-2xl bg-white p-3 shadow-lift ring-4 ring-marigold-300">
        {qr ? (
          <Image
            src={qr.src}
            alt={qr.alt}
            width={53}
            height={53}
            unoptimized
            priority
            className="size-full"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-earth-300 bg-cream-100 text-center">
            <QrIcon className="size-12 text-ink-300" />
            <span className="px-4 text-xs font-medium text-ink-300">QR code to be added</span>
          </div>
        )}
      </div>
      <p className="mt-4 text-center text-sm text-ink-500">
        Open GPay, PhonePe, Paytm or any UPI app and scan
      </p>
      {UPI && (
        <p className="mt-1 text-center text-sm font-semibold text-forest-800">{UPI.payeeName}</p>
      )}
    </div>
  );
}
