import Link from "next/link";
import type { UnifiedPost } from "@/lib/fetchPosts";
import { isOffsite, postHref, sourceLabels } from "@/lib/postSources";

const dateFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function BlogSection({ posts }: { posts: UnifiedPost[] }) {
  const recentPosts = posts.slice(0, 4);
  if (!recentPosts.length) return null;

  return (
    <section id="blog" className="scroll-mt-24">
      <h2 className="mb-6 text-2xl font-bold">Blog</h2>
      <ul className="space-y-3">
        {recentPosts.map((post) => (
          <li key={`${post.source}-${post.id}`}>
            <Link
              href={postHref(post)}
              {...(isOffsite(post) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group block rounded py-2"
            >
              <h3 className="text-lg font-semibold leading-snug text-foreground underline-offset-4 group-hover:underline">
                {post.title}
              </h3>
              <p className="mt-1 text-sm text-muted">
                <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                {isOffsite(post) ? `, opens on ${sourceLabels[post.source]}` : `, from ${sourceLabels[post.source]}`}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/blog"
        className="mt-4 inline-flex min-h-11 items-center rounded text-base font-semibold text-foreground underline hover:text-muted"
      >
        See all posts
      </Link>
    </section>
  );
}
