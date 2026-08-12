import jwt from "jsonwebtoken";

// In production, ADMIN_JWT_SECRET must be set to a long random value.
// This fallback only exists so local/dev builds don't crash outright —
// never rely on it outside development.
const JWT_SECRET = process.env.ADMIN_JWT_SECRET || "dev-only-insecure-secret-change-me";

export const ADMIN_SESSION_COOKIE = "zeroboth_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8; // 8 hours

export interface AdminSessionPayload {
  adminId: number;
  email: string;
}

export function signAdminSession(payload: AdminSessionPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: SESSION_MAX_AGE_SECONDS });
}

export function verifyAdminSession(token: string): AdminSessionPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (
      typeof decoded === "object" &&
      decoded !== null &&
      "adminId" in decoded &&
      "email" in decoded
    ) {
      return { adminId: Number(decoded.adminId), email: String(decoded.email) };
    }
    return null;
  } catch {
    return null;
  }
}

export const adminSessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_MAX_AGE_SECONDS,
};
