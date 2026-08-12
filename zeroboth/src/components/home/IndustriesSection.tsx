import * as Icons from "lucide-react";
import Link from "next/link";
import type { Industry } from "@/types";

function Icon({ name }: { name: string }) {
  const LucideIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name];
  if (!LucideIcon) return null;
  return <LucideIcon className="h-5 w-5 text-brand-soft" strokeWidth={1.75} />;
}

export function IndustriesSection({ industries }: { industries: Industry[] }) {
  return (
    <section id="industries" className="border-t border-border py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-12 max-w-xl">
          <p className="eyebrow mb-4">Industries</p>
          <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
            Built for the way your industry works.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
          {industries.map((industry) => (
            <Link
              key={industry.id}
              href={`/industries/${industry.slug}`}
              className="group flex flex-col gap-4 bg-bg p-6 transition-colors hover:bg-bg-raised"
            >
              <Icon name={industry.icon} />
              <div>
                <h3 className="font-display text-base font-medium text-ink-primary">
                  {industry.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {industry.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
