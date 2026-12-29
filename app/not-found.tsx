import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  const linkClass = "inline-flex min-h-11 items-center rounded text-base font-semibold text-foreground underline hover:text-muted";

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12 sm:px-8 sm:pt-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">This page isn’t here</h1>
      <p className="mt-4 max-w-lg text-base leading-7 text-muted">
        The link may be old or mistyped. The projects are on the home page, and everything I’ve written is on the blog.
      </p>
      <div className="mt-6 flex flex-wrap gap-x-6">
        <Link href="/" className={linkClass}>Go to projects</Link>
        <Link href="/blog" className={linkClass}>Read the blog</Link>
      </div>
    </div>
  );
}
