import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { MiniSparkline, type Point } from "@/components/admin/charts";

interface Props {
  label: string;
  value: string | number;
  growthPercent: number;
  previousLabel: string;
  sparkline: Point[];
  sparklineColor?: string;
}

export function SummaryCard({
  label,
  value,
  growthPercent,
  previousLabel,
  sparkline,
  sparklineColor,
}: Props) {
  const isUp = growthPercent > 0;
  const isFlat = growthPercent === 0;

  return (
    <div className="rounded-lg border border-border bg-bg-surface p-5">
      <p className="text-sm text-ink-secondary">{label}</p>
      <div className="mt-2 flex items-end justify-between">
        <p className="font-display text-2xl font-semibold text-ink-primary">{value}</p>
        <span
          className={
            isFlat
              ? "flex items-center gap-1 text-xs text-ink-muted"
              : isUp
              ? "flex items-center gap-1 text-xs text-emerald-400"
              : "flex items-center gap-1 text-xs text-red-400"
          }
        >
          {isFlat ? (
            <Minus className="h-3 w-3" />
          ) : isUp ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          {Math.abs(growthPercent)}%
        </span>
      </div>
      <p className="mt-1 text-xs text-ink-muted">vs {previousLabel}</p>
      <div className="mt-3">
        <MiniSparkline data={sparkline} color={sparklineColor} />
      </div>
    </div>
  );
}
