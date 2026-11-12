import Link from "next/link";
import type { Post } from "@/lib/blog";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full flex-col rounded-card border border-border bg-cream-50 p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
      <p className="text-xs font-medium tracking-wide text-ink-300 uppercase">
        {post.dateLabel} · {post.readingMinutes} min read
      </p>
      <h3 className="mt-3 text-xl leading-snug transition group-hover:text-forest-600">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="devanagari mt-1 text-base text-earth-500">{post.titleHi}</p>
      <p className="mt-3 line-clamp-3 text-[0.95rem] text-ink-500">{post.excerpt}</p>
      <p className="mt-auto pt-5 text-sm font-semibold text-peacock-600">Read more →</p>
    </article>
  );
}
