interface MetricTile {
  label: string;
  value: string;
  delta?: string;
  deltaUp?: boolean;
}

export function MetricsGridPreview({
  tiles,
  chart,
}: {
  tiles: MetricTile[];
  chart?: number[];
}) {
  const max = chart ? Math.max(...chart) : 0;

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-lg border border-border bg-bg-raised p-3">
            <p className="text-[11px] text-ink-muted">{tile.label}</p>
            <p className="mt-1 font-display text-lg font-semibold text-ink-primary">{tile.value}</p>
            {tile.delta && (
              <p className={tile.deltaUp ? "mt-0.5 text-[11px] text-emerald-400" : "mt-0.5 text-[11px] text-red-400"}>
                {tile.delta}
              </p>
            )}
          </div>
        ))}
      </div>
      {chart && (
        <div className="mt-3 flex h-16 items-end gap-1 rounded-lg border border-border bg-bg-raised p-3">
          {chart.map((v, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-brand/60"
              style={{ height: `${Math.max(8, (v / max) * 100)}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
