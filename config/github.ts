import type { SiteStickerName } from "@/components/shared/site-sticker";

export const githubRepoStickers: readonly SiteStickerName[] = [
  "sun-burst",
  "solid-star",
  "starfish",
  "lightning-bolt",
  "flower-red",
  "six-star",
  "pink-dino",
  "flower-yellow",
  "red-crab",
  "spiral",
  "asterisk",
  "star-outline",
];

export const githubSectionConfig = {
  title: "GitHub",
  empty: "No public contributions in the last year yet.",
  calendarLabel: "Daily GitHub contributions",
  minWeeks: 57,
  keyboardHint:
    "Use arrow keys to explore days. Left and right move by week. Home and End move to the first and last week in a row. Control Home and Control End move to the first and last day.",
  less: "Less",
  more: "More",
  legend: "0, 1, 2, 3, 4+ contributions",
  unavailable: "GitHub contributions couldn't be loaded right now.",
  contribution: "contribution",
  contributions: "contributions",
  newRepository: "New repo",
  newRepositories: "New repos",
  star: "star",
  stars: "stars",
  weekdays: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
} as const;
