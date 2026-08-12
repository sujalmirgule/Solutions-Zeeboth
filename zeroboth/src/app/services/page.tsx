import type { Metadata } from "next";
import { getServices, getServiceCategories } from "@/lib/api";
import { NavbarWithModal } from "@/components/layout/NavbarWithModal";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ServicesDirectory } from "@/components/services/ServicesDirectory";
import { ServicesBackground } from "@/components/services/ServicesBackground";

export const metadata: Metadata = {
  title: "All Services",
  description:
    "Browse the complete Zeroboth Solutions service catalog across web, software, mobile, AI, cloud, security and marketing.",
};

export default async function ServicesPage() {
  const [services, categories] = await Promise.all([getServices(), getServiceCategories()]);

  return (
    <>
      <ServicesBackground />
      <NavbarWithModal />
      <main>
        {/* ── Hero section ────────────────────────────────────────── */}
        <section className="border-b border-border/50">
          <div className="container-page py-16 lg:py-24">
            <p className="eyebrow mb-4">Service Catalogue</p>
            <h1 className="max-w-3xl font-display text-3xl font-semibold text-ink-primary sm:text-[2.5rem] sm:leading-[1.15]">
              The complete Zeroboth service catalog.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
              {services.length} specialized services across web, software, mobile, AI, cloud,
              security and marketing — designed to cover every layer of your technology stack.
              Search or filter by category to find the right fit.
            </p>
            <div className="mt-6 flex items-center gap-6">
              <span className="flex items-center gap-2 text-sm text-ink-muted">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
                {categories.length} categories
              </span>
              <span className="flex items-center gap-2 text-sm text-ink-muted">
                <span className="inline-block h-2 w-2 rounded-full bg-brand-soft" />
                {services.length} services
              </span>
            </div>
          </div>
        </section>

        {/* ── Directory ───────────────────────────────────────────── */}
        <section className="container-page py-14 lg:py-20">
          <ServicesDirectory services={services} categories={categories} />
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
