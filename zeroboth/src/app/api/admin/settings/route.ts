import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  let settings = await prisma.settings.findFirst();
  if (!settings) {
    settings = await prisma.settings.create({ data: {} });
  }
  return NextResponse.json({ data: settings });
}

export async function PUT(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const body = await request.json().catch(() => ({}));

  const socialLinks = {
    linkedin: typeof body.linkedin === "string" ? body.linkedin : "",
    twitter: typeof body.twitter === "string" ? body.twitter : "",
    facebook: typeof body.facebook === "string" ? body.facebook : "",
    instagram: typeof body.instagram === "string" ? body.instagram : "",
  };

  let existing = await prisma.settings.findFirst();
  if (!existing) {
    existing = await prisma.settings.create({ data: {} });
  }

  const settings = await prisma.settings.update({
    where: { id: existing.id },
    data: {
      companyName: body.companyName || undefined,
      logoUrl: body.logoUrl ?? null,
      contactEmail: body.contactEmail ?? null,
      contactPhone: body.contactPhone ?? null,
      whatsappNumber: body.whatsappNumber ?? null,
      socialLinks,
      seoTitle: body.seoTitle ?? null,
      seoDescription: body.seoDescription ?? null,
    },
  });

  return NextResponse.json({ data: settings });
}
