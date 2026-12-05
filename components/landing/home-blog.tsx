import { FileText } from "lucide-react";
import Link from "next/link";
import { BlogPostRow } from "@/components/shared/blog-post-row";
import { SectionHeading } from "@/components/shared/section-heading";
import { ArrowUpRight } from "@/components/shared/site-icons";
import type { BlogPostMeta } from "@/lib/blog";

export function HomeBlog({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <section aria-labelledby="home-blog-heading">
      <div className="relative">
        <SectionHeading icon={FileText} id="home-blog-heading">Blog</SectionHeading>
        <Link
          href="/blog"
          className="absolute top-1/2 right-6 inline-flex min-h-8 -translate-y-1/2 items-center gap-1 rounded-sm font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          View all posts <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
      {posts.length > 0 ? (
        <ul className="flex flex-col gap-1 px-3 pt-3 sm:px-6 [&>li:last-child>a]:pb-1">
          {posts.slice(0, 3).map((post) => (
            <BlogPostRow key={`${post.source}-${post.slug}`} post={post} />
          ))}
        </ul>
      ) : (
        <p className="px-6 pt-4 text-sm text-muted-foreground">No posts published yet.</p>
      )}
    </section>
  );
}
