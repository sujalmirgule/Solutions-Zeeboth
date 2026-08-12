const outcomes = [
  { title: "Build", description: "Launch websites, applications, software and digital platforms." },
  { title: "Automate", description: "Reduce repetitive processes and connect business workflows." },
  { title: "Secure", description: "Improve application, infrastructure and data security." },
  { title: "Scale", description: "Create technology foundations capable of supporting business growth." },
];

export function OutcomesSection() {
  return (
    <section className="border-t border-border bg-bg-surface/60 py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">Outcomes</p>
          <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
            Technology should create measurable business value.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {outcomes.map((o) => (
            <div key={o.title} className="border-l border-border pl-5">
              <h3 className="font-display text-2xl font-semibold text-ink-primary">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{o.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
