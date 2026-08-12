import * as Icons from "lucide-react";
import type { WhyPoint } from "@/types";

function Icon({ name }: { name: string }) {
  const LucideIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name];
  if (!LucideIcon) return null;
  return <LucideIcon className="h-5 w-5 text-brand-soft" strokeWidth={1.75} />;
}

export function WhySection({ points }: { points: WhyPoint[] }) {
  return (
    <section id="why" className="border-t border-border py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-12 max-w-xl">
          <p className="eyebrow mb-4">Why Zeroboth</p>
          <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
            Why businesses choose an integrated technology partner.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((point) => (
            <div key={point.id} className="flex gap-4">
              <Icon name={point.icon} />
              <div>
                <h3 className="font-display text-base font-medium text-ink-primary">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
