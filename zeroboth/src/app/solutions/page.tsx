import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { NavbarWithModal } from "@/components/layout/NavbarWithModal";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SolutionsDirectory } from "@/components/solutions/SolutionsDirectory";

// Ensures new/edited/deleted/published solutions from the admin panel are
// reflected immediately, rather than serving a build-time snapshot.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const count = await prisma.solution.count({ where: { published: true } });
  return {
    title: "Solutions",
    description: `${count} web application solutions from Zeroboth Solutions — CRM, ERP, analytics, e-commerce, security, and more, each built and customized around your business.`,
  };
}

export default async function SolutionsPage() {
  const solutions = await prisma.solution.findMany({
    where: { published: true },
    orderBy: { name: "asc" },
  });

  return (
    <>
      <NavbarWithModal />
      <main className="container-page py-14 lg:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow mb-4">Solutions</p>
          <h1 className="font-display text-3xl font-semibold text-ink-primary sm:text-[2.25rem]">
            A complete library of business web applications.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {solutions.length} ready-to-customize solutions across operations, security, growth,
            content, and more — each one built and adapted around how your business actually works.
          </p>
        </div>
        <SolutionsDirectory solutions={JSON.parse(JSON.stringify(solutions))} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
