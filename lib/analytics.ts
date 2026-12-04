import { track } from "@vercel/analytics";

export type EventMap = {
  project_clicked: {
    project_id: string;
    project_title: string;
    target_type: "case_study" | "external_url";
    url?: string;
  };
  project_live_preview_clicked: {
    project_id: string;
    live_url: string;
  };
  project_source_code_clicked: {
    project_id: string;
    github_url: string;
  };
  project_year_toggled: {
    year: number;
    action: "expand" | "collapse";
  };
  theme_toggled: {
    theme: "light" | "dark";
    method: "button" | "shortcut_key";
  };
  github_repo_clicked: {
    repo_url: string;
    star_count?: string | null;
  };
  social_handle_copied: {
    platform: string;
    handle: string;
    method: "click" | "shortcut_key";
    location?: string;
  };
  social_link_clicked: {
    platform: string;
    url: string;
    location?: string;
  };
  prose_code_copied: {
    page_path?: string;
  };
  section_rail_clicked: {
    target_section_id: string;
    current_section_id?: string;
  };
  hero_wave_hovered: {
    interaction_type: "hover" | "touch";
  };
};

/**
 * Type-safe custom events, sent to Vercel Web Analytics. Does nothing on the
 * server, and Vercel drops events locally and when analytics is disabled.
 */
export function trackEvent<K extends keyof EventMap>(
  eventName: K,
  properties: EventMap[K],
): void {
  if (typeof window === "undefined") return;
  const flat = Object.fromEntries(
    Object.entries(properties).filter(([, value]) => value !== undefined && value !== null),
  ) as Record<string, string | number | boolean>;
  track(eventName, flat);
}
