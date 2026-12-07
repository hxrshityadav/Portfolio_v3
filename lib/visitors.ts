/**
 * Visitor counter.
 *
 * Counting policy (what one "visitor" means):
 * - A visitor is one browser, identified by a random ID in a first-party,
 *   HTTP-only cookie (`hy_vid`, 1 year). No IP address, user agent or
 *   fingerprint is stored; Redis only keeps a salted SHA-256 of that random ID.
 * - The browser reports itself at most once per tab session, so refreshes and
 *   internal navigation never add to the count, and adding the same ID twice
 *   is a no-op (Redis SADD), so retries, React Strict Mode double effects
 *   and concurrent requests are safe.
 * - Only production traffic counts (VERCEL_ENV=production). Obvious bots are
 *   skipped by user agent, requests must come from this site (same-origin),
 *   and one IP can add at most a few new visitors per day, which stops
 *   someone inflating the number by clearing cookies in a loop.
 * - Clearing cookies, another browser or another device counts as a new
 *   visitor. This is an estimate of people, not an exact count.
 *
 * Sources, in order:
 * 1. Upstash Redis (all-time unique visitors since the counter went live).
 * 2. Vercel Web Analytics (visitors in the last 30 days; Hobby keeps 1 month).
 */

import { createHash, randomUUID } from "node:crypto";

export const VISITOR_COOKIE = "hy_vid";
const VISITOR_SET = "visitors:ids";
const NEW_VISITORS_PER_IP_PER_DAY = 5;
const VERCEL_WINDOW_DAYS = 30;

export type VisitorCount = {
  count: number;
  /** "all-time" from Redis, "last-30-days" from Vercel Web Analytics. */
  scope: "all-time" | "last-30-days";
};

type RedisConfig = { url: string; token: string };

/** Accepts the names Upstash's and Vercel's Marketplace integrations set. */
function redisConfig(): RedisConfig | null {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function redis<T extends unknown[]>(config: RedisConfig, commands: (string | number)[][]): Promise<T> {
  const response = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error(`Redis returned ${response.status}`);
  const results = (await response.json()) as Array<{ result?: unknown; error?: string }>;
  const failed = results.find((r) => r.error);
  if (failed) throw new Error(`Redis error: ${failed.error}`);
  return results.map((r) => r.result) as T;
}

function hash(value: string): string {
  const salt = process.env.VISITOR_HASH_SALT ?? "";
  return createHash("sha256").update(`${salt}:${value}`).digest("hex");
}

export function isCountableEnvironment(): boolean {
  return process.env.VERCEL_ENV === "production" || process.env.VISITOR_COUNT_LOCAL === "1";
}

const BOT_PATTERN =
  /bot|crawl|spider|slurp|preview|fetch|curl|wget|python|httpclient|headless|lighthouse|pagespeed|gtmetrix|monitor|uptime|axios|node-fetch|go-http/i;

export function isLikelyBot(userAgent: string | null): boolean {
  return !userAgent || BOT_PATTERN.test(userAgent);
}

export function newVisitorId(): string {
  return randomUUID();
}

export function isValidVisitorId(value: string | undefined): value is string {
  return Boolean(value && /^[0-9a-f-]{36}$/i.test(value));
}

/**
 * Records a visitor and returns the all-time total. `ip` is used only to
 * rate-limit brand-new IDs and is hashed with the date, never stored as is.
 */
export async function recordVisitor(visitorId: string, isNewId: boolean, ip: string): Promise<VisitorCount | null> {
  const config = redisConfig();
  if (!config) return null;

  if (isNewId) {
    const day = new Date().toISOString().slice(0, 10);
    const key = `visitors:ip:${hash(`${ip}:${day}`)}`;
    const [created] = await redis<[number, number]>(config, [
      ["INCR", key],
      ["EXPIRE", key, 60 * 60 * 26],
    ]);
    if (created > NEW_VISITORS_PER_IP_PER_DAY) {
      const [count] = await redis<[number]>(config, [["SCARD", VISITOR_SET]]);
      return { count, scope: "all-time" };
    }
  }

  const [, count] = await redis<[number, number]>(config, [
    ["SADD", VISITOR_SET, hash(visitorId)],
    ["SCARD", VISITOR_SET],
  ]);
  return { count, scope: "all-time" };
}

async function vercelVisitors(): Promise<VisitorCount | null> {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  if (!token || !projectId) return null;

  // Vercel requires both dates for a custom range and includes both UTC days.
  const now = new Date();
  const since = new Date(now.getTime() - (VERCEL_WINDOW_DAYS - 1) * 86_400_000);
  const params = new URLSearchParams({
    projectId,
    since: since.toISOString().slice(0, 10),
    until: now.toISOString().slice(0, 10),
  });
  if (process.env.VERCEL_TEAM_ID) params.set("teamId", process.env.VERCEL_TEAM_ID);

  const response = await fetch(`https://api.vercel.com/v1/query/web-analytics/visits/count?${params}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Vercel Web Analytics returned ${response.status}`);
  const json = (await response.json()) as { data?: { visitors?: number } };
  const visitors = json.data?.visitors;
  return typeof visitors === "number" ? { count: visitors, scope: "last-30-days" } : null;
}

/** The number to display. Null when no source is configured or reachable. */
export async function getVisitorCount(): Promise<VisitorCount | null> {
  const config = redisConfig();
  if (config) {
    try {
      const [count] = await redis<[number]>(config, [["SCARD", VISITOR_SET]]);
      return { count, scope: "all-time" };
    } catch (error) {
      console.error("Visitor count: Redis unavailable.", error);
    }
  }
  try {
    return await vercelVisitors();
  } catch (error) {
    console.error("Visitor count: Vercel Web Analytics unavailable.", error);
    return null;
  }
}
