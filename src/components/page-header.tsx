type PageHeaderProps = {
  hindi: string;
  title: string;
  intro?: string;
};

export function PageHeader({ hindi, title, intro }: PageHeaderProps) {
  return (
    <section className="border-b border-cream-300 bg-cream-50/60">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="devanagari text-2xl text-saffron-600 sm:text-3xl">{hindi}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        <span aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-marigold-400" />
        {intro && <p className="mt-6 max-w-2xl text-lg text-ink-500">{intro}</p>}
      </div>
    </section>
  );
}

/** Placeholder body for a page whose content has not been written yet. */
export function ComingSoon({ what }: { what: string }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-card border border-dashed border-earth-300 bg-cream-50 p-8 text-center shadow-soft sm:p-12">
        <p className="devanagari text-2xl text-forest-700">शीघ्र ही</p>
        <p className="mt-2 font-display text-xl text-forest-800">
          {what} is being written.
        </p>
        <p className="mx-auto mt-3 max-w-md text-ink-500">
          This section will be built next. The layout, palette and navigation are in place.
        </p>
      </div>
    </section>
  );
}
