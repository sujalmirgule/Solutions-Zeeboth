"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Hero } from "@/components/home/Hero";
import { CapabilityStrip } from "@/components/home/CapabilityStrip";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { AiAutomationSection } from "@/components/home/AiAutomationSection";
import { SaasProductsSection } from "@/components/home/SaasProductsSection";
import { WhySection } from "@/components/home/WhySection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TechStackSection } from "@/components/home/TechStackSection";
import { OutcomesSection } from "@/components/home/OutcomesSection";
import { ConsultationCTA } from "@/components/home/ConsultationCTA";
import { ConsultationModal } from "@/components/home/ConsultationModal";
import type {
  Service,
  ServiceCategory,
  Industry,
  SaasProduct,
  CapabilityBlock,
  ProcessStep,
  TechCategory,
  WhyPoint,
  AiUseCase,
} from "@/types";

interface HomeContentProps {
  services: Service[];
  categories: ServiceCategory[];
  industries: Industry[];
  products: SaasProduct[];
  capabilities: CapabilityBlock[];
  process: ProcessStep[];
  tech: TechCategory[];
  why: WhyPoint[];
  aiUseCases: AiUseCase[];
}

export function HomeContent({
  services,
  categories,
  industries,
  products,
  capabilities,
  process,
  tech,
  why,
  aiUseCases,
}: HomeContentProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const openConsultation = () => setModalOpen(true);

  return (
    <>
      <Navbar onOpenConsultation={openConsultation} />
      <main>
        <Hero onOpenConsultation={openConsultation} />
        <CapabilityStrip />
        <CapabilitiesSection blocks={capabilities} />
        <ServicesSection services={services} categories={categories} />
        <IndustriesSection industries={industries} />
        <AiAutomationSection useCases={aiUseCases} />
        <SaasProductsSection products={products} />
        <WhySection points={why} />
        <ProcessSection steps={process} />
        <TechStackSection stack={tech} />
        <OutcomesSection />
        <ConsultationCTA onOpenConsultation={openConsultation} />
      </main>
      <Footer />
      <WhatsAppButton />
      <ConsultationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
