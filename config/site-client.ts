import type { FooterConfig, PersonalInfo, PortfolioConfig } from "@/config/types";

export const siteUrl = "https://harshityadav.dev";

export const personalClientConfig: PersonalInfo = {
  fullName: "Harshit Yadav",
  firstName: "Harshit",
  avatar: {
    src: "/harshit.png",
    alt: "Portrait of Harshit Yadav",
    fallback: "HY",
  },
  location: {
    label: "Noida, India",
    timeZone: "Asia/Kolkata",
  },
  githubUsername: "hxrshityadav",
};

/** From the resume. Used in structured data for search engines. */
export const educationClientConfig = {
  school: "Galgotias College of Engineering & Technology",
  degree: "Bachelor of Technology, Computer Science & Engineering",
  years: "2022 – 2026",
};

export const bannerClientConfig: PortfolioConfig["banner"] = {
  openSourceUrl: "https://github.com/hxrshityadav/Portfolio_V2",
  openSourceTooltip: "This site is open source!",
  themeToggleLabel: "Toggle theme",
  themeShortcut: "D",
  themeTooltip: "Toggle theme",
  switchAudioSrc: "/switch.mp3",
};

export const footerClientConfig: FooterConfig = {
  quote: "The soul becomes dyed with the color of its thoughts.",
  attribution: "Marcus Aurelius",
  credit: "Built by Harshit Yadav.",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};
