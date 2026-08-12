import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";

interface Params {
  params: { id: string };
}

export async function PUT(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid notification id." }, { status: 400 });
  }

  try {
    const notification = await prisma.notification.update({
      where: { id },
      data: { read: true },
    });
    return NextResponse.json({ data: notification });
  } catch {
    return NextResponse.json({ error: "Notification not found." }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid notification id." }, { status: 400 });
  }

  try {
    await prisma.notification.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Notification not found." }, { status: 404 });
  }
}

