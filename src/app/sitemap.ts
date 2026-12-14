import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { areaHref, areas } from "@/content/areas";
import { blogPageHref, pageCount, postHref, posts } from "@/content/blog";
import { services } from "@/content/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // /privacy is intentionally omitted until the draft is approved.
  const paths = [
    "/",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/service-areas",
    ...areas.map((a) => areaHref(a.slug)),
    ...Array.from({ length: pageCount }, (_, i) => blogPageHref(i + 1)),
    "/contact",
    "/satisfaction-guarantee",
    "/terms",
  ];
  return [
    ...paths.map((p) => ({
      url: `${SITE_URL}${p === "/" ? "" : p}`,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.7,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}${postHref(p)}`,
      lastModified: p.modified,
      priority: 0.5,
    })),
  ];
}
