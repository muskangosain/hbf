"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveHref, MENU_ITEMS } from "@/lib/nav";

/**
 * Menu links with the current page marked. The pathname read lives here, in
 * the smallest leaf, so the rest of the header stays prerendered; callers
 * wrap it in Suspense with the plain list as the fallback.
 */
export function DesktopNavLinks() {
  return <DesktopNavList pathname={usePathname()} />;
}

export function MobileNavLinks({ onNavigate }: { onNavigate: () => void }) {
  return <MobileNavList pathname={usePathname()} onNavigate={onNavigate} />;
}

export function DesktopNavList({ pathname = "" }: { pathname?: string }) {
  return (
    <>
      {MENU_ITEMS.map((item) => {
        const active = isActiveHref(item.href, pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className="group relative rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-forest-800 transition hover:text-forest-900 aria-[current=page]:text-forest-900"
          >
            {item.label}
            <span
              aria-hidden
              className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-marigold-400 transition-transform duration-300 group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
            />
          </Link>
        );
      })}
    </>
  );
}

export function MobileNavList({
  pathname = "",
  onNavigate,
}: {
  pathname?: string;
  onNavigate: () => void;
}) {
  return (
    <ul className="divide-y divide-cream-300">
      {MENU_ITEMS.map((item) => {
        const active = isActiveHref(item.href, pathname);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className="relative flex items-baseline justify-between py-3.5 text-lg font-medium text-forest-800 aria-[current=page]:pl-4 aria-[current=page]:text-forest-900"
            >
              {active && (
                <span
                  aria-hidden
                  className="absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-full bg-marigold-400"
                />
              )}
              <span>{item.label}</span>
              <span className="devanagari text-base text-earth-500">{item.hindi}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
