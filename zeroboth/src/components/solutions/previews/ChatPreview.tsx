const messages = [
  { from: "user", text: "Do you offer custom pricing for larger teams?" },
  { from: "bot", text: "Yes! Pricing scales with team size. Want me to connect you with someone on the team?" },
  { from: "user", text: "Yes please" },
  { from: "bot", text: "Great — I've flagged this for a specialist. They'll follow up shortly." },
];

export function ChatPreview() {
  return (
    <div className="flex flex-col gap-2.5 rounded-lg border border-border bg-bg-raised p-4">
      {messages.map((m, i) => (
        <div
          key={i}
          className={m.from === "bot" ? "flex justify-start" : "flex justify-end"}
        >
          <div
            className={
              m.from === "bot"
                ? "max-w-[75%] rounded-lg rounded-bl-none border border-border bg-bg px-3 py-2 text-xs text-ink-secondary"
                : "max-w-[75%] rounded-lg rounded-br-none bg-brand px-3 py-2 text-xs text-white"
            }
          >
            {m.text}
          </div>
        </div>
      ))}
      <div className="mt-1 flex items-center gap-2 rounded-md border border-border bg-bg px-3 py-2">
        <span className="text-xs text-ink-muted">Type a message...</span>
      </div>
    </div>
  );
}
