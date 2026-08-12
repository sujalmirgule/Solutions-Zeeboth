import { prisma } from "@/lib/prisma";
import { IndustriesManagerClient } from "@/components/admin/IndustriesManagerClient";

export default async function AdminIndustriesPage() {
  const industries = await prisma.industry.findMany({
    include: { blogPosts: true },
    orderBy: { id: "asc" },
  });

  return <IndustriesManagerClient initialIndustries={JSON.parse(JSON.stringify(industries))} />;
}

