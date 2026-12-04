import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/landing/footer";
import { JsonLd, PageIntro, breadcrumb } from "@/components/shared/page-intro";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { siteConfig } from "@/config/site";
import { formatPostDate, getAllPosts, type BlogPostMeta } from "@/lib/blog";

export const revalidate = 3600;

const PAGE_URL = `${siteConfig.meta.url}/blog`;
const DESCRIPTION =
  "Notes on software engineering, learning to code, Java and DSA, AI tools, and finding a first job as a new grad.";

export const metadata: Metadata = {
  title: "Blog",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Blog — Harshit Yadav",
    description: DESCRIPTION,
    siteName: siteConfig.meta.shortTitle,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Harshit Yadav",
    description: DESCRIPTION,
    creator: siteConfig.meta.twitterCreator,
  },
};

function postHref(post: BlogPostMeta) {
  return post.externalUrl ?? `/blog/${post.slug}`;
}

function PostRow({ post }: { post: BlogPostMeta }) {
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

function groupByYear(posts: BlogPostMeta[]) {
  const groups = new Map<number, BlogPostMeta[]>();
  for (const post of posts) {
    const year = new Date(post.date).getUTCFullYear();
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }
  return [...groups.entries()].sort((a, b) => b[0] - a[0]);
}

export default async function BlogPage() {
  const posts = await getAllPosts();
  const years = groupByYear(posts);

  return (
    <>
      <main
        id="main-content"
        className="relative flex min-h-dvh flex-col gap-y-4 overflow-x-clip border-x bg-background pt-14"
      >
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              breadcrumb(siteConfig.meta.url, "Blog", PAGE_URL),
              {
                "@type": "Blog",
                "@id": `${PAGE_URL}#blog`,
                url: PAGE_URL,
                name: "Blog — Harshit Yadav",
                description: DESCRIPTION,
                author: { "@id": `${siteConfig.meta.url}/#person` },
                blogPost: posts.map((post) => ({
                  "@type": "BlogPosting",
                  headline: post.title,
                  url: post.externalUrl ?? `${PAGE_URL}/${post.slug}`,
                  datePublished: post.date,
                })),
              },
            ],
          }}
        />

        <PageIntro label="Blog" sticker="nav-blog" title="Writing" description={DESCRIPTION} />

        <section aria-label="All posts" className="flex flex-col gap-5 px-4 pb-16 sm:px-6">
          {years.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed px-6 py-14 text-center">
              <PortfolioSticker name="nav-blog" size={56} className="size-14 -rotate-6" />
              <p className="text-sm font-medium">Nothing published yet</p>
              <p className="max-w-xs text-sm text-muted-foreground">
                The first post is on its way. In the meantime, say hi on{" "}
                <a className="underline underline-offset-4" href="https://x.com/HxrshitYadav">
                  X
                </a>
                .
              </p>
            </div>
          ) : (
            years.map(([year, yearPosts]) => (
              <div key={year}>
                <h2 className="mb-1 flex items-center gap-1.5 px-1 py-1">
                  <PortfolioSticker name="nav-blog" size={32} className="size-8 -rotate-6" />
                  <span className="relative isolate -rotate-2 px-2.5 py-1 font-serif text-xl italic leading-none text-foreground">
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-muted/70" />
                    {year}
                  </span>
                </h2>
                <ul className="ml-2 flex flex-col">
                  {yearPosts.map((post) => (
                    <PostRow key={`${post.source}-${post.slug}`} post={post} />
                  ))}
                </ul>
              </div>
            ))
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
