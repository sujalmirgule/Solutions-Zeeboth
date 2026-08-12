import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { createNotification } from "@/lib/notifications";

function parseTags(input: unknown): string[] | undefined {
  if (typeof input !== "string") return undefined;
  return input.split(",").map((t) => t.trim()).filter(Boolean);
}

interface Params {
  params: { id: string };
}

export async function PUT(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid post id." }, { status: 400 });
  }

  const body = await request.json().catch(() => ({}));

  const data: Record<string, unknown> = {
    title: body.title,
    slug: body.slug,
    excerpt: body.excerpt,
    content: body.content,
    image: body.image,
    category: body.category,
    authorName: body.authorName,
    seoTitle: body.seoTitle,
    seoDescription: body.seoDescription,
  };

  const tags = parseTags(body.tagsInput ?? body.tags);
  if (tags) data.tags = tags;

  // Publish/unpublish transitions set publishedAt accordingly.
  let justPublished = false;
  if (typeof body.published === "boolean") {
    data.published = body.published;
    const existing = await prisma.blogPost.findUnique({ where: { id } });
    if (body.published) {
      data.publishedAt = existing?.publishedAt ?? new Date();
      justPublished = !existing?.published;
    } else {
      data.publishedAt = null;
    }
  }

  try {
    const post = await prisma.blogPost.update({ where: { id }, data });

    if (justPublished) {
      await createNotification("NEW_BLOG", `Blog published: ${post.title}`, "/admin/dashboard/posts");
    }

    return NextResponse.json({ data: post });
  } catch {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid post id." }, { status: 400 });
  }

  try {
    await prisma.blogPost.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }
}
