import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";
import { CONTACT, SITE } from "@/lib/site";
import { LotusMark } from "./site-header";
import { SocialLinks } from "./social-links";
import { Year } from "./year";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-forest-900 text-cream-200">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-marigold-400 text-forest-900">
              <LotusMark className="size-6" />
            </span>
            <div className="leading-none">
              <p className="devanagari text-xl text-marigold-300">{SITE.wordmarkHindi}</p>
              <p className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cream-100">
                Foundation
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
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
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
            <li className={CONTACT.phone ? "" : "text-cream-300/60"}>
              Phone: {CONTACT.phone || "to be added"}
            </li>
            <li className={CONTACT.email ? "" : "text-cream-300/60"}>
              Email: {CONTACT.email || "to be added"}
            </li>
            <li className={CONTACT.whatsapp ? "" : "text-cream-300/60"}>
              WhatsApp: {CONTACT.whatsapp || "to be added"}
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
        </div>
      </div>

      <div className="border-t border-forest-800">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-cream-300/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © <Year /> {SITE.name}. All rights reserved.
          </p>
          <p className="devanagari text-base text-marigold-300/80">राधे राधे</p>
        </div>
      </div>
    </footer>
  );
}
