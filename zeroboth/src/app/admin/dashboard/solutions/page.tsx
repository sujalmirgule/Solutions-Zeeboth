import { prisma } from "@/lib/prisma";
import { SolutionsManagerClient } from "@/components/admin/SolutionsManagerClient";

export default async function AdminSolutionsPage() {
  const solutions = await prisma.solution.findMany({ orderBy: { createdAt: "desc" } });

  return <SolutionsManagerClient initialSolutions={JSON.parse(JSON.stringify(solutions))} />;
}

