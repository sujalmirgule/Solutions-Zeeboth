// Seeds (or re-syncs) all 100 solutions into Postgres.
// Run with: npm run db:seed:solutions
//
// Safe to re-run: upserts by slug, so re-running after editing
// solutionSeeds.ts or solutionContent.ts updates existing rows rather than
// creating duplicates. Existing `published` state is preserved on re-run
// (defaults to true only on first insert) so admin publish/draft choices
// aren't clobbered by a re-seed.

import { PrismaClient } from "@prisma/client";
import { solutionSeeds } from "../src/lib/solutions/solutionSeeds";
import { generateSolutionContent } from "../src/lib/solutions/solutionContent";
import { categoryIcons } from "../src/lib/solutions/solutionIcons";

const prisma = new PrismaClient();

async function main() {
  console.log(`Seeding ${solutionSeeds.length} solutions...`);

  let created = 0;
  let updated = 0;

  for (const seed of solutionSeeds) {
    const content = generateSolutionContent(seed);
    const icon = categoryIcons[seed.category];

    const existing = await prisma.solution.findUnique({ where: { slug: seed.slug } });

    await prisma.solution.upsert({
      where: { slug: seed.slug },
      update: {
        name: seed.name,
        category: seed.category,
        tagline: content.tagline,
        shortDescription: seed.description,
        overview: content.overview,
        problem: content.problem,
        features: content.features,
        benefits: content.benefits,
        useCases: content.useCases,
        workflow: content.workflow,
        integrations: content.integrations,
        faqs: content.faqs,
        icon,
        seoTitle: content.seoTitle,
        seoDescription: content.seoDescription,
      },
      create: {
        name: seed.name,
        slug: seed.slug,
        category: seed.category,
        tagline: content.tagline,
        shortDescription: seed.description,
        overview: content.overview,
        problem: content.problem,
        features: content.features,
        benefits: content.benefits,
        useCases: content.useCases,
        workflow: content.workflow,
        integrations: content.integrations,
        faqs: content.faqs,
        icon,
        seoTitle: content.seoTitle,
        seoDescription: content.seoDescription,
        published: true,
      },
    });

    if (existing) updated += 1;
    else created += 1;
  }

  console.log(`Done. Created ${created}, updated ${updated}.`);

  const total = await prisma.solution.count();
  if (total !== 97) {
    console.warn(`Warning: expected 97 solutions in the database (verified count from the source PDF), found ${total}.`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
