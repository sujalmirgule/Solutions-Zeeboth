import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { upsertEmbeddedBlogPost } from "@/lib/blogEmbed";

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const industries = await prisma.industry.findMany({ orderBy: { id: "asc" } });
  return NextResponse.json({ data: industries });
}

export async function POST(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const body = await request.json().catch(() => ({}));
  const { name, slug } = body;

  if (!name || !slug) {
    return NextResponse.json({ error: "name and slug are required." }, { status: 400 });
  }

  try {
    const industry = await prisma.industry.create({
      data: {
        name,
        slug,
        description: body.description || null,
        icon: body.icon || null,
      },
    });

    await upsertEmbeddedBlogPost(body, { industryId: industry.id });

    return NextResponse.json({ data: industry }, { status: 201 });
  } catch (err: unknown) {
    const message =
      err instanceof Error && err.message.includes("Unique constraint")
        ? "An industry with this slug already exists."
        : "Could not create industry.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
