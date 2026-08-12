import type { SolutionCategory, SolutionSeed } from "./solutionSeeds";
import { allSolutionContentData } from "./allSolutionContentData";
import { workflowSteps } from "./workflowSteps";

export { workflowSteps } from "./workflowSteps";

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/** Deterministically picks `count` distinct items from `pool`, rotating the
 * start position based on a hash of `seedKey` so two solutions in the same
 * category don't get an identical subset. */
function pickRotating<T>(pool: T[], count: number, seedKey: string): T[] {
  const start = hashString(seedKey) % pool.length;
  const picked: T[] = [];
  for (let i = 0; i < Math.min(count, pool.length); i++) {
    picked.push(pool[(start + i) % pool.length]);
  }
  return picked;
}

interface CategoryDefinition {
  label: string;
  overview: (name: string, description: string) => string;
  problem: (name: string) => string;
  featurePool: string[];
  benefitPool: string[];
  useCasePool: string[];
  integrationPool: string[];
  faqPool: (name: string) => { question: string; answer: string }[];
}

const categoryDefinitions: Record<SolutionCategory, CategoryDefinition> = {
  "business-ops": {
    label: "Business Operations",
    overview: (name, description) =>
      `${name} gives your team a single, structured system for running the day-to-day work of the business instead of scattering it across spreadsheets and email. ${description} It's built to reflect how your organization actually operates — its processes, approvals, and reporting needs — rather than forcing you into a rigid out-of-the-box workflow.`,
    problem: (name) =>
      `Without ${name}, operational data tends to live in disconnected spreadsheets, inboxes, and someone's memory. Decisions get made on stale information, handoffs between teams get dropped, and reporting means manually stitching numbers together at month-end.`,
    featurePool: [
      "Centralized records with full audit history",
      "Role-based permissions and approval workflows",
      "Custom fields and forms per department",
      "Automated notifications on status changes",
      "Reporting and export tools",
      "Bulk import/export for existing data",
      "Activity timeline per record",
      "Configurable pipelines and stages",
      "Team assignment and ownership tracking",
      "Searchable, filterable record views",
      "API access for connecting other internal tools",
      "Multi-department access controls",
    ],
    benefitPool: [
      "Replaces scattered spreadsheets with one source of truth",
      "Cuts down time spent on manual status updates",
      "Gives leadership real-time visibility into operations",
      "Reduces errors from manual data re-entry",
      "Speeds up onboarding for new team members",
      "Makes handoffs between teams traceable",
      "Improves accountability with clear ownership",
      "Scales with the business without adding headcount",
    ],
    useCasePool: [
      "Coordinating cross-department workflows",
      "Tracking work from request through completion",
      "Standardizing how a growing team records information",
      "Giving leadership a real-time operational view",
      "Replacing legacy spreadsheet-based tracking",
      "Supporting audits with a clear activity history",
    ],
    integrationPool: [
      "accounting and finance tools",
      "email and calendar systems",
      "existing HR and payroll platforms",
      "business intelligence and reporting tools",
      "internal authentication (SSO)",
      "communication tools like Slack or Teams",
    ],
    faqPool: (name) => [
      { question: `Can ${name} be customized to match our existing process?`, answer: `Yes. The stages, fields, and approval flow are configured around how your team already works rather than requiring you to change your process to fit the tool.` },
      { question: `Will ${name} work for a small team as well as a large one?`, answer: `Yes. It's built to scale from a handful of users to multiple departments, with role-based access controls that keep it manageable as the team grows.` },
      { question: `Can we migrate our existing data into ${name}?`, answer: `Yes, existing spreadsheet or legacy-system data can be imported during setup so you're not starting from zero.` },
      { question: `Does ${name} integrate with the tools we already use?`, answer: `${name} can integrate with common finance, HR, and communication tools — see the Integrations section above for what's typically connected.` },
    ],
  },

  "content-cms": {
    label: "Content & Media",
    overview: (name, description) =>
      `${name} gives your team a structured way to create, organize, and publish content without needing a developer for every update. ${description} Content is managed centrally and can be reused, versioned, and published across whichever channels your business needs.`,
    problem: (name) =>
      `Without ${name}, publishing anything usually means waiting on a developer, editing raw files directly, or losing track of which version is actually live. Non-technical team members end up blocked on simple content updates.`,
    featurePool: [
      "Rich text and structured content editing",
      "Draft, review, and publish workflow",
      "Media library for images and files",
      "Version history and rollback",
      "Role-based editorial permissions",
      "Scheduled publishing",
      "SEO fields per content item",
      "Reusable content blocks/templates",
      "Search across all published content",
      "Multi-author collaboration",
      "Tagging and categorization",
      "Preview before publishing",
    ],
    benefitPool: [
      "Lets non-technical staff publish without developer help",
      "Keeps every piece of content organized and searchable",
      "Reduces publishing mistakes with a review step before going live",
      "Speeds up how quickly new content reaches your audience",
      "Gives editorial teams a clear view of what's in progress",
      "Makes content reusable instead of recreated each time",
      "Improves SEO consistency across published pages",
    ],
    useCasePool: [
      "Publishing company news and updates",
      "Maintaining product or technical documentation",
      "Running a content-driven marketing site",
      "Organizing a growing media or asset library",
      "Coordinating a multi-author editorial team",
      "Archiving historical content for reference",
    ],
    integrationPool: [
      "the public website's front end",
      "image and video hosting services",
      "SEO and analytics tools",
      "email newsletter platforms",
      "translation services for multilingual content",
    ],
    faqPool: (name) => [
      { question: `Who can publish content in ${name}?`, answer: `Access is role-based, so you can restrict who can edit, review, or publish while still letting more people draft content.` },
      { question: `Can we recover an earlier version of a page?`, answer: `Yes, ${name} keeps version history so you can review or roll back to a previous version if needed.` },
      { question: `Does ${name} handle SEO fields?`, answer: `Yes, each content item supports its own SEO title and description so published pages stay optimized without extra tooling.` },
      { question: `Can content be scheduled in advance?`, answer: `Yes, content can be drafted ahead of time and scheduled to publish automatically at a set date and time.` },
    ],
  },

  developer: {
    label: "Developer Tools",
    overview: (name, description) =>
      `${name} gives engineering teams a dedicated, self-service tool for a specific part of the development workflow. ${description} It's designed to reduce manual steps and give developers direct visibility into what's happening, without needing to dig through logs or ask another team.`,
    problem: (name) =>
      `Without ${name}, developers often rely on manual steps, tribal knowledge, or scattered scripts to get the same job done. That slows teams down and makes it hard for new engineers to get up to speed.`,
    featurePool: [
      "API access with authentication tokens",
      "Detailed activity and request logs",
      "Environment and configuration management",
      "Role-based access for team members",
      "Webhooks for external integrations",
      "Searchable history of past actions",
      "Status and health indicators",
      "Documentation generated from configuration",
      "Rate limiting and usage tracking",
      "Rollback / revert support",
      "CLI or SDK support",
      "Team and project-level scoping",
    ],
    benefitPool: [
      "Reduces manual, repetitive engineering work",
      "Gives new developers a clear, documented starting point",
      "Improves visibility into what changed and when",
      "Cuts down on tribal-knowledge dependencies",
      "Speeds up day-to-day development workflows",
      "Reduces the risk of untracked manual changes",
      "Makes debugging issues faster with clear history",
    ],
    useCasePool: [
      "Giving engineering teams self-service access to internal systems",
      "Reducing manual steps in the development workflow",
      "Onboarding new developers faster with clear tooling",
      "Tracking changes across environments",
      "Supporting third-party integrations via API access",
      "Auditing engineering activity for compliance",
    ],
    integrationPool: [
      "version control platforms like GitHub",
      "CI/CD pipelines",
      "internal authentication and SSO",
      "monitoring and alerting tools",
      "issue tracking systems",
    ],
    faqPool: (name) => [
      { question: `Does ${name} require our own infrastructure?`, answer: `${name} is built to run as part of your existing environment and can integrate with infrastructure you already have in place.` },
      { question: `Can access be restricted per team or project?`, answer: `Yes, access is scoped by role and, where relevant, by team or project so different groups only see what's relevant to them.` },
      { question: `Is there an API for ${name}?`, answer: `Yes, ${name} is designed with API access as a first-class feature so it can be scripted or integrated into other tools.` },
      { question: `How is activity tracked in ${name}?`, answer: `Every meaningful action is logged with a timestamp and actor, giving your team a clear audit trail.` },
    ],
  },

  security: {
    label: "Security & Access",
    overview: (name, description) =>
      `${name} gives your organization a dedicated layer of control over access, credentials, or risk exposure. ${description} It's designed to reduce the chance of a preventable security incident by making the secure path the easy path for your team.`,
    problem: (name) =>
      `Without ${name}, access and credentials tend to be managed informally — shared passwords, unclear permissions, or no consistent way to know who can reach what. That creates unnecessary risk as the team and system surface grow.`,
    featurePool: [
      "Role-based access control",
      "Detailed access and activity logs",
      "Multi-factor authentication support",
      "Encrypted storage of sensitive data",
      "Automated alerts on suspicious activity",
      "Session and token management",
      "Granular permission scoping",
      "Scheduled access reviews",
      "Integration with identity providers",
      "Audit-ready reporting",
      "Revocation and rotation workflows",
    ],
    benefitPool: [
      "Reduces the risk of unauthorized access",
      "Gives you a clear audit trail for compliance",
      "Removes reliance on shared or informal credentials",
      "Makes it easy to revoke access when someone leaves",
      "Improves visibility into who can access what",
      "Reduces the operational overhead of manual access management",
      "Helps meet security requirements from customers or partners",
    ],
    useCasePool: [
      "Centralizing access control across internal systems",
      "Meeting security requirements for enterprise customers",
      "Reducing risk from shared credentials",
      "Supporting security audits with clear activity logs",
      "Managing access as the team scales",
      "Detecting and responding to suspicious activity",
    ],
    integrationPool: [
      "identity providers (SSO)",
      "internal authentication systems",
      "monitoring and alerting tools",
      "existing infrastructure and cloud accounts",
      "compliance and audit reporting tools",
    ],
    faqPool: (name) => [
      { question: `How does ${name} handle sensitive data?`, answer: `Sensitive data is encrypted in storage and access is restricted based on role, with activity logged for review.` },
      { question: `Can we see who accessed what and when?`, answer: `Yes, ${name} keeps a detailed access log so you can review activity and support audits.` },
      { question: `Does ${name} support multi-factor authentication?`, answer: `Yes, MFA is supported as part of the access control setup.` },
      { question: `What happens when someone leaves the team?`, answer: `Access can be revoked immediately from a central place, rather than needing to update credentials across multiple systems individually.` },
    ],
  },

  communication: {
    label: "Communication",
    overview: (name, description) =>
      `${name} gives your business a dedicated channel for reaching customers or connecting your team, without relying on ad hoc tools. ${description} It's built to handle real conversation volume reliably while keeping a clear record of what was said and when.`,
    problem: (name) =>
      `Without ${name}, conversations happen across scattered channels — personal email, informal chat threads, missed calls — with no consistent record and no way to hand a conversation off cleanly between team members.`,
    featurePool: [
      "Centralized conversation history",
      "Multi-channel support",
      "Team assignment and handoff",
      "Automated responses for common questions",
      "Read receipts and delivery status",
      "Searchable message archive",
      "Templates for common replies",
      "Notification and alert controls",
      "Analytics on response time and volume",
      "Integration with existing contact data",
    ],
    benefitPool: [
      "Keeps every conversation in one searchable place",
      "Reduces response time to customers or team members",
      "Makes handoffs between team members seamless",
      "Cuts down on missed messages",
      "Gives a clear record for follow-up or dispute resolution",
      "Scales communication without adding headcount",
      "Improves consistency in how your team responds",
    ],
    useCasePool: [
      "Handling customer-facing conversations at scale",
      "Coordinating internal team communication",
      "Automating responses to common questions",
      "Keeping a clear record of customer interactions",
      "Reducing missed or dropped conversations",
      "Supporting distributed or remote teams",
    ],
    integrationPool: [
      "CRM and customer data platforms",
      "existing email infrastructure",
      "notification and alerting systems",
      "support and helpdesk tools",
      "AI/chatbot automation layers",
    ],
    faqPool: (name) => [
      { question: `Can ${name} handle high message volume?`, answer: `Yes, it's built to scale with your conversation volume without losing message history or reliability.` },
      { question: `Can conversations be handed off between team members?`, answer: `Yes, ${name} supports assigning and reassigning conversations so context isn't lost during a handoff.` },
      { question: `Is there a record of past conversations?`, answer: `Yes, all conversations are archived and searchable for later reference.` },
      { question: `Can common responses be automated?`, answer: `Yes, templates and automated responses can handle frequently asked questions before a person needs to step in.` },
    ],
  },

  "analytics-data": {
    label: "Analytics & Data",
    overview: (name, description) =>
      `${name} turns raw activity data into something your team can actually act on. ${description} Instead of exporting numbers into spreadsheets after the fact, you get a live view that updates as new data comes in.`,
    problem: (name) =>
      `Without ${name}, understanding what's actually happening in the business means manually pulling numbers from multiple systems and reconciling them by hand — usually after the moment to act on them has passed.`,
    featurePool: [
      "Real-time dashboards",
      "Custom report builder",
      "Historical trend comparisons",
      "Segmentation and filtering",
      "Scheduled report delivery",
      "Exportable data views",
      "Alerting on threshold breaches",
      "Multiple visualization types",
      "Drill-down into underlying records",
      "Role-based dashboard access",
    ],
    benefitPool: [
      "Gives leadership real-time visibility instead of after-the-fact reports",
      "Reduces time spent manually compiling numbers",
      "Surfaces trends before they become problems",
      "Makes data accessible to non-technical stakeholders",
      "Supports faster, more confident decision-making",
      "Standardizes how metrics are measured across teams",
    ],
    useCasePool: [
      "Tracking key business metrics in real time",
      "Identifying trends before they impact the business",
      "Giving different teams their own relevant view of the data",
      "Replacing manual reporting with automated dashboards",
      "Supporting data-driven decision-making at leadership level",
      "Running experiments and measuring their impact",
    ],
    integrationPool: [
      "existing data sources and databases",
      "business intelligence tools",
      "the admin dashboard's own reporting layer",
      "third-party analytics platforms",
      "alerting and notification systems",
    ],
    faqPool: (name) => [
      { question: `How current is the data in ${name}?`, answer: `Dashboards update in real time or near real time as new activity comes in, rather than relying on a manual export process.` },
      { question: `Can we build custom reports?`, answer: `Yes, ${name} supports a custom report builder so you're not limited to a fixed set of pre-built views.` },
      { question: `Can different teams see different dashboards?`, answer: `Yes, dashboard access is role-based so each team can see the metrics relevant to them.` },
      { question: `Can data be exported for external analysis?`, answer: `Yes, most views support exporting the underlying data for use in other tools.` },
    ],
  },

  commerce: {
    label: "Commerce & Transactions",
    overview: (name, description) =>
      `${name} handles the transactional side of the business — from listing what you sell to tracking what's been paid, shipped, or fulfilled. ${description} It's built to keep transaction data accurate and consistent as volume grows.`,
    problem: (name) =>
      `Without ${name}, transactional details end up split across invoicing tools, spreadsheets, and manual notes, making it easy to lose track of what's owed, in stock, or in transit.`,
    featurePool: [
      "Product or item catalog management",
      "Order and transaction tracking",
      "Automated invoice generation",
      "Payment status tracking",
      "Inventory or stock level tracking",
      "Customer purchase history",
      "Discount and pricing rules",
      "Reporting on sales and revenue",
      "Multi-currency support",
      "Return and refund handling",
    ],
    benefitPool: [
      "Keeps transaction records accurate and centralized",
      "Reduces manual errors in invoicing or stock tracking",
      "Gives clear visibility into revenue and outstanding payments",
      "Speeds up order and fulfillment processing",
      "Improves the customer experience with reliable status updates",
      "Scales with transaction volume without added manual work",
    ],
    useCasePool: [
      "Running an online storefront",
      "Tracking inventory across multiple locations",
      "Automating recurring or one-off invoicing",
      "Managing order fulfillment end to end",
      "Reporting on sales performance",
      "Handling returns and refunds consistently",
    ],
    integrationPool: [
      "payment gateways",
      "accounting and finance software",
      "shipping and logistics providers",
      "inventory and warehouse systems",
      "customer relationship management tools",
    ],
    faqPool: (name) => [
      { question: `Can ${name} handle our existing product catalog?`, answer: `Yes, your catalog can be imported and managed centrally, including pricing and stock levels.` },
      { question: `Does ${name} integrate with payment providers?`, answer: `${name} can integrate with common payment gateways — see the Integrations section for what's typically supported.` },
      { question: `Can we track inventory across multiple locations?`, answer: `Yes, stock levels can be tracked per location so you always know what's available where.` },
      { question: `Does it generate invoices automatically?`, answer: `Yes, invoices can be generated automatically based on orders or recurring billing rules.` },
    ],
  },

  "people-hr": {
    label: "People & HR",
    overview: (name, description) =>
      `${name} gives HR and people teams a structured system for managing employee-related processes instead of relying on spreadsheets and email threads. ${description} It's designed to keep sensitive employee data organized, accessible to the right people, and easy to report on.`,
    problem: (name) =>
      `Without ${name}, employee-related processes are often manual and inconsistent — tracked in spreadsheets, buried in email, or dependent on one person remembering the details.`,
    featurePool: [
      "Employee records and profile management",
      "Approval workflows for requests",
      "Document storage per employee",
      "Reporting and headcount analytics",
      "Role-based access to sensitive data",
      "Automated reminders and deadlines",
      "Self-service portal for employees",
      "Custom forms per process",
      "Historical record of changes",
      "Integration with payroll systems",
    ],
    benefitPool: [
      "Centralizes employee data in one secure place",
      "Reduces manual HR administrative work",
      "Gives employees self-service access to their own information",
      "Improves consistency across HR processes",
      "Makes reporting on headcount and trends straightforward",
      "Keeps sensitive data access properly restricted",
    ],
    useCasePool: [
      "Managing employee records and documentation",
      "Running structured hiring or onboarding processes",
      "Tracking training and certification completion",
      "Handling time-off and approval workflows",
      "Reporting on headcount and team trends",
      "Supporting employee self-service requests",
    ],
    integrationPool: [
      "payroll and benefits systems",
      "calendar and scheduling tools",
      "internal authentication (SSO)",
      "learning management systems",
      "recruitment and applicant tracking tools",
    ],
    faqPool: (name) => [
      { question: `How is sensitive employee data protected in ${name}?`, answer: `Access is role-based, so sensitive employee data is only visible to people with an appropriate reason to see it.` },
      { question: `Can employees access their own information?`, answer: `Yes, ${name} supports self-service access so employees can view and update their own relevant information.` },
      { question: `Can approval workflows be customized?`, answer: `Yes, approval steps can be configured to match your organization's actual process.` },
      { question: `Does ${name} integrate with payroll?`, answer: `${name} can integrate with existing payroll and benefits systems rather than duplicating that data.` },
    ],
  },

  productivity: {
    label: "Productivity & Collaboration",
    overview: (name, description) =>
      `${name} gives your team a shared, organized space to plan and track work together instead of relying on scattered documents and chat messages. ${description} It's designed to reduce coordination overhead so people spend less time managing the work and more time doing it.`,
    problem: (name) =>
      `Without ${name}, work gets tracked in a mix of documents, chat messages, and personal notes — making it hard to know what's actually in progress, who owns it, or what's blocking it.`,
    featurePool: [
      "Shared workspaces for teams or projects",
      "Task and status tracking",
      "Real-time collaborative editing",
      "Comments and threaded discussion",
      "File attachments and version history",
      "Deadline and reminder tracking",
      "Customizable views (list, board, calendar)",
      "Cross-team visibility controls",
      "Search across all shared content",
      "Notifications on updates",
    ],
    benefitPool: [
      "Reduces time spent coordinating over chat and email",
      "Gives everyone a shared, up-to-date view of the work",
      "Makes ownership and deadlines clear",
      "Cuts down on duplicated or lost work",
      "Speeds up collaboration across distributed teams",
      "Keeps a searchable history of decisions and discussion",
    ],
    useCasePool: [
      "Coordinating work across a distributed team",
      "Tracking projects from kickoff to completion",
      "Reducing reliance on chat for status updates",
      "Giving managers visibility into team workload",
      "Centralizing shared documents and files",
      "Running structured planning and review cycles",
    ],
    integrationPool: [
      "calendar and scheduling tools",
      "communication platforms like Slack or Teams",
      "file storage services",
      "authentication and SSO",
      "reporting and analytics tools",
    ],
    faqPool: (name) => [
      { question: `Can ${name} be organized around how our team already works?`, answer: `Yes, workspaces and views can be configured to match your existing process rather than forcing a fixed structure.` },
      { question: `Does ${name} support real-time collaboration?`, answer: `Yes, multiple people can work in the same space at the same time with updates reflected immediately.` },
      { question: `Can access be limited to specific teams or projects?`, answer: `Yes, visibility can be scoped so only relevant people see a given workspace.` },
      { question: `Is there a mobile-friendly way to use ${name}?`, answer: `Yes, the interface is responsive and usable across desktop and mobile devices.` },
    ],
  },

  "support-service": {
    label: "Support & Service",
    overview: (name, description) =>
      `${name} gives your support team a structured way to receive, track, and resolve requests instead of managing them through a shared inbox. ${description} It's built to keep every request accountable, from the moment it comes in to the moment it's resolved.`,
    problem: (name) =>
      `Without ${name}, support requests get lost in shared inboxes, response times are inconsistent, and there's no reliable way to see what's outstanding or who's responsible for it.`,
    featurePool: [
      "Ticket creation and tracking",
      "Priority and category assignment",
      "SLA and response-time tracking",
      "Internal notes separate from customer replies",
      "Automated routing to the right team",
      "Customer-facing status updates",
      "Reporting on resolution time and volume",
      "Knowledge base linking for common issues",
      "Multi-channel intake (email, form, chat)",
      "Satisfaction survey after resolution",
    ],
    benefitPool: [
      "Ensures no request gets lost in a shared inbox",
      "Improves consistency and speed of responses",
      "Gives clear ownership and accountability per request",
      "Surfaces recurring issues through reporting",
      "Improves customer satisfaction with faster resolution",
      "Reduces the manual overhead of tracking status by hand",
    ],
    useCasePool: [
      "Managing customer support requests at scale",
      "Tracking internal IT or facilities requests",
      "Ensuring SLA commitments are met",
      "Identifying recurring issues from support data",
      "Coordinating support across multiple team members",
      "Measuring customer satisfaction after resolution",
    ],
    integrationPool: [
      "email and communication platforms",
      "CRM and customer data tools",
      "knowledge base and documentation systems",
      "notification and alerting tools",
      "reporting and analytics dashboards",
    ],
    faqPool: (name) => [
      { question: `Can ${name} route requests to the right team automatically?`, answer: `Yes, requests can be automatically routed based on category, priority, or other rules you define.` },
      { question: `Can we track SLA commitments?`, answer: `Yes, ${name} can track response and resolution times against SLA targets you set.` },
      { question: `Do customers get status updates automatically?`, answer: `Yes, customers can be notified automatically as the status of their request changes.` },
      { question: `Can we see reporting on request volume and resolution time?`, answer: `Yes, built-in reporting surfaces volume, resolution time, and recurring issue trends.` },
    ],
  },

  "marketing-growth": {
    label: "Marketing & Growth",
    overview: (name, description) =>
      `${name} gives your marketing team a dedicated system for planning, running, and measuring growth activity instead of tracking it in disconnected spreadsheets. ${description} It's designed to connect activity directly to measurable outcomes.`,
    problem: (name) =>
      `Without ${name}, marketing activity and its results live in separate places — campaign details in one tool, performance data in another — making it hard to tell what's actually working.`,
    featurePool: [
      "Campaign planning and tracking",
      "Performance reporting and attribution",
      "Audience segmentation",
      "Automated follow-up sequences",
      "A/B testing support",
      "Budget and spend tracking",
      "Lead scoring and qualification",
      "Integration with ad platforms",
      "Content and asset scheduling",
      "Conversion tracking",
    ],
    benefitPool: [
      "Connects marketing activity directly to measurable results",
      "Reduces manual reporting across disconnected tools",
      "Improves targeting through better segmentation",
      "Speeds up campaign iteration with clearer performance data",
      "Gives leadership visibility into growth spend and return",
      "Makes it easier to identify what's actually driving results",
    ],
    useCasePool: [
      "Planning and tracking marketing campaigns",
      "Measuring return on marketing spend",
      "Qualifying and prioritizing incoming leads",
      "Running structured A/B tests on messaging",
      "Coordinating multi-channel campaigns",
      "Reporting growth metrics to leadership",
    ],
    integrationPool: [
      "advertising platforms",
      "CRM and lead management tools",
      "email marketing platforms",
      "analytics and attribution tools",
      "the public website's lead capture forms",
    ],
    faqPool: (name) => [
      { question: `Can ${name} measure ROI on specific campaigns?`, answer: `Yes, ${name} tracks performance and spend per campaign so you can see what's actually driving results.` },
      { question: `Does ${name} integrate with ad platforms?`, answer: `${name} can integrate with common advertising platforms — see the Integrations section for details.` },
      { question: `Can leads be automatically scored or qualified?`, answer: `Yes, lead scoring rules can be configured to prioritize the leads most likely to convert.` },
      { question: `Can we run A/B tests through ${name}?`, answer: `Yes, A/B testing is supported so you can compare messaging or creative and measure the result.` },
    ],
  },

  "platform-infra": {
    label: "Platform & Infrastructure",
    overview: (name, description) =>
      `${name} gives your team direct visibility into the health and behavior of your systems, so issues are caught and understood before they become outages. ${description} It's designed to reduce the time between something going wrong and someone knowing about it.`,
    problem: (name) =>
      `Without ${name}, problems are often discovered by customers before your own team notices — and once discovered, diagnosing the cause means digging through scattered logs with no central view.`,
    featurePool: [
      "Real-time status and health monitoring",
      "Automated alerting on anomalies",
      "Historical uptime and performance data",
      "Incident timeline and history",
      "Configurable thresholds per system",
      "Multi-environment visibility",
      "Public or internal status pages",
      "Root-cause investigation tools",
      "Integration with alerting channels",
      "Scheduled maintenance tracking",
    ],
    benefitPool: [
      "Catches issues before customers notice them",
      "Reduces time spent diagnosing problems manually",
      "Gives a clear historical record for post-incident review",
      "Improves confidence in system reliability",
      "Reduces the operational burden of manual monitoring",
      "Supports transparent communication during incidents",
    ],
    useCasePool: [
      "Monitoring system uptime and performance",
      "Alerting the right people when something breaks",
      "Investigating the root cause of incidents",
      "Communicating status transparently to users",
      "Tracking scheduled maintenance windows",
      "Reviewing historical reliability trends",
    ],
    integrationPool: [
      "existing infrastructure and cloud providers",
      "alerting tools like email or chat notifications",
      "incident management workflows",
      "logging and observability tools",
      "the admin dashboard's own reporting layer",
    ],
    faqPool: (name) => [
      { question: `How quickly does ${name} detect an issue?`, answer: `Monitoring runs continuously, so issues are typically detected within moments of occurring, not discovered after the fact.` },
      { question: `Can ${name} alert specific people automatically?`, answer: `Yes, alerting rules can route notifications to the right person or team based on the system affected.` },
      { question: `Is there a historical record of past incidents?`, answer: `Yes, ${name} keeps a timeline of past incidents for post-incident review and reporting.` },
      { question: `Can we have a public status page?`, answer: `Yes, ${name} can power a public-facing status page to communicate incidents transparently.` },
    ],
  },

  "community-portal": {
    label: "Community & Access",
    overview: (name, description) =>
      `${name} gives users a dedicated, organized space to interact with your platform and each other. ${description} It's built to make that experience feel structured and trustworthy rather than ad hoc.`,
    problem: (name) =>
      `Without ${name}, user interaction and access are handled inconsistently — informal processes, no clear structure, and no good way to manage the experience as usage grows.`,
    featurePool: [
      "User registration and profile management",
      "Role-based access and permissions",
      "Search and discovery across content or members",
      "Moderation tools for user-generated content",
      "Activity history per user",
      "Notification preferences",
      "Customizable profile fields",
      "Reporting on engagement and growth",
      "Integration with authentication providers",
      "Directory or listing views",
    ],
    benefitPool: [
      "Gives users a structured, trustworthy experience",
      "Reduces manual moderation and administrative overhead",
      "Makes it easy to manage access as the user base grows",
      "Improves discoverability of relevant content or people",
      "Provides clear reporting on engagement and growth",
      "Keeps user data organized and consistently structured",
    ],
    useCasePool: [
      "Running a structured user or member community",
      "Managing onboarding and registration at scale",
      "Providing a searchable directory of users or content",
      "Moderating user-generated content",
      "Tracking engagement and growth over time",
      "Centralizing access management for a growing platform",
    ],
    integrationPool: [
      "authentication and identity providers",
      "notification systems",
      "existing user or customer databases",
      "content moderation tools",
      "analytics and engagement reporting",
    ],
    faqPool: (name) => [
      { question: `Can ${name} scale as our user base grows?`, answer: `Yes, ${name} is built to handle growth in users without requiring a redesign of the underlying structure.` },
      { question: `Does ${name} support moderation?`, answer: `Yes, moderation tools are included so user-generated content can be reviewed and managed.` },
      { question: `Can we control what information is public vs. private?`, answer: `Yes, visibility and access are configurable per field or section.` },
      { question: `Does ${name} integrate with our existing login system?`, answer: `${name} can integrate with existing authentication providers rather than requiring a separate login.` },
    ],
  },
};

