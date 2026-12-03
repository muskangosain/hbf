import { BrandIcon } from "@/components/brand-icons";
import { SOCIALS } from "@/lib/site";

type Props = {
  /** `tile` is the large labelled grid for the contact section; `row` is compact for the footer. */
  variant?: "tile" | "row";
  /** Colour scheme for the surface the links sit on. */
  tone?: "light" | "dark";
};

/**
 * Web links open in a new tab. mailto: and tel: must not, or the browser
 * opens a blank tab and the hand-off to the mail or phone app can silently fail.
 */
function external(href: string) {
  return /^https?:/i.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function SocialLinks({ variant = "row", tone = "light" }: Props) {
  if (variant === "tile") {
    return (
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3">
        {SOCIALS.map((s) => {
          const inner = (
            <>
              <BrandIcon brand={s.key} className="size-8" />
              <span className="text-xs font-semibold tracking-wide">{s.label}</span>
            </>
          );
          return (
            <li key={s.key}>
              {s.href ? (
                <a
                  href={s.href}
                  {...external(s.href)}
                  aria-label={s.label}
                  className="flex flex-col items-center gap-2.5 rounded-xl border border-cream-300 bg-cream-50 px-3 py-5 text-forest-800 shadow-soft transition hover:-translate-y-0.5 hover:border-marigold-400 hover:text-forest-900 hover:shadow-lift"
                >
                  {inner}
                </a>
              ) : (
                <span
                  aria-disabled
                  title="Link coming soon"
                  className="flex cursor-not-allowed flex-col items-center gap-2.5 rounded-xl border border-dashed border-earth-300 bg-cream-100 px-3 py-5 text-ink-300"
                >
                  {inner}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  const base = "flex size-10 items-center justify-center rounded-full transition";
  const live =
    tone === "dark"
      ? `${base} bg-cream-50 hover:-translate-y-0.5 hover:bg-marigold-200`
      : `${base} border border-cream-300 bg-cream-50 shadow-soft hover:-translate-y-0.5 hover:border-marigold-400`;
  const dead =
    tone === "dark"
      ? `${base} cursor-not-allowed border border-forest-700 bg-forest-800/60 opacity-60`
      : `${base} cursor-not-allowed border border-dashed border-earth-300 bg-cream-100 opacity-60`;

  return (
    <ul className="grid w-fit grid-cols-3 gap-2">
      {SOCIALS.map((s) => (
        <li key={s.key}>
          {s.href ? (
            <a href={s.href} {...external(s.href)} aria-label={s.label} className={live}>
              <BrandIcon brand={s.key} className="size-5" />
            </a>
          ) : (
            <span aria-disabled title={`${s.label}: link coming soon`} className={dead}>
              <BrandIcon brand={s.key} className="size-5" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
