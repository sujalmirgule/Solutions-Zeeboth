import { ArrowRight } from "lucide-react";

export function ConsultationCTA({ onOpenConsultation }: { onOpenConsultation: () => void }) {
  return (
    <section id="company" className="border-t border-border py-20 lg:py-28">
      <div className="container-page">
        <div className="rounded-2xl border border-border bg-bg-surface px-8 py-14 text-center lg:px-16 lg:py-20">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
            Have a technology challenge? Let&apos;s figure out the right solution.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
            Tell us what you&apos;re building, improving or trying to automate. We&apos;ll help
            identify the right technical approach.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
            >
              Get Free Consultation
            </button>
            <button
              onClick={onOpenConsultation}
              className="rounded-md border border-border px-5 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-ink-muted"
            >
              Request Proposal
            </button>
          </div>

          <button
            onClick={onOpenConsultation}
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
          >
            Talk to an Expert <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
