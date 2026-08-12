const nodes = [
  { label: "AI", angle: -90 },
  { label: "Cloud", angle: -40 },
  { label: "Software", angle: 10 },
  { label: "SaaS", angle: 55 },
  { label: "Security", angle: 100 },
  { label: "Automation", angle: 145 },
  { label: "Data", angle: 190 },
  { label: "Digital Growth", angle: 235 },
];

const RADIUS = 42; // percentage of container

function pos(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  const x = 50 + radius * Math.cos(rad);
  const y = 50 + radius * Math.sin(rad);
  return { left: `${x}%`, top: `${y}%` };
}

export function HeroEcosystem() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[420px] select-none lg:max-w-[480px]"
      aria-hidden="true"
    >
      {/* decorative rotating rings */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full animate-orbit-slow motion-reduce:animate-none"
      >
        <circle cx="50" cy="50" r="42" fill="none" stroke="#1D232D" strokeWidth="0.4" strokeDasharray="1 3" />
      </svg>
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full animate-orbit-slower motion-reduce:animate-none"
      >
        <circle cx="50" cy="50" r="33" fill="none" stroke="#1D232D" strokeWidth="0.3" strokeDasharray="0.5 2.5" />
      </svg>

      {/* connecting lines */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {nodes.map((n) => {
          const p = pos(n.angle, RADIUS);
          const x = parseFloat(p.left);
          const y = parseFloat(p.top);
          return (
            <line
              key={n.label}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke="#3D63FF"
              strokeOpacity="0.22"
              strokeWidth="0.4"
            />
          );
        })}
      </svg>

      {/* center node */}
      <div
        className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-brand/40 bg-bg-surface text-center shadow-[0_0_40px_-8px_rgba(61,99,255,0.5)] lg:h-24 lg:w-24"
      >
        <span className="font-display text-sm font-semibold text-ink-primary lg:text-base">Zeroboth</span>
      </div>

      {/* orbiting labels */}
      {nodes.map((n) => {
        const p = pos(n.angle, RADIUS);
        return (
          <div
            key={n.label}
            style={{ left: p.left, top: p.top }}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-border bg-bg-raised px-3 py-1.5 text-xs font-medium text-ink-secondary shadow-sm"
          >
            {n.label}
          </div>
        );
      })}
    </div>
  );
}
