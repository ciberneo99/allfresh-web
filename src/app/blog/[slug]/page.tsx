import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostView, postMetadata } from "@/components/PostView";
import { getNewPost, newPosts } from "@/content/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return newPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getNewPost((await params).slug);
  return post ? postMetadata(post) : {};
}

export default async function NewPostPage({ params }: Props) {
  const post = getNewPost((await params).slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
