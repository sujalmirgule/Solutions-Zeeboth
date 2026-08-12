interface KanbanCard {
  title: string;
  meta?: string;
}

interface KanbanColumn {
  title: string;
  accent?: string;
  items: KanbanCard[];
}

export function KanbanPreview({ columns }: { columns: KanbanColumn[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {columns.map((col) => (
        <div key={col.title} className="rounded-lg border border-border bg-bg-raised p-3">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: col.accent ?? "#3D63FF" }}
            />
            <p className="text-xs font-medium text-ink-secondary">{col.title}</p>
            <span className="ml-auto text-[10px] text-ink-muted">{col.items.length}</span>
          </div>
          <div className="flex flex-col gap-2">
            {col.items.map((item) => (
              <div
                key={item.title}
                className="rounded-md border border-border bg-bg p-2.5 text-xs text-ink-primary"
              >
                {item.title}
                {item.meta && <p className="mt-1 text-[10px] text-ink-muted">{item.meta}</p>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
