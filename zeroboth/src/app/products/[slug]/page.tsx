import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getSaasProductBySlug, getSaasProducts } from "@/lib/api";
import { NavbarWithModal } from "@/components/layout/NavbarWithModal";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { cn } from "@/lib/cn";
import type { SaasProduct } from "@/types";

interface Props {
  params: { slug: string };
}

export const dynamic = "force-dynamic";


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getSaasProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

const statusStyles: Record<SaasProduct["status"], string> = {
  Available: "border-emerald-800 bg-emerald-950 text-emerald-400",
  Beta: "border-brand/40 bg-brand/10 text-brand-soft",
  "Coming Soon": "border-border bg-bg-raised text-ink-muted",
};

export default async function ProductDetailPage({ params }: Props) {
  const product = await getSaasProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <>
      <NavbarWithModal />
      <main>
        <section className="border-b border-border">
          <div className="container-page py-14 lg:py-20">
            <Link
              href="/#products"
              className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All SaaS Products
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">{product.category}</p>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                  statusStyles[product.status]
                )}
              >
                {product.status}
              </span>
            </div>

            <h1 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
              {product.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
              {product.shortDescription}
            </p>

            {product.status === "Coming Soon" ? (
              <p className="mt-8 text-sm text-ink-muted">
                This product is still in development. Get in touch to be notified at launch or to
                discuss early access.
              </p>
            ) : null}

            <Link
              href="/#company"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
            >
              {product.status === "Available" ? "Request a Demo" : "Get Notified"}{" "}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
