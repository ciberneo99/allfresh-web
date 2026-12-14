/**
 * Two sources:
 * - blog-posts.json: articles migrated from WordPress (2026-12-13). They have
 *   year/month/day and keep their old /index.php/... addresses.
 * - blog-new.json: articles written since, served at /blog/<slug>.
 *   See docs/BLOG-AUTOMATION.md.
 * `html` is rendered as is, so it is limited to a small allowlist of tags,
 * enforced by scripts/check-blog.mjs before every build.
 */
import added from "./blog-new.json";
import migrated from "./blog-posts.json";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  modified: string;
  image: { src: string; width: number; height: number; alt: string } | null;
  html: string;
  year?: string;
  month?: string;
  day?: string;
};

export const migratedPosts = migrated;
export const newPosts: Post[] = added;

/** Newest first. */
export const posts: Post[] = [...newPosts, ...migratedPosts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const postHref = (p: Post) =>
  p.year ? `/index.php/${p.year}/${p.month}/${p.day}/${p.slug}` : `/blog/${p.slug}`;

export const getMigratedPost = (slug: string): Post | undefined =>
  migratedPosts.find((p) => p.slug === slug);
export const getNewPost = (slug: string) => newPosts.find((p) => p.slug === slug);

export const POSTS_PER_PAGE = 12;
export const pageCount = Math.ceil(posts.length / POSTS_PER_PAGE);
export const blogPageHref = (n: number) => (n === 1 ? "/blog" : `/blog/page/${n}`);

/** "2026-12-12" -> "December 12, 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
