import Image from "next/image";
import Link from "next/link";
import { DONATE, MENU_ITEMS } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream-300/80 bg-cream-100/90 backdrop-blur">
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label={SITE.name}>
          <Image
            src="/logo.png"
            alt=""
            width={44}
            height={44}
            priority
            className="size-11 rounded-full shadow-soft"
          />
          <span className="flex flex-col leading-none">
            <span className="devanagari text-xl text-saffron-600 transition group-hover:text-saffron-700">
              {SITE.wordmarkHindi}
            </span>
            <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-forest-800">
              Foundation
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-forest-800 transition hover:text-forest-900"
            >
              {item.label}
              <span
                aria-hidden
                className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-marigold-400 transition-transform duration-300 group-hover:scale-x-100"
              />
            </Link>
          ))}
          <Link
            href={DONATE.href}
            className="ml-3 rounded-full bg-marigold-400 px-5 py-2.5 text-[0.95rem] font-semibold text-ink-900 shadow-soft transition hover:bg-marigold-500"
          >
            {DONATE.label}
          </Link>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}

export function LotusMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 20c-3-1.8-5-5.2-5-9 2 .6 3.7 1.9 5 3.6 1.3-1.7 3-3 5-3.6 0 3.8-2 7.2-5 9Z" />
      <path d="M12 14.6V4" />
      <path d="M12 20c-4.8 0-8-2.4-9-5.5 2.2-.2 4.4.4 6.2 1.6" />
      <path d="M12 20c4.8 0 8-2.4 9-5.5-2.2-.2-4.4.4-6.2 1.6" />
    </svg>
  );
}
