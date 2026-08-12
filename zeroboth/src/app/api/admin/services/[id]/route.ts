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
    return NextResponse.json({ error: "Invalid service id." }, { status: 400 });
  }

  const body = await request.json().catch(() => ({}));

  try {
    const service = await prisma.service.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.slug,
        categoryId: body.categoryId ? Number(body.categoryId) : undefined,
        shortDescription: body.shortDescription,
        heroTitle: body.heroTitle,
        heroDescription: body.heroDescription,
        overview: body.overview,
        featured: typeof body.featured === "boolean" ? body.featured : undefined,
        status: body.status === "ACTIVE" || body.status === "DRAFT" ? body.status : undefined,
        seoTitle: body.seoTitle,
        seoDescription: body.seoDescription,
      },
    });

    await upsertEmbeddedBlogPost(body, { serviceId: id });

    return NextResponse.json({ data: service });
  } catch {
    return NextResponse.json({ error: "Service not found." }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid service id." }, { status: 400 });
  }

  try {
    await prisma.service.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Service not found." }, { status: 404 });
  }
}
