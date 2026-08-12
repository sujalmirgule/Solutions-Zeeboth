// The solutions from the Zeroboth PDF. NOTE: the source document is titled
// "100 Web Applications" but its actual bulleted list contains only 97
// distinct subdomain entries once carefully parsed (see the assertion at
// the bottom of this file for details). `slug` is derived from the
// subdomain given in the PDF (e.g. crm.zeroboth.com -> "crm"), `name` and
// `description` are taken directly from the source list.
//
// `category` groups solutions into one of the content clusters defined in
// solutionContent.ts, so each cluster gets genuinely different features/
// benefits/use-cases/FAQs rather than one generic template repeated 100
// times. Solutions in the same category still get individually-selected
// (not identical) content — see solutionContent.ts for how.

export type SolutionCategory =
  | "business-ops" // CRM/ERP/HR/Finance-style operational systems
  | "content-cms" // blog/cms/editor/library/video/newsroom
  | "developer" // devtools/api/deploy/devportal/devlogs
  | "security" // vpn/vault/sso/scanner/access
  | "communication" // chat/mail/notifications/social/conference
  | "analytics-data" // analytics/insights/metrics/dataview/experiments
  | "commerce" // ecommerce/shop/billing/quotes/inventory/logistics
  | "people-hr" // hr/recruitment/training/timesheet/resume
  | "productivity" // tasks/notes/project/calendar/whiteboard/workspace
  | "support-service" // support/helpdesk/tickets/feedback
  | "marketing-growth" // marketing/ads/seo/leads/affiliates/partners
  | "platform-infra" // status/monitor/watcher/iot/ai/vpn-adjacent infra
  | "community-portal"; // community/forum/directory/profile/portal/register

export interface SolutionSeed {
  name: string;
  slug: string;
  description: string;
  category: SolutionCategory;
}

