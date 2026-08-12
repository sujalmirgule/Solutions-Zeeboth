"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import * as Icons from "lucide-react";
import { Search, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SolutionCardData {
  id: number;
  name: string;
  slug: string;
  category: string;
  tagline: string | null;
  shortDescription: string;
  icon: string | null;
}

const categoryLabels: Record<string, string> = {
  "business-ops": "Business Operations",
  "content-cms": "Content & Media",
  developer: "Developer Tools",
  security: "Security & Access",
  communication: "Communication",
  "analytics-data": "Analytics & Data",
  commerce: "Commerce & Transactions",
  "people-hr": "People & HR",
  productivity: "Productivity & Collaboration",
  "support-service": "Support & Service",
  "marketing-growth": "Marketing & Growth",
  "platform-infra": "Platform & Infrastructure",
  "community-portal": "Community & Access",
};

function Icon({ name }: { name: string | null }) {
  const LucideIcon = name ? (Icons as unknown as Record<string, Icons.LucideIcon>)[name] : null;
  if (!LucideIcon) return <Icons.Boxes className="h-5 w-5 text-brand-soft" strokeWidth={1.75} />;
  return <LucideIcon className="h-5 w-5 text-brand-soft" strokeWidth={1.75} />;
}

export function SolutionsDirectory({ solutions }: { solutions: SolutionCardData[] }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const set = new Set(solutions.map((s) => s.category));
    return Array.from(set).sort();
  }, [solutions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return solutions.filter((s) => {
      const matchesCategory = activeCategory === "all" || s.category === activeCategory;
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [solutions, query, activeCategory]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search solutions..."
            aria-label="Search solutions"
            className="w-full rounded-md border border-border bg-bg-raised py-2.5 pl-10 pr-3 text-sm text-ink-primary outline-none placeholder:text-ink-muted focus:border-brand"
          />
        </div>
        <span className="shrink-0 text-sm text-ink-muted">
          {filtered.length} of {solutions.length} solutions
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
            key={c}
            role="tab"
            aria-selected={activeCategory === c}
            onClick={() => setActiveCategory(c)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              activeCategory === c
                ? "border-brand bg-brand/10 text-ink-primary"
                : "border-border text-ink-secondary hover:text-ink-primary"
            )}
          >
            {categoryLabels[c] ?? c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-ink-muted">
          No solutions match &quot;{query}&quot;. Try a different search term.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((solution) => (
            <Link
              key={solution.id}
              href={`/solutions/${solution.slug}`}
              className="group flex flex-col justify-between gap-6 bg-bg p-6 transition-colors hover:bg-bg-raised"
            >
              <div>
                <Icon name={solution.icon} />
                <h3 className="mt-3 font-display text-base font-medium text-ink-primary">
                  {solution.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {solution.shortDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-soft transition-colors group-hover:text-brand">
                View Solution <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
