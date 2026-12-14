import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";
import { blogPageHref, pageCount } from "@/content/blog";

type Props = { params: Promise<{ n: string }> };

export const dynamicParams = false;

/** Page 1 lives at /blog. */
export function generateStaticParams() {
  return Array.from({ length: pageCount - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = Number((await params).n);
  return {
    title: `Cleaning Tips and Guides, Page ${n}`,
    description: `Page ${n} of cleaning tips and guides from All Fresh Cleaning Services in Austin, TX.`,
    alternates: { canonical: blogPageHref(n) },
  };
}

export default async function BlogPagedPage({ params }: Props) {
  return <BlogList page={Number((await params).n)} />;
}
