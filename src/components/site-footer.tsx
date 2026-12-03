import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";
import { CONTACT, SITE, WHATSAPP_CHAT_URL } from "@/lib/site";
import { CopyrightBar } from "./copyright-bar";
import { SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t-2 border-marigold-400/70 bg-forest-900 text-cream-200">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:gap-12 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full"
            />
            <div className="leading-none">
              <p className="devanagari text-xl text-marigold-300">{SITE.wordmarkHindi}</p>
              <p className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cream-100">
                Trust
              </p>
            </div>
          </div>
          <p className="devanagari mt-6 text-lg leading-relaxed text-cream-300">
            {SITE.shloka[0]}
            <br />
            {SITE.shloka[1]}
          </p>
          <p className="mt-4 max-w-sm text-sm text-cream-300/80">{SITE.tagline}.</p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-marigold-300">
            Explore
          </h3>
          <ul className="mt-5 grid grid-flow-col grid-rows-4 gap-x-6 gap-y-2.5 text-[0.95rem]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-marigold-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-marigold-300">
            Contact
          </h3>
          <ul className="mt-5 space-y-2.5 text-[0.95rem] text-cream-300">
            <li>{SITE.address}</li>
            <li className={CONTACT.phones.length ? "" : "text-cream-300/60"}>
              Phone:{" "}
              {CONTACT.phones.length
                ? CONTACT.phones.map((phone, i) => (
                    <span key={phone}>
                      {i > 0 && " · "}
                      <FooterLink href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</FooterLink>
                    </span>
                  ))
                : "to be added"}
            </li>
            <li className={CONTACT.email ? "" : "text-cream-300/60"}>
              Email:{" "}
              {CONTACT.email ? (
                <FooterLink href={`mailto:${CONTACT.email}`}>{CONTACT.email}</FooterLink>
              ) : (
                "to be added"
              )}
            </li>
            <li className={CONTACT.whatsapp ? "" : "text-cream-300/60"}>
              WhatsApp:{" "}
              {CONTACT.whatsapp ? (
                <FooterLink href={WHATSAPP_CHAT_URL} external>
                  {CONTACT.whatsapp}
                </FooterLink>
              ) : (
                "to be added"
              )}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-marigold-300">
            Follow
          </h3>
          <div className="mt-5">
            <SocialLinks tone="dark" />
          </div>
          <p className="mt-4 max-w-[13rem] text-sm text-cream-300/70">
            Sewa, utsav and darshan updates from Vrindavan.
          </p>
        </div>
      </div>

      <CopyrightBar />
    </footer>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-cream-100 underline decoration-cream-300/40 underline-offset-4 transition hover:text-marigold-200 hover:decoration-marigold-200"
    >
      {children}
    </a>
  );
}
