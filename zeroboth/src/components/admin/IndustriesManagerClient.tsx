"use client";

import { ResourceManager, type ColumnConfig } from "@/components/admin/ResourceManager";
import type { FieldConfig } from "@/components/admin/AdminFormModal";
import { blogSectionFields, embeddedBlogInitialValues } from "@/components/admin/blogSectionFields";

export interface IndustryRow {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  blogPosts?: any[];
}

const columns: ColumnConfig<IndustryRow>[] = [
  { key: "name", label: "Name" },
  { key: "slug", label: "Slug" },
  { key: "icon", label: "Icon", render: (i) => i.icon || "—" },
];

const fields: FieldConfig[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", required: true, placeholder: "healthcare" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "icon", label: "Icon (lucide-react name)", type: "text", placeholder: "HeartPulse" },
  ...blogSectionFields,
];

export function IndustriesManagerClient({ initialIndustries }: { initialIndustries: any[] }) {
  const initialItems = initialIndustries.map((i) => ({
    ...i,
    ...embeddedBlogInitialValues(i.blogPosts),
  }));

  return (
    <ResourceManager<IndustryRow>
      resourceLabel="Industries"
      apiPath="/api/admin/industries"
      columns={columns}
      fields={fields}
      initialItems={initialItems}
      searchKeys={["name", "slug"]}
    />
  );
}
