import type { ChartPoint } from "@/lib/dateRange";

function isoWeekLabel(d: Date): string {
  const copy = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = copy.getUTCDay() || 7;
  copy.setUTCDate(copy.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(copy.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((copy.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `W${weekNo} '${String(copy.getUTCFullYear()).slice(2)}`;
}

function monthLabel(d: Date): string {
  return d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
}

export function bucketWeekly(dates: Date[]): ChartPoint[] {
  const map = new Map<string, number>();
  for (const d of dates) {
    const key = isoWeekLabel(d);
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return Array.from(map.entries()).map(([label, value]) => ({ label, value }));
}

export function bucketMonthly(dates: Date[]): ChartPoint[] {
  const map = new Map<string, number>();
  for (const d of dates) {
    const key = monthLabel(d);
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return Array.from(map.entries()).map(([label, value]) => ({ label, value }));
}
