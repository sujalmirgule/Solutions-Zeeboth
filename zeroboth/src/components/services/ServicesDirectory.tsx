"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Service, ServiceCategory } from "@/types";

interface Props {
  services: Service[];
  categories: ServiceCategory[];
}

export function ServicesDirectory({ services, categories }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const cat = categories.find((c) => c.id === s.categoryId);
      const matchesCategory = activeCategory === "all" || cat?.slug === activeCategory;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [services, categories, query, activeCategory]);

  const grouped = useMemo(() => {
    const byCategory = new Map<number, Service[]>();
    filtered.forEach((s) => {
      const list = byCategory.get(s.categoryId) ?? [];
      list.push(s);
      byCategory.set(s.categoryId, list);
    });
    return categories
      .map((c) => ({ category: c, services: byCategory.get(c.id) ?? [] }))
      .filter((g) => g.services.length > 0);
  }, [filtered, categories]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services..."
            aria-label="Search services"
            className="w-full rounded-md border border-border bg-bg-raised py-2.5 pl-10 pr-3 text-sm text-ink-primary outline-none placeholder:text-ink-muted focus:border-brand"
          />
        </div>
        <span className="shrink-0 text-sm text-ink-muted">
          {filtered.length} of {services.length} services
        </span>
      </div>

      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
        <button
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm transition-colors",
            activeCategory === "all"
              ? "border-brand bg-brand/10 text-ink-primary"
              : "border-border text-ink-secondary hover:text-ink-primary"
          )}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={activeCategory === c.slug}
            onClick={() => setActiveCategory(c.slug)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              activeCategory === c.slug
                ? "border-brand bg-brand/10 text-ink-primary"
                : "border-border text-ink-secondary hover:text-ink-primary"
            )}
          >
            {c.name}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <p className="py-12 text-center text-sm text-ink-muted">
          No services match &quot;{query}&quot;. Try a different search term.
        </p>
      ) : (
        <div className="flex flex-col gap-12">
          {grouped.map(({ category, services: catServices }) => (
            <div key={category.id}>
              <div className="mb-4 flex items-baseline justify-between border-b border-border pb-3">
                <h2 className="font-display text-lg font-medium text-ink-primary">
                  {category.name}
                </h2>
                <span className="text-xs text-ink-muted">{catServices.length} services</span>
              </div>
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
                {catServices.map((service) => (
                  <a
                    key={service.id}
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      router.push(`/services/${service.slug}`);
                    }}
                    className="group flex flex-col justify-between gap-6 bg-bg/80 p-5 backdrop-blur-sm transition-all duration-200 hover:bg-bg-raised/90"
                  >
                    <div>
                      <h3 className="font-display text-[15px] font-medium text-ink-primary">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {service.shortDescription}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted transition-colors group-hover:text-brand-soft" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
