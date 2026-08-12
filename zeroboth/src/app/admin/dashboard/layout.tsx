import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { NotificationsBell } from "@/components/admin/NotificationsBell";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const token = cookies().get(ADMIN_SESSION_COOKIE)?.value;
  const session = token ? verifyAdminSession(token) : null;

  if (!session) {
    redirect("/admin/login");
  }

  const [notifications, unreadCount] = await Promise.all([
    prisma.notification.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.notification.count({ where: { read: false } }),
  ]);

  return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar />
      <div className="flex-1">
        <header className="flex h-16 items-center justify-between border-b border-border bg-bg-surface pl-16 pr-4 lg:pl-6 lg:pr-6">
          <p className="hidden text-sm text-ink-secondary sm:block">
            Signed in as <span className="text-ink-primary">{session.email}</span>
          </p>
          <div className="flex items-center gap-3">
            <NotificationsBell
              initialNotifications={JSON.parse(JSON.stringify(notifications))}
              initialUnreadCount={unreadCount}
            />
            <LogoutButton />
          </div>
        </header>
        <main className="px-6 py-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
