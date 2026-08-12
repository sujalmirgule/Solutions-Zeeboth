"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState } from "react";
import { Calendar } from "lucide-react";
import { RANGE_OPTIONS, type RangeKey } from "@/lib/dateRange";
import { cn } from "@/lib/cn";

export function DateRangeFilter({ current }: { current: RangeKey }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showCustom, setShowCustom] = useState(current === "custom");
  const [start, setStart] = useState(searchParams.get("start") ?? "");
  const [end, setEnd] = useState(searchParams.get("end") ?? "");

  function apply(range: RangeKey, customStart?: string, customEnd?: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("range", range);
    if (range === "custom" && customStart && customEnd) {
      params.set("start", customStart);
      params.set("end", customEnd);
    } else {
      params.delete("start");
      params.delete("end");
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {RANGE_OPTIONS.filter((o) => o.value !== "custom").map((opt) => (
        <button
          key={opt.value}
          onClick={() => {
            setShowCustom(false);
            apply(opt.value);
          }}
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs transition-colors",
            current === opt.value
              ? "border-brand bg-brand/10 text-ink-primary"
              : "border-border text-ink-secondary hover:text-ink-primary"
          )}
        >
          {opt.label}
        </button>
      ))}
      <button
        onClick={() => setShowCustom((v) => !v)}
        className={cn(
          "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors",
          current === "custom"
            ? "border-brand bg-brand/10 text-ink-primary"
            : "border-border text-ink-secondary hover:text-ink-primary"
        )}
      >
        <Calendar className="h-3 w-3" /> Custom
      </button>

      {showCustom && (
        <div className="flex items-center gap-2 rounded-full border border-border bg-bg-raised px-2 py-1">
          <input
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="bg-transparent text-xs text-ink-primary outline-none"
          />
          <span className="text-xs text-ink-muted">to</span>
          <input
            type="date"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="bg-transparent text-xs text-ink-primary outline-none"
          />
          <button
            onClick={() => start && end && apply("custom", start, end)}
            disabled={!start || !end}
            className="rounded-full bg-brand px-2.5 py-1 text-xs font-medium text-white disabled:opacity-50"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
}
