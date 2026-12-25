import type { Metadata } from "next";
import BlogClient from "./BlogClient";
import { client } from "@/sanity/lib/client";

const POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  mainImage,
  category,
  publishedAt,
  readTime,
  "excerpt": coalesce(excerpt, pt::text(body[0])),
  author
}`;

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on retail, inventory, accounting, and running a smarter business — from the iNextERP team.",
  alternates: {
    canonical: "https://www.inexterpsolutions.com/blog",
  },
  openGraph: {
    title: "Blog | iNextERP",
    description:
      "Insights on retail, inventory, accounting, and running a smarter business — from the iNextERP team.",
    url: "https://www.inexterpsolutions.com/blog",
    type: "website",
    images: [{ url: "/dashboard/inext hero.png", width: 1200, height: 630, alt: "iNextERP Blog" }],
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [posts, { q }] = await Promise.all([
    client.fetch(POSTS_QUERY),
    searchParams,
  ]);
  return <BlogClient initialPosts={posts} initialQuery={q || ""} />;
}
