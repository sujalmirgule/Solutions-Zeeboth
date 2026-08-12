import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/adminAuth";
import { createNotification } from "@/lib/notifications";

function parseTags(input: unknown): string[] {
  if (typeof input !== "string" || !input.trim()) return [];
  return input.split(",").map((t) => t.trim()).filter(Boolean);
}

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
    include: { service: true, industry: true, saasProduct: true },
  });
  return NextResponse.json({ data: posts });
}

export async function POST(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("unauthorized" in auth) return auth.unauthorized;

  const body = await request.json().catch(() => ({}));
  const { title, slug, content } = body;

  if (!title || !slug || !content) {
    return NextResponse.json({ error: "title, slug and content are required." }, { status: 400 });
  }

  const published = Boolean(body.published);

  try {
    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        content,
        excerpt: body.excerpt || null,
        image: body.image || null,
        category: body.category || null,
        tags: parseTags(body.tagsInput ?? body.tags),
        authorName: body.authorName || null,
        seoTitle: body.seoTitle || null,
        seoDescription: body.seoDescription || null,
        published,
        publishedAt: published ? new Date() : null,
      },
    });

    if (published) {
      await createNotification("NEW_BLOG", `Blog published: ${post.title}`, "/admin/dashboard/posts");
    }

    return NextResponse.json({ data: post }, { status: 201 });
  } catch (err: unknown) {
    const message =
      err instanceof Error && err.message.includes("Unique constraint")
        ? "A post with this slug already exists."
        : "Could not create post.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
