export type RangeKey =
  | "today"
  | "yesterday"
  | "last_7_days"
  | "last_30_days"
  | "last_3_months"
  | "last_6_months"
  | "last_year"
  | "custom";

export const RANGE_OPTIONS: { value: RangeKey; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "last_7_days", label: "Last 7 days" },
  { value: "last_30_days", label: "Last 30 days" },
  { value: "last_3_months", label: "Last 3 months" },
  { value: "last_6_months", label: "Last 6 months" },
  { value: "last_year", label: "Last year" },
  { value: "custom", label: "Custom range" },
];

export interface ResolvedRange {
  key: RangeKey;
  label: string;
  start: Date;
  end: Date;
  prevStart: Date;
  prevEnd: Date;
}

function startOfDay(d: Date) {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function endOfDay(d: Date) {
  const copy = new Date(d);
  copy.setHours(23, 59, 59, 999);
  return copy;
}

function addDays(d: Date, days: number) {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function addMonths(d: Date, months: number) {
  const copy = new Date(d);
  copy.setMonth(copy.getMonth() + months);
  return copy;
}

/**
 * Resolves a range key (or explicit custom start/end) into a concrete
 * {start, end} window plus the equivalent-length preceding window, used to
 * compute growth percentages against the previous period.
 */
export function resolveDateRange(
  rangeParam?: string,
  startParam?: string,
  endParam?: string
): ResolvedRange {
  const now = new Date();
  const key = (RANGE_OPTIONS.some((o) => o.value === rangeParam) ? rangeParam : "last_30_days") as RangeKey;

  if (key === "custom" && startParam && endParam) {
    const start = startOfDay(new Date(startParam));
    const end = endOfDay(new Date(endParam));
    const spanMs = end.getTime() - start.getTime();
    const prevEnd = new Date(start.getTime() - 1);
    const prevStart = new Date(prevEnd.getTime() - spanMs);
    return { key, label: "Custom range", start, end, prevStart, prevEnd };
  }

  let start: Date;
  let end: Date = endOfDay(now);

  switch (key) {
    case "today":
      start = startOfDay(now);
      break;
    case "yesterday":
      start = startOfDay(addDays(now, -1));
      end = endOfDay(addDays(now, -1));
      break;
    case "last_7_days":
      start = startOfDay(addDays(now, -6));
      break;
    case "last_3_months":
      start = startOfDay(addMonths(now, -3));
      break;
    case "last_6_months":
      start = startOfDay(addMonths(now, -6));
      break;
    case "last_year":
      start = startOfDay(addMonths(now, -12));
      break;
    case "last_30_days":
    default:
      start = startOfDay(addDays(now, -29));
      break;
  }

  const spanMs = end.getTime() - start.getTime();
  const prevEnd = new Date(start.getTime() - 1);
  const prevStart = new Date(prevEnd.getTime() - spanMs);

  const label = RANGE_OPTIONS.find((o) => o.value === key)?.label ?? "Last 30 days";
  return { key, label, start, end, prevStart, prevEnd };
}

export function percentChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export function dayBuckets(start: Date, end: Date): string[] {
  const days: string[] = [];
  const cursor = startOfDay(start);
  const last = startOfDay(end);
  while (cursor.getTime() <= last.getTime()) {
    days.push(cursor.toISOString().slice(0, 10));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export interface ChartPoint {
  label: string;
  value: number;
}

/** Buckets a list of timestamps into a daily count series across [start, end]. */
export function bucketDaily(dates: Date[], start: Date, end: Date): ChartPoint[] {
  const buckets = dayBuckets(start, end);
  const counts = new Map(buckets.map((b) => [b, 0]));
  for (const d of dates) {
    const key = d.toISOString().slice(0, 10);
    if (counts.has(key)) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return buckets.map((b) => ({ label: b.slice(5), value: counts.get(b) ?? 0 }));
}
