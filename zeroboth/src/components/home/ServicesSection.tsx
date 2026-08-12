"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service, ServiceCategory } from "@/types";
import { cn } from "@/lib/cn";

interface Props {
  services: Service[];
  categories: ServiceCategory[];
}

export function ServicesSection({ services, categories }: Props) {
  const router = useRouter();
  const [active, setActive] = useState<string>("all");

  const filtered =
    active === "all"
      ? services
      : services.filter((s) => {
          const cat = categories.find((c) => c.id === s.categoryId);
          return cat?.slug === active;
        });

  return (
    <section id="services" className="border-t border-border py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Services</p>
            <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
              One partner. An entire technology stack.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Specialized services across web, software, mobile, AI, cloud, security and marketing —
              shown here as a starting point, with 150+ services available on request.
            </p>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter services by category">
          <button
            role="tab"
            aria-selected={active === "all"}
            onClick={() => setActive("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              active === "all"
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
              aria-selected={active === c.slug}
              onClick={() => setActive(c.slug)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                active === c.slug
                  ? "border-brand bg-brand/10 text-ink-primary"
                  : "border-border text-ink-secondary hover:text-ink-primary"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => {
            const cat = categories.find((c) => c.id === service.categoryId);
            return (
              <a
                key={service.id}
                href={`/services/${service.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  router.push(`/services/${service.slug}`);
                }}
                className="group flex flex-col justify-between gap-6 bg-bg p-6 transition-colors hover:bg-bg-raised"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wide text-ink-muted">
                    {cat?.name}
                  </span>
                  <h3 className="mt-2 font-display text-base font-medium text-ink-primary">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {service.shortDescription}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted transition-colors group-hover:text-brand-soft" />
              </a>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-soft hover:text-brand"
          >
            Explore All Services <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
