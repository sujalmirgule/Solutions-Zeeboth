import { prisma } from "@/lib/prisma";

type NotificationType = "NEW_LEAD" | "NEW_BLOG" | "VISITOR_MILESTONE" | "CONTACT_REQUEST";

export async function createNotification(
  type: NotificationType,
  message: string,
  link?: string
): Promise<void> {
  await prisma.notification.create({
    data: { type, message, link: link ?? null },
  });
}

/** Notify at round-number visitor-count milestones (every 100 visits). */
export async function maybeNotifyVisitorMilestone(totalVisitorCount: number): Promise<void> {
  if (totalVisitorCount > 0 && totalVisitorCount % 100 === 0) {
    await createNotification(
      "VISITOR_MILESTONE",
      `You've reached ${totalVisitorCount} total visitors 🎉`,
      "/admin/dashboard/visitors"
    );
  }
}
