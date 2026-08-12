import { prisma } from "@/lib/prisma";
import { NotificationsList } from "@/components/admin/NotificationsList";

export default async function AdminNotificationsPage() {
  const notifications = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold text-ink-primary">Notifications</h1>
        <p className="mt-1 text-sm text-ink-secondary">{notifications.length} total</p>
      </div>
      <NotificationsList initialNotifications={JSON.parse(JSON.stringify(notifications))} />
    </div>
  );
}
