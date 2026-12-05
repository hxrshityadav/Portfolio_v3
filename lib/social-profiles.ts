/**
 * Per-platform data for the hero's social preview cards.
 *
 * Runs on the server when the home page is built or revalidated (hourly), so
 * hovering never triggers a request and no credential reaches the browser.
 * Every platform is independent: if a source fails or changes its markup, that
 * card falls back to its config/socials.ts details and simply shows less.
 *
 * Live sources (public, no keys, no login):
 * - GitHub:    REST API /users/:login (avatar, name, bio, location, repos, followers).
 * - X:         the profile page's Open Graph tags (avatar, name, bio).
 * - Instagram: Open Graph tags (avatar, name, followers, posts).
 * - YouTube:   channel page Open Graph tags plus subscriber and video counts.
 * - Medium:    profile page Open Graph tags (avatar, bio) and RSS (latest story).
 * - Substack:  publication RSS (logo, name, description, latest post).
 * LinkedIn requires a login for any profile data, so its card uses the
 * configured details and, if present, public/socials/linkedin.(jpg|png|webp).
 *
 * Avatars are served through /api/social-avatar/[id], which fetches the
 * platform's current image server-side, so pictures update by themselves and
 * expiring CDN links (Instagram) never reach the page.
 */

import { existsSync } from "node:fs";
import path from "node:path";
import { socialsConfig } from "@/config/socials";
import type { SocialLink, SocialPreview } from "@/config/types";
import { getResumeSources } from "@/lib/resume";

export const SOCIAL_REVALIDATE_SECONDS = 3600;
const REVALIDATE = { revalidate: SOCIAL_REVALIDATE_SECONDS } as const;
const TIMEOUT_MS = 6000;
const BROWSER_UA = "Mozilla/5.0 (compatible; harshityadav.dev profile preview)";

type Fetched = Partial<SocialPreview> & { avatarSource?: string };

/** Full server-side record. `avatarSource` never leaves the server. */
export type SocialProfileRecord = SocialPreview & { avatarSource?: string };

const number = new Intl.NumberFormat("en-US");

function decode(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#064;/g, "@")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function firstTag(xml: string, tag: string): string | undefined {
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return match ? decode(match[1]) : undefined;
}

function metaTag(html: string, key: string): string | undefined {
  const match =
    html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`)) ??
    html.match(new RegExp(`<meta content="([^"]*)" (?:property|name)="${key}"`));
  return match ? decode(match[1]) : undefined;
}

async function getText(url: string, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    headers,
    next: REVALIDATE,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

const pageHeaders = { "User-Agent": BROWSER_UA, "Accept-Language": "en-US,en;q=0.9" };

async function github(login: string): Promise<Fetched> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const user = JSON.parse(
    await getText(`https://api.github.com/users/${encodeURIComponent(login)}`, headers),
  ) as {
    avatar_url?: string;
    name?: string | null;
    bio?: string | null;
    location?: string | null;
    public_repos?: number;
    followers?: number;
  };
  return {
    avatarSource: user.avatar_url ? `${user.avatar_url}&s=96` : undefined,
    name: user.name ?? undefined,
    bio: user.bio ?? undefined,
    location: user.location ?? undefined,
    stats: [
      ...(typeof user.public_repos === "number"
        ? [{ label: "Repositories", value: number.format(user.public_repos) }]
        : []),
      ...(typeof user.followers === "number"
        ? [{ label: "Followers", value: number.format(user.followers) }]
        : []),
    ],
  };
}

async function x(url: string): Promise<Fetched> {
  const html = await getText(url, pageHeaders);
  const title = metaTag(html, "og:title"); // "Name (@handle) on X"
  return {
    avatarSource: metaTag(html, "og:image"),
    name: title?.replace(/\s*\(@[^)]+\)\s*on X\s*$/, "") || undefined,
    bio: metaTag(html, "og:description"),
  };
}

async function instagram(url: string): Promise<Fetched> {
  const html = await getText(url, pageHeaders);
  // "29K Followers, 211 Following, 82 Posts - See Instagram photos and videos from Name (@handle)"
  const description = metaTag(html, "og:description") ?? "";
  const pick = (label: string) => description.match(new RegExp(`([\\d.,]+[KMB]?) ${label}`, "i"))?.[1];
  const name = description.match(/from (.+?) \(@[^)]+\)/)?.[1];
  const followers = pick("Followers");
  const posts = pick("Posts");
  return {
    avatarSource: metaTag(html, "og:image"),
    name,
    stats: [
      ...(followers ? [{ label: "Followers", value: followers }] : []),
      ...(posts ? [{ label: "Posts", value: posts }] : []),
    ],
  };
}

