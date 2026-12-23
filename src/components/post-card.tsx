import Link from "next/link";
import { Lotus } from "@/components/ornaments";
import type { Post } from "@/lib/blog";

/** The founder's first paragraph, for the card's opening lines. */
function firstHindiParagraph(post: Post) {
  return post.hindi?.blocks.find((b): b is string => typeof b === "string") ?? null;
}

/**
 * A post on the home page and the blog list. For the founder's own posts the
 * card leads with his Hindi headline and the opening of his text, with the
 * English title beneath; other posts lead with English.
 */
export function PostCard({ post }: { post: Post }) {
  const opening = firstHindiParagraph(post);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-cream-50 p-6 pt-8 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-saffron-500 via-marigold-400 to-lotus-400"
      />
      <Lotus className="h-5 w-10" />
      <p className="mt-4 text-xs font-medium tracking-wide text-ink-300 uppercase">
        {post.dateLabel} · {post.readingMinutes} min read
      </p>

      {opening ? (
        <>
          <h3
            lang="hi"
            className="devanagari mt-3 text-xl leading-snug text-saffron-600 transition group-hover:text-saffron-700"
          >
            <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
              {post.titleHi}
            </Link>
          </h3>
          <p className="mt-2 font-display text-[0.95rem] text-forest-800 italic">{post.title}</p>
          <p lang="hi" className="mt-4 line-clamp-4 text-[1.02rem] leading-relaxed text-ink-700">
            {opening}
          </p>
        </>
      ) : (
        <>
          <h3 className="mt-3 text-xl leading-snug transition group-hover:text-forest-600">
            <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
              {post.title}
            </Link>
          </h3>
          <p className="devanagari mt-1 text-base text-earth-500">{post.titleHi}</p>
          <p className="mt-3 line-clamp-3 text-[0.95rem] text-ink-500">{post.excerpt}</p>
        </>
      )}

      <p className="relative mt-auto pt-5 text-sm font-semibold text-peacock-600">
        {opening ? "पूरा पढ़ें · Read more" : "Read more"}{" "}
        <span className="inline-block transition group-hover:translate-x-1">→</span>
      </p>
    </article>
  );
}
