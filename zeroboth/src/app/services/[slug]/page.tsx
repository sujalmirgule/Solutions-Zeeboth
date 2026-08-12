import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Zap,
  Target,
  Layers,
  ChevronDown,
  Package,
  HelpCircle,
} from "lucide-react";
import { getServiceBySlug, getServiceCategories } from "@/lib/api";
import { NavbarWithModal } from "@/components/layout/NavbarWithModal";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ServiceDetailBackground } from "@/components/services/ServiceDetailBackground";
import {
  getServiceDetailContent,
  getDefaultServiceDetailContent,
} from "@/lib/data/serviceDetailContent";
import { FAQAccordion } from "@/components/services/FAQAccordion";

interface Props {
  params: { slug: string };
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const [service, categories] = await Promise.all([
    getServiceBySlug(params.slug),
    getServiceCategories(),
  ]);

  if (!service) notFound();

  const category = categories.find((c) => c.id === service.categoryId);

  // Get rich detail content — custom if available, generic fallback otherwise
  const detail =
    getServiceDetailContent(service.slug) ??
    getDefaultServiceDetailContent(service.name, category?.name ?? "Technology");

  return (
    <>
      <ServiceDetailBackground />
      <NavbarWithModal />
      <main>
        {/* ════════════════════════════════════════════════════════════
            1. HERO
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/50">
          <div className="container-page py-14 lg:py-20">
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Services
            </Link>
            {category && <p className="eyebrow mb-4">{category.name}</p>}
            <h1 className="max-w-2xl font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
              {service.heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
              {service.heroDescription || service.shortDescription}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#company"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
              >
                Get Free Consultation <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-5 py-3 text-sm font-medium text-ink-secondary transition-colors hover:border-brand/40 hover:text-ink-primary"
              >
                Back to Services
              </Link>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            2. OVERVIEW
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/30">
          <div className="container-page py-14 lg:py-20">
            <h2 className="font-display text-xl font-medium text-ink-primary">
              Overview
            </h2>
            <div className="mt-6 max-w-3xl space-y-5">
              {detail.overviewParagraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-ink-secondary"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            3. WHAT WE PROVIDE (Features)
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/30">
          <div className="container-page py-14 lg:py-20">
            <div className="mb-10">
              <p className="eyebrow mb-3">Capabilities</p>
              <h2 className="font-display text-xl font-medium text-ink-primary">
                What We Provide
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {detail.features.map((f, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border/50 bg-bg-surface/50 p-6 backdrop-blur-sm"
                >
                  <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-md bg-brand/10">
                    <Zap className="h-4 w-4 text-brand-soft" />
                  </div>
                  <h3 className="font-display text-sm font-medium text-ink-primary">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            4. KEY BENEFITS
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/30">
          <div className="container-page py-14 lg:py-20">
            <div className="mb-10">
              <p className="eyebrow mb-3">Advantages</p>
              <h2 className="font-display text-xl font-medium text-ink-primary">
                Key Benefits
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {detail.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                  <div>
                    <h3 className="text-sm font-medium text-ink-primary">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {b.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            5. WHERE THIS SERVICE HELPS (Use Cases)
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/30">
          <div className="container-page py-14 lg:py-20">
            <div className="mb-10">
              <p className="eyebrow mb-3">Applications</p>
              <h2 className="font-display text-xl font-medium text-ink-primary">
                Where This Service Helps
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {detail.useCases.map((u, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border/40 bg-bg-surface/30 p-6"
                >
                  <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-md bg-purple-500/10">
                    <Target className="h-4 w-4 text-purple-400" />
                  </div>
                  <h3 className="font-display text-sm font-medium text-ink-primary">
                    {u.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {u.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            6. OUR PROCESS
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/30">
          <div className="container-page py-14 lg:py-20">
            <div className="mb-10">
              <p className="eyebrow mb-3">Methodology</p>
              <h2 className="font-display text-xl font-medium text-ink-primary">
                Our Process
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {detail.process.map((p, i) => (
                <div key={i} className="relative pl-12">
                  <span className="absolute left-0 top-0 font-mono text-2xl font-bold text-brand/30">
                    {p.step}
                  </span>
                  <h3 className="font-display text-sm font-medium text-ink-primary">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            7. TECHNOLOGIES / CAPABILITIES
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/30">
          <div className="container-page py-14 lg:py-20">
            <div className="mb-10">
              <p className="eyebrow mb-3">Tech Stack</p>
              <h2 className="font-display text-xl font-medium text-ink-primary">
                Technologies &amp; Capabilities
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {detail.technologies.map((t, i) => (
                <span
                  key={i}
                  className="rounded-full border border-border/50 bg-bg-surface/40 px-4 py-2 text-sm text-ink-secondary"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            8. DELIVERABLES
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/30">
          <div className="container-page py-14 lg:py-20">
            <div className="mb-10">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-md bg-cyan-accent/10">
                <Package className="h-4 w-4 text-cyan-accent" />
              </div>
              <h2 className="font-display text-xl font-medium text-ink-primary">
                What You Receive
              </h2>
            </div>
            <div className="max-w-2xl space-y-3">
              {detail.deliverables.map((d, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft" />
                  <span className="text-sm text-ink-secondary">{d}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            9. FAQ
           ════════════════════════════════════════════════════════════ */}
        <section className="border-b border-border/30">
          <div className="container-page py-14 lg:py-20">
            <div className="mb-10">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-md bg-brand/10">
                <HelpCircle className="h-4 w-4 text-brand-soft" />
              </div>
              <h2 className="font-display text-xl font-medium text-ink-primary">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="max-w-3xl">
              <FAQAccordion faqs={detail.faqs} />
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            10. FINAL CTA
           ════════════════════════════════════════════════════════════ */}
        <section>
          <div className="container-page py-16 lg:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-semibold text-ink-primary sm:text-3xl">
                {detail.ctaHeadline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {detail.ctaDescription}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/#company"
                  className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
                >
                  Get Free Consultation <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-soft transition-colors hover:text-brand"
                >
                  Explore Other Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
