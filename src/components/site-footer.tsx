import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";
import { CONTACT, SITE, WHATSAPP_CHAT_URL } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from "./icons";
import { CopyrightBar } from "./copyright-bar";
import { Jaali, Mandala, Toran } from "./ornaments";
import { SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="relative isolate mt-auto overflow-hidden bg-forest-900 text-cream-200">
      <Toran />
      <Jaali className="-z-10 text-marigold-300/[0.05]" />
      <div aria-hidden className="absolute -bottom-40 -left-40 -z-10 size-[30rem]">
        <Mandala className="slow-spin size-full text-marigold-300/10" />
      </div>
      <p
        aria-hidden
        className="devanagari pointer-events-none absolute right-4 bottom-10 -z-10 hidden text-[9rem] leading-none text-cream-50/[0.04] lg:block"
      >
        राधे राधे
      </p>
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
            {SITE.slogan[0]}
            <br />
            {SITE.slogan[1]}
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
          <ul className="mt-5 space-y-3 text-[0.95rem] text-cream-300">
            <ContactRow label="Address" icon={<PinIcon className="size-4" />}>
              {SITE.address}
            </ContactRow>
            <ContactRow label="Phone" icon={<PhoneIcon className="size-4" />}>
              {CONTACT.phones.length ? (
                CONTACT.phones.map((phone, i) => (
                  <span key={phone}>
                    {i > 0 && " · "}
                    <FooterLink href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</FooterLink>
                  </span>
                ))
              ) : (
                <Pending />
              )}
            </ContactRow>
            <ContactRow label="Email" icon={<MailIcon className="size-4" />}>
              {CONTACT.email ? (
                <FooterLink href={`mailto:${CONTACT.email}`}>{CONTACT.email}</FooterLink>
              ) : (
                <Pending />
              )}
            </ContactRow>
            <ContactRow label="WhatsApp" icon={<WhatsappIcon className="size-4" />}>
              {CONTACT.whatsapp ? (
                <FooterLink href={WHATSAPP_CHAT_URL} external>
                  {CONTACT.whatsapp}
                </FooterLink>
              ) : (
                <Pending />
              )}
            </ContactRow>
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

/** A contact line with a small marigold icon; the label is read out but not shown. */
function ContactRow({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden className="mt-1 shrink-0 text-marigold-300">
        {icon}
      </span>
      <span>
        <span className="sr-only">{label}: </span>
        {children}
      </span>
    </li>
  );
}

function Pending() {
  return <span className="text-cream-300/60">to be added</span>;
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
      className="text-cream-100 decoration-marigold-300/60 underline-offset-4 transition hover:text-marigold-200 hover:underline"
    >
      {children}
    </a>
  );
}
