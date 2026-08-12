import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { upsertEmbeddedBlogPost } from "@/lib/blogEmbed";

const STATUSES = ["AVAILABLE", "BETA", "COMING_SOON"];

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const products = await prisma.saasProduct.findMany({ orderBy: { id: "asc" } });
  return NextResponse.json({ data: products });
}

export async function POST(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const body = await request.json().catch(() => ({}));
  const { name, slug, category } = body;

  if (!name || !slug || !category) {
    return NextResponse.json({ error: "name, slug and category are required." }, { status: 400 });
  }

  try {
    const product = await prisma.saasProduct.create({
      data: {
        name,
        slug,
        category,
        shortDescription: body.shortDescription || null,
        status: STATUSES.includes(body.status) ? body.status : "COMING_SOON",
      },
    });

    await upsertEmbeddedBlogPost(body, { saasProductId: product.id });

    return NextResponse.json({ data: product }, { status: 201 });
  } catch (err: unknown) {
    const message =
      err instanceof Error && err.message.includes("Unique constraint")
        ? "A product with this slug already exists."
        : "Could not create product.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
