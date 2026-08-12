import type {
  Industry,
  SaasProduct,
  CapabilityBlock,
  ProcessStep,
  TechCategory,
  WhyPoint,
  AiUseCase,
} from "@/types";

export const industries: Industry[] = [
  { id: 1, name: "Healthcare", slug: "healthcare", description: "Patient-facing systems and clinical operations software.", icon: "HeartPulse" },
  { id: 2, name: "Education", slug: "education", description: "Learning platforms and institutional management systems.", icon: "GraduationCap" },
  { id: 3, name: "Retail & E-commerce", slug: "retail-ecommerce", description: "Storefronts, inventory and customer experience.", icon: "ShoppingBag" },
  { id: 4, name: "Real Estate", slug: "real-estate", description: "Listings, CRM and transaction management.", icon: "Building2" },
  { id: 5, name: "Manufacturing", slug: "manufacturing", description: "Production tracking and operational systems.", icon: "Factory" },
  { id: 6, name: "Hospitality", slug: "hospitality", description: "Booking, guest experience and operations.", icon: "Hotel" },
  { id: 7, name: "Professional Services", slug: "professional-services", description: "Client management and delivery systems.", icon: "Briefcase" },
  { id: 8, name: "Finance", slug: "finance", description: "Secure, compliant financial software.", icon: "Landmark" },
  { id: 9, name: "Startups", slug: "startups", description: "MVPs and technology foundations built to scale.", icon: "Rocket" },
];

export const saasProducts: SaasProduct[] = [
  { id: 1, name: "Operations Console", slug: "operations-console", category: "Business Operations", shortDescription: "A unified view of day-to-day operational data.", status: "Coming Soon" },
  { id: 2, name: "FlowPilot", slug: "flowpilot", category: "Workflow Automation", shortDescription: "Automate handoffs between the tools your team already uses.", status: "Beta" },
  { id: 3, name: "Signal", slug: "signal", category: "Customer Intelligence", shortDescription: "Track customer engagement across support and sales.", status: "Coming Soon" },
];

export const capabilityBlocks: CapabilityBlock[] = [
  {
    id: 1, number: "01", category: "Digital Experience", slug: "web",
    description: "Customer-facing websites, applications and portals.",
    icon: "Globe",
    examples: ["Website Development", "E-commerce", "Web Applications", "Customer Portals"],
  },
  {
    id: 2, number: "02", category: "Software & SaaS", slug: "software",
    description: "Systems built around how your business actually operates.",
    icon: "Code2",
    examples: ["Custom Software", "CRM", "ERP", "SaaS Platforms"],
  },
  {
    id: 3, number: "03", category: "AI & Automation", slug: "ai",
    description: "Practical AI applied to real operational bottlenecks.",
    icon: "Sparkles",
    examples: ["AI Integration", "AI Assistants", "Workflow Automation", "Business Automation"],
  },
  {
    id: 4, number: "04", category: "Cloud & Infrastructure", slug: "cloud",
    description: "Infrastructure that scales with predictable operating cost.",
    icon: "Cloud",
    examples: ["Cloud Migration", "Cloud Applications", "Infrastructure", "DevOps"],
  },
  {
    id: 5, number: "05", category: "Cybersecurity", slug: "security",
    description: "Security considered through the full lifecycle, not bolted on.",
    icon: "ShieldCheck",
    examples: ["Application Security", "Cloud Security", "Security Assessment", "Monitoring"],
  },
  {
    id: 6, number: "06", category: "Digital Growth", slug: "marketing",
    description: "Acquisition and content programs tied to measurable outcomes.",
    icon: "TrendingUp",
    examples: ["SEO", "Performance Marketing", "Content", "Analytics"],
  },
];

export const processSteps: ProcessStep[] = [
  { id: 1, number: "01", title: "Discover", description: "Understand business objectives, users, workflows and technical requirements." },
  { id: 2, number: "02", title: "Architect", description: "Plan technology, data, integrations and scalable system architecture." },
  { id: 3, number: "03", title: "Design", description: "Create user experiences and interfaces around real workflows." },
  { id: 4, number: "04", title: "Build", description: "Develop, integrate and continuously test the solution." },
  { id: 5, number: "05", title: "Launch", description: "Prepare infrastructure, security, deployment and production release." },
  { id: 6, number: "06", title: "Improve", description: "Monitor, optimize and expand the system as requirements grow." },
];

export const techStack: TechCategory[] = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Java", "Spring Boot", "Python"] },
  { category: "Database", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  { category: "Cloud", items: ["AWS", "Azure", "Google Cloud"] },
  { category: "AI", items: ["LLM APIs", "Python", "RAG Systems", "Vector Databases"] },
  { category: "DevOps", items: ["Docker", "CI/CD", "GitHub", "Cloud Infrastructure"] },
];

export const whyPoints: WhyPoint[] = [
  { id: 1, title: "Strategy to Deployment", description: "Support across initial planning, architecture, development, deployment and improvement.", icon: "Route" },
  { id: 2, title: "One Technology Ecosystem", description: "Software, cloud, AI, security and digital growth working together rather than as disconnected services.", icon: "Network" },
  { id: 3, title: "Built for Scale", description: "Solutions designed with future users, integrations and business growth in mind.", icon: "TrendingUp" },
  { id: 4, title: "Security by Design", description: "Security considered throughout architecture and development, not added at the end.", icon: "ShieldCheck" },
  { id: 5, title: "Automation First", description: "Identify repetitive processes and opportunities for intelligent automation.", icon: "Workflow" },
  { id: 6, title: "Long-Term Partnership", description: "Architecture that supports ongoing development, optimization and technical support.", icon: "Handshake" },
];

export const aiUseCases: AiUseCase[] = [
  { id: 1, title: "Customer Support AI", description: "AI assistants capable of handling FAQs, support requests and customer workflows.", icon: "MessageCircle" },
  { id: 2, title: "Document Intelligence", description: "Extract, classify and process information from business documents.", icon: "FileSearch" },
  { id: 3, title: "Workflow Automation", description: "Connect repetitive business processes and reduce manual operations.", icon: "Workflow" },
  { id: 4, title: "Internal Knowledge Assistants", description: "Allow teams to search and interact with internal business knowledge.", icon: "BrainCircuit" },
  { id: 5, title: "Lead Automation", description: "Automate qualification, routing and follow-ups.", icon: "UserCheck" },
  { id: 6, title: "AI Integration", description: "Integrate modern AI capabilities into existing applications and business systems.", icon: "Puzzle" },
];
