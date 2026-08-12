import { HomeContent } from "@/components/home/HomeContent";
import {
  getServices,
  getServiceCategories,
  getIndustries,
  getSaasProducts,
  getCapabilityBlocks,
  getProcessSteps,
  getTechStack,
  getWhyPoints,
  getAiUseCases,
} from "@/lib/api";

export default async function HomePage() {
  const [services, categories, industries, products, capabilities, process, tech, why, aiUseCases] =
    await Promise.all([
      getServices(),
      getServiceCategories(),
      getIndustries(),
      getSaasProducts(),
      getCapabilityBlocks(),
      getProcessSteps(),
      getTechStack(),
      getWhyPoints(),
      getAiUseCases(),
    ]);

  return (
    <HomeContent
      services={services}
      categories={categories}
      industries={industries}
      products={products}
      capabilities={capabilities}
      process={process}
      tech={tech}
      why={why}
      aiUseCases={aiUseCases}
    />
  );
}
