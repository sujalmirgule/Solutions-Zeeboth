import * as Icons from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CapabilityBlock } from "@/types";

function Icon({ name }: { name: string }) {
  const LucideIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name];
  if (!LucideIcon) return null;
  return <LucideIcon className="h-5 w-5 text-brand-soft" strokeWidth={1.75} />;
}

export function CapabilitiesSection({ blocks }: { blocks: CapabilityBlock[] }) {
  return (
    <section id="capabilities" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">Our Capabilities</p>
          <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
            Technology solutions across your entire business.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            From customer-facing digital experiences to internal business systems, infrastructure,
            automation and growth, Zeroboth Solutions brings the technology stack together.
          </p>
        </div>

        <div className="divide-y divide-border border-t border-border">
          {blocks.map((block) => (
            <div
              key={block.id}
              className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-[80px_1fr_1fr_140px] lg:items-start lg:gap-8"
            >
              <span className="font-mono text-sm text-ink-muted">{block.number}</span>

              <div className="flex items-start gap-3">
                <Icon name={block.icon} />
                <div>
                  <h3 className="font-display text-lg font-medium text-ink-primary">
                    {block.category}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {block.description}
                  </p>
                </div>
              </div>

              <ul className="flex flex-col gap-1.5 text-sm text-ink-secondary lg:pt-1">
                {block.examples.map((ex) => (
                  <li key={ex}>{ex}</li>
                ))}
              </ul>

              <div className="lg:pt-1">
                <Link
                  href={`/#services`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-soft transition-colors hover:text-brand"
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
