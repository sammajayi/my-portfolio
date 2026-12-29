import Link from "next/link";
import type { UnifiedPost } from "@/lib/fetchPosts";
import { isOffsite, postHref, sourceLabels, sourceStyles } from "@/lib/postSources";

type PostCardProps = {
  post: UnifiedPost;
  query?: string;
};

function Highlight({ text, query }: { text: string; query?: string }) {
  if (!query?.trim()) return text;

  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.trim().toLowerCase() ? (
          <mark key={`${part}-${index}`} className="rounded bg-bright-marine/15 px-1 text-foreground">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function PostCard({ post, query }: PostCardProps) {
  const offsite = isOffsite(post);
  const cardContent = (
    <>
      <div
        className="aspect-[16/9] shrink-0 bg-surface-soft bg-cover bg-center"
        style={{
          backgroundImage: post.coverImage ? `url(${post.coverImage})` : undefined,
        }}
        aria-hidden="true"
      />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className={`rounded px-2 py-1 font-semibold ${sourceStyles[post.source]}`}>
            {sourceLabels[post.source]}
          </span>
          <time dateTime={post.date}>
            {new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(
              new Date(post.date),
            )}
          </time>
          {post.readTime ? <span>{post.readTime}</span> : null}
          {offsite ? <span className="sr-only">(opens on {sourceLabels[post.source]})</span> : null}
        </div>

        <div>
          <h2 className="text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-bright-marine text-balance">
            <Highlight text={post.title} query={query} />
          </h2>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
            <Highlight text={post.excerpt} query={query} />
          </p>
        </div>

        <div className="mt-auto flex flex-wrap gap-2">
          {post.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded border border-alabaster-grey bg-background px-2 py-1 text-xs text-foreground"
            >
              <Highlight text={tag} query={query} />
            </span>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <article className="group overflow-hidden rounded-lg border border-alabaster-grey bg-surface shadow-sm transition-[transform,border-color,box-shadow] motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:-translate-y-1 hover:border-bright-marine/40 hover:shadow-xl hover:shadow-black/5">
      <Link
        href={postHref(post)}
        {...(offsite ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="flex h-full flex-col focus-visible:outline-offset-[-2px]">
        {cardContent}
      </Link>
    </article>
  );
}
