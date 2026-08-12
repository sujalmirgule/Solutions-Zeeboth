// Seeds admin account and initial data for services, categories, industries, and products.
// Run with: npm run db:seed

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { serviceCategories, services } from "../src/lib/data/services";
import { industries, saasProducts } from "../src/lib/data/content";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_SEED_EMAIL || "admin@zerobothsolutions.com";
  const password = process.env.ADMIN_SEED_PASSWORD || "ZeroBoth@Admin2024";

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.admin.upsert({
    where: { email },
    update: { password: hashedPassword },
    create: { email, password: hashedPassword },
  });

  console.log(`Admin ready: ${admin.email}`);

  // Seed ServiceCategories
  console.log("Seeding Service Categories...");
  for (const cat of serviceCategories) {
    await prisma.serviceCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        displayOrder: cat.displayOrder,
      },
      create: {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        icon: cat.icon,
        displayOrder: cat.displayOrder,
      },
    });
  }

  // Seed Services
  console.log("Seeding Services...");
  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {
        name: s.name,
        categoryId: s.categoryId,
        shortDescription: s.shortDescription,
        heroTitle: s.heroTitle,
        heroDescription: s.heroDescription,
        overview: s.overview,
        featured: s.featured,
        status: s.status === "active" ? "ACTIVE" : "DRAFT",
        seoTitle: s.seoTitle,
        seoDescription: s.seoDescription,
      },
      create: {
        name: s.name,
        slug: s.slug,
        categoryId: s.categoryId,
        shortDescription: s.shortDescription,
        heroTitle: s.heroTitle,
        heroDescription: s.heroDescription,
        overview: s.overview,
        featured: s.featured,
        status: s.status === "active" ? "ACTIVE" : "DRAFT",
        seoTitle: s.seoTitle,
        seoDescription: s.seoDescription,
      },
    });
  }

  // Seed Industries
  console.log("Seeding Industries...");
  for (const ind of industries) {
    await prisma.industry.upsert({
      where: { slug: ind.slug },
      update: {
        name: ind.name,
        description: ind.description,
        icon: ind.icon,
      },
      create: {
        name: ind.name,
        slug: ind.slug,
        description: ind.description,
        icon: ind.icon,
      },
    });
  }

  // Seed SaasProducts
  console.log("Seeding SaaS Products...");
  const productStatusMap: Record<string, "AVAILABLE" | "BETA" | "COMING_SOON"> = {
    Available: "AVAILABLE",
    Beta: "BETA",
    "Coming Soon": "COMING_SOON",
  };
  for (const prod of saasProducts) {
    await prisma.saasProduct.upsert({
      where: { slug: prod.slug },
      update: {
        name: prod.name,
        category: prod.category,
        shortDescription: prod.shortDescription,
        status: productStatusMap[prod.status] || "COMING_SOON",
      },
      create: {
        name: prod.name,
        slug: prod.slug,
        category: prod.category,
        shortDescription: prod.shortDescription,
        status: productStatusMap[prod.status] || "COMING_SOON",
      },
    });
  }

  console.log("Database seeding completed successfully!");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

