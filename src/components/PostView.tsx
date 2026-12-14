import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButtons, PageHero, Section } from "@/components/ui";
import { SITE_URL, business } from "@/config/site";
import { type Post, formatDate, postHref, posts } from "@/content/blog";
import { JsonLd } from "@/lib/jsonld";

export function postMetadata(post: Post): Metadata {
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: postHref(post) },
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: business.name,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      modifiedTime: post.modified,
      images: post.image
        ? [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }]
        : undefined,
    },
  };
}

export function PostView({ post }: { post: Post }) {
  // The three articles published just before this one (wrapping around).
  const at = posts.indexOf(post);
  const more = [1, 2, 3].map((i) => posts[(at + i) % posts.length]);
  const publisher = { "@id": `${SITE_URL}/#business` };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.modified,
          mainEntityOfPage: `${SITE_URL}${postHref(post)}`,
          ...(post.image ? { image: `${SITE_URL}${post.image.src}` } : {}),
          author: publisher,
          publisher,
        }}
      />

      <PageHero>
        <nav aria-label="Breadcrumb" className="text-sm">
          <Link href="/blog" className="underline underline-offset-4">
            Blog
          </Link>
        </nav>
        <h1 className="mt-4 max-w-4xl text-3xl sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
      </PageHero>

      <Section>
        <article className="mx-auto max-w-3xl">
          {post.image && (
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              priority
              sizes="(min-width: 800px) 768px, 90vw"
              className="mb-8 block h-auto w-full rounded-[1.5rem]"
            />
          )}
          <div className="post-content" dangerouslySetInnerHTML={{ __html: post.html }} />
          <div className="mt-10">
            <CtaButtons />
          </div>
        </article>
      </Section>

      <Section tone="tint" labelledBy="more-h">
        <h2 id="more-h" className="text-2xl sm:text-3xl">
          More articles
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {more.map((p) => (
            <li key={p.slug}>
              <Link
                href={postHref(p)}
                className="block h-full rounded-[1.5rem] bg-white p-6 font-medium text-navy shadow-sm hover:text-brand-dark"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
