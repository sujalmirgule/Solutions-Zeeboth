import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";

export async function POST(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  await prisma.notification.updateMany({ where: { read: false }, data: { read: true } });
  return NextResponse.json({ success: true });
}
