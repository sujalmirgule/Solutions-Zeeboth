import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { maybeNotifyVisitorMilestone } from "@/lib/notifications";

// Minimal, dependency-free UA parsing — good enough for admin analytics
// without pulling in a full user-agent database. Swap for `ua-parser-js`
// if you need finer-grained detection later.
function parseUserAgent(ua: string) {
  const browser = /Edg\//.test(ua)
    ? "Edge"
    : /Chrome\//.test(ua)
    ? "Chrome"
    : /Firefox\//.test(ua)
    ? "Firefox"
    : /Safari\//.test(ua) && !/Chrome/.test(ua)
    ? "Safari"
    : "Other";

  const os = /Windows/.test(ua)
    ? "Windows"
    : /Mac OS X/.test(ua)
    ? "macOS"
    : /Android/.test(ua)
    ? "Android"
    : /iPhone|iPad|iOS/.test(ua)
    ? "iOS"
    : /Linux/.test(ua)
    ? "Linux"
    : "Other";

  const device = /Mobile|Android|iPhone/.test(ua)
    ? "Mobile"
    : /iPad|Tablet/.test(ua)
    ? "Tablet"
    : "Desktop";

  return { browser, os, device };
}

/**
 * Logs a single pageview. Called automatically from every public page via
 * `src/components/PageViewTracker.tsx`, mounted in the root layout (and
 * explicitly skipped for /admin routes there, so admin usage never counts
 * as public traffic).
 */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const page = typeof body.page === "string" ? body.page : null;

  if (!page) {
    return NextResponse.json({ error: "page is required." }, { status: 400 });
  }

  const ua = request.headers.get("user-agent") || "";
  const { browser, os, device } = parseUserAgent(ua);
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    null;

  // Country/city: prefer explicit values from the client; fall back to
  // Vercel's request geolocation when deployed there (undefined elsewhere).
  const geo = (request as unknown as { geo?: { country?: string; city?: string } }).geo;
  const country = typeof body.country === "string" ? body.country : geo?.country ?? null;
  const city = typeof body.city === "string" ? body.city : geo?.city ?? null;

  await prisma.visitor.create({
    data: {
      ip,
      country,
      city,
      browser,
      os,
      device,
      page,
      referrer: typeof body.referrer === "string" ? body.referrer : null,
    },
  });

  const totalVisitors = await prisma.visitor.count();
  await maybeNotifyVisitorMilestone(totalVisitors);

  return NextResponse.json({ success: true });
}
