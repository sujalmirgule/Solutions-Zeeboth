"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Layers,
  Building2,
  Package,
  FileText,
  Activity,
  Bell,
  Settings,
  Menu,
  X,
  Boxes,
} from "lucide-react";
import { cn } from "@/lib/cn";

const links = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/dashboard/leads", label: "Leads", icon: Users },
  { href: "/admin/dashboard/visitors", label: "Visitors", icon: Activity },
  { href: "/admin/dashboard/solutions", label: "Solutions", icon: Boxes },
  { href: "/admin/dashboard/services", label: "Services", icon: Layers },
  { href: "/admin/dashboard/industries", label: "Industries", icon: Building2 },
  { href: "/admin/dashboard/products", label: "SaaS Products", icon: Package },
  { href: "/admin/dashboard/posts", label: "Blogs", icon: FileText },
  { href: "/admin/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/dashboard/settings", label: "Settings", icon: Settings },
];

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-1 p-3">
      {links.map((link) => {
        const active = pathname === link.href;
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
              active
                ? "bg-brand/10 text-ink-primary"
                : "text-ink-secondary hover:bg-bg-raised hover:text-ink-primary"
            )}
          >
            <Icon className="h-4 w-4" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex h-16 items-center gap-2 border-b border-border px-6">
      <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-brand text-xs font-display font-semibold text-white">
        Z
      </span>
      <span className="font-display text-sm font-semibold text-ink-primary">Admin</span>
    </div>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-border bg-bg-surface lg:block">
        <Brand />
        <NavLinks pathname={pathname} />
      </aside>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
        className="fixed left-4 top-3.5 z-40 flex h-9 w-9 items-center justify-center rounded-md border border-border bg-bg-surface text-ink-primary lg:hidden"
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-64 bg-bg-surface shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-brand text-xs font-display font-semibold text-white">
                  Z
                </span>
                <span className="font-display text-sm font-semibold text-ink-primary">Admin</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-ink-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <NavLinks pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
