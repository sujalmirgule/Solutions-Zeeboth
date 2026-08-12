"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

const primaryNav = [
  { label: "Solutions", href: "/solutions" },
  { label: "Services", href: "/services", mega: true },
  { label: "Industries", href: "/#industries" },
  { label: "SaaS Products", href: "/#products" },
  { label: "AI & Automation", href: "/#ai-automation" },
  { label: "Resources", href: "/#resources" },
  { label: "Company", href: "/#company" },
];

const megaMenu = [
  {
    category: "Website Development",
    items: [
      { label: "Business Website Development", href: "/services/business-website-development" },
      { label: "E-commerce Development", href: "/services/ecommerce-development" },
      { label: "WordPress Development", href: "/services/wordpress-development" },
      { label: "Website Redesign", href: "/services/website-redesign" },
    ],
  },
  {
    category: "Software Development",
    items: [
      { label: "Custom Software Development", href: "/services/custom-software-development" },
      { label: "CRM Development", href: "/services/crm-development" },
      { label: "ERP Development", href: "/services/erp-development" },
      { label: "Business Automation", href: "/services/business-process-automation" },
    ],
  },
  {
    category: "AI & Automation",
    items: [
      { label: "AI Consulting", href: "/services/ai-consulting" },
      { label: "AI Chatbots", href: "/services/ai-chatbots" },
      { label: "Workflow Automation", href: "/services/workflow-automation" },
      { label: "AI Integration", href: "/services/ai-integration" },
    ],
  },
];

export function Navbar({ onOpenConsultation }: { onOpenConsultation: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors",
        scrolled ? "border-border bg-bg/90 backdrop-blur-md" : "border-transparent bg-transparent"
      )}
    >
      <div className="container-page flex h-16 items-center justify-between lg:h-[72px]">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Zeroboth Solutions home">
          <span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-brand text-sm font-display font-semibold text-white">
            Z
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink-primary">
            Zeroboth<span className="text-ink-secondary"> Solutions</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {primaryNav.map((item) =>
            item.mega ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                  onClick={() => setMegaOpen((v) => !v)}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>

                {megaOpen && (
                  <div className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-3">
                    <div className="rounded-xl border border-border bg-bg-surface p-6 shadow-2xl shadow-black/40">
                      <div className="grid grid-cols-3 gap-8">
                        {megaMenu.map((group) => (
                          <div key={group.category}>
                            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-muted">
                              {group.category}
                            </p>
                            <ul className="space-y-2.5">
                              {group.items.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    className="text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                        <span className="text-xs text-ink-muted">150+ services across 7 categories</span>
                        <Link
                          href="/services"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-soft hover:text-brand"
                        >
                          View All Services <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={onOpenConsultation}
            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-soft"
          >
            Get Free Consultation
          </button>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-ink-primary lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 z-40 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-bg px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-3 text-base text-ink-secondary hover:bg-bg-raised hover:text-ink-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation();
            }}
            className="mt-6 w-full rounded-md bg-brand px-4 py-3 text-sm font-medium text-white"
          >
            Get Free Consultation
          </button>
        </div>
      )}
    </header>
  );
}
