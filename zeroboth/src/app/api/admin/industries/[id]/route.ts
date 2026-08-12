import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { upsertEmbeddedBlogPost } from "@/lib/blogEmbed";

interface Params {
  params: { id: string };
}

export async function PUT(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid industry id." }, { status: 400 });
  }

  const body = await request.json().catch(() => ({}));

  try {
    const industry = await prisma.industry.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        icon: body.icon,
      },
    });

    await upsertEmbeddedBlogPost(body, { industryId: id });

    return NextResponse.json({ data: industry });
  } catch {
    return NextResponse.json({ error: "Industry not found." }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid industry id." }, { status: 400 });
  }

  try {
    await prisma.industry.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Industry not found." }, { status: 404 });
  }
}
