"use client";

import { ResourceManager, type ColumnConfig } from "@/components/admin/ResourceManager";
import type { FieldConfig } from "@/components/admin/AdminFormModal";
import { TrendBarChart } from "@/components/admin/charts";

export interface PostRow {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  image: string | null;
  category: string | null;
  tags: string[];
  views: number;
  authorName: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  published: boolean;
  service?: { name: string } | null;
  industry?: { name: string } | null;
  saasProduct?: { name: string } | null;
  tagsInput?: string;
}

const columns: ColumnConfig<PostRow>[] = [
  { key: "title", label: "Title" },
  {
    key: "linkedTo",
    label: "Linked To",
    render: (p) =>
      p.service?.name || p.industry?.name || p.saasProduct?.name || (
        <span className="text-ink-muted">Standalone</span>
      ),
  },
  { key: "category", label: "Category", render: (p) => p.category || "—" },
  { key: "views", label: "Views" },
  {
    key: "published",
    label: "Status",
    render: (p) =>
      p.published ? (
        <span className="rounded-full border border-emerald-800 bg-emerald-950 px-2.5 py-0.5 text-xs text-emerald-400">
          Published
        </span>
      ) : (
        <span className="rounded-full border border-border bg-bg-raised px-2.5 py-0.5 text-xs text-ink-muted">
          Draft
        </span>
      ),
  },
];

const fields: FieldConfig[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", required: true, placeholder: "why-ai-automation-matters" },
  { name: "image", label: "Featured Image URL", type: "text", placeholder: "https://..." },
  { name: "excerpt", label: "Short Description", type: "textarea" },
  { name: "content", label: "Full Content", type: "textarea", required: true },
  { name: "category", label: "Category", type: "text" },
  { name: "tagsInput", label: "Tags (comma separated)", type: "text", placeholder: "ai, cloud, security" },
  { name: "authorName", label: "Author", type: "text" },
  { name: "seoTitle", label: "SEO Title", type: "text" },
  { name: "seoDescription", label: "SEO Description", type: "textarea" },
  { name: "published", label: "Publish (otherwise saved as draft)", type: "checkbox" },
];

export function PostsManagerClient({ initialPosts }: { initialPosts: any[] }) {
  const initialItems = initialPosts.map((p) => ({
    ...p,
    tagsInput: (p.tags ?? []).join(", "),
  }));

  const totalViews = initialPosts.reduce((sum: number, p: { views: number }) => sum + (p.views ?? 0), 0);
  const publishedCount = initialPosts.filter((p: { published: boolean }) => p.published).length;
  const draftCount = initialPosts.length - publishedCount;
  const topPosts = [...initialPosts]
    .sort((a: { views: number }, b: { views: number }) => (b.views ?? 0) - (a.views ?? 0))
    .slice(0, 8)
    .map((p: { title: string; views: number }) => ({ label: p.title, value: p.views ?? 0 }));

  return (
    <div>
      <div className="mb-6 grid grid-cols-3 gap-4 sm:w-[420px]">
        <div className="rounded-lg border border-border bg-bg-surface p-4">
          <p className="font-display text-xl font-semibold text-ink-primary">{totalViews}</p>
          <p className="mt-0.5 text-xs text-ink-secondary">Total Views</p>
        </div>
        <div className="rounded-lg border border-border bg-bg-surface p-4">
          <p className="font-display text-xl font-semibold text-ink-primary">{publishedCount}</p>
          <p className="mt-0.5 text-xs text-ink-secondary">Published</p>
        </div>
        <div className="rounded-lg border border-border bg-bg-surface p-4">
          <p className="font-display text-xl font-semibold text-ink-primary">{draftCount}</p>
          <p className="mt-0.5 text-xs text-ink-secondary">Drafts</p>
        </div>
      </div>

      {topPosts.some((p) => p.value > 0) && (
        <div className="mb-6 rounded-lg border border-border bg-bg-surface p-5">
          <p className="mb-4 text-sm font-medium text-ink-primary">Top Posts by Views</p>
          <TrendBarChart data={topPosts} horizontal />
        </div>
      )}

      <ResourceManager<PostRow>
        resourceLabel="Blog Posts"
        apiPath="/api/admin/posts"
        columns={columns}
        fields={fields}
        initialItems={initialItems}
        searchKeys={["title", "category"]}
      />
    </div>
  );
}
