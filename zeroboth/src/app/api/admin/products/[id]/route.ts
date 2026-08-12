import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { upsertEmbeddedBlogPost } from "@/lib/blogEmbed";

const STATUSES = ["AVAILABLE", "BETA", "COMING_SOON"];

interface Params {
  params: { id: string };
}

export async function PUT(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid product id." }, { status: 400 });
  }

  const body = await request.json().catch(() => ({}));

  try {
    const product = await prisma.saasProduct.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.slug,
        category: body.category,
        shortDescription: body.shortDescription,
        status: STATUSES.includes(body.status) ? body.status : undefined,
      },
    });

    await upsertEmbeddedBlogPost(body, { saasProductId: id });

    return NextResponse.json({ data: product });
  } catch {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid product id." }, { status: 400 });
  }

  try {
    await prisma.saasProduct.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
}
