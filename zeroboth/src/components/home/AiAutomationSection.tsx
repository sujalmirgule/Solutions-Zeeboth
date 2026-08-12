import * as Icons from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AiUseCase } from "@/types";

function Icon({ name }: { name: string }) {
  const LucideIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name];
  if (!LucideIcon) return null;
  return <LucideIcon className="h-5 w-5 text-cyan-accent" strokeWidth={1.75} />;
}

export function AiAutomationSection({ useCases }: { useCases: AiUseCase[] }) {
  return (
    <section id="ai-automation" className="border-t border-border bg-bg-surface/60 py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">AI & Automation</p>
            <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
              Put AI to work inside your business.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Practical applications, not vague AI marketing — applied to the parts of the business
              where manual effort is highest.
            </p>
          </div>
          <Link
            href="/services/ai-consulting"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-soft hover:text-brand"
          >
            Explore AI & Automation <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((uc) => (
            <div key={uc.id} className="rounded-lg border border-border bg-bg p-6">
              <Icon name={uc.icon} />
              <h3 className="mt-4 font-display text-base font-medium text-ink-primary">
                {uc.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{uc.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
