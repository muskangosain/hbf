import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPostSlugs } from "@/lib/blog";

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
          <h1 className="mt-3 text-4xl sm:text-5xl">{post.title}</h1>
          <p className="devanagari mt-3 text-2xl text-saffron-600">{post.titleHi}</p>
          <p className="mt-6 text-ink-500">{post.author}</p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6 text-lg leading-relaxed text-ink-700">
          {post.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <p className="devanagari mt-14 text-center text-2xl text-marigold-600">राधे राधे</p>
      </div>
    </article>
  );
}
