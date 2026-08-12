"use client";

import { ResourceManager, type ColumnConfig } from "@/components/admin/ResourceManager";
import type { FieldConfig } from "@/components/admin/AdminFormModal";
import { arrayToLines, workflowToLines, faqsToLines } from "@/lib/solutions/adminFieldCodec";

export interface SolutionRow {
  id: number;
  name: string;
  slug: string;
  category: string;
  published: boolean;
  createdAt: string;
  featuresText?: string;
  benefitsText?: string;
  useCasesText?: string;
  integrationsText?: string;
  workflowText?: string;
  faqsText?: string;
}

const categoryOptions = [
  { label: "Business Operations", value: "business-ops" },
  { label: "Content & Media", value: "content-cms" },
  { label: "Developer Tools", value: "developer" },
  { label: "Security & Access", value: "security" },
  { label: "Communication", value: "communication" },
  { label: "Analytics & Data", value: "analytics-data" },
  { label: "Commerce & Transactions", value: "commerce" },
  { label: "People & HR", value: "people-hr" },
  { label: "Productivity & Collaboration", value: "productivity" },
  { label: "Support & Service", value: "support-service" },
  { label: "Marketing & Growth", value: "marketing-growth" },
  { label: "Platform & Infrastructure", value: "platform-infra" },
  { label: "Community & Access", value: "community-portal" },
];

const columns: ColumnConfig<SolutionRow>[] = [
  { key: "name", label: "Name" },
  { key: "slug", label: "Slug" },
  {
    key: "category",
    label: "Category",
    render: (s) => categoryOptions.find((c) => c.value === s.category)?.label ?? s.category,
  },
  {
    key: "published",
    label: "Status",
    render: (s) =>
      s.published ? (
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
  { name: "name", label: "Name", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", required: true, placeholder: "crm" },
  { name: "category", label: "Category", type: "select", required: true, options: categoryOptions },
  { name: "tagline", label: "Tagline", type: "text" },
  { name: "shortDescription", label: "Short Description", type: "textarea", required: true },
  { name: "overview", label: "Overview", type: "textarea" },
  { name: "problem", label: "Problem It Solves", type: "textarea" },
  {
    name: "featuresText",
    label: "Key Features (one per line)",
    type: "textarea",
    sectionTitle: "Structured Content",
  },
  { name: "benefitsText", label: "Benefits (one per line)", type: "textarea" },
  { name: "useCasesText", label: "Use Cases (one per line)", type: "textarea" },
  { name: "integrationsText", label: "Integrations (one per line)", type: "textarea" },
  {
    name: "workflowText",
    label: "Workflow steps — one per line, format: Title :: Description",
    type: "textarea",
    placeholder: "Discovery :: Understand requirements and current process",
  },
  {
    name: "faqsText",
    label: "FAQs — one per line, format: Question :: Answer",
    type: "textarea",
    placeholder: "Can this integrate with our CRM? :: Yes, it can integrate with...",
  },
  { name: "icon", label: "Icon (lucide-react name)", type: "text", sectionTitle: "Meta" },
  { name: "image", label: "Image URL", type: "text" },
  { name: "seoTitle", label: "SEO Title", type: "text" },
  { name: "seoDescription", label: "SEO Description", type: "textarea" },
  { name: "published", label: "Published (visible on the public site)", type: "checkbox" },
];

export function SolutionsManagerClient({ initialSolutions }: { initialSolutions: any[] }) {
  const initialItems = initialSolutions.map((s) => ({
    ...s,
    featuresText: arrayToLines(s.features),
    benefitsText: arrayToLines(s.benefits),
    useCasesText: arrayToLines(s.useCases),
    integrationsText: arrayToLines(s.integrations),
    workflowText: workflowToLines(s.workflow),
    faqsText: faqsToLines(s.faqs),
  }));

  return (
    <ResourceManager<SolutionRow>
      resourceLabel="Solutions"
      apiPath="/api/admin/solutions"
      columns={columns}
      fields={fields}
      initialItems={initialItems}
      searchKeys={["name", "slug"]}
      statusFilter={{ key: "published", trueLabel: "Published", falseLabel: "Draft" }}
      sortKey="createdAt"
    />
  );
}
