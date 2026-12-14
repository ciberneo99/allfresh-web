import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";

export const metadata: Metadata = {
  title: "Cleaning Tips and Guides",
  description:
    "Cleaning checklists, move-in and move-out advice and tips on choosing a cleaning service, from All Fresh Cleaning Services in Austin, TX.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogList page={1} />;
}
