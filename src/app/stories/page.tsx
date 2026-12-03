import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { BOOKS, bookFile, type Book } from "@/content/stories";
import { NAV_ITEMS } from "@/lib/nav";

const item = NAV_ITEMS.find((i) => i.href === "/stories")!;

export const metadata: Metadata = {
  title: item.title,
  description:
    "Read the trust's books online: the founder's telling of the story of Shri Haridas Bihari, the vani of Swami Haridas Ji, and verses on the grace of Shri Bihari Ji. Free to read or download.",
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        hindi={item.hindi}
        title={item.title}
        intro="The trust's books, free to read: the founder's own telling of the story of Shri Haridas Bihari, the vani of Swami Haridas Ji, and verses to sing. Open any book in your browser, or download it to read later."
      />
      <Library />
    </>
  );
}

function Library() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="devanagari text-2xl text-saffron-600">ग्रन्थ</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Books to read</h2>
          <span aria-hidden className="mt-6 block h-1 w-16 rounded-full bg-marigold-400" />
        </div>
        <p className="max-w-md text-[0.95rem] text-ink-500">
          Each book is a PDF. Read opens it in a new tab; Download saves it to your
          phone or computer for reading offline.
        </p>
      </div>

      <ul className="mt-10 grid gap-6 lg:grid-cols-2">
        {BOOKS.map((book) => (
          <li key={book.slug}>
            <BookCard book={book} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function BookCard({ book }: { book: Book }) {
  const file = bookFile(book);
  return (
    <article className="grid h-full grid-cols-[6.5rem_1fr] grid-rows-[auto_1fr] gap-x-4 gap-y-4 rounded-card border border-border bg-cream-50 p-5 shadow-soft sm:grid-cols-[10rem_1fr] sm:gap-x-6 sm:p-6">
      <a
        href={file}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Read ${book.title}`}
        className="relative block aspect-[3/4] self-start overflow-hidden rounded-lg border border-cream-300 bg-cream-200 shadow-soft transition hover:shadow-lift sm:row-span-2"
      >
        <Image
          src={book.cover.src}
          alt={book.cover.alt}
          fill
          sizes="(min-width: 640px) 160px, 104px"
          className="object-cover object-top"
        />
      </a>

      <div className="min-w-0 self-center sm:self-start">
        <p lang="hi" className="devanagari text-2xl leading-tight text-saffron-600">
          {book.hindi}
        </p>
        <h3 className="mt-1 text-xl">{book.title}</h3>
        {book.subtitle && <p className="mt-1 text-sm text-earth-500">{book.subtitle}</p>}
        <p className="mt-2 text-sm font-medium text-ink-700">{book.credit}</p>
      </div>

      <div className="col-span-2 flex min-w-0 flex-col sm:col-span-1 sm:col-start-2">
        <p className="text-[0.95rem] text-ink-500">{book.about}</p>
        <p className="mt-3 text-xs font-semibold tracking-wide text-ink-300 uppercase">
          {book.pages} {book.spreads ? "sheets, two pages each" : "pages"} · {formatMb(book.sizeMb)} · PDF
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <a
            href={file}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-marigold-400 px-5 py-2.5 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-marigold-500"
          >
            Read
          </a>
          <a
            href={file}
            download={`${book.title}.pdf`}
            className="inline-flex items-center justify-center rounded-full border border-forest-700 px-5 py-2.5 text-sm font-semibold text-forest-800 transition hover:bg-forest-50"
          >
            Download
          </a>
        </div>
      </div>
    </article>
  );
}

function formatMb(mb: number) {
  return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
}
