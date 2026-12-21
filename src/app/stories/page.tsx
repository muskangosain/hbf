import type { Metadata } from "next";
import { Flourish, Jaali, Toran } from "@/components/ornaments";
import Image from "next/image";
import { PhoneIcon, WhatsappIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { BOOKS, bookFile, type Book } from "@/content/stories";
import { NAV_ITEMS } from "@/lib/nav";
import { CALL_URL, CONTACT, whatsappChatUrl } from "@/lib/site";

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
      <PrintedCopies />
    </>
  );
}

function PrintedCopies() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="reveal relative isolate overflow-hidden rounded-card bg-forest-800 px-6 pt-16 pb-12 text-cream-50 shadow-lift sm:px-12 lg:px-16 lg:pt-20 lg:pb-16">
        <Toran className="absolute top-0 right-0 left-0" />
        <Jaali className="-z-10 text-marigold-300/[0.07]" />
        <span
          aria-hidden
          className="devanagari absolute -right-4 -bottom-14 hidden text-[12rem] leading-none text-forest-700/40 select-none lg:block"
        >
          ग्रन्थ
        </span>
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="devanagari text-2xl text-marigold-300">छपी हुई पुस्तकें</p>
            <h2 className="mt-2 text-3xl text-cream-50 sm:text-4xl">Want a printed copy?</h2>
            <p className="mt-5 max-w-xl text-lg text-cream-200">
              The trust&apos;s books are also available in print at Shri Swami Haridas
              Mandir, Vrindavan. Message or call to ask for a copy, or to have one
              sent to you.
            </p>
          </div>
          <div className="grid max-w-sm grid-cols-2 gap-3 lg:ml-auto lg:w-full">
            <a
              href={whatsappChatUrl(
                "Radhe Radhe 🙏 I would like a printed copy of one of the trust's books. Please guide me.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${CONTACT.whatsapp}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-marigold-400 px-5 py-4 text-lg font-semibold text-ink-900 shadow-lift transition hover:bg-marigold-300 sm:px-7"
            >
              <WhatsappIcon className="size-6 shrink-0" />
              WhatsApp
            </a>
            <a
              href={CALL_URL}
              aria-label={`Call ${CONTACT.phones[0]}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cream-50 px-5 py-4 text-lg font-semibold text-forest-800 shadow-lift transition hover:bg-cream-200 sm:px-7"
            >
              <PhoneIcon className="size-6 shrink-0" />
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Library() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="devanagari text-2xl text-saffron-600">ग्रन्थ</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Books to read</h2>
          <Flourish className="mt-6" />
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
