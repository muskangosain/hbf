import { useId } from "react";

/**
 * Devotional ornaments drawn in SVG so they stay crisp, weigh almost nothing
 * and take their colours from the theme tokens. All are decorative (aria-hidden).
 */

/**
 * A toran: the marigold and mango-leaf garland hung over a doorway for a
 * festival. Repeats edge to edge; place it at the top of a banner.
 */
export function Toran({ className = "" }: { className?: string }) {
  const id = `toran-${useId().replace(/:/g, "")}`;
  return (
    <svg aria-hidden className={`block h-11 w-full ${className}`} preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="56" height="44" patternUnits="userSpaceOnUse">
          {/* the string the garland hangs from */}
          <path d="M0 5 Q28 13 56 5" fill="none" stroke="var(--color-earth-600)" strokeWidth="1.5" />
          {/* mango leaves at the tie points */}
          <Leaf x={0} />
          <Leaf x={56} />
          {/* a strand of two marigolds */}
          <line x1="28" y1="9" x2="28" y2="34" stroke="var(--color-earth-600)" strokeWidth="1" />
          <Marigold cx={28} cy={18} r={7.5} />
          <Marigold cx={28} cy={33} r={5.5} tone="saffron" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function Leaf({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 5)`}>
      <path d="M0 0 C-6 9 -5 20 0 27 C5 20 6 9 0 0Z" fill="var(--color-forest-500)" />
      <path d="M0 2 V25" stroke="var(--color-forest-700)" strokeWidth="0.8" />
    </g>
  );
}

function Marigold({
  cx,
  cy,
  r,
  tone = "marigold",
}: {
  cx: number;
  cy: number;
  r: number;
  tone?: "marigold" | "saffron";
}) {
  const outer = tone === "marigold" ? "var(--color-marigold-400)" : "var(--color-saffron-500)";
  const inner = tone === "marigold" ? "var(--color-marigold-300)" : "var(--color-saffron-400)";
  return (
    <g>
      {/* ruffled rim: a dashed thick stroke reads as petals */}
      <circle cx={cx} cy={cy} r={r} fill={outer} stroke={outer} strokeWidth="2.5" strokeDasharray="2 1.4" />
      <circle cx={cx} cy={cy} r={r * 0.6} fill={inner} stroke={outer} strokeWidth="1.2" strokeDasharray="1.4 1" />
      <circle cx={cx} cy={cy} r={r * 0.22} fill="var(--color-saffron-600)" />
    </g>
  );
}

/** A small lotus, used as a divider mark in place of a plain rule. */
export function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 20" className={className}>
      <path d="M20 18 C13 19 6 17 2 12 C8 11 15 13 20 18Z" fill="var(--color-lotus-400)" />
      <path d="M20 18 C27 19 34 17 38 12 C32 11 25 13 20 18Z" fill="var(--color-lotus-400)" />
      <path d="M20 18 C14 17 10 12 9 6 C14 7.5 18 11.5 20 18Z" fill="var(--color-saffron-400)" />
      <path d="M20 18 C26 17 30 12 31 6 C26 7.5 22 11.5 20 18Z" fill="var(--color-saffron-400)" />
      <path d="M20 2 C23.5 7 23.5 13 20 18 C16.5 13 16.5 7 20 2Z" fill="var(--color-marigold-400)" />
    </svg>
  );
}

/**
 * Lotus with a fading line either side (centred) or to its right (start).
 * Replaces the short gold bar under headings.
 */
export function Flourish({
  align = "start",
  tone = "light",
  className = "",
}: {
  align?: "start" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const line = tone === "dark" ? "via-marigold-300/70" : "via-marigold-400";
  return (
    <span
      aria-hidden
      className={`flex items-center gap-2 ${align === "center" ? "mx-auto justify-center" : ""} w-40 ${className}`}
    >
      {align === "center" && (
        <span className={`h-px flex-1 bg-linear-to-r from-transparent ${line} to-marigold-400`} />
      )}
      <Lotus className="h-5 w-10 shrink-0" />
      <span className={`h-px flex-1 bg-linear-to-l from-transparent ${line} to-marigold-400`} />
    </span>
  );
}

/**
 * A jaali, the carved stone lattice of Braj temples, as a full-cover layer.
 * Colour it with a text colour class, e.g. `text-marigold-300/15`.
 */
export function Jaali({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`jaali pointer-events-none absolute inset-0 ${className}`} />;
}

/** A line-drawn mandala, for slow-turning watermarks behind bands. */
export function Mandala({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const small = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      aria-hidden
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      className={className}
    >
      <circle r="98" />
      <circle r="92" strokeDasharray="1 3" />
      {small.map((a) => (
        <path key={`s${a}`} transform={`rotate(${a})`} d="M0 -90 C5 -82 5 -76 0 -70 C-5 -76 -5 -82 0 -90Z" />
      ))}
      <circle r="68" />
      {petals.map((a) => (
        <path key={`p${a}`} transform={`rotate(${a})`} d="M0 -66 C12 -52 12 -36 0 -24 C-12 -36 -12 -52 0 -66Z" />
      ))}
      {petals.map((a) => (
        <path key={`q${a}`} transform={`rotate(${a + 11.25})`} d="M0 -58 C6 -48 6 -40 0 -32 C-6 -40 -6 -48 0 -58Z" />
      ))}
      <circle r="22" />
      {small.slice(0, 12).map((a, i) => (
        <path key={`c${i}`} transform={`rotate(${a * 2})`} d="M0 -20 C4 -14 4 -10 0 -6 C-4 -10 -4 -14 0 -20Z" />
      ))}
      <circle r="4" />
    </svg>
  );
}

/** A peacock feather, the bird of Braj and of the trust's own logo. */
export function PeacockFeather({ className = "" }: { className?: string }) {
  const barbs = Array.from({ length: 18 }, (_, i) => 70 + i * 7.5);
  return (
    <svg aria-hidden viewBox="0 0 80 220" className={className}>
      {barbs.map((y, i) => {
        const spread = 26 - i * 0.9;
        return (
          <g key={y} stroke="var(--color-forest-400)" strokeWidth="0.9" opacity={0.75}>
            <path d={`M40 ${y} Q${40 - spread * 0.6} ${y - 6} ${40 - spread} ${y - 16}`} fill="none" />
            <path d={`M40 ${y} Q${40 + spread * 0.6} ${y - 6} ${40 + spread} ${y - 16}`} fill="none" />
          </g>
        );
      })}
      <path d="M40 218 Q38 140 40 64" stroke="var(--color-earth-300)" strokeWidth="1.6" fill="none" />
      <ellipse cx="40" cy="44" rx="26" ry="36" fill="var(--color-forest-400)" opacity="0.85" />
      <ellipse cx="40" cy="46" rx="19" ry="27" fill="var(--color-marigold-500)" />
      <ellipse cx="40" cy="48" rx="14" ry="20" fill="var(--color-peacock-500)" />
      <ellipse cx="40" cy="51" rx="8" ry="11" fill="var(--color-peacock-800)" />
    </svg>
  );
}

/** Marigold and rose petals drifting down. Hidden when the visitor prefers less motion. */
export function FallingPetals({ count = 14 }: { count?: number }) {
  // Fixed spread so the server and client render the same markup.
  const petals = Array.from({ length: count }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    delay: (i * 1.7) % 12,
    duration: 11 + ((i * 5) % 9),
    size: 9 + ((i * 3) % 7),
    tone: i % 3,
  }));
  return (
    <span aria-hidden className="petals pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <span
          key={i}
          className={`petal ${["bg-marigold-400", "bg-saffron-400", "bg-lotus-300"][p.tone]}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.75,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </span>
  );
}
