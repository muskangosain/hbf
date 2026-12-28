import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { NAV_ITEMS } from "@/lib/nav";
import { SITE } from "@/lib/site";

/**
 * Every public page, for search engines: the menu pages, the blog and each
 * founder post. Unlinked pages (the styleguide) are left out on purpose.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE.url, changeFrequency: "weekly", priority: 1 },
    ...NAV_ITEMS.filter((item) => item.href !== "/").map((item) => ({
      url: `${SITE.url}${item.href}`,
      changeFrequency: "monthly" as const,
      priority: item.href === "/sewa" || item.href === "/donate" ? 0.9 : 0.8,
    })),
    { url: `${SITE.url}/blog`, changeFrequency: "weekly", priority: 0.7 },
  ];

  const posts = (await getPosts()).map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
