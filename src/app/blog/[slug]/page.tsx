import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flourish, Lotus } from "@/components/ornaments";
import { getPost, getPostSlugs, type Post } from "@/lib/blog";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article>
      <header className="border-b border-cream-300 bg-cream-50/60">
        <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Link
            href="/blog"
            className="text-sm font-semibold text-peacock-600 underline-offset-4 hover:underline"
          >
            ← All posts
          </Link>
          <p className="mt-6 text-xs font-medium tracking-wide text-ink-300 uppercase">
            {post.dateLabel} · {post.readingMinutes} min read
          </p>
          {post.hindi ? (
            <>
              <h1 lang="hi" className="devanagari mt-3 text-3xl leading-snug text-saffron-600 sm:text-4xl sm:leading-snug">
                {post.titleHi}
              </h1>
              {post.subtitleHi && (
                <p lang="hi" className="devanagari mt-3 text-xl leading-snug text-earth-500">
                  {post.subtitleHi}
                </p>
              )}
              <p className="mt-4 font-display text-2xl text-forest-800 italic">{post.title}</p>
              {post.subtitle && <p className="mt-1 text-ink-500">{post.subtitle}</p>}
            </>
          ) : (
            <>
              <h1 className="mt-3 text-4xl sm:text-5xl">{post.title}</h1>
              <p className="devanagari mt-3 text-2xl text-saffron-600">{post.titleHi}</p>
            </>
          )}
          <Flourish className="mt-6" />
          <p className="mt-6 text-ink-500">{post.author}</p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        {post.hindi ? (
          <FounderText post={post} hindi={post.hindi} />
        ) : (
          <div className="space-y-6 text-lg leading-relaxed text-ink-700">
            {post.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        )}
        <p className="devanagari mt-14 text-center text-2xl text-marigold-600">राधे राधे</p>
      </div>
    </article>
  );
}

/**
 * The founder's Hindi as he wrote it, then the English rendering. English
 * paragraphs follow the Hindi paragraphs in order; a quoted verse gets the
 * post's `verseEnglish` in the same place.
 */
function FounderText({ post, hindi }: { post: Post; hindi: NonNullable<Post["hindi"]> }) {
  let next = 0;
  const english = hindi.blocks.map((block) =>
    typeof block === "string"
      ? { kind: "p" as const, text: post.body[next++] }
      : "verse" in block
        ? { kind: "verse" as const, text: post.verseEnglish }
        : { kind: "heading" as const, text: block.english },
  );
  // Any English paragraphs beyond the Hindi ones still show.
  const rest = post.body.slice(next);

  return (
    <>
      <section lang="hi" aria-label="मूल पाठ">
        {hindi.opening && (
          <p className="devanagari mb-5 text-xl text-earth-500">{hindi.opening}</p>
        )}
        <div className="space-y-5 border-l-4 border-marigold-400 pl-5 text-xl leading-relaxed text-forest-900 sm:pl-6 sm:text-[1.35rem] sm:leading-relaxed">
          {hindi.blocks.map((block, i) =>
            typeof block === "string" ? (
              <p key={i}>{block}</p>
            ) : "verse" in block ? (
              <Verse key={i} lines={block.verse} />
            ) : (
              <h2 key={i} className="devanagari mt-12 text-2xl leading-snug text-saffron-600">
                {block.heading}
              </h2>
            ),
          )}
        </div>
        {hindi.signature && (
          <p className="devanagari mt-6 text-right text-xl text-saffron-600">— {hindi.signature}</p>
        )}
      </section>

      <section lang="en" className="mt-14 border-t border-cream-300 pt-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-ink-300 uppercase">
          In English
        </p>
        <div className="mt-5 space-y-6 text-lg leading-relaxed text-ink-700">
          {english.map((item, i) => {
            if (!item.text) return null;
            if (item.kind === "p") return <p key={i}>{item.text}</p>;
            if (item.kind === "heading")
              return (
                <h2 key={i} className="mt-10 text-2xl">
                  {item.text}
                </h2>
              );
            return (
              <blockquote key={i} className="border-l-2 border-marigold-300 pl-5 font-display text-ink-500 italic">
                {item.text}
              </blockquote>
            );
          })}
          {rest.map((paragraph, i) => (
            <p key={`r${i}`}>{paragraph}</p>
          ))}
        </div>
      </section>
    </>
  );
}

/** A quoted verse from the vani, set apart on a marigold panel. */
function Verse({ lines }: { lines: readonly string[] }) {
  return (
    <blockquote className="relative my-8 rounded-card bg-marigold-50 px-6 py-6 text-center ring-1 ring-marigold-200">
      <Lotus className="mx-auto mb-3 h-5 w-10" />
      {lines.map((line) => (
        <span key={line} className="devanagari block text-xl leading-loose text-saffron-700 sm:text-2xl">
          {line}
        </span>
      ))}
    </blockquote>
  );
}
