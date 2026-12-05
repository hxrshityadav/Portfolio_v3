import type { MetadataRoute } from "next";

export type SectionId =
  | "projects"
  | "blog"
  | "skills"
  | "about"
  | "setup"
  | "github"
  | "bookshelf";

export interface SectionNoteConfig {
  text: string;
  side: "left" | "right";
}

export interface SiteMetaConfig {
  url: string;
  title: string;
  titleTemplate: string;
  shortTitle: string;
  description: string;
  keywords: string[];
  authors: Array<{ name: string; url: string }>;
  creator: string;
  publisher: string;
  classification: string;
  category: string;
  locale: string;
  ogImage: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  twitterCreator: string;
  icon: string;
  appleIcon: string;
  googleVerification: string;
  manifest: MetadataRoute.Manifest;
  robots: MetadataRoute.Robots;
  sitemap: Array<{
    url: string;
    changeFrequency:
      | "always"
      | "hourly"
      | "daily"
      | "weekly"
      | "monthly"
      | "yearly"
      | "never";
    priority: number;
  }>;
}

export interface PersonalInfo {
  fullName: string;
  firstName: string;
  avatar: {
    src: string;
    alt: string;
    fallback: string;
  };
  location: {
    label: string;
    timeZone: string;
  };
  githubUsername: string;
}

export interface HeroConfig {
  greeting: string;
  waveEmoji: string | React.ElementType;
  headlineBefore: string;
  highlightedPhrases: [string, string];
  /** Word between the two phrases, e.g. "in" or "that". */
  headlineConnector: string;
  headlineAfter: string;
  description: string;
  descriptionHighlight: string;
}

export interface AboutConfig {
  title: string;
  body: string;
}

export interface FooterConfig {
  quote: string;
  attribution: string;
  artwork: {
    src: string;
    width: number;
    height: number;
  };
}

export type AboutGreetings = Record<"morning" | "afternoon" | "evening", string>;

export interface AboutItem {
  id: string;
  lead: string;
  illustration: "browser" | "notebook" | "plane";
  body: string;
}

export type SkillCategory = "language" | "frontend" | "backend" | "tools";

export interface SkillCategoryConfig {
  id: SkillCategory;
  label: string;
}

export interface SkillItem {
  id: string;
  name: string;
  icon: SkillIcon;
  category: SkillCategory;
  order: number;
  enabled?: boolean;
}

export type SkillIcon =
  | "java"
  | "javascript"
  | "typescript"
  | "python"
  | "sql"
  | "react"
  | "nextjs"
  | "tailwind"
  | "shadcn"
  | "framer"
  | "spring-boot"
  | "postgresql"
  | "mysql"
  | "supabase"
  | "firebase"
  | "git"
  | "docker"
  | "postman"
  | "vercel"
  | "linux";

/** What a social button's preview card shows. Live data, when a platform
 *  offers it, replaces these fields at build or revalidation time. */
export interface SocialPreview {
  kind?: "profile" | "resume" | "email";
  name: string;
  /** Set by lib/social-profiles.ts (proxied live avatar or public/socials/<id>.*).
   *  Leave unset in config: each platform shows its own picture or an icon. */
  avatar?: string;
  bio?: string;
  location?: string;
  /** Only real, sourced numbers. Leave empty rather than guess. */
  stats?: { label: string; value: string }[];
  /** One extra line, e.g. the latest post. */
  note?: { label: string; value: string };
  /** "live" when a platform source answered at the last refresh, else "config". */
  source?: "live" | "config";
  /** When this record was built (ISO). */
  updatedAt?: string;
  /** Extra links shown at the bottom of the card (e.g. resume download). */
  actions?: { label: string; href: string; download?: boolean; external?: boolean }[];
}

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  href?: string;
  icon: SocialIcon;
  order: number;
  enabled?: boolean;
  /** external: new tab. mailto: email. internal: a page on this site. */
  action?: "external" | "mailto" | "internal";
  preview?: SocialPreview;
}

export type SocialIcon =
  | "github"
  | "x"
  | "linkedin"
  | "gmail"
  | "instagram"
  | "youtube"
  | "medium"
  | "substack"
  | "resume";

export type ProjectStatus = "building" | "new" | "shipped";

type DitherColor = readonly [red: number, green: number, blue: number];

export type FluidDitherPalette = readonly [
  base: DitherColor,
  shadow: DitherColor,
  midtone: DitherColor,
  highlight: DitherColor,
  accent: DitherColor,
];

export interface Project {
  id: string;
  title: string;
  tagline: string;

  description: string;
  content?: string;
  image: string;
  imageAlt: string;
  imageTone: "light" | "dark";
  card?: {
    title?: string;
    lightImage?: string;
    hoverWavePalette?: FluidDitherPalette;
    /** Show Live on the homepage when an in-progress project has a public demo. */
    showLiveBadge?: boolean;
    stack: SkillIcon[];
  };
  faviconTone?: "light" | "dark";
  liveUrl?: string;
  githubUrl?: string;
  npmPackage?: string;

  year: number;
  status: ProjectStatus;
  category: string;

  tags: string[];
  order: number;
  enabled?: boolean;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: { src: string; width: number; height: number; alt: string };
  /** Book's page (publisher or store) and the source of the cover artwork. */
  sourceUrl: string;
  coverSourceUrl: string;
  spine: { src: string; height: number; width: number; sourceUrl?: string };
  order: number;
  enabled?: boolean;
}

export interface SiteNavigationItem {
  id: string;
  label: string;
  href: string;
  icon: "home" | "blog" | "projects" | "resume";
  order: number;
}

export interface PortfolioConfig {
  meta: SiteMetaConfig;
  personal: PersonalInfo;
  sectionOrder: SectionId[];
  sectionFlags: Record<SectionId, boolean>;
  banner: {
    openSourceUrl: string;
    themeToggleLabel: string;
    themeShortcut: string;
    themeTooltip: string;
    switchAudioSrc: string;
  };
  about: AboutConfig;
}
