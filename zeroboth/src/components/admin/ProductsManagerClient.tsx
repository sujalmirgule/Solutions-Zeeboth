"use client";

import { ResourceManager, type ColumnConfig } from "@/components/admin/ResourceManager";
import type { FieldConfig } from "@/components/admin/AdminFormModal";
import { blogSectionFields, embeddedBlogInitialValues } from "@/components/admin/blogSectionFields";

export interface ProductRow {
  id: number;
  name: string;
  slug: string;
  category: string;
  shortDescription: string | null;
  status: string;
  blogPosts?: any[];
}

const columns: ColumnConfig<ProductRow>[] = [
  { key: "name", label: "Name" },
  { key: "category", label: "Category" },
  {
    key: "status",
    label: "Status",
    render: (p) => (
      <span className="rounded-full border border-border bg-bg-raised px-2.5 py-0.5 text-xs text-ink-secondary">
        {p.status.replace("_", " ")}
      </span>
    ),
  },
];

const fields: FieldConfig[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", required: true, placeholder: "flowpilot" },
  { name: "category", label: "Category", type: "text", required: true, placeholder: "Workflow Automation" },
  { name: "shortDescription", label: "Short Description", type: "textarea" },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { label: "Available", value: "AVAILABLE" },
      { label: "Beta", value: "BETA" },
      { label: "Coming Soon", value: "COMING_SOON" },
    ],
  },
  ...blogSectionFields,
];

export function ProductsManagerClient({ initialProducts }: { initialProducts: any[] }) {
  const initialItems = initialProducts.map((p) => ({
    ...p,
    ...embeddedBlogInitialValues(p.blogPosts),
  }));

  return (
    <ResourceManager<ProductRow>
      resourceLabel="SaaS Products"
      apiPath="/api/admin/products"
      columns={columns}
      fields={fields}
      initialItems={initialItems}
      searchKeys={["name", "slug", "category"]}
    />
  );
}
