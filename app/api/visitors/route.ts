import { NextResponse, type NextRequest } from "next/server";
import {
  VISITOR_COOKIE,
  getVisitorCount,
  isCountableEnvironment,
  isLikelyBot,
  isValidVisitorId,
  newVisitorId,
  recordVisitor,
  type VisitorCount,
} from "@/lib/visitors";

export const dynamic = "force-dynamic";

const ONE_YEAR = 60 * 60 * 24 * 365;

function json(body: VisitorCount | null, init?: ResponseInit) {
  return NextResponse.json(body ?? { count: null }, {
    ...init,
    headers: { "Cache-Control": "no-store", ...init?.headers },
  });
}

/** Current count, for display. Nothing is recorded. */
export async function GET() {
  return json(await getVisitorCount());
}

/**
 * Counts this browser once (see lib/visitors.ts for the full policy) and
 * returns the total. Anything that should not count still gets the total.
 */
export async function POST(request: NextRequest) {
  const sameSite = request.headers.get("sec-fetch-site") === "same-origin";
  const origin = request.headers.get("origin");
  const fromThisSite = origin !== null && new URL(origin).host === request.nextUrl.host;

  if (
    !isCountableEnvironment() ||
    !sameSite ||
    !fromThisSite ||
    isLikelyBot(request.headers.get("user-agent"))
  ) {
    return json(await getVisitorCount());
  }

  const existing = request.cookies.get(VISITOR_COOKIE)?.value;
  const isNewId = !isValidVisitorId(existing);
  const visitorId = isNewId ? newVisitorId() : existing;
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ??
    "unknown";

  let result: VisitorCount | null = null;
  try {
    result = await recordVisitor(visitorId!, isNewId, ip);
  } catch (error) {
    console.error("Visitor count: could not record visit.", error);
  }

  const response = json(result ?? (await getVisitorCount()));
  if (isNewId && result) {
    response.cookies.set(VISITOR_COOKIE, visitorId!, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: ONE_YEAR,
    });
  }
  return response;
}
