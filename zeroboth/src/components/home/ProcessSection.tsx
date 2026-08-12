import type { ProcessStep } from "@/types";

export function ProcessSection({ steps }: { steps: ProcessStep[] }) {
  return (
    <section className="border-t border-border bg-bg-surface/60 py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-14 max-w-xl">
          <p className="eyebrow mb-4">Process</p>
          <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
            From idea to production.
          </h2>
        </div>

        {/* Desktop: horizontal connected timeline */}
        <div className="hidden lg:block">
          <div className="relative grid grid-cols-6 gap-6">
            <div className="absolute left-0 right-0 top-[7px] h-px bg-border" aria-hidden="true" />
            {steps.map((step) => (
              <div key={step.id} className="relative">
                <div className="relative z-10 mb-5 h-3.5 w-3.5 rounded-full border-2 border-brand bg-bg-surface" />
                <span className="font-mono text-xs text-ink-muted">{step.number}</span>
                <h3 className="mt-1.5 font-display text-base font-medium text-ink-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / tablet: vertical connected timeline */}
        <div className="flex flex-col lg:hidden">
          {steps.map((step, i) => (
            <div key={step.id} className="relative flex gap-5 pb-10 last:pb-0">
              {i !== steps.length - 1 && (
                <div className="absolute left-[6px] top-4 h-full w-px bg-border" aria-hidden="true" />
              )}
              <div className="relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-brand bg-bg-surface" />
              <div>
                <span className="font-mono text-xs text-ink-muted">{step.number}</span>
                <h3 className="mt-1 font-display text-base font-medium text-ink-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
