import { PeaceHandSticker } from "@/components/shared/site-sticker";
import type { HeroConfig } from "@/config/types";

/** Renders as: "{headlineBefore} [monitor] {phrase 1} {connector} {phrase 2}{headlineAfter}" */
export const heroConfig: HeroConfig = {
  greeting: "Harshit Yadav",
  waveEmoji: PeaceHandSticker,
  headlineBefore: "I build",
  highlightedPhrases: ["software", "holds up"],
  headlineConnector: "that",
  headlineAfter: ".",
  description:
    "Computer Science graduate building full-stack apps with Java, Spring Boot, React and Next.js. Right now I'm building ResuMate, an AI resume builder.",
  descriptionHighlight: "ResuMate",
};
