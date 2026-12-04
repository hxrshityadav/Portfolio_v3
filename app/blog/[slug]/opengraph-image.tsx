import { getLocalPost, getLocalPosts } from "@/lib/blog";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/card";
import { notFound } from "next/navigation";

export const runtime = "nodejs";
export const alt = "A blog post by Harshit Yadav";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export async function generateStaticParams() {
  const posts = await getLocalPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getLocalPost(slug);
  if (!post) notFound();
  return renderOgCard(post.title);
}
