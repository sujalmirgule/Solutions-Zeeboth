import { prisma } from "@/lib/prisma";
import { resolveDateRange, percentChange, bucketDaily } from "@/lib/dateRange";
import { DateRangeFilter } from "@/components/admin/DateRangeFilter";
import { LeadsFilters } from "@/components/admin/LeadsFilters";
import { LeadsTable } from "@/components/admin/LeadsTable";
import { BreakdownPieChart, TrendBarChart, TrendAreaChart } from "@/components/admin/charts";

const PAGE_SIZE = 10;

interface Props {
  searchParams: {
    range?: string;
    start?: string;
    end?: string;
    status?: string;
    search?: string;
    page?: string;
  };
}

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg border border-border bg-bg-surface p-5">
      <p className="text-sm text-ink-secondary">{label}</p>
      <p className="mt-2 font-display text-2xl font-semibold text-ink-primary">{value}</p>
    </div>
  );
}

export default async function AdminLeadsPage({ searchParams }: Props) {
  const range = resolveDateRange(searchParams.range, searchParams.start, searchParams.end);
  const status = searchParams.status || "";
  const search = searchParams.search || "";
  const page = Math.max(1, Number(searchParams.page) || 1);

  const where: Record<string, unknown> = {
    createdAt: { gte: range.start, lte: range.end },
  };
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { company: { contains: search, mode: "insensitive" } },
    ];
  }

  const [total, leads, statusGroups, sourceGroups, serviceGroups, leadsPrevTotal, leadDatesInRange] =
    await Promise.all([
      prisma.lead.count({ where }),
      prisma.lead.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
      prisma.lead.groupBy({
        by: ["status"],
        where: { createdAt: { gte: range.start, lte: range.end } },
        _count: { _all: true },
      }),
      prisma.lead.groupBy({
        by: ["source"],
        where: { createdAt: { gte: range.start, lte: range.end } },
        _count: { _all: true },
      }),
      prisma.lead.groupBy({
        by: ["serviceInterest"],
        where: { createdAt: { gte: range.start, lte: range.end } },
        _count: { _all: true },
      }),
      prisma.lead.count({ where: { createdAt: { gte: range.prevStart, lte: range.prevEnd } } }),
      prisma.lead.findMany({
        where: { createdAt: { gte: range.start, lte: range.end } },
        select: { createdAt: true },
      }),
    ]);

  const countByStatus = (s: string) =>
    statusGroups.find((g: { status: string }) => g.status === s)?._count._all ?? 0;

  const newCount = countByStatus("NEW");
  const convertedCount = countByStatus("CONVERTED");
  const rejectedCount = countByStatus("REJECTED");
  const pendingCount = countByStatus("CONTACTED") + countByStatus("MEETING_SCHEDULED") + countByStatus("PROPOSAL_SENT");
  const totalInRange = statusGroups.reduce(
    (sum: number, g: { _count: { _all: number } }) => sum + g._count._all,
    0
  );
  const conversionRate = totalInRange === 0 ? 0 : Math.round((convertedCount / totalInRange) * 1000) / 10;

  const sourceData = sourceGroups.map((g: { source: string; _count: { _all: number } }) => ({
    label: g.source,
    value: g._count._all,
  }));
  const serviceData = serviceGroups
    .filter((g: { serviceInterest: string | null }) => g.serviceInterest)
    .map((g: { serviceInterest: string | null; _count: { _all: number } }) => ({
      label: g.serviceInterest as string,
      value: g._count._all,
    }))
    .sort((a: { value: number }, b: { value: number }) => b.value - a.value)
    .slice(0, 8);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const leadGrowth = percentChange(totalInRange, leadsPrevTotal);
  const leadTrend = bucketDaily(
    leadDatesInRange.map((l: { createdAt: Date }) => l.createdAt),
    range.start,
    range.end
  );

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-primary">Leads</h1>
          <p className="mt-1 text-sm text-ink-secondary">{total} matching current filters</p>
        </div>
        <DateRangeFilter current={range.key} />
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-6">
        <StatCard label="Total" value={totalInRange} />
        <StatCard label="New" value={newCount} />
        <StatCard label="Pending" value={pendingCount} />
        <StatCard label="Converted" value={convertedCount} />
        <StatCard label="Rejected" value={rejectedCount} />
        <StatCard label="Conversion Rate" value={`${conversionRate}%`} />
      </div>

      <div className="mb-6 rounded-lg border border-border bg-bg-surface p-5">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-medium text-ink-primary">Lead Trend</p>
          <span className={leadGrowth >= 0 ? "text-xs text-emerald-400" : "text-xs text-red-400"}>
            {leadGrowth >= 0 ? "+" : ""}
            {leadGrowth}% vs previous {range.label.toLowerCase()}
          </span>
        </div>
        <TrendAreaChart data={leadTrend} />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-bg-surface p-5">
          <p className="mb-4 text-sm font-medium text-ink-primary">Lead Source</p>
          <BreakdownPieChart data={sourceData} />
        </div>
        <div className="rounded-lg border border-border bg-bg-surface p-5">
          <p className="mb-4 text-sm font-medium text-ink-primary">Leads by Service</p>
          <TrendBarChart data={serviceData} horizontal />
        </div>
      </div>

      <LeadsFilters currentSearch={search} currentStatus={status} page={page} totalPages={totalPages} />
      <LeadsTable initialLeads={JSON.parse(JSON.stringify(leads))} />
    </div>
  );
}
