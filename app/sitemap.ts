import { projectsConfig } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { getLocalPosts } from "@/lib/blog";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseEntries = siteConfig.meta.sitemap.map((item) => ({ ...item }));

  const projectEntries: MetadataRoute.Sitemap = projectsConfig
    .filter((p) => p.enabled !== false)
    .map((p) => ({
      url: `${siteConfig.meta.url}/project/${p.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const postEntries: MetadataRoute.Sitemap = (await getLocalPosts()).map((post) => ({
    url: `${siteConfig.meta.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...baseEntries, ...projectEntries, ...postEntries];
}
