import Link from "next/link";
import { siteConfig } from "@/config/site";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Website Development", href: "/services/business-website-development" },
      { label: "Software Development", href: "/services/custom-software-development" },
      { label: "Mobile Development", href: "/services/flutter-app-development" },
      { label: "AI & Automation", href: "/services/ai-consulting" },
      { label: "Cloud", href: "/services/cloud-migration" },
      { label: "Cybersecurity", href: "/services/security-assessment" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "SaaS Products", href: "/#products" },
      { label: "Business Automation", href: "/services/business-process-automation" },
      { label: "Enterprise Solutions", href: "/#capabilities" },
      { label: "Digital Transformation", href: "/#why" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "Retail", href: "/industries/retail-ecommerce" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Hospitality", href: "/industries/hospitality" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Insights", href: "/insights" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-surface">
      <div className="container-page py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-brand text-xs font-display font-semibold text-white">
                Z
              </span>
              <span className="font-display text-sm font-semibold text-ink-primary">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-3 text-sm text-ink-secondary">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-ink-muted">
              A technology and digital transformation partner across software, AI, cloud, security and growth.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-sm font-medium text-ink-primary">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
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

        <div className="divider-line mt-14 mb-6" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-ink-muted hover:text-ink-secondary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-ink-muted hover:text-ink-secondary">
              Terms
            </Link>
            <Link href="/cookies" className="text-xs text-ink-muted hover:text-ink-secondary">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
