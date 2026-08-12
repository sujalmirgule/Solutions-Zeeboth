"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Fires a single POST /api/track per unique pathname visited on the public
 * site. Deliberately excludes /admin routes so admin usage never counts as
 * public traffic. Mount once, near the root of the public layout.
 */
export function PageViewTracker() {
  const pathname = usePathname();
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;
    if (pathname.startsWith("/admin")) return;
    if (lastTracked.current === pathname) return;

    lastTracked.current = pathname;

    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page: pathname,
        referrer: typeof document !== "undefined" ? document.referrer : undefined,
      }),
      keepalive: true,
    }).catch(() => {
      // Tracking failures should never affect the visitor's experience.
    });
  }, [pathname]);

  return null;
}
