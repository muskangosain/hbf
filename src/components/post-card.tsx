import Link from "next/link";
import { Lotus } from "@/components/ornaments";
import type { Post } from "@/lib/blog";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-cream-50 p-6 pt-8 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-saffron-500 via-marigold-400 to-lotus-400"
      />
      <span
        aria-hidden
        className="devanagari pointer-events-none absolute -right-2 -bottom-8 text-[7rem] leading-none text-marigold-200/45 transition group-hover:text-marigold-200/80"
      >
        {post.titleHi.charAt(0)}
      </span>
      <Lotus className="h-5 w-10" />
      <p className="mt-4 text-xs font-medium tracking-wide text-ink-300 uppercase">
        {post.dateLabel} · {post.readingMinutes} min read
      </p>
      <h3 className="mt-3 text-xl leading-snug transition group-hover:text-forest-600">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="devanagari mt-1 text-base text-earth-500">{post.titleHi}</p>
      <p className="mt-3 line-clamp-3 text-[0.95rem] text-ink-500">{post.excerpt}</p>
      <p className="relative mt-auto pt-5 text-sm font-semibold text-peacock-600">
        Read more <span className="inline-block transition group-hover:translate-x-1">→</span>
      </p>
    </article>
  );
}
