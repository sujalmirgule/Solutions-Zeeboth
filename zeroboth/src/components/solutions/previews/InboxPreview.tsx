const emails = [
  { from: "Sarah Chen", subject: "Re: Q3 campaign results", preview: "Numbers look great, let's discuss...", unread: true },
  { from: "Marketing Team", subject: "Newsletter draft ready for review", preview: "Please review before Friday...", unread: true },
  { from: "David Park", subject: "Contract renewal question", preview: "Quick question about the terms...", unread: false },
  { from: "Notifications", subject: "Weekly performance summary", preview: "Your campaign reached...", unread: false },
];

export function InboxPreview() {
  return (
    <div className="rounded-lg border border-border bg-bg-raised">
      {emails.map((email, i) => (
        <div
          key={i}
          className={
            i !== emails.length - 1
              ? "flex items-start gap-3 border-b border-border px-4 py-3"
              : "flex items-start gap-3 px-4 py-3"
          }
        >
          <span
            className={email.unread ? "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" : "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className={email.unread ? "text-xs font-medium text-ink-primary" : "text-xs text-ink-secondary"}>
                {email.from}
              </span>
            </div>
            <p className={email.unread ? "text-xs text-ink-primary" : "text-xs text-ink-secondary"}>{email.subject}</p>
            <p className="truncate text-[11px] text-ink-muted">{email.preview}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