export interface GeneratedSolutionContent {
  tagline: string;
  overview: string;
  problem: string;
  features: string[];
  benefits: string[];
  useCases: string[];
  workflow: { title: string; description: string }[];
  integrations: string[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
}

export function generateSolutionContent(seed: SolutionSeed): GeneratedSolutionContent {
  // Hand-crafted, solution-specific content always wins when it exists —
  // see solutionContentData.ts. Only solutions without an entry there fall
  // back to the category-pool generator below.
  const handCrafted = allSolutionContentData[seed.slug];
  if (handCrafted) return handCrafted;

  const def = categoryDefinitions[seed.category];
  const key = seed.slug;

  return {
    tagline: `${def.label} for growing businesses.`,
    overview: def.overview(seed.name, seed.description),
    problem: def.problem(seed.name),
    features: pickRotating(def.featurePool, 8, key),
    benefits: pickRotating(def.benefitPool, 6, `${key}-b`),
    useCases: pickRotating(def.useCasePool, 5, `${key}-u`),
    workflow: workflowSteps,
    integrations: pickRotating(def.integrationPool, 4, `${key}-i`),
    faqs: def.faqPool(seed.name),
    seoTitle: `${seed.name} Solutions | Zeroboth Solutions`,
    seoDescription: `Custom ${seed.name} solutions from Zeroboth Solutions. ${seed.description}`,
  };
}
