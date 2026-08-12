import { prisma } from "@/lib/prisma";
import { resolveDateRange, bucketDaily } from "@/lib/dateRange";
import { bucketWeekly, bucketMonthly } from "@/lib/timeBuckets";
import { DateRangeFilter } from "@/components/admin/DateRangeFilter";
import { TrendLineChart, TrendBarChart, BreakdownPieChart } from "@/components/admin/charts";

interface Props {
  searchParams: { range?: string; start?: string; end?: string };
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-bg-surface p-5">
      <p className="mb-4 text-sm font-medium text-ink-primary">{title}</p>
      {children}
    </div>
  );
}

export default async function AdminVisitorsPage({ searchParams }: Props) {
  const range = resolveDateRange(searchParams.range, searchParams.start, searchParams.end);
  const where = { createdAt: { gte: range.start, lte: range.end } };

  const [
    total,
    visitors,
    browserGroups,
    deviceGroups,
    countryGroups,
    osGroups,
    referrerGroups,
    pageGroups,
    uniqueIps,
  ] = await Promise.all([
    prisma.visitor.count({ where }),
    prisma.visitor.findMany({ where, select: { createdAt: true } }),
    prisma.visitor.groupBy({ by: ["browser"], where, _count: { _all: true } }),
    prisma.visitor.groupBy({ by: ["device"], where, _count: { _all: true } }),
    prisma.visitor.groupBy({ by: ["country"], where, _count: { _all: true } }),
    prisma.visitor.groupBy({ by: ["os"], where, _count: { _all: true } }),
    prisma.visitor.groupBy({ by: ["referrer"], where, _count: { _all: true } }),
    prisma.visitor.groupBy({
      by: ["page"],
      where,
      _count: { _all: true },
      orderBy: { _count: { page: "desc" } },
      take: 10,
    }),
    prisma.visitor.groupBy({ by: ["ip"], where: { ...where, ip: { not: null } } }),
  ]);

  const uniqueVisitors = uniqueIps.length;

  const dates = visitors.map((v: { createdAt: Date }) => v.createdAt);
  const dailySeries = bucketDaily(dates, range.start, range.end);
  const weeklySeries = bucketWeekly(dates);
  const monthlySeries = bucketMonthly(dates);

  const browserData = browserGroups
    .map((g: { browser: string | null; _count: { _all: number } }) => ({ label: g.browser || "Unknown", value: g._count._all }))
    .sort((a: { value: number }, b: { value: number }) => b.value - a.value);
  const deviceData = deviceGroups
    .map((g: { device: string | null; _count: { _all: number } }) => ({ label: g.device || "Unknown", value: g._count._all }))
    .sort((a: { value: number }, b: { value: number }) => b.value - a.value);
  const countryData = countryGroups
    .map((g: { country: string | null; _count: { _all: number } }) => ({ label: g.country || "Unknown", value: g._count._all }))
    .sort((a: { value: number }, b: { value: number }) => b.value - a.value)
    .slice(0, 10);
  const osData = osGroups
    .map((g: { os: string | null; _count: { _all: number } }) => ({ label: g.os || "Unknown", value: g._count._all }))
    .sort((a: { value: number }, b: { value: number }) => b.value - a.value);
  const referrerData = referrerGroups
    .map((g: { referrer: string | null; _count: { _all: number } }) => {
      if (!g.referrer || !g.referrer.trim()) {
        return { label: "Direct", value: g._count._all };
      }
      try {
        return { label: new URL(g.referrer).hostname, value: g._count._all };
      } catch {
        return { label: g.referrer, value: g._count._all };
      }
    })
    .sort((a: { value: number }, b: { value: number }) => b.value - a.value)
    .slice(0, 8);
  const pageData = pageGroups.map((g: { page: string; _count: { _all: number } }) => ({ label: g.page, value: g._count._all }));

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-primary">Visitors</h1>
          <p className="mt-1 text-sm text-ink-secondary">{total} visits in {range.label.toLowerCase()}</p>
        </div>
        <DateRangeFilter current={range.key} />
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:w-80">
        <div className="rounded-lg border border-border bg-bg-surface p-4">
          <p className="font-display text-xl font-semibold text-ink-primary">{total}</p>
          <p className="mt-0.5 text-xs text-ink-secondary">Total Visits</p>
        </div>
        <div className="rounded-lg border border-border bg-bg-surface p-4">
          <p className="font-display text-xl font-semibold text-ink-primary">{uniqueVisitors}</p>
          <p className="mt-0.5 text-xs text-ink-secondary">Unique Visitors</p>
        </div>
      </div>

      {total === 0 && (
        <div className="mb-6 rounded-lg border border-border bg-bg-surface p-5 text-sm text-ink-secondary">
          No visitor data yet for this period. Visits will appear here automatically as people browse
          the public site — tracking is wired in via <code>PageViewTracker</code> in the root layout.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Daily Visitors">
          <TrendLineChart data={dailySeries} />
        </ChartCard>
        <ChartCard title="Weekly Visitors">
          <TrendBarChart data={weeklySeries} />
        </ChartCard>
        <ChartCard title="Monthly Visitors">
          <TrendBarChart data={monthlySeries} />
        </ChartCard>
        <ChartCard title="Most Visited Pages">
          <TrendBarChart data={pageData} horizontal />
        </ChartCard>
        <ChartCard title="Browser">
          <BreakdownPieChart data={browserData} />
        </ChartCard>
        <ChartCard title="Device">
          <BreakdownPieChart data={deviceData} />
        </ChartCard>
        <ChartCard title="Operating System">
          <BreakdownPieChart data={osData} />
        </ChartCard>
        <ChartCard title="Top Countries">
          <TrendBarChart data={countryData} horizontal />
        </ChartCard>
        <ChartCard title="Referrer Source">
          <TrendBarChart data={referrerData} horizontal />
        </ChartCard>
      </div>
    </div>
  );
}
