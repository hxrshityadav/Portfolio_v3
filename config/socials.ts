import type { SocialLink } from "@/config/types";

export const socialSectionConfig = {
  /** Label above the hero's social buttons; `emphasis` is set in a stronger weight. */
  label: "Here are my",
  emphasis: "socials",
};

/*
 * Preview cards. The details below are fallbacks (from my previous
 * portfolio's hover cards): GitHub, X, Instagram, YouTube, Medium and
 * Substack are refreshed hourly from public data (lib/social-profiles.ts) and
 * replace them. LinkedIn has no public data, so its card always uses these;
 * add public/socials/linkedin.jpg to give it a photo. No portfolio photo is
 * reused here: a card without its platform's picture shows the platform icon.
 */

/** Every social profile on the site comes from this list. */
export const socialsConfig: SocialLink[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@hxrshityadav",
    href: "https://github.com/hxrshityadav",
    icon: "github",
    action: "external",
    order: 1,
    preview: { name: "Harshit Yadav", location: "Noida, Uttar Pradesh, India" },
    enabled: true,
  },
  {
    id: "x",
    platform: "X",
    handle: "@HxrshitYadav",
    href: "https://x.com/HxrshitYadav",
    icon: "x",
    action: "external",
    order: 2,
    preview: {
      name: "Harshit Yadav",
      bio: "Recent CS Grad | Grinding Java backend & DSA | Navigating the 2026 job market.",
      location: "Delhi, India",
    },
    enabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "in/hxrshityadav",
    href: "https://www.linkedin.com/in/hxrshityadav/",
    icon: "linkedin",
    action: "external",
    order: 3,
    preview: {
      name: "Harshit Yadav",
      bio: "Full-Stack Developer building an AI SaaS with Spring Boot and React.",
      location: "Greater Delhi Area",
    },
    enabled: true,
  },
  {
    id: "email",
    platform: "Email",
    handle: "hello@harshityadav.dev",
    href: "mailto:hello@harshityadav.dev",
    icon: "gmail",
    action: "mailto",
    order: 4,
    preview: { kind: "email", name: "Harshit Yadav", bio: "For work, collaborations, or just to say hi." },
    enabled: true,
  },
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@hxrshityadav",
    href: "https://instagram.com/hxrshityadav",
    icon: "instagram",
    action: "external",
    order: 5,
    preview: {
      name: "Harshit Yadav",
      bio: "Average CSE grad to software engineer. Documenting every lesson, project, and mistake.",
      location: "India",
    },
    enabled: true,
  },
  {
    id: "youtube",
    platform: "YouTube",
    handle: "@hxrshityadav",
    href: "https://youtube.com/@hxrshityadav",
    icon: "youtube",
    action: "external",
    order: 6,
    preview: { name: "Harshit Yadav" },
    enabled: true,
  },
  {
    id: "medium",
    platform: "Medium",
    handle: "@hxrshityadav",
    href: "https://medium.com/@hxrshityadav",
    icon: "medium",
    action: "external",
    order: 7,
    preview: { name: "Harshit Yadav", bio: "Writing about Java, Spring Boot, React, and building products." },
    enabled: true,
  },
  {
    id: "substack",
    platform: "Substack",
    handle: "hxrshit.substack.com",
    href: "https://hxrshit.substack.com/",
    icon: "substack",
    action: "external",
    order: 8,
    preview: { name: "Harshit Yadav’s Substack" },
    enabled: true,
  },
  {
    id: "resume",
    platform: "Resume",
    handle: "Resume",
    href: "/resume",
    icon: "resume",
    action: "internal",
    order: 9,
    preview: { kind: "resume", name: "Harshit Yadav", bio: "Software Developer · B.Tech CSE, class of 2026" },
    enabled: true,
  },
];

/** The X profile, used for the footer credit. Edit the "x" entry above to change it. */
const x = socialsConfig.find((social) => social.id === "x");
if (!x?.href) throw new Error('config/socials.ts needs an "x" entry with an href');
export const xProfile = { handle: x.handle, href: x.href };
