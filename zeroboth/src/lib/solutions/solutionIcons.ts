import type { SolutionCategory } from "./solutionSeeds";

// A default icon per category; individual solutions can override this
// from the admin panel via the `icon` field.
export const categoryIcons: Record<SolutionCategory, string> = {
  "business-ops": "Briefcase",
  "content-cms": "FileText",
  developer: "Code2",
  security: "ShieldCheck",
  communication: "MessageCircle",
  "analytics-data": "BarChart3",
  commerce: "ShoppingCart",
  "people-hr": "Users",
  productivity: "LayoutGrid",
  "support-service": "LifeBuoy",
  "marketing-growth": "TrendingUp",
  "platform-infra": "Activity",
  "community-portal": "Globe",
};
