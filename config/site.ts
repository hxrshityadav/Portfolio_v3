import {
  bannerClientConfig,
  footerClientConfig,
  personalClientConfig,
  siteUrl,
} from "@/config/site-client";
import { setupConfig } from "@/config/setup";
import { getEnabledBooks } from "@/config/books";
import type {
  AboutGreetings,
  AboutItem,
  FooterConfig,
  PortfolioConfig,
} from "@/config/types";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "I'm Harshit, a Computer Science graduate",
    illustration: "browser",
    body: "from Galgotias College of Engineering & Technology (B.Tech, class of 2026). I build full-stack apps with Java, Spring Boot, React and Next.js.",
  },
  {
    id: "share",
    lead: "I write about what I'm learning",
    illustration: "notebook",
    body: "on this blog, Medium and Substack, from getting out of tutorial hell to finding a first job as a new grad.",
  },
  {
    id: "learn",
    lead: "Right now, I'm building ResuMate",
    illustration: "plane",
    body: "and looking for software engineering roles where I can work on real products, AI and developer tools.",
  },
];

export const footerConfig: FooterConfig = footerClientConfig;

const description =
  "Harshit Yadav is a software developer and Computer Science graduate building full-stack apps with Java, Spring Boot, React and Next.js.";

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: "Harshit Yadav — Software Developer",
    titleTemplate: "%s | Harshit Yadav",
    shortTitle: "Harshit Yadav",
    description,
    keywords: [
      "Harshit Yadav",
      "hxrshityadav",
      "Software Developer",
      "Software Engineer",
      "Full Stack Developer",
      "Java",
      "Spring Boot",
      "React",
      "Next.js",
      "TypeScript",
      "Portfolio",
      "India",
    ],
    authors: [{ name: "Harshit Yadav", url: siteUrl }],
    creator: "Harshit Yadav",
    publisher: "Harshit Yadav",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Harshit Yadav in white serif type over blue dithered clouds",
    },
    twitterCreator: "@HxrshitYadav",
    icon: "/favicon.svg",
    appleIcon: "/apple-touch-icon.png",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Harshit Yadav — Software Developer",
      short_name: "Harshit",
      description,
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
        { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
        { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    robots: {
      rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [
      { url: siteUrl, changeFrequency: "monthly", priority: 1 },
      { url: `${siteUrl}/projects`, changeFrequency: "monthly", priority: 0.8 },
      { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
      { url: `${siteUrl}/resume`, changeFrequency: "monthly", priority: 0.7 },
    ],
  },
  personal: personalClientConfig,
  sectionOrder: ["projects", "blog", "skills", "github", "setup", "bookshelf", "about"],
  sectionFlags: {
    projects: true,
    blog: true,
    skills: true,
    setup: setupConfig.enabled,
    about: true,
    github: true,
    bookshelf: getEnabledBooks().length > 0,
  },
  banner: bannerClientConfig,
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
};
