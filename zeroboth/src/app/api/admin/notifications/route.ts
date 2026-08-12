import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const notifications = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  const unreadCount = await prisma.notification.count({ where: { read: false } });

  return NextResponse.json({ data: notifications, unreadCount });
}
