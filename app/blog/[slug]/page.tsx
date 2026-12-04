import "@/app/prose.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/landing/footer";
import { handwriting } from "@/components/shared/doodles";
import { JsonLd } from "@/components/shared/page-intro";
import { PaperFrame } from "@/components/shared/paper-frame";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { siteConfig } from "@/config/site";
import { formatPostDate, getLocalPost, getLocalPosts } from "@/lib/blog";
import { renderMarkdown } from "@/lib/markdown/render";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getLocalPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getLocalPost(slug);
  if (!post) return { title: "Post not found" };

  const url = `${siteConfig.meta.url}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: [...post.tags, "Harshit Yadav", "blog"],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: siteConfig.meta.shortTitle,
      publishedTime: post.date,
      authors: [siteConfig.personal.fullName],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: siteConfig.meta.twitterCreator,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getLocalPost(slug);
  if (!post) notFound();

  const url = `${siteConfig.meta.url}/blog/${post.slug}`;
  const body = await renderMarkdown(post.content);

  return (
    <>
      <main
        id="main-content"
        className="relative flex min-h-dvh flex-col overflow-x-clip border-x bg-background px-5 pt-20 pb-24 md:pb-16"
      >
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            url,
            mainEntityOfPage: url,
            keywords: post.tags.join(", "),
            ...(post.image ? { image: `${siteConfig.meta.url}${post.image}` } : {}),
            author: { "@id": `${siteConfig.meta.url}/#person` },
            isPartOf: { "@id": `${siteConfig.meta.url}/blog#blog` },
          }}
        />

        <article className="mx-auto flex w-full max-w-[38rem] flex-col">
          <Link
            href="/blog"
            className="group mb-8 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <PortfolioSticker
              name="nav-blog"
              className="size-7 motion-safe:transition-transform motion-safe:group-focus-visible:-rotate-6 motion-safe:pointer-fine:group-hover:-rotate-6"
            />
            <span className={cn(handwriting.className, "text-xl leading-none")}>Blog</span>
          </Link>

          <header>
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-foreground text-balance sm:text-[1.75rem]">
              {post.title}
            </h1>
            {post.description && (
              <p className="mt-3 text-[15px] leading-6 text-muted-foreground text-pretty">
                {post.description}
              </p>
            )}
            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-muted-foreground">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-sm bg-muted/60 px-1.5 py-0.5">
                  {tag}
                </span>
              ))}
            </p>
          </header>

          {post.image && (
            <PaperFrame className="mt-6 aspect-[16/9] w-full">
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(min-width: 640px) 608px, 100vw"
                className="object-cover"
                priority
              />
            </PaperFrame>
          )}

          <div className="prose mt-8 max-w-none text-[15px] leading-7 text-muted-foreground">
            {body}
          </div>

          <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-dashed pt-6 text-sm text-muted-foreground">
            <Link
              href="/blog"
              className="rounded-sm underline decoration-border underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              ← All posts
            </Link>
            <a
              href={`https://x.com/intent/post?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm underline decoration-border underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Share on X
            </a>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
