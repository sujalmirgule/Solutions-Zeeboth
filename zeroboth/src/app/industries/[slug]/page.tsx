import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getIndustryBySlug, getIndustries, getServices } from "@/lib/api";
import { NavbarWithModal } from "@/components/layout/NavbarWithModal";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

interface Props {
  params: { slug: string };
}

export const dynamic = "force-dynamic";


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = await getIndustryBySlug(params.slug);
  if (!industry) return {};
  return {
    title: `${industry.name} Technology Solutions`,
    description: industry.description,
  };
}

function Icon({ name }: { name: string }) {
  const LucideIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name];
  if (!LucideIcon) return null;
  return <LucideIcon className="h-6 w-6 text-brand-soft" strokeWidth={1.75} />;
}

export default async function IndustryDetailPage({ params }: Props) {
  const [industry, services] = await Promise.all([
    getIndustryBySlug(params.slug),
    getServices(),
  ]);

  if (!industry) notFound();

  // A representative cross-section of services relevant to any industry —
  // in a real backend this would be a many-to-many relation.
  const relatedServices = services.slice(0, 6);

  return (
    <>
      <NavbarWithModal />
      <main>
        <section className="border-b border-border">
          <div className="container-page py-14 lg:py-20">
            <Link
              href="/#industries"
              className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Industries
            </Link>
            <div className="flex items-center gap-3">
              <Icon name={industry.icon} />
              <p className="eyebrow">Industry</p>
            </div>
            <h1 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
              Technology built for {industry.name.toLowerCase()}.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
              {industry.description}
            </p>
            <Link
              href="/#company"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
            >
              Get Free Consultation <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        <section className="container-page py-14 lg:py-20">
          <h2 className="font-display text-xl font-medium text-ink-primary">
            Relevant services for {industry.name.toLowerCase()}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="flex flex-col gap-2 bg-bg p-5 transition-colors hover:bg-bg-raised"
              >
                <h3 className="font-display text-[15px] font-medium text-ink-primary">
                  {service.name}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
