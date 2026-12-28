import type { Metadata } from "next";
import { Mukta, Playfair_Display, Yatra_One } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/site";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const yatra = Yatra_One({
  variable: "--font-yatra",
  subsets: ["devanagari", "latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Shri Haridas Bihari Trust",
    template: "%s | Shri Haridas Bihari Trust",
  },
  description:
    "Shri Haridas Bihari Trust, Vrindavan. Seva, satsang, katha and charitable work in the devotional tradition of Swami Shri Haridas Ji and Thakur Shri Banke Bihari Ji Maharaj.",
  keywords: [
    "Shri Haridas Bihari Trust",
    "Vrindavan",
    "Banke Bihari",
    "Swami Haridas",
    "seva",
    "donation",
    "katha",
    "bhajan",
  ],
  alternates: { canonical: "./" },
  // Each page's own title and description are used for shares; these fill in the rest.
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${mukta.variable} ${yatra.variable} h-full antialiased`}
    >
      <body className="paper min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
