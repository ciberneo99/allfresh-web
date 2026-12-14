import Image from "next/image";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import {
  POSTS_PER_PAGE,
  blogPageHref,
  formatDate,
  pageCount,
  postHref,
  posts,
} from "@/content/blog";

const pageLink =
  "rounded-full border border-brand-dark bg-white px-4 py-2 text-sm font-medium text-brand-dark hover:bg-brand-dark hover:text-white";

export function BlogList({ page }: { page: number }) {
  const shown = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  return (
    <>
      <PageHero>
        <h1 className="text-4xl sm:text-5xl">Cleaning tips and guides</h1>
        <p className="mt-4 max-w-2xl text-lg">
          Practical advice for keeping homes and businesses clean, and for
          choosing the right cleaning service.
        </p>
      </PageHero>

      <Section tone="tint" labelledBy="articles-h">
        <h2 id="articles-h" className="sr-only">
          Articles, page {page} of {pageCount}
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.slug}>
              <Link
                href={postHref(p)}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {p.image && (
                  <Image
                    src={p.image.src}
                    alt=""
                    width={p.image.width}
                    height={p.image.height}
                    sizes="(min-width: 1152px) 360px, (min-width: 640px) 45vw, 90vw"
                    className="block aspect-[3/2] w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs">{formatDate(p.date)}</p>
                  <h3 className="mt-2 text-xl group-hover:text-brand-dark">{p.title}</h3>
                  <p className="mt-2 text-sm">{p.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <nav aria-label="Blog pages" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-2">
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <Link
                  href={blogPageHref(n)}
                  aria-current={n === page ? "page" : undefined}
                  className={`${pageLink} aria-[current=page]:bg-brand-dark aria-[current=page]:text-white`}
                >
                  <span className="sr-only">Page </span>
                  {n}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Section>
    </>
  );
}
