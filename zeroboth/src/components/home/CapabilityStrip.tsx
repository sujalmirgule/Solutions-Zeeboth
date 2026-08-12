const items = ["Software", "AI", "Cloud", "Cybersecurity", "SaaS", "Automation", "Digital Growth"];

export function CapabilityStrip() {
  return (
    <div className="border-y border-border bg-bg-surface/60">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-6 lg:justify-between">
        {items.map((item) => (
          <span
            key={item}
            className="font-mono text-xs tracking-[0.14em] uppercase text-ink-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
