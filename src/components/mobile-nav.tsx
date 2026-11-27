"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { DONATE } from "@/lib/nav";
import { MobileNavLinks, MobileNavList } from "./nav-links";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-11 items-center justify-center rounded-full text-forest-800 transition hover:bg-forest-50"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="size-6"
          aria-hidden
        >
          {open ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-cream-300 bg-cream-100 shadow-lift"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <Suspense fallback={<MobileNavList onNavigate={close} />}>
              <MobileNavLinks onNavigate={close} />
            </Suspense>
            <Link
              href={DONATE.href}
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center rounded-full bg-marigold-400 px-5 py-3 text-base font-semibold text-ink-900 shadow-soft transition hover:bg-marigold-500"
            >
              {DONATE.label} · {DONATE.hindi}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
