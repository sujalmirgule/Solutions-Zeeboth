import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { SaasProduct } from "@/types";

const statusStyles: Record<SaasProduct["status"], string> = {
  Available: "border-emerald-800 bg-emerald-950 text-emerald-400",
  Beta: "border-brand/40 bg-brand/10 text-brand-soft",
  "Coming Soon": "border-border bg-bg-raised text-ink-muted",
};

export function SaasProductsSection({ products }: { products: SaasProduct[] }) {
  return (
    <section id="products" className="border-t border-border py-20 lg:py-28">
      <div className="container-page">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">SaaS Products</p>
            <h2 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
              Software built to solve repeatable business problems.
            </h2>
          </div>
          <Link
            href="/#products"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-soft hover:text-brand"
          >
            Explore SaaS Products <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="flex flex-col gap-4 rounded-lg border border-border bg-bg p-6 transition-colors hover:bg-bg-raised"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wide text-ink-muted">
                  {product.category}
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                    statusStyles[product.status]
                  )}
                >
                  {product.status}
                </span>
              </div>
              <div>
                <h3 className="font-display text-base font-medium text-ink-primary">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {product.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
