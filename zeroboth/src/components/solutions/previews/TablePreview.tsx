interface TableRow {
  cells: string[];
  status?: "ok" | "low" | "out";
}

const statusStyles: Record<NonNullable<TableRow["status"]>, string> = {
  ok: "border-emerald-800 bg-emerald-950 text-emerald-400",
  low: "border-amber-800 bg-amber-950 text-amber-400",
  out: "border-red-900 bg-red-950/60 text-red-400",
};

const statusLabels: Record<NonNullable<TableRow["status"]>, string> = {
  ok: "In Stock",
  low: "Low Stock",
  out: "Out of Stock",
};

export function TablePreview({ columns, rows }: { columns: string[]; rows: TableRow[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-border bg-bg-raised">
            {columns.map((c) => (
              <th key={c} className="px-3 py-2 font-medium text-ink-muted">
                {c}
              </th>
            ))}
            <th className="px-3 py-2 font-medium text-ink-muted">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, i) => (
            <tr key={i} className="bg-bg">
              {row.cells.map((cell, j) => (
                <td key={j} className="px-3 py-2 text-ink-secondary">
                  {cell}
                </td>
              ))}
              <td className="px-3 py-2">
                {row.status && (
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] ${statusStyles[row.status]}`}
                  >
                    {statusLabels[row.status]}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
