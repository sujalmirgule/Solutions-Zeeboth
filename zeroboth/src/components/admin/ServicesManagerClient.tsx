"use client";

import { ResourceManager, type ColumnConfig } from "@/components/admin/ResourceManager";
import type { FieldConfig } from "@/components/admin/AdminFormModal";
import { blogSectionFields, embeddedBlogInitialValues } from "@/components/admin/blogSectionFields";

export interface ServiceRow {
  id: number;
  name: string;
  slug: string;
  categoryId: number;
  shortDescription: string;
  heroTitle: string | null;
  heroDescription: string | null;
  overview: string | null;
  featured: boolean;
  status: string;
  seoTitle: string | null;
  seoDescription: string | null;
  category: { name: string };
  blogPosts?: any[];
}

const columns: ColumnConfig<ServiceRow>[] = [
  { key: "name", label: "Name" },
  { key: "category", label: "Category", render: (s) => s.category.name },
  {
    key: "status",
    label: "Status",
    render: (s) => (
      <span
        className={
          s.status === "ACTIVE"
            ? "rounded-full border border-emerald-800 bg-emerald-950 px-2.5 py-0.5 text-xs text-emerald-400"
            : "rounded-full border border-border bg-bg-raised px-2.5 py-0.5 text-xs text-ink-muted"
        }
      >
        {s.status}
      </span>
    ),
  },
  { key: "featured", label: "Featured", render: (s) => (s.featured ? "Yes" : "—") },
];

export function ServicesManagerClient({
  initialServices,
  categories,
}: {
  initialServices: any[];
  categories: any[];
}) {
  const fields: FieldConfig[] = [
    { name: "name", label: "Name", type: "text", required: true },
    { name: "slug", label: "Slug", type: "text", required: true, placeholder: "custom-software-development" },
    {
      name: "categoryId",
      label: "Category",
      type: "select",
      required: true,
      options: categories.map((c) => ({
        label: c.name,
        value: String(c.id),
      })),
    },
    { name: "shortDescription", label: "Short Description", type: "textarea", required: true },
    { name: "heroTitle", label: "Hero Title", type: "text" },
    { name: "heroDescription", label: "Hero Description", type: "textarea" },
    { name: "overview", label: "Overview", type: "textarea" },
    {
      name: "status",
      label: "Status",
      type: "select",
      options: [
        { label: "Active", value: "ACTIVE" },
        { label: "Draft", value: "DRAFT" },
      ],
    },
    { name: "featured", label: "Featured on homepage", type: "checkbox" },
    { name: "seoTitle", label: "SEO Title", type: "text" },
    { name: "seoDescription", label: "SEO Description", type: "textarea" },
    ...blogSectionFields,
  ];

  const initialItems = initialServices.map((s) => ({
    ...s,
    ...embeddedBlogInitialValues(s.blogPosts),
  }));

  return (
    <ResourceManager<ServiceRow>
      resourceLabel="Services"
      apiPath="/api/admin/services"
      columns={columns}
      fields={fields}
      initialItems={initialItems}
      searchKeys={["name", "slug"]}
    />
  );
}
