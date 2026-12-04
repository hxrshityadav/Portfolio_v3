import type { SectionId, SectionNoteConfig } from "@/config/types";

/** Hand-written margin notes beside home sections (wide screens only). */
export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  projects: {
    text: "Things I've\nbuilt and shipped",
    side: "right",
  },
};
