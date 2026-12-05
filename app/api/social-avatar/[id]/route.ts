import { getSocialProfileRecords, SOCIAL_REVALIDATE_SECONDS } from "@/lib/social-profiles";

const MAX_BYTES = 1_000_000;

/**
 * Serves a social account's current profile picture from this site.
 * The source URL is looked up on the server each time the cached copy
 * expires, so a changed avatar (or an expiring CDN link) refreshes on its own.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const records = await getSocialProfileRecords();
  const source = records[id]?.avatarSource;
  if (!source) return new Response("Not found", { status: 404 });

  try {
    const response = await fetch(source, {
      next: { revalidate: SOCIAL_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(6000),
    });
    const type = response.headers.get("content-type") ?? "";
    if (!response.ok || !type.startsWith("image/")) {
      return new Response("Avatar unavailable", { status: 502 });
    }
    const body = await response.arrayBuffer();
    if (body.byteLength > MAX_BYTES) return new Response("Avatar too large", { status: 502 });

    return new Response(body, {
      headers: {
        "Content-Type": type,
        "Cache-Control": `public, max-age=${SOCIAL_REVALIDATE_SECONDS}, s-maxage=${SOCIAL_REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Avatar unavailable", { status: 502 });
  }
}
