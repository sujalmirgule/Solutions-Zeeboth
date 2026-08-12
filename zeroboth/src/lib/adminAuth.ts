import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, verifyAdminSession, type AdminSessionPayload } from "@/lib/auth";

/**
 * Reads and verifies the admin session cookie from an API route request.
 * Returns the decoded session, or null if missing/invalid.
 */
export function getAdminSession(request: NextRequest): AdminSessionPayload | null {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifyAdminSession(token);
}

/**
 * Guard for admin API routes. Returns the session on success, or a 401
 * NextResponse to return immediately if unauthenticated.
 */
export function requireAdminSession(
  request: NextRequest
): { session: AdminSessionPayload } | { unauthorized: NextResponse } {
  const session = getAdminSession(request);
  if (!session) {
    return {
      unauthorized: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  return { session };
}
