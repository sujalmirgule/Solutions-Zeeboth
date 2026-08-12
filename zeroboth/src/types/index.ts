// Types mirror the planned PostgreSQL schema so mock data can be swapped
// for real API/database responses without touching UI components.

export interface ServiceCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string; // lucide-react icon name
  displayOrder: number;
}

export interface ServiceFeature {
  id: number;
  serviceId: number;
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceBenefit {
  id: number;
  serviceId: number;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  id: number;
  serviceId: number;
  question: string;
  answer: string;
  displayOrder: number;
}

export type ServiceStatus = "active" | "draft";

export interface Service {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  shortDescription: string;
  heroTitle: string;
  heroDescription: string;
  overview: string;
  featured: boolean;
  status: ServiceStatus;
  seoTitle: string;
  seoDescription: string;
}

export interface Industry {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export type SaasProductStatus = "Available" | "Beta" | "Coming Soon";

export interface SaasProduct {
  id: number;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  status: SaasProductStatus;
}

export interface Lead {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceInterest?: string;
  message: string;
  source: string;
}

export type ConsultationRequestStatus = "new" | "contacted" | "closed";

export interface ConsultationRequest {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  projectDescription: string;
  estimatedBudget?: string;
  preferredContactMethod?: "Email" | "Phone" | "WhatsApp";
  agreedToContact: boolean;
}

export interface CapabilityBlock {
  id: number;
  number: string;
  category: string;
  slug: string;
  description: string;
  icon: string;
  examples: string[];
}

export interface ProcessStep {
  id: number;
  number: string;
  title: string;
  description: string;
}

export interface TechCategory {
  category: string;
  items: string[];
}

export interface WhyPoint {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface AiUseCase {
  id: number;
  title: string;
  description: string;
  icon: string;
}
