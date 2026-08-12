import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { resolveDateRange, percentChange, bucketDaily } from "@/lib/dateRange";
import { DateRangeFilter } from "@/components/admin/DateRangeFilter";
import { SummaryCard } from "@/components/admin/SummaryCard";

interface Props {
  searchParams: { range?: string; start?: string; end?: string };
}

function CatalogTile({ label, value, href }: { label: string; value: number; href: string }) {
  return (
    <Link
      href={href}
      className="rounded-lg border border-border bg-bg-surface p-4 transition-colors hover:border-ink-muted"
    >
      <p className="font-display text-xl font-semibold text-ink-primary">{value}</p>
      <p className="mt-0.5 text-xs text-ink-secondary">{label}</p>
    </Link>
  );
}

const statusBadgeStyles: Record<string, string> = {
  NEW: "border-brand/40 bg-brand/10 text-brand-soft",
  CONTACTED: "border-amber-800 bg-amber-950 text-amber-400",
  MEETING_SCHEDULED: "border-cyan-800 bg-cyan-950 text-cyan-400",
  PROPOSAL_SENT: "border-purple-800 bg-purple-950 text-purple-400",
  CONVERTED: "border-emerald-800 bg-emerald-950 text-emerald-400",
  REJECTED: "border-red-900 bg-red-950/60 text-red-400",
};

