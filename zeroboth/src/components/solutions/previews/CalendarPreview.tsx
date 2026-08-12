const days = ["S", "M", "T", "W", "T", "F", "S"];
const filledDays = [3, 8, 12, 15, 19, 22, 27];

export function CalendarPreview({ showSlots }: { showSlots?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_180px]">
      <div className="rounded-lg border border-border bg-bg-raised p-3">
        <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[10px] text-ink-muted">
          {days.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
            <div
              key={day}
              className={
                filledDays.includes(day)
                  ? "flex aspect-square items-center justify-center rounded-md bg-brand/20 text-[11px] text-brand-soft"
                  : "flex aspect-square items-center justify-center rounded-md text-[11px] text-ink-muted"
              }
            >
              {day}
            </div>
          ))}
        </div>
      </div>
      {showSlots && (
        <div className="rounded-lg border border-border bg-bg-raised p-3">
          <p className="mb-2 text-[11px] text-ink-muted">Available slots</p>
          <div className="flex flex-col gap-1.5">
            {["9:00 AM", "10:30 AM", "1:00 PM", "3:30 PM"].map((slot) => (
              <div
                key={slot}
                className="rounded-md border border-border bg-bg px-2.5 py-1.5 text-xs text-ink-secondary"
              >
                {slot}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
