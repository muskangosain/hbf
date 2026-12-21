import Link from "next/link";
import { Flourish, Jaali } from "@/components/ornaments";
import { PostCard } from "@/components/post-card";
import { getLatestPosts } from "@/lib/blog";

/** Section 4: latest writing by the founder. */
export async function FounderBlogs() {
  const posts = await getLatestPosts(3);

  return (
    <section id="blog" className="relative isolate border-y border-cream-300 bg-cream-200/60">
      <Jaali className="-z-10 text-earth-300/15" />
      <div className="reveal mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="devanagari text-2xl text-saffron-600">संस्थापक की कलम से</p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">From the founder</h2>
            <Flourish className="mt-6" />
            <p className="mt-6 max-w-xl text-lg text-ink-500">
              Reflections on sewa, the mandir and life in Vrindavan, written by
              the founder of the trust.
            </p>
          </div>
          <Link
            href="/blog"
            className="shrink-0 rounded-full border-2 border-forest-700 px-6 py-3 text-base font-semibold text-forest-700 transition hover:bg-forest-50"
          >
            All posts
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <div key={post.slug} className="relative">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
