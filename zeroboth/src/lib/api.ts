// Data-access layer.
//
// Services, Industries and SaaS Products now query PostgreSQL via Prisma.
// Static homepage sections (capabilities, process, tech stack, why, AI)
// remain in-memory — they are not CRUD-managed.

import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/config/site";
import {
  capabilityBlocks,
  processSteps,
  techStack,
  whyPoints,
  aiUseCases,
} from "@/lib/data/content";
import type {
  ConsultationRequest,
  Service,
  ServiceCategory,
  Industry,
  SaasProduct,
} from "@/types";

// ── Status mappers (Prisma enum → frontend display string) ─────────

const serviceStatusMap: Record<string, Service["status"]> = {
  ACTIVE: "active",
  DRAFT: "draft",
};

const productStatusMap: Record<string, SaasProduct["status"]> = {
  AVAILABLE: "Available",
  BETA: "Beta",
  COMING_SOON: "Coming Soon",
};

// ── Services ────────────────────────────────────────────────────────

export async function getServiceCategories(): Promise<ServiceCategory[]> {
  const rows = await prisma.serviceCategory.findMany({
    orderBy: { displayOrder: "asc" },
  });
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    slug: r.slug,
    description: r.description ?? "",
    icon: r.icon ?? "",
    displayOrder: r.displayOrder,
  }));
}

export async function getServices(): Promise<Service[]> {
  const rows = await prisma.service.findMany({
    where: { status: "ACTIVE" },
    orderBy: { id: "asc" },
  });
  return rows.map((r) => ({
    id: r.id,
    categoryId: r.categoryId,
    name: r.name,
    slug: r.slug,
    shortDescription: r.shortDescription,
    heroTitle: r.heroTitle ?? r.name,
    heroDescription: r.heroDescription ?? r.shortDescription,
    overview: r.overview ?? "",
    featured: r.featured,
    status: serviceStatusMap[r.status] ?? "active",
    seoTitle: r.seoTitle ?? `${r.name} | Zeroboth Solutions`,
    seoDescription: r.seoDescription ?? r.shortDescription,
  }));
}

export async function getFeaturedServices(): Promise<Service[]> {
  const rows = await prisma.service.findMany({
    where: { status: "ACTIVE", featured: true },
    orderBy: { id: "asc" },
  });
  return rows.map((r) => ({
    id: r.id,
    categoryId: r.categoryId,
    name: r.name,
    slug: r.slug,
    shortDescription: r.shortDescription,
    heroTitle: r.heroTitle ?? r.name,
    heroDescription: r.heroDescription ?? r.shortDescription,
    overview: r.overview ?? "",
    featured: r.featured,
    status: serviceStatusMap[r.status] ?? "active",
    seoTitle: r.seoTitle ?? `${r.name} | Zeroboth Solutions`,
    seoDescription: r.seoDescription ?? r.shortDescription,
  }));
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  const r = await prisma.service.findUnique({ where: { slug } });
  if (!r) return undefined;
  return {
    id: r.id,
    categoryId: r.categoryId,
    name: r.name,
    slug: r.slug,
    shortDescription: r.shortDescription,
    heroTitle: r.heroTitle ?? r.name,
    heroDescription: r.heroDescription ?? r.shortDescription,
    overview: r.overview ?? "",
    featured: r.featured,
    status: serviceStatusMap[r.status] ?? "active",
    seoTitle: r.seoTitle ?? `${r.name} | Zeroboth Solutions`,
    seoDescription: r.seoDescription ?? r.shortDescription,
  };
}

// ── Industries ──────────────────────────────────────────────────────

export async function getIndustries(): Promise<Industry[]> {
  const rows = await prisma.industry.findMany({ orderBy: { id: "asc" } });
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    slug: r.slug,
    description: r.description ?? "",
    icon: r.icon ?? "",
  }));
}

export async function getIndustryBySlug(slug: string): Promise<Industry | undefined> {
  const r = await prisma.industry.findUnique({ where: { slug } });
  if (!r) return undefined;
  return {
    id: r.id,
    name: r.name,
    slug: r.slug,
    description: r.description ?? "",
    icon: r.icon ?? "",
  };
}

// ── SaaS Products ───────────────────────────────────────────────────

export async function getSaasProducts(): Promise<SaasProduct[]> {
  const rows = await prisma.saasProduct.findMany({ orderBy: { id: "asc" } });
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    slug: r.slug,
    category: r.category,
    shortDescription: r.shortDescription ?? "",
    status: productStatusMap[r.status] ?? "Coming Soon",
  }));
}

export async function getSaasProductBySlug(slug: string): Promise<SaasProduct | undefined> {
  const r = await prisma.saasProduct.findUnique({ where: { slug } });
  if (!r) return undefined;
  return {
    id: r.id,
    name: r.name,
    slug: r.slug,
    category: r.category,
    shortDescription: r.shortDescription ?? "",
    status: productStatusMap[r.status] ?? "Coming Soon",
  };
}

// ── Static homepage content (not CRUD-managed) ──────────────────────

export async function getCapabilityBlocks() {
  return capabilityBlocks;
}

export async function getProcessSteps() {
  return processSteps;
}

export async function getTechStack() {
  return techStack;
}

export async function getWhyPoints() {
  return whyPoints;
}

export async function getAiUseCases() {
  return aiUseCases;
}

// ── Lead submission (already Prisma-backed via /api/leads) ──────────

export async function submitConsultationRequest(
  data: ConsultationRequest
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(siteConfig.api.consultations, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        success: false,
        message: json.message || "We couldn't send your request. Please try again.",
      };
    }

    return {
      success: true,
      message: json.message || "Thanks — your request has been received. We'll be in touch shortly.",
    };
  } catch {
    return {
      success: false,
      message: "We couldn't send your request. Please check your connection and try again.",
    };
  }
}

