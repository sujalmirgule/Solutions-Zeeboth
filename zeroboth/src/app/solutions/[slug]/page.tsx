import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import { ArrowLeft, ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { NavbarWithModal } from "@/components/layout/NavbarWithModal";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { getSolutionPreview } from "@/components/solutions/previews";

interface Props {
  params: { slug: string };
}

// Without this, generateStaticParams below would cause Next.js to
// statically generate these pages at build time — meaning an admin edit
// wouldn't appear on the public page until the next deploy. Forcing
// dynamic rendering makes every request re-query Postgres directly.
export const dynamic = "force-dynamic";

interface WorkflowStep {
  title: string;
  description: string;
}

interface Faq {
  question: string;
  answer: string;
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = await prisma.solution.findUnique({ where: { slug: params.slug } });
  if (!solution || !solution.published) return {};
  return {
    title: solution.seoTitle || `${solution.name} Solutions`,
    description: solution.seoDescription || solution.shortDescription,
  };
}

function Icon({ name, className }: { name: string | null; className?: string }) {
  const LucideIcon = name ? (Icons as unknown as Record<string, Icons.LucideIcon>)[name] : null;
  if (!LucideIcon) return <Icons.Boxes className={className} strokeWidth={1.75} />;
  return <LucideIcon className={className} strokeWidth={1.75} />;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-xl font-medium text-ink-primary sm:text-2xl">{children}</h2>
  );
}

export default async function SolutionDetailPage({ params }: Props) {
  const solution = await prisma.solution.findUnique({ where: { slug: params.slug } });

  if (!solution || !solution.published) notFound();

  const preview = getSolutionPreview(solution.slug);

  const workflow = Array.isArray(solution.workflow) ? (solution.workflow as unknown as WorkflowStep[]) : [];
  const faqs = Array.isArray(solution.faqs) ? (solution.faqs as unknown as Faq[]) : [];

  const related = await prisma.solution.findMany({
    where: { published: true, category: solution.category, slug: { not: solution.slug } },
    take: 6,
    orderBy: { name: "asc" },
  });

  return (
    <>
      <NavbarWithModal />
      <main>
        {/* Hero */}
        <section className="border-b border-border">
          <div className="container-page py-14 lg:py-20">
            <Link
              href="/solutions"
              className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Solutions
            </Link>
            <div className="flex items-center gap-3">
              <Icon name={solution.icon} className="h-7 w-7 text-brand-soft" />
              <p className="eyebrow">{solution.tagline || "Zeroboth Solutions"}</p>
            </div>
            <h1 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
              {solution.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
              {solution.shortDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#company"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
              >
                Talk to an Expert <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/#company"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-ink-muted"
              >
                Request Consultation
              </Link>
            </div>
          </div>
        </section>

        <div className="container-page py-14 lg:py-20">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_320px]">
            <div className="flex flex-col gap-14">
              {/* Visual Preview (only for solutions with a configured mockup) */}
              {preview && (
                <section>
                  <SectionHeading>How It Looks</SectionHeading>
                  <p className="mt-2 text-xs text-ink-muted">
                    Illustrative preview — sample data shown for reference, not connected to live data.
                  </p>
                  <div className="mt-5 rounded-xl border border-border bg-bg-surface p-5">{preview}</div>
                </section>
              )}

              {/* Overview */}
              {solution.overview && (
                <section>
                  <SectionHeading>Overview</SectionHeading>
                  <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                    {solution.overview}
                  </p>
                </section>
              )}

              {/* Problem */}
              {solution.problem && (
                <section>
                  <SectionHeading>The Problem It Solves</SectionHeading>
                  <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                    {solution.problem}
                  </p>
                </section>
              )}

              {/* Key Features */}
              {solution.features.length > 0 && (
                <section>
                  <SectionHeading>Key Features</SectionHeading>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {solution.features.map((f: string) => (
                      <div key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft" />
                        <span className="text-sm text-ink-secondary">{f}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Benefits */}
              {solution.benefits.length > 0 && (
                <section>
                  <SectionHeading>Business Benefits</SectionHeading>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {solution.benefits.map((b: string) => (
                      <div key={b} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-accent" />
                        <span className="text-sm text-ink-secondary">{b}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Use Cases */}
              {solution.useCases.length > 0 && (
                <section>
                  <SectionHeading>Common Use Cases</SectionHeading>
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {solution.useCases.map((u: string) => (
                      <li key={u} className="text-sm leading-relaxed text-ink-secondary">
                        — {u}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* How It Works */}
              {workflow.length > 0 && (
                <section>
                  <SectionHeading>How It Works</SectionHeading>
                  <div className="mt-6 flex flex-col">
                    {workflow.map((step, i) => (
                      <div key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                        {i !== workflow.length - 1 && (
                          <div className="absolute left-[13px] top-8 h-full w-px bg-border" aria-hidden="true" />
                        )}
                        <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-brand bg-bg font-mono text-xs text-brand-soft">
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div>
                          <p className="font-display text-base font-medium text-ink-primary">
                            {step.title}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Technology / Integrations */}
              {solution.integrations.length > 0 && (
                <section>
                  <SectionHeading>Technology &amp; Integrations</SectionHeading>
                  <p className="mt-4 text-sm text-ink-muted">
                    {solution.name} can integrate with:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {solution.integrations.map((i: string) => (
                      <span
                        key={i}
                        className="rounded-md border border-border bg-bg-raised px-3 py-1.5 text-xs text-ink-secondary"
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* FAQ */}
              {faqs.length > 0 && (
                <section>
                  <SectionHeading>Frequently Asked Questions</SectionHeading>
                  <div className="mt-5 divide-y divide-border border-t border-border">
                    {faqs.map((faq) => (
                      <div key={faq.question} className="py-5">
                        <p className="font-display text-[15px] font-medium text-ink-primary">
                          {faq.question}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar CTA */}
            <aside className="h-fit rounded-lg border border-border bg-bg-surface p-6 lg:sticky lg:top-24">
              <p className="text-sm font-medium text-ink-primary">Need a {solution.name.toLowerCase()}?</p>
              <p className="mt-2 text-sm text-ink-secondary">
                Tell us about your requirements and we&apos;ll help scope the right build.
              </p>
              <Link
                href="/#company"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
              >
                Request Consultation
              </Link>
            </aside>
          </div>
        </div>

        {/* Related Solutions */}
        {related.length > 0 && (
          <section className="border-t border-border py-14 lg:py-20">
            <div className="container-page">
              <SectionHeading>Related Solutions</SectionHeading>
              <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r: { id: number; name: string; slug: string; shortDescription: string; icon: string | null }) => (
                  <Link
                    key={r.id}
                    href={`/solutions/${r.slug}`}
                    className="group flex flex-col justify-between gap-4 bg-bg p-5 transition-colors hover:bg-bg-raised"
                  >
                    <div>
                      <Icon name={r.icon} className="h-5 w-5 text-brand-soft" />
                      <h3 className="mt-3 font-display text-[15px] font-medium text-ink-primary">
                        {r.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {r.shortDescription}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted transition-colors group-hover:text-brand-soft" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="border-t border-border py-20 lg:py-28">
          <div className="container-page">
            <div className="rounded-2xl border border-border bg-bg-surface px-8 py-14 text-center lg:px-16 lg:py-20">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
                Have a business challenge? Let&apos;s build the right solution for you.
              </h2>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/#company"
                  className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
                >
                  Talk to an Expert <ArrowRight className="h-3.5 w-3.5" />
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
