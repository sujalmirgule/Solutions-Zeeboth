import type { FieldConfig } from "@/components/admin/AdminFormModal";

interface LinkedBlogPost {
  title: string;
  image: string | null;
  excerpt: string | null;
  content: string;
  category: string | null;
  tags: string[];
  seoTitle: string | null;
  seoDescription: string | null;
  published: boolean;
}

/**
 * Given an entity's linked blog posts (there should be at most one per
 * entity in this UI), returns the `blog*` form values to pre-fill the edit
 * modal with — so editing a Service/Industry/Product that already has a
 * related post shows and edits that post instead of offering to create a
 * second one.
 */
export function embeddedBlogInitialValues(blogPosts: LinkedBlogPost[]): Record<string, unknown> {
  const existing = blogPosts[0];
  if (!existing) return { addBlogPost: false };

  return {
    addBlogPost: true,
    blogTitle: existing.title,
    blogImage: existing.image ?? "",
    blogExcerpt: existing.excerpt ?? "",
    blogContent: existing.content,
    blogCategory: existing.category ?? "",
    blogTags: existing.tags.join(", "),
    blogSeoTitle: existing.seoTitle ?? "",
    blogSeoDescription: existing.seoDescription ?? "",
    blogPublished: existing.published,
  };
}

/**
 * Appended to the Service/Industry/SaaS Product field configs so any of
 * those "New"/"Edit" forms can optionally create a linked blog post in the
 * same submit, instead of blog creation living only on a separate page.
 */
export const blogSectionFields: FieldConfig[] = [
  {
    name: "addBlogPost",
    label: "Also publish a related blog post",
    type: "checkbox",
    sectionTitle: "Optional Blog Post",
  },
  {
    name: "blogTitle",
    label: "Blog Title",
    type: "text",
    showIf: { field: "addBlogPost", equals: true },
  },
  {
    name: "blogImage",
    label: "Featured Image URL",
    type: "text",
    placeholder: "https://...",
    showIf: { field: "addBlogPost", equals: true },
  },
  {
    name: "blogExcerpt",
    label: "Short Description",
    type: "textarea",
    showIf: { field: "addBlogPost", equals: true },
  },
  {
    name: "blogContent",
    label: "Full Content",
    type: "textarea",
    showIf: { field: "addBlogPost", equals: true },
  },
  {
    name: "blogCategory",
    label: "Category",
    type: "text",
    showIf: { field: "addBlogPost", equals: true },
  },
  {
    name: "blogTags",
    label: "Tags (comma separated)",
    type: "text",
    placeholder: "automation, ai, workflow",
    showIf: { field: "addBlogPost", equals: true },
  },
  {
    name: "blogSeoTitle",
    label: "SEO Title",
    type: "text",
    showIf: { field: "addBlogPost", equals: true },
  },
  {
    name: "blogSeoDescription",
    label: "SEO Description",
    type: "textarea",
    showIf: { field: "addBlogPost", equals: true },
  },
  {
    name: "blogPublished",
    label: "Publish immediately (otherwise saved as draft)",
    type: "checkbox",
    showIf: { field: "addBlogPost", equals: true },
  },
];
