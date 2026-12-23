import { POSTS, type Post } from "@/content/posts";

/**
 * Blog data layer.
 *
 * Shaped like a CMS client so the source can change without touching pages:
 * when Sanity is connected, replace the bodies of these functions with
 * GROQ queries and keep the signatures.
 */

export type { Post };

export async function getPosts(): Promise<Post[]> {
  // Newest first; posts on the same day keep the order they are listed in.
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getLatestPosts(limit = 3): Promise<Post[]> {
  const posts = await getPosts();
  return posts.slice(0, limit);
}

export async function getPost(slug: string): Promise<Post | null> {
  return POSTS.find((p) => p.slug === slug) ?? null;
}

export async function getPostSlugs(): Promise<string[]> {
  return POSTS.map((p) => p.slug);
}
