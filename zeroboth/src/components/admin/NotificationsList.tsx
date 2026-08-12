"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import type { NotificationItem } from "@/components/admin/NotificationsBell";

const typeLabels: Record<NotificationItem["type"], string> = {
  NEW_LEAD: "New Lead",
  NEW_BLOG: "New Blog",
  VISITOR_MILESTONE: "Milestone",
  CONTACT_REQUEST: "Contact Request",
};

export function NotificationsList({ initialNotifications }: { initialNotifications: NotificationItem[] }) {
  const [notifications, setNotifications] = useState(initialNotifications);

  async function markRead(id: number) {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    await fetch(`/api/admin/notifications/${id}`, { method: "PUT" }).catch(() => {});
  }

  async function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    await fetch("/api/admin/notifications/mark-all-read", { method: "POST" }).catch(() => {});
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="rounded-lg border border-border bg-bg-surface">
      {unreadCount > 0 && (
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="text-sm text-ink-secondary">{unreadCount} unread</span>
          <button
            onClick={markAllRead}
            className="flex items-center gap-1.5 text-sm text-brand-soft hover:text-brand"
          >
            <Check className="h-3.5 w-3.5" /> Mark all read
          </button>
        </div>
      )}
      <div className="divide-y divide-border">
        {notifications.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-ink-muted">No notifications yet.</p>
        )}
        {notifications.map((n) => (
          <Link
            key={n.id}
            href={n.link ?? "#"}
            onClick={() => !n.read && markRead(n.id)}
            className={cn(
              "flex items-start justify-between gap-4 px-4 py-4 transition-colors hover:bg-bg-raised",
              !n.read && "bg-brand/5"
            )}
          >
            <div className="flex items-start gap-3">
              <span
                className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", !n.read && "bg-brand")}
              />
              <div>
                <p className="text-sm text-ink-primary">{n.message}</p>
                <p className="mt-1 text-xs text-ink-muted">
                  {typeLabels[n.type]} · {new Date(n.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
