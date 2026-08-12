import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { upsertEmbeddedBlogPost } from "@/lib/blogEmbed";

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const services = await prisma.service.findMany({
    include: { category: true },
    orderBy: { id: "asc" },
  });
  return NextResponse.json({ data: services });
}

export async function POST(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const body = await request.json().catch(() => ({}));
  const { name, slug, categoryId, shortDescription } = body;

  if (!name || !slug || !categoryId || !shortDescription) {
    return NextResponse.json(
      { error: "name, slug, categoryId and shortDescription are required." },
      { status: 400 }
    );
  }

  try {
    const service = await prisma.service.create({
      data: {
        name,
        slug,
        categoryId: Number(categoryId),
        shortDescription,
        heroTitle: body.heroTitle || null,
        heroDescription: body.heroDescription || null,
        overview: body.overview || null,
        featured: Boolean(body.featured),
        status: body.status === "ACTIVE" ? "ACTIVE" : "DRAFT",
        seoTitle: body.seoTitle || null,
        seoDescription: body.seoDescription || null,
      },
    });

    await upsertEmbeddedBlogPost(body, { serviceId: service.id });

    return NextResponse.json({ data: service }, { status: 201 });
  } catch (err: unknown) {
    const message =
      err instanceof Error && err.message.includes("Unique constraint")
        ? "A service with this slug already exists."
        : "Could not create service.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