async function youtube(url: string): Promise<Fetched> {
  const html = await getText(url, pageHeaders);
  const subscribers = html.match(/"content":"([\d.,]+[KMB]?) subscribers"/)?.[1] ??
    html.match(/([\d.,]+[KMB]?) subscribers/)?.[1];
  const videos = html.match(/([\d,]+) videos/)?.[1];
  const description = metaTag(html, "og:description");
  return {
    name: metaTag(html, "og:title"),
    // og:image is 900px; ask for the 96px size the card needs.
    avatarSource: metaTag(html, "og:image")?.replace(/=s\d+(-|$)/, "=s96$1"),
    bio: description?.replace(/\s+/g, " "),
    stats: [
      ...(subscribers ? [{ label: "Subscribers", value: subscribers }] : []),
      ...(videos ? [{ label: "Videos", value: videos }] : []),
    ],
  };
}

async function medium(url: string, handle: string): Promise<Fetched> {
  const [html, xml] = await Promise.all([
    getText(url, pageHeaders).catch(() => ""),
    getText(`https://medium.com/feed/${handle}`).catch(() => ""),
  ]);
  if (!html && !xml) throw new Error("Medium unavailable");
  const latest = xml.match(/<item>[\s\S]*?<\/item>/)?.[0];
  const feedAvatar = xml.split("<item>")[0].match(/<image>[\s\S]*?<url>([^<]+)<\/url>/)?.[1];
  const pageAvatar = metaTag(html, "og:image")?.replace(/resize:fit:\d+/, "resize:fill:96:96");
  return {
    avatarSource: pageAvatar ?? feedAvatar,
    name: metaTag(html, "og:title")?.replace(/\s*[–-]\s*Medium$/, ""),
    bio: metaTag(html, "og:description")?.replace(/^Read writing from .+? on Medium\.\s*/, ""),
    note: latest ? { label: "Latest", value: firstTag(latest, "title") ?? "" } : undefined,
  };
}

async function substack(url: string): Promise<Fetched> {
  const xml = await getText(`${url.replace(/\/$/, "")}/feed`);
  const channel = xml.split("<item>")[0];
  const latest = xml.match(/<item>[\s\S]*?<\/item>/)?.[0];
  return {
    name: firstTag(channel, "title"),
    bio: firstTag(channel, "description"),
    avatarSource: channel
      .match(/<image>[\s\S]*?<url>([^<]+)<\/url>/)?.[1]
      ?.replace(/w_\d+/, "w_96"),
    note: latest ? { label: "Latest", value: firstTag(latest, "title") ?? "" } : undefined,
  };
}

function loaderFor(social: SocialLink): (() => Promise<Fetched>) | null {
  const href = social.href ?? "";
  switch (social.id) {
    case "github":
      return () => github(social.handle.replace(/^@/, ""));
    case "x":
      return () => x(href);
    case "instagram":
      return () => instagram(href);
    case "youtube":
      return () => youtube(href);
    case "medium":
      return () => medium(href, social.handle.startsWith("@") ? social.handle : `@${social.handle}`);
    case "substack":
      return () => substack(href);
    default:
      return null;
  }
}

/** A photo you add yourself, for platforms without public data (LinkedIn). */
function localAvatar(id: string): string | undefined {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const file = `/socials/${id}.${ext}`;
    if (existsSync(path.join(/*turbopackIgnore: true*/ process.cwd(), "public", file))) return file;
  }
  return undefined;
}

/** Keep only fields that came back non-empty, so configured details survive. */
function defined(fetched: Fetched): Fetched {
  return Object.fromEntries(
    Object.entries(fetched).filter(([, value]) =>
      Array.isArray(value) ? value.length > 0 : value !== undefined && value !== "",
    ),
  );
}

async function buildRecord(social: SocialLink): Promise<SocialProfileRecord> {
  let record: SocialProfileRecord = {
    ...social.preview!,
    source: "config",
    updatedAt: new Date().toISOString(),
  };

  if (record.kind === "resume") {
    const sources = getResumeSources();
    record = {
      ...record,
      note: { label: "Format", value: sources.local ? "PDF" : "PDF · Google Drive" },
      actions: [
        { label: "View", href: social.href ?? "/resume" },
        { label: "Download", href: sources.download, download: true, external: !sources.local },
      ],
    };
  }

  const load = loaderFor(social);
  if (load) {
    try {
      record = { ...record, ...defined(await load()), source: "live" };
    } catch (error) {
      console.error(`Social preview for ${social.id}: live data unavailable, using config.`, error);
    }
  }

  const local = localAvatar(social.id);
  if (local) record.avatar = local;
  else if (record.avatarSource) record.avatar = `/api/social-avatar/${social.id}`;

  return record;
}

/** Full records, including server-only avatar sources (used by the avatar route). */
export async function getSocialProfileRecords(): Promise<Record<string, SocialProfileRecord>> {
  const socials = socialsConfig.filter((social) => social.enabled !== false && social.preview);
  const records = await Promise.all(socials.map(buildRecord));
  return Object.fromEntries(socials.map((social, index) => [social.id, records[index]]));
}

/** Preview data for the browser, keyed by social id. */
export async function getSocialPreviews(): Promise<Record<string, SocialPreview>> {
  const records = await getSocialProfileRecords();
  return Object.fromEntries(
    Object.entries(records).map(([id, { avatarSource: _avatarSource, ...preview }]) => [id, preview]),
  );
}
