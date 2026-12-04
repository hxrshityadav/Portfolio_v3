/**
 * Blog content.
 *
 * Posts written for this site are MDX files in `content/blog/`. To publish a
 * new one, add `content/blog/<slug>.mdx` with this frontmatter:
 *
 * ---
 * title: "Post title"
 * description: "One-sentence summary shown in lists and link previews"
 * date: "2026-12-04"
 * tags: ["java", "career"]
 * image: "/blog/cover.png"   # optional, a file in public/blog/
 * isPublished: true          # false keeps it out of the site
 * ---
 *
 * Posts from the Medium feed are listed too and link out to Medium. A Medium
 * post whose title matches a local post is skipped, so cross-posts show once.
 */


import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export const MEDIUM_FEED_URL = "https://medium.com/feed/@hxrshityadav";

const BLOG_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content/blog");
const WORDS_PER_MINUTE = 220;

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  image?: string;
  readingMinutes: number;
  /** Set for posts hosted elsewhere (Medium). The card links straight there. */
  externalUrl?: string;
  source: "site" | "medium";
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

function readingMinutes(text: string): number {
  const words = text.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function normalizeTitle(title: string): string {
  return title.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9]+/g, " ").trim();
}

async function readLocalPost(file: string): Promise<BlogPost | null> {
  const raw = await readFile(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  if (data.isPublished === false || !data.title) return null;

  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title),
    description: String(data.description ?? ""),
    date: new Date(data.date ?? Date.now()).toISOString(),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    image: typeof data.image === "string" ? data.image : undefined,
    readingMinutes: readingMinutes(content),
    content,
    source: "site",
  };
}

/** Published posts written for this site, newest first. */
export async function getLocalPosts(): Promise<BlogPost[]> {
  let files: string[];
  try {
    files = (await readdir(BLOG_DIR)).filter((f) => /\.mdx?$/.test(f));
  } catch {
    return [];
  }
  const posts = (await Promise.all(files.map(readLocalPost))).filter(
    (post): post is BlogPost => post !== null,
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getLocalPost(slug: string): Promise<BlogPost | null> {
  const posts = await getLocalPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

function decodeXml(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function tag(item: string, name: string): string {
  const match = item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return match ? decodeXml(match[1]) : "";
}

/** Posts from the Medium RSS feed. Returns [] if the feed can't be reached. */
export async function getMediumPosts(): Promise<BlogPostMeta[]> {
  try {
    const response = await fetch(MEDIUM_FEED_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return [];
    const feed = await response.text();
    const items = feed.match(/<item>[\s\S]*?<\/item>/gi) ?? [];

    return items.flatMap((item) => {
      const link = tag(item, "link").split("?")[0];
      const title = tag(item, "title");
      if (!link || !title) return [];

      const html = tag(item, "content:encoded") || tag(item, "description");
      const firstParagraph =
        html.match(/<p>([\s\S]*?)<\/p>/i)?.[1].replace(/<[^>]+>/g, "").trim() ?? "";
      const image = [...html.matchAll(/<img[^>]+src="([^"]+)"/gi)]
        .map((m) => m[1])
        .find((src) => !src.includes("/_/stat"));
      const tags = [...item.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/gi)].map(
        (m) => decodeXml(m[1]),
      );

      return [
        {
          slug: link.split("/").filter(Boolean).pop() ?? link,
          title,
          description: firstParagraph,
          date: new Date(tag(item, "pubDate") || Date.now()).toISOString(),
          tags,
          image,
          readingMinutes: readingMinutes(html),
          externalUrl: link,
          source: "medium" as const,
        },
      ];
    });
  } catch {
    return [];
  }
}

/** Every post for the blog index: local posts plus Medium-only posts. */
export async function getAllPosts(): Promise<BlogPostMeta[]> {
  const [local, medium] = await Promise.all([getLocalPosts(), getMediumPosts()]);
  const localTitles = new Set(local.map((post) => normalizeTitle(post.title)));
  const mediumOnly = medium.filter((post) => !localTitles.has(normalizeTitle(post.title)));

  return [
    ...local.map(({ content: _content, ...meta }) => meta),
    ...mediumOnly,
  ].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