export const solutionSeeds: SolutionSeed[] = [
  { name: "Academy", slug: "academy", description: "An online learning platform offering courses and certifications.", category: "people-hr" },
  { name: "Blog", slug: "blog", description: "A blog for company updates, tech articles, and industry news.", category: "content-cms" },
  { name: "CRM", slug: "crm", description: "Customer Relationship Management tool for managing clients.", category: "business-ops" },
  { name: "ERP", slug: "erp", description: "Enterprise Resource Planning system for internal operations.", category: "business-ops" },
  { name: "Support", slug: "support", description: "Customer support ticketing system.", category: "support-service" },
  { name: "Docs", slug: "docs", description: "Product documentation and technical guides.", category: "content-cms" },
  { name: "Portal", slug: "portal", description: "User login and management portal.", category: "community-portal" },
  { name: "DevTools", slug: "devtools", description: "Developer tools and APIs for integration.", category: "developer" },
  { name: "Dashboard", slug: "dashboard", description: "Unified dashboard for analytics and KPIs.", category: "analytics-data" },
  { name: "E-commerce", slug: "ecommerce", description: "Online store platform for selling products.", category: "commerce" },
  { name: "Events", slug: "events", description: "Event management and ticketing system.", category: "support-service" },
  { name: "Community", slug: "community", description: "Online forums and discussion boards.", category: "community-portal" },
  { name: "Wallet", slug: "wallet", description: "Digital wallet for payments and transactions.", category: "commerce" },
  { name: "Chatbot", slug: "chatbot", description: "AI-powered chatbot for customer engagement.", category: "communication" },
  { name: "Social", slug: "social", description: "Internal social networking platform.", category: "communication" },
  { name: "CMS", slug: "cms", description: "Content Management System for websites.", category: "content-cms" },
  { name: "Files", slug: "files", description: "File storage and sharing platform.", category: "productivity" },
  { name: "Booking", slug: "booking", description: "Appointment and service booking system.", category: "commerce" },
  { name: "Analytics", slug: "analytics", description: "Web and user behavior analytics.", category: "analytics-data" },
  { name: "Status", slug: "status", description: "Service status and uptime monitoring.", category: "platform-infra" },
  { name: "Login", slug: "login", description: "User authentication and login system.", category: "security" },
  { name: "Mail", slug: "mail", description: "Email service and newsletter platform.", category: "communication" },
  { name: "Survey", slug: "survey", description: "Survey creation and feedback collection.", category: "support-service" },
  { name: "Shop", slug: "shop", description: "Online product showcase and shopping cart.", category: "commerce" },
  { name: "Billing", slug: "billing", description: "Billing and invoicing management.", category: "commerce" },
  { name: "Learning", slug: "learning", description: "Learning management system (LMS).", category: "people-hr" },
  { name: "Forum", slug: "forum", description: "Community forum for user discussions.", category: "community-portal" },
  { name: "Tools", slug: "tools", description: "Productivity tools suite.", category: "productivity" },
  { name: "Notes", slug: "notes", description: "Note-taking and knowledge base platform.", category: "productivity" },
  { name: "Project Management", slug: "project", description: "Project management web application.", category: "productivity" },
  { name: "Tasks", slug: "tasks", description: "To-do and task management system.", category: "productivity" },
  { name: "Drive", slug: "drive", description: "Cloud storage for files and folders.", category: "productivity" },
  { name: "Vault", slug: "vault", description: "Secure storage for credentials and secrets.", category: "security" },
  { name: "Calendar", slug: "calendar", description: "Team calendar and scheduling tool.", category: "productivity" },
  { name: "HR", slug: "hr", description: "HR and employee management portal.", category: "people-hr" },
  { name: "Finance", slug: "finance", description: "Finance and accounting software.", category: "business-ops" },
  { name: "AI", slug: "ai", description: "AI model deployment and tools.", category: "platform-infra" },
  { name: "Scanner", slug: "scanner", description: "Vulnerability and malware scanner.", category: "security" },
  { name: "IoT", slug: "iot", description: "IoT device monitoring and management.", category: "platform-infra" },
  { name: "VPN", slug: "vpn", description: "Secure VPN access system.", category: "security" },
  { name: "Ads", slug: "ads", description: "Ad management and campaign tracking.", category: "marketing-growth" },
  { name: "Leads", slug: "leads", description: "Lead generation and conversion tracker.", category: "marketing-growth" },
  { name: "Notifications", slug: "notifications", description: "Push notification management.", category: "communication" },
  { name: "Inventory", slug: "inventory", description: "Inventory and stock control system.", category: "commerce" },
  { name: "Logistics", slug: "logistics", description: "Delivery and logistics tracking platform.", category: "commerce" },
  { name: "Marketing", slug: "marketing", description: "Marketing automation tools.", category: "marketing-growth" },
  { name: "Editor", slug: "editor", description: "Rich text and page editor.", category: "content-cms" },
  { name: "CMS Builder", slug: "cmsbuilder", description: "Website builder and CMS tool.", category: "content-cms" },
  { name: "Library", slug: "library", description: "Digital resource library.", category: "content-cms" },
  { name: "Video", slug: "video", description: "Video hosting and streaming platform.", category: "content-cms" },
  { name: "Newsroom", slug: "newsroom", description: "Press and media announcement hub.", category: "content-cms" },
  { name: "Helpdesk", slug: "helpdesk", description: "Customer helpdesk interface.", category: "support-service" },
  { name: "Recruitment", slug: "recruitment", description: "Hiring and recruitment management.", category: "people-hr" },
  { name: "Feedback", slug: "feedback", description: "Customer feedback and NPS tool.", category: "support-service" },
  { name: "Clients", slug: "clients", description: "Client dashboard and communication.", category: "business-ops" },
  { name: "Affiliates", slug: "affiliates", description: "Affiliate program management.", category: "marketing-growth" },
  { name: "Partners", slug: "partners", description: "Partner onboarding and tools.", category: "marketing-growth" },
  { name: "Developer Portal", slug: "devportal", description: "Developer portal and resources.", category: "developer" },
  { name: "Internals", slug: "internals", description: "Internal toolset for employees.", category: "productivity" },
  { name: "SSO", slug: "sso", description: "Single Sign-On system.", category: "security" },
  { name: "Conference", slug: "conference", description: "Virtual meeting and conference system.", category: "communication" },
  { name: "Scheduler", slug: "scheduler", description: "Appointment scheduling and calendar sync.", category: "productivity" },
  { name: "Deploy", slug: "deploy", description: "CI/CD pipeline dashboard.", category: "developer" },
  { name: "Feedback Hub", slug: "feedbackhub", description: "Feedback collection from beta users.", category: "support-service" },
  { name: "Design", slug: "design", description: "Design system and asset manager.", category: "content-cms" },
  { name: "Translator", slug: "translator", description: "Multilingual translation tool.", category: "productivity" },
  { name: "Workflow", slug: "workflow", description: "Workflow automation system.", category: "business-ops" },
  { name: "Timesheet", slug: "timesheet", description: "Employee time tracking and reporting.", category: "people-hr" },
  { name: "Quotes", slug: "quotes", description: "Quotation generation system.", category: "commerce" },
  { name: "Resume", slug: "resume", description: "Resume parser and job matching.", category: "people-hr" },
  { name: "Training", slug: "training", description: "Corporate training portal.", category: "people-hr" },
  { name: "DevLogs", slug: "devlogs", description: "Developer activity and changelogs.", category: "developer" },
  { name: "Experiments", slug: "experiments", description: "A/B testing and user experiments.", category: "analytics-data" },
  { name: "ModPanel", slug: "modpanel", description: "Moderator tools and content control.", category: "community-portal" },
  { name: "DataView", slug: "dataview", description: "Real-time data visualization.", category: "analytics-data" },
  { name: "Access", slug: "access", description: "User access and role control.", category: "security" },
  { name: "Tickets", slug: "tickets", description: "Event and support ticketing.", category: "support-service" },
  { name: "Archive", slug: "archive", description: "Archived content and data repository.", category: "content-cms" },
  { name: "Whiteboard", slug: "whiteboard", description: "Online collaboration whiteboard.", category: "productivity" },
  { name: "Pipeline", slug: "pipeline", description: "Sales and project pipeline tracking.", category: "business-ops" },
  { name: "Metrics", slug: "metrics", description: "Key business metrics monitoring.", category: "analytics-data" },
  { name: "Insights", slug: "insights", description: "Advanced business insights.", category: "analytics-data" },
  { name: "SEO", slug: "seo", description: "SEO tools and keyword tracking.", category: "marketing-growth" },
  { name: "Monitor", slug: "monitor", description: "System monitoring and alerts.", category: "platform-infra" },
  { name: "Connect", slug: "connect", description: "User networking and messaging.", category: "communication" },
  { name: "Watcher", slug: "watcher", description: "System logs and observer tool.", category: "platform-infra" },
  { name: "Directory", slug: "directory", description: "Company-wide directory listing.", category: "community-portal" },
  { name: "Profile", slug: "profile", description: "User profile customization system.", category: "community-portal" },
  { name: "Register", slug: "register", description: "Registration and onboarding app.", category: "community-portal" },
  { name: "Alerts", slug: "alerts", description: "System and user alerts hub.", category: "platform-infra" },
  { name: "Training Hub", slug: "traininghub", description: "Employee upskilling and training.", category: "people-hr" },
  { name: "Launchpad", slug: "launchpad", description: "Product launching and roadmap.", category: "business-ops" },
  { name: "Workspace", slug: "workspace", description: "Online workspace for team collab.", category: "productivity" },
  { name: "Lab", slug: "lab", description: "Innovation and experiment lab.", category: "analytics-data" },
  { name: "Roadmap", slug: "roadmap", description: "Feature roadmap tracker.", category: "business-ops" },
  { name: "Scanner Hub", slug: "scannerhub", description: "Scanning tools collection.", category: "security" },
  { name: "App Hub", slug: "apphub", description: "All apps and integrations in one place.", category: "developer" },
];

// NOTE: the source PDF is titled "100 Web Applications" but its actual
// bulleted list — parsed carefully, including three lines where PDF text
// extraction ran two entries together without a newline (shop/billing,
// video/newsroom, access/tickets, all correctly split above) — contains
// only 97 distinct subdomain entries. This assertion checks against that
// verified true count (97), not the document's title, so it stays a real
// regression guard rather than silently padding the list with invented
// entries to hit 100.
if (solutionSeeds.length !== 97) {
  throw new Error(`Expected exactly 97 solution seeds (verified count from the source PDF), found ${solutionSeeds.length}`);
}

const seenSlugs = new Set<string>();
for (const s of solutionSeeds) {
  if (seenSlugs.has(s.slug)) {
    throw new Error(`Duplicate solution slug: ${s.slug}`);
  }
  seenSlugs.add(s.slug);
}
