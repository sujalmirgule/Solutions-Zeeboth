import type { TechCategory } from "@/types";

export function TechStackSection({ stack }: { stack: TechCategory[] }) {
  return (
    <section className="border-t border-border py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-12 max-w-xl">
          <p className="eyebrow mb-4">Technology</p>
          <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
            Built with modern technology.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group) => (
            <div key={group.category} className="border-t border-border pt-5">
              <p className="mb-3 text-sm font-medium text-ink-primary">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-bg-raised px-2.5 py-1 text-xs text-ink-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-ink-muted">
          Technologies listed represent engineering capability, not official partnerships.
        </p>
      </div>
    </section>
  );
}
