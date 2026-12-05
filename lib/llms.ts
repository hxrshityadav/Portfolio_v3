/**
 * Generators for the `llms.txt` index and the `llms-full.txt` single-file dump.
 * Both come from `config/` and `content/blog/`, so they never need editing by
 * hand. The routes that call these are prerendered at build time.
 */

import { projectsConfig } from "@/config/projects";
import { siteUrl } from "@/config/site-client";
import type { Project } from "@/config/types";
import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import { siteConfig } from "@/config/site";
import { socialsConfig } from "@/config/socials";
import { getLocalPosts } from "@/lib/blog";

/** House rule: no em dashes anywhere in generated copy. */
function dedash(input: string): string {
  return input.replace(/—/g, "-").replace(/–/g, "-");
}

function oneLine(input: string): string {
  return dedash(input).replace(/\s+/g, " ").trim();
}

function projectUrl(project: Project): string {
  return `${siteUrl}/project/${project.id}`;
}

function enabledProjects(): Project[] {
  return [...projectsConfig]
    .filter((p) => p.enabled !== false)
    .sort((a, b) => a.order - b.order);
}

function stackLines(): string[] {
  return skillsSectionConfig.categories.map((category) => {
    const names = skillsConfig
      .filter((s) => s.enabled !== false && s.category === category.id)
      .sort((a, b) => a.order - b.order)
      .map((s) => s.name);
    return `- ${category.label}: ${names.length ? names.join(", ") : "none listed"}`;
  });
}

function contactLines(): string[] {
  return [...socialsConfig]
    .filter((s) => s.enabled !== false && s.action !== "internal")
    .sort((a, b) => a.order - b.order)
    .map((s) => `- ${s.platform}: ${s.handle}${s.href ? ` (${s.href})` : ""}`);
}

function intro(): string[] {
  const { meta, personal, about } = siteConfig;
  return [
    `# ${personal.fullName}`,
    "",
    `> ${oneLine(meta.description)}`,
    "",
    `Software developer based in ${personal.location.label}.`,
    "",
    "## About",
    "",
    oneLine(about.body),
  ];
}

export async function buildLlmsTxt(): Promise<string> {
  const posts = await getLocalPosts();
  const sections: string[] = [
    ...intro(),
    "",
    "## Projects",
    "",
    ...enabledProjects().map(
      (p) => `- [${oneLine(p.title)}](${projectUrl(p)}): ${oneLine(p.description)}`,
    ),
    "",
    "## Writing",
    "",
    ...posts.map(
      (post) => `- [${oneLine(post.title)}](${siteUrl}/blog/${post.slug}): ${oneLine(post.description)}`,
    ),
    "",
    "## Stack",
    "",
    ...stackLines(),
    "",
    "## Contact",
    "",
    ...contactLines(),
    "",
    "## Optional",
    "",
    `- [Full plain-text version of this site](${siteUrl}/llms-full.txt): about, every project case study and every post in one file`,
    `- [Resume](${siteUrl}/resume)`,
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
    `- [Source code](${siteConfig.banner.openSourceUrl})`,
  ];
  return `${sections.join("\n")}\n`;
}

export async function buildLlmsFullTxt(): Promise<string> {
  const sections: string[] = [...intro(), "", "## Stack", "", ...stackLines(), "", "## Projects", ""];

  for (const project of enabledProjects()) {
    sections.push(
      `### ${oneLine(project.title)}`,
      "",
      oneLine(project.description),
      "",
      `Year: ${project.year} | Status: ${project.status} | Tags: ${project.tags.join(", ")}`,
      "",
      ...(project.liveUrl ? [`- Live: ${project.liveUrl}`] : []),
      ...(project.githubUrl ? [`- Source: ${project.githubUrl}`] : []),
      `- Case study: ${projectUrl(project)}`,
      "",
      dedash(project.content ?? ""),
      "",
    );
  }

  sections.push("## Writing", "");
  for (const post of await getLocalPosts()) {
    sections.push(`### ${oneLine(post.title)}`, "", `${siteUrl}/blog/${post.slug}`, "", dedash(post.content.trim()), "");
  }

  sections.push("## Contact", "", ...contactLines(), "");
  return `${sections.join("\n")}\n`;
}
