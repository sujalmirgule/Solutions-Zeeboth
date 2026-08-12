import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { createNotification } from "@/lib/notifications";

interface EmbeddedBlogRelation {
  serviceId?: number;
  industryId?: number;
  saasProductId?: number;
}

function relationWhere(relation: EmbeddedBlogRelation) {
  if (relation.serviceId) return { serviceId: relation.serviceId };
  if (relation.industryId) return { industryId: relation.industryId };
  if (relation.saasProductId) return { saasProductId: relation.saasProductId };
  return {};
}

/**
 * Reads the `blog*` fields from a Service/Industry/SaaS Product form
 * submission and, if `addBlogPost` was checked with a title present,
 * creates or updates the linked BlogPost row — one blog per parent entity.
 * Called from both the create (POST) and edit (PUT) admin routes for
 * Services/Industries/SaaS Products, so re-saving an entity that already
 * has a linked post edits it in place instead of creating a duplicate.
 * Silently does nothing if the blog section wasn't filled in.
 */
export async function upsertEmbeddedBlogPost(
  body: Record<string, unknown>,
  relation: EmbeddedBlogRelation
): Promise<void> {
  const title = typeof body.blogTitle === "string" ? body.blogTitle.trim() : "";
  if (!body.addBlogPost || !title) return;

  const tags =
    typeof body.blogTags === "string" && body.blogTags.trim()
      ? body.blogTags.split(",").map((t) => t.trim()).filter(Boolean)
      : [];

  const published = Boolean(body.blogPublished);
  const existing = await prisma.blogPost.findFirst({ where: relationWhere(relation) });

  const sharedData = {
    title,
    excerpt: (body.blogExcerpt as string) || null,
    content: (body.blogContent as string) || "",
    image: (body.blogImage as string) || null,
    category: (body.blogCategory as string) || null,
    tags,
    seoTitle: (body.blogSeoTitle as string) || null,
    seoDescription: (body.blogSeoDescription as string) || null,
  };

  if (existing) {
    // Edit in place. Slug is intentionally left unchanged so any published
    // URL keeps working even if the title is later tweaked.
    const wasPublished = existing.published;
    await prisma.blogPost.update({
      where: { id: existing.id },
      data: {
        ...sharedData,
        published,
        publishedAt: published ? existing.publishedAt ?? new Date() : null,
      },
    });

    if (published && !wasPublished) {
      await createNotification("NEW_BLOG", `Blog published: ${title}`, "/admin/dashboard/posts");
    }
    return;
  }

  // Ensure a unique slug even if the title collides with an existing post.
  let slug = slugify(title);
  let suffix = 1;
  while (await prisma.blogPost.findUnique({ where: { slug } })) {
    suffix += 1;
    slug = `${slugify(title)}-${suffix}`;
  }

  await prisma.blogPost.create({
    data: {
      ...sharedData,
      slug,
      published,
      publishedAt: published ? new Date() : null,
      serviceId: relation.serviceId,
      industryId: relation.industryId,
      saasProductId: relation.saasProductId,
    },
  });

  if (published) {
    await createNotification("NEW_BLOG", `Blog published: ${title}`, "/admin/dashboard/posts");
  }
}
