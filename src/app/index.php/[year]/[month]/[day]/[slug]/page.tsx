import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostView, postMetadata } from "@/components/PostView";
import { getMigratedPost, migratedPosts } from "@/content/blog";

/** Articles migrated from WordPress keep their old addresses. */
type Props = {
  params: Promise<{ year: string; month: string; day: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return migratedPosts.map(({ year, month, day, slug }) => ({ year, month, day, slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getMigratedPost((await params).slug);
  return post ? postMetadata(post) : {};
}

export default async function MigratedPostPage({ params }: Props) {
  const post = getMigratedPost((await params).slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
