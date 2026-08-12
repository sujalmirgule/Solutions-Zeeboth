"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink-primary"
    >
      <LogOut className="h-3.5 w-3.5" /> Log out
    </button>
  );
}