export default async function AdminOverviewPage({ searchParams }: Props) {
  const range = resolveDateRange(searchParams.range, searchParams.start, searchParams.end);

  const [
    visitorsNow,
    visitorsPrev,
    visitorDates,
    leadsNow,
    leadsPrev,
    leadDates,
    convertedNow,
    blogsNow,
    blogsPrev,
    blogDates,
    servicesTotal,
    productsTotal,
    industriesTotal,
    recentLeads,
    recentBlogs,
    recentServices,
    recentProducts,
    recentIndustries,
  ] = await Promise.all([
    prisma.visitor.count({ where: { createdAt: { gte: range.start, lte: range.end } } }),
    prisma.visitor.count({ where: { createdAt: { gte: range.prevStart, lte: range.prevEnd } } }),
    prisma.visitor.findMany({
      where: { createdAt: { gte: range.start, lte: range.end } },
      select: { createdAt: true },
    }),
    prisma.lead.count({ where: { createdAt: { gte: range.start, lte: range.end } } }),
    prisma.lead.count({ where: { createdAt: { gte: range.prevStart, lte: range.prevEnd } } }),
    prisma.lead.findMany({
      where: { createdAt: { gte: range.start, lte: range.end } },
      select: { createdAt: true },
    }),
    prisma.lead.count({
      where: { createdAt: { gte: range.start, lte: range.end }, status: "CONVERTED" },
    }),
    prisma.blogPost.count({ where: { createdAt: { gte: range.start, lte: range.end } } }),
    prisma.blogPost.count({ where: { createdAt: { gte: range.prevStart, lte: range.prevEnd } } }),
    prisma.blogPost.findMany({
      where: { createdAt: { gte: range.start, lte: range.end } },
      select: { createdAt: true },
    }),
    prisma.service.count(),
    prisma.saasProduct.count(),
    prisma.industry.count(),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.blogPost.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.service.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.saasProduct.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.industry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const conversionRate = leadsNow === 0 ? 0 : Math.round((convertedNow / leadsNow) * 1000) / 10;
  // Conversion rate has no natural "previous count" to diff against in the
  // same way, so we compare against the previous period's conversion rate.
  const convertedPrev = await prisma.lead.count({
    where: { createdAt: { gte: range.prevStart, lte: range.prevEnd }, status: "CONVERTED" },
  });
  const conversionRatePrev = leadsPrev === 0 ? 0 : Math.round((convertedPrev / leadsPrev) * 1000) / 10;

  const visitorSeries = bucketDaily(
    visitorDates.map((v: { createdAt: Date }) => v.createdAt),
    range.start,
    range.end
  );
  const leadSeries = bucketDaily(
    leadDates.map((l: { createdAt: Date }) => l.createdAt),
    range.start,
    range.end
  );
  const blogSeries = bucketDaily(
    blogDates.map((b: { createdAt: Date }) => b.createdAt),
    range.start,
    range.end
  );
  const conversionSeries = leadSeries.map((p: { label: string; value: number }) => ({ label: p.label, value: p.value ? conversionRate : 0 }));

  interface ActivityItem {
    kind: "lead" | "blog" | "service" | "product" | "industry";
    label: string;
    detail: string;
    createdAt: Date;
    href: string;
  }

  const activity: ActivityItem[] = [
    ...recentLeads.map((l: { id: number; name: string; serviceInterest: string | null; createdAt: Date }) => ({
      kind: "lead" as const,
      label: `New lead: ${l.name}`,
      detail: l.serviceInterest || "General inquiry",
      createdAt: l.createdAt,
      href: "/admin/dashboard/leads",
    })),
    ...recentBlogs.map((b: { id: number; title: string; published: boolean; createdAt: Date }) => ({
      kind: "blog" as const,
      label: b.published ? `Blog published: ${b.title}` : `Draft saved: ${b.title}`,
      detail: b.published ? "Published" : "Draft",
      createdAt: b.createdAt,
      href: "/admin/dashboard/posts",
    })),
    ...recentServices.map((s: { id: number; name: string; createdAt: Date }) => ({
      kind: "service" as const,
      label: `Service added: ${s.name}`,
      detail: "Services",
      createdAt: s.createdAt,
      href: "/admin/dashboard/services",
    })),
    ...recentProducts.map((p: { id: number; name: string; createdAt: Date }) => ({
      kind: "product" as const,
      label: `Product added: ${p.name}`,
      detail: "SaaS Products",
      createdAt: p.createdAt,
      href: "/admin/dashboard/products",
    })),
    ...recentIndustries.map((i: { id: number; name: string; createdAt: Date }) => ({
      kind: "industry" as const,
      label: `Industry added: ${i.name}`,
      detail: "Industries",
      createdAt: i.createdAt,
      href: "/admin/dashboard/industries",
    })),
  ]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 8);

  const activityDotColor: Record<ActivityItem["kind"], string> = {
    lead: "bg-brand",
    blog: "bg-purple-400",
    service: "bg-cyan-400",
    product: "bg-amber-400",
    industry: "bg-emerald-400",
  };

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-primary">Overview</h1>
          <p className="mt-1 text-sm text-ink-secondary">A snapshot of your website content.</p>
        </div>
        <DateRangeFilter current={range.key} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard
          label="Total Visitors"
          value={visitorsNow}
          growthPercent={percentChange(visitorsNow, visitorsPrev)}
          previousLabel={`previous ${range.label.toLowerCase()}`}
          sparkline={visitorSeries}
          sparklineColor="#3D63FF"
        />
        <SummaryCard
          label="Total Leads"
          value={leadsNow}
          growthPercent={percentChange(leadsNow, leadsPrev)}
          previousLabel={`previous ${range.label.toLowerCase()}`}
          sparkline={leadSeries}
          sparklineColor="#22D3EE"
        />
        <SummaryCard
          label="Total Blogs"
          value={blogsNow}
          growthPercent={percentChange(blogsNow, blogsPrev)}
          previousLabel={`previous ${range.label.toLowerCase()}`}
          sparkline={blogSeries}
          sparklineColor="#8B5CF6"
        />
        <SummaryCard
          label="Visitor Growth"
          value={`${percentChange(visitorsNow, visitorsPrev)}%`}
          growthPercent={percentChange(visitorsNow, visitorsPrev)}
          previousLabel={`previous ${range.label.toLowerCase()}`}
          sparkline={visitorSeries}
          sparklineColor="#3D63FF"
        />
        <SummaryCard
          label="Lead Growth"
          value={`${percentChange(leadsNow, leadsPrev)}%`}
          growthPercent={percentChange(leadsNow, leadsPrev)}
          previousLabel={`previous ${range.label.toLowerCase()}`}
          sparkline={leadSeries}
          sparklineColor="#22D3EE"
        />
        <SummaryCard
          label="Conversion Rate"
          value={`${conversionRate}%`}
          growthPercent={percentChange(conversionRate, conversionRatePrev)}
          previousLabel={`previous ${range.label.toLowerCase()}`}
          sparkline={conversionSeries}
          sparklineColor="#10B981"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <CatalogTile label="Services" value={servicesTotal} href="/admin/dashboard/services" />
        <CatalogTile label="SaaS Products" value={productsTotal} href="/admin/dashboard/products" />
        <CatalogTile label="Industries" value={industriesTotal} href="/admin/dashboard/industries" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-lg border border-border bg-bg-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-medium text-ink-primary">Recent Leads</p>
            <Link href="/admin/dashboard/leads" className="text-xs text-brand-soft hover:text-brand">
              View all
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-border">
            {recentLeads.length === 0 && (
              <p className="py-6 text-center text-sm text-ink-muted">No leads yet.</p>
            )}
            {recentLeads.map((lead: { id: number; name: string; email: string; status: string; createdAt: Date }) => (
              <div key={lead.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm text-ink-primary">{lead.name}</p>
                  <p className="text-xs text-ink-muted">{lead.email}</p>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs ${
                    statusBadgeStyles[lead.status] ?? "border-border bg-bg-raised text-ink-muted"
                  }`}
                >
                  {lead.status.replace(/_/g, " ")}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-bg-surface p-5">
          <p className="mb-4 text-sm font-medium text-ink-primary">Recent Activity</p>
          <div className="flex flex-col gap-4">
            {activity.length === 0 && (
              <p className="py-6 text-center text-sm text-ink-muted">Nothing yet.</p>
            )}
            {activity.map((item, i) => (
              <Link key={i} href={item.href} className="flex items-start gap-3">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${activityDotColor[item.kind]}`} />
                <div>
                  <p className="text-sm text-ink-secondary">{item.label}</p>
                  <p className="text-xs text-ink-muted">
                    {item.detail} · {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
