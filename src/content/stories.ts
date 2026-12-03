/**
 * Books the trust offers to read online, as PDFs under public/stories/.
 * Titles and credits are taken from each book's own title page.
 */
import type { ImageAsset } from "@/lib/site";

export type Book = {
  slug: string;
  /** Title as printed, in Devanagari. */
  hindi: string;
  /** Title in Roman letters. */
  title: string;
  /** Subtitle or edition line from the title page, in English. */
  subtitle?: string;
  /** Credit line, e.g. the author, presenter or editor. */
  credit: string;
  /** One or two lines on what the book holds. */
  about: string;
  pages: number;
  /** Size of the PDF in megabytes, rounded. */
  sizeMb: number;
  /** Whether the scan shows two facing pages per PDF page. */
  spreads?: boolean;
  cover: ImageAsset;
};

export const BOOKS: readonly Book[] = [
  {
    slug: "katha-haridas-bihari-ki",
    hindi: "कथा हरिदास बिहारी की",
    title: "Katha Haridas Bihari Ki",
    credit: "Acharya Prahlad Ballabh Goswami",
    about:
      "The founder's telling of the story of Swami Haridas Ji and Shri Banke Bihari Ji Maharaj: the appearance in Nidhivan and the leelas that followed.",
    pages: 83,
    sizeMb: 20,
    cover: { src: "/stories/covers/katha-haridas-bihari-ki.jpg", alt: "Cover of Katha Haridas Bihari Ki: Swami Haridas Ji with Shri Banke Bihari Ji in a painting." },
  },
  {
    slug: "kripa-shri-bihariji-ki",
    hindi: "कृपा श्रीबिहारीजी की",
    title: "Kripa Shri Bihari Ji Ki",
    subtitle: "With savaiya, kavitt and chalisa",
    credit: "Acharya Prahlad Ballabh Goswami",
    about:
      "Verses on the grace of Shri Bihari Ji: savaiya and kavitt to sing, and a chalisa to recite.",
    pages: 36,
    sizeMb: 8.7,
    spreads: true,
    cover: { src: "/stories/covers/kripa-shri-bihariji-ki.jpg", alt: "Cover of Kripa Shri Bihari Ji Ki, with a painting of Shri Banke Bihari Ji in his shringar." },
  },
  {
    slug: "jeevan-jyoti",
    hindi: "जीवन ज्योति",
    title: "Jeevan Jyoti",
    subtitle: "Light one lamp from another",
    credit: "Acharya Prahlad Ballabh Goswami",
    about:
      "Short sayings for daily life: on sewa, satsang, and keeping the mind on Bhagwan.",
    pages: 18,
    sizeMb: 5.1,
    spreads: true,
    cover: { src: "/stories/covers/jeevan-jyoti.jpg", alt: "Cover of Jeevan Jyoti, with a red Om inside a sunburst." },
  },
  {
    slug: "kripa-kor-granth",
    hindi: "कृपा कोर",
    title: "Kripa Kor",
    subtitle: "New edition of the Shri Swami Haridas felicitation volume",
    credit: "Presented by Padma Shri Mohan Swarup Bhatia and Acharya Prahlad Ballabh Goswami",
    about:
      "The felicitation volume on Swami Haridas Ji first published by the temple committee on Akshaya Tritiya, Samvat 2014, in a new edition from the trust.",
    pages: 104,
    sizeMb: 2.5,
    cover: { src: "/stories/covers/kripa-kor-granth.jpg", alt: "Title page of Kripa Kor." },
  },
  {
    slug: "shri-shri-kelimal-ju",
    hindi: "श्री श्री केलिमाल जू",
    title: "Shri Shri Kelimal Ju",
    subtitle: "With the eighteen Siddhant padas and writings on his life",
    credit: "Edited by Acharya Premvallabh Goswami “Haridas Charan”",
    about:
      "The vani of Swami Haridas Ji Maharaj, through whose worship Shri Banke Bihari Ji appeared: the Kelimal, the eighteen Siddhant padas, and his life.",
    pages: 42,
    sizeMb: 11.1,
    spreads: true,
    cover: { src: "/stories/covers/shri-shri-kelimal-ju.jpg", alt: "Title page of Shri Shri Kelimal Ju." },
  },
  {
    slug: "yugal-vinay",
    hindi: "युगल-विनय",
    title: "Yugal Vinay",
    credit: "Dil Dariyav",
    about: "A small booklet of verses in supplication to Shri Shyama-Shyam.",
    pages: 4,
    sizeMb: 0.8,
    spreads: true,
    cover: { src: "/stories/covers/yugal-vinay.jpg", alt: "Cover of Yugal Vinay, in pink print with a peacock feather." },
  },
];

/** Path of a book's PDF under public/. */
export function bookFile(book: Book) {
  return `/stories/${book.slug}.pdf`;
}
