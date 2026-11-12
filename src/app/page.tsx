/*
  Temporary design-preview page.
  Shows the palette and type system so the direction can be approved.
  Replaced by the real home page once sections are built.
*/

const families = [
  {
    name: "Forest",
    hindi: "तुलसी",
    note: "Primary. Nav, headings, footer.",
    swatches: ["bg-forest-100", "bg-forest-300", "bg-forest-500", "bg-forest-700", "bg-forest-900"],
  },
  {
    name: "Marigold",
    hindi: "गेंदा",
    note: "Accent. Buttons, highlights, Donate.",
    swatches: ["bg-marigold-100", "bg-marigold-300", "bg-marigold-400", "bg-marigold-600", "bg-marigold-800"],
  },
  {
    name: "Saffron",
    hindi: "केसर",
    note: "Warm emphasis. Badges, aarti timings.",
    swatches: ["bg-saffron-300", "bg-saffron-400", "bg-saffron-500", "bg-saffron-600", "bg-saffron-700"],
  },
  {
    name: "Lotus",
    hindi: "कमल",
    note: "Soft highlight. Cards, dividers.",
    swatches: ["bg-lotus-100", "bg-lotus-300", "bg-lotus-500", "bg-lotus-600", "bg-lotus-700"],
  },
  {
    name: "Peacock",
    hindi: "मोर",
    note: "Cool contrast. Links, icons.",
    swatches: ["bg-peacock-100", "bg-peacock-300", "bg-peacock-500", "bg-peacock-700", "bg-peacock-800"],
  },
  {
    name: "Earth",
    hindi: "मिट्टी",
    note: "Grounding. Borders, captions.",
    swatches: ["bg-earth-100", "bg-earth-300", "bg-earth-500", "bg-earth-600", "bg-earth-800"],
  },
  {
    name: "Cream",
    hindi: "कागज़",
    note: "Backgrounds. Page and section surfaces.",
    swatches: ["bg-cream-50", "bg-cream-100", "bg-cream-200", "bg-cream-300", "bg-cream-400"],
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-marigold-600">
        Design preview
      </p>
      <h1 className="mt-3 text-4xl sm:text-5xl">Shri Haridas Bihari Foundation</h1>
      <p className="devanagari mt-4 text-2xl text-forest-700 sm:text-3xl">
        नमः कुञ्ज बिहारिण्यै, नमः कुञ्ज बिहारिणे।
        <br />
        स्वामी श्री हरिदासाय, गुरूणां गुरुवे नमः।।
      </p>
      <p className="mt-6 max-w-2xl text-lg text-ink-500">
        A nature-led devotional palette and type system. This page is a
        placeholder and will be replaced by the real home page, section by
        section.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <button className="rounded-full bg-marigold-400 px-6 py-3 font-semibold text-ink-900 shadow-soft transition hover:bg-marigold-500">
          Donate / दान करें
        </button>
        <button className="rounded-full bg-forest-700 px-6 py-3 font-semibold text-cream-50 shadow-soft transition hover:bg-forest-800">
          Book a Seva
        </button>
        <button className="rounded-full border-2 border-forest-700 px-6 py-3 font-semibold text-forest-700 transition hover:bg-forest-50">
          Watch Live Darshan
        </button>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl">Palette</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {families.map((f) => (
            <div
              key={f.name}
              className="rounded-card border border-border bg-cream-50 p-5 shadow-soft"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg">{f.name}</h3>
                <span className="devanagari text-lg text-earth-600">{f.hindi}</span>
              </div>
              <p className="mt-1 text-sm text-ink-500">{f.note}</p>
              <div className="mt-4 flex overflow-hidden rounded-lg">
                {f.swatches.map((s) => (
                  <div key={s} className={`${s} h-12 flex-1`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl">Type</h2>
        <div className="mt-6 space-y-6 rounded-card border border-border bg-cream-50 p-6 shadow-soft">
          <div>
            <p className="text-xs uppercase tracking-widest text-ink-300">
              Display, Playfair Display
            </p>
            <p className="mt-1 font-display text-4xl font-semibold text-forest-800">
              Seva, Satsang and Service in Vrindavan
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-ink-300">
              Devanagari display, Yatra One
            </p>
            <p className="devanagari mt-1 text-4xl text-saffron-600">
              श्री हरिदास बिहारी फ़ाउंडेशन
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-ink-300">
              Body, Mukta (Latin and Devanagari)
            </p>
            <p className="mt-1 max-w-2xl">
              Thakur Shri Banke Bihari Ji Maharaj is like the deep ocean of love,
              charming beauty and eternal ecstasy. ठाकुर श्री बांके बिहारी जी
              महाराज प्रेम, सौंदर्य और आनंद के गहरे सागर के समान हैं।
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
