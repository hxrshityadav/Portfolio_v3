import Link from "next/link";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog";

function postHref(post: BlogPostMeta) {
  return post.externalUrl ?? `/blog/${post.slug}`;
}

export function BlogPostRow({ post }: { post: BlogPostMeta }) {
  const external = Boolean(post.externalUrl);
  return (
    <li>
      <Link
        href={postHref(post)}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group micro-transition flex min-h-11 items-start gap-3 rounded-sm px-3 py-2.5 hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary">
            {post.title}
          </span>
          {post.description && (
            <span className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground">
              {post.description}
            </span>
          )}
          <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted-foreground/80">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            {external && (
              <>
                <span aria-hidden="true">·</span>
                <span>on Medium</span>
              </>
            )}
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-sm bg-muted/60 px-1.5 py-0.5 normal-case">
                {tag}
              </span>
            ))}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="mt-1 inline-flex shrink-0 text-muted-foreground/30 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-primary"
        >
          <ArrowUpRight className="size-3.5" />
        </span>
        {external && <span className="sr-only">(opens Medium in a new tab)</span>}
      </Link>
    </li>
  );
}
