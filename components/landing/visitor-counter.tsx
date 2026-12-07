"use client";

import { useEffect, useState } from "react";
import { VisitorCounterOdometer } from "@/components/landing/visitor-counter-odometer";
import { SiteSticker } from "@/components/shared/site-sticker";
import type { VisitorCount } from "@/lib/visitors";

type VisitorResponse = VisitorCount | { count: null };

const REPORTED_KEY = "hy_visit_reported";

/* One request per page load, shared by every mount (React Strict Mode runs
   effects twice in development, and the footer re-mounts on navigation). */
let pending: Promise<VisitorResponse> | null = null;

function loadCount(): Promise<VisitorResponse> {
  if (pending) return pending;
  let reported = false;
  try {
    reported = sessionStorage.getItem(REPORTED_KEY) === "1";
  } catch {
    // Storage blocked: fall back to a read-only GET.
    reported = true;
  }
  pending = fetch("/api/visitors", { method: reported ? "GET" : "POST" })
    .then((response) => (response.ok ? response.json() : { count: null }))
    .then((data: VisitorResponse) => {
      // Only an answer from Redis means the counter handled this visit.
      // Otherwise (not configured, outage) report again next session.
      if (data.count !== null && data.source === "redis") {
        try {
          sessionStorage.setItem(REPORTED_KEY, "1");
        } catch {}
      }
      return data;
    })
    .catch(() => ({ count: null }));
  return pending;
}

/**
 * "Say hi to +N peeps". Counts this browser once per tab session (the server
 * decides whether it is a new visitor) and shows the total. Without a
 * configured source it shows a plain greeting, never a made-up number.
 */
export function VisitorCounter() {
  const [data, setData] = useState<VisitorResponse | undefined>(undefined);

  useEffect(() => {
    let active = true;
    loadCount().then((result) => active && setData(result));
    return () => {
      active = false;
    };
  }, []);

  if (data === undefined) {
    return <div aria-hidden="true" className="h-10 w-52 rounded-full bg-muted/60 motion-safe:animate-pulse" />;
  }

  if (data.count === null) {
    return (
      <p className="liquid-glass flex items-center justify-center rounded-full px-5 py-2.5 font-mono text-[11px] tracking-[0.15em] text-muted-foreground">
        <span>Say hi</span>
        <SiteSticker name="app-badge" width={37} height={18} loading="lazy" className="ml-1.5" aria-hidden="true" />
      </p>
    );
  }

  return <VisitorCounterOdometer visitors={data.count} source={data.source} />;
}
