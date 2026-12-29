import { Suspense } from "react";
import type { Metadata } from "next";
import BlogFeed, { BlogFeedView } from "@/components/BlogFeed";
import { fetchPosts } from "@/lib/fetchPosts";

export const metadata: Metadata = {
  title: "Blog",
  description: "A blog about personal notes, software, decentralised systems, leadership, and more",
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/api/rss",
    },
  },
  openGraph: {
    title: "Blog | Samuel Ajayi",
    description: "A blog about personal notes, software, decentralised systems, leadership, and more",
    url: "https://sammajayi.xyz/blog",
    type: "website",
    images: [
      {
        url: "https://sammajayi.xyz/images/my-logo-2.png",
        width: 500,
        height: 500,
        alt: "Samuel Ajayi Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Samuel Ajayi",
    description: "A blog about personal notes, software, decentralised systems, leadership, and more",
    images: ["https://sammajayi.xyz/images/my-logo-2.png"],
  },
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await fetchPosts();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10 sm:px-8 sm:pt-16">
        <h1 className="max-w-4xl text-5xl font-bold leading-tight sm:text-7xl">
          Blog
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          Guides to building on Rootstock and Midnight, plus notes on software, marketing and business.
        </p>
      </header>
      {/* The fallback is the unfiltered feed, so posts are in the HTML before JavaScript runs. */}
      <Suspense fallback={<BlogFeedView posts={posts} />}>
        <BlogFeed posts={posts} />
      </Suspense>
    </div>
  );
}
