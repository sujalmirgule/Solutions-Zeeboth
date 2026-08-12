import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroEcosystem } from "./HeroEcosystem";

export function Hero({ onOpenConsultation }: { onOpenConsultation: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-24">
        <div>
          <p className="eyebrow mb-5">Technology • AI • Cloud • Digital Growth</p>
          <h1 className="max-w-xl font-display text-[2.5rem] font-semibold leading-[1.08] text-ink-primary sm:text-5xl lg:text-[3.25rem]">
            One technology partner.
            <br />
            Zero limits.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-secondary lg:text-[17px]">
            Zeroboth Solutions brings software, SaaS, AI, cloud, cybersecurity and digital growth
            together to help businesses build, automate, secure and scale.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <button
              onClick={onOpenConsultation}
              className="rounded-md bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
            >
              Get Free Consultation
            </button>
            <Link
              href="/#capabilities"
              className="rounded-md border border-border px-5 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-ink-muted"
            >
              Explore Solutions
            </Link>
          </div>

          <Link
            href="/#company"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
          >
            Talk to an Expert <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <HeroEcosystem />
      </div>
    </section>
  );
}
