/**
 * Donation page content and payment slots. Anything `null` is a placeholder
 * waiting on details from the trust; the page renders a labelled slot for it.
 */

import { formatInr } from "@/content/sewa";
import { CONTACT, SITE, type ImageAsset } from "@/lib/site";

export type UpiDetails = {
  /** UPI ID (VPA), e.g. "name@bank". */
  id: string;
  /** Payee name as registered with the bank; shown in UPI apps. */
  payeeName: string;
  /**
   * QR image for the UPI ID. Kept as an SVG redrawn from the exact payload of the
   * founder's Google Pay QR, so it stays sharp at any size. `null` renders a placeholder frame.
   */
  qr: ImageAsset | null;
};

export type BankDetails = {
  accountName: string;
  bank: string;
  accountNumber: string;
  ifsc: string;
  branch: string;
  accountType?: string;
  /** A hint for donors typing the details by hand, shown under the card. */
  note?: string;
};

/** UPI handle and QR, as shared by the founder (December 2026). */
export const UPI: UpiDetails | null = {
  id: "prahladballabh07@oksbi",
  payeeName: "Prahlad Ballabh Goswami",
  qr: {
    src: "/donate/upi-qr.svg",
    alt: "UPI QR code for prahladballabh07@oksbi, Prahlad Ballabh Goswami. Scan with any UPI app to donate.",
  },
};

/** Bank account for NEFT, IMPS and RTGS, as shared by the founder (December 2026). */
export const BANK: BankDetails | null = {
  accountName: "Prahlad Ballabh Goswami",
  bank: "Bank of Baroda",
  accountNumber: "12000100014014",
  ifsc: "BARB0VRINDA",
  branch: "Vrindavan",
  note: "In the IFSC, the fifth character is the digit zero, not the letter O.",
};

/**
 * Line about tax exemption (80G). The trust is still applying for 80G
 * registration (December 2026), so this stays `null` and nothing on the
 * site mentions tax benefits until the certificate comes through.
 */
export const TAX_NOTE: string | null = null;

/** Quick-pick amounts, in rupees, in the auspicious "shubh" style. */
export const SUGGESTED_AMOUNTS = [501, 1100, 2100, 5100, 11000] as const;

export type Cause = {
  id: string;
  hindi: string;
  title: string;
  text: string;
  /** Where to read more or offer a specific sewa. */
  href: string;
};

/** What donations fund, drawn from the trust's sewa list. */
export const CAUSES: readonly Cause[] = [
  {
    id: "thakur-ji",
    hindi: "ठाकुर जी की सेवा",
    title: "Sewa of Thakur Ji",
    text: "Bhog, shringar, aarti, phool bangla and utsav, offered at the temple in the donor's name.",
    href: "/sewa#thakur-ji",
  },
  {
    id: "anna-jal",
    hindi: "अन्न-जल सेवा",
    title: "Food and water",
    text: "Bhandara, prasad, chai and drinking water for pilgrims and for the people of Braj.",
    href: "/sewa#manavta",
  },
  {
    id: "vastra",
    hindi: "वस्त्र व सहायता",
    title: "Clothing and aid",
    text: "Seasonal clothing, fans, sewing machines, wheelchairs and crutches for families in need.",
    href: "/sewa#manavta",
  },
  {
    id: "camps",
    hindi: "स्वास्थ्य शिविर",
    title: "Health camps",
    text: "Free check-up camps and medical help for those who cannot afford treatment.",
    href: "/sewa#manavta",
  },
];

/** Deep link that opens a UPI app with the payee, and amount if given, filled in. */
export function upiPayUrl(upi: UpiDetails, amount?: number) {
  const params = new URLSearchParams({ pa: upi.id, pn: upi.payeeName, cu: "INR" });
  if (amount) params.set("am", amount.toFixed(2));
  params.set("tn", `Donation to ${SITE.name}`);
  return `upi://pay?${params.toString()}`;
}

/** WhatsApp message a donor sends after paying, so the trust can confirm and send a receipt. */
export function receiptMessage(amount?: number) {
  const sum = amount ? ` of ${formatInr(amount)}` : "";
  return `Radhe Radhe 🙏 I have made a donation${sum} to ${SITE.name}. Please confirm it and share the receipt. My name: `;
}

/** Where cheques and in-person donations are received. */
export const IN_PERSON = {
  hindi: "चेक या नकद",
  title: "Cheque or in person",
  text: `Cheques in favour of the trust, or donations handed over in person at Vrindavan, are welcome. Call ${CONTACT.phones[0]} to arrange a visit.`,
} as const;
