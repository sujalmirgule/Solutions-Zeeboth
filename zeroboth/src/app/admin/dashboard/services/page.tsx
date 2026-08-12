import { prisma } from "@/lib/prisma";
import { ServicesManagerClient } from "@/components/admin/ServicesManagerClient";

export default async function AdminServicesPage() {
  const [services, categories] = await Promise.all([
    prisma.service.findMany({
      include: { category: true, blogPosts: true },
      orderBy: { id: "asc" },
    }),
    prisma.serviceCategory.findMany({ orderBy: { displayOrder: "asc" } }),
  ]);

  return (
    <ServicesManagerClient
      initialServices={JSON.parse(JSON.stringify(services))}
      categories={JSON.parse(JSON.stringify(categories))}
    />
  );
}

