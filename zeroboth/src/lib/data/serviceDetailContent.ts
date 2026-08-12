/**
 * Rich, service-specific detail content for each /services/[slug] page.
 *
 * Stored as a frontend data file (no Prisma schema changes). The slug is
 * used as the key to look up content that supplements the DB-stored
 * `overview`, `heroTitle`, `heroDescription`, etc.
 *
 * Every service has UNIQUE content — "Business Website Development" does NOT
 * share features/benefits with "AI Consulting" or "Security Assessment".
 */

export interface ServiceFeatureItem {
  title: string;
  description: string;
}

export interface ServiceBenefitItem {
  title: string;
  description: string;
}

export interface ServiceUseCaseItem {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQItem {
  question: string;
  answer: string;
}

export interface ServiceDetailData {
  /** 2–3 paragraph overview text */
  overviewParagraphs: string[];
  /** 6–8 capabilities / features */
  features: ServiceFeatureItem[];
  /** 5–6 business benefits */
  benefits: ServiceBenefitItem[];
  /** 3–5 real-world use cases */
  useCases: ServiceUseCaseItem[];
  /** Our standard 6-step process (customized descriptions per service) */
  process: ServiceProcessStep[];
  /** Only technologies relevant to this service */
  technologies: string[];
  /** What the client receives */
  deliverables: string[];
  /** 3–5 service-specific FAQs */
  faqs: ServiceFAQItem[];
  /** Strong CTA headline */
  ctaHeadline: string;
  /** CTA description */
  ctaDescription: string;
}

// ────────────────────────────────────────────────────────────────────────────

const serviceDetailMap: Record<string, ServiceDetailData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // WEB — Business Website Development
  // ═══════════════════════════════════════════════════════════════════════════
  "business-website-development": {
    overviewParagraphs: [
      "Your website is your most important digital asset. It's where prospects form their first impression, where customers validate credibility, and where conversions actually happen. A poorly built website doesn't just look bad — it actively costs you business through slow load times, confusing navigation, and missed SEO opportunities.",
      "Zeroboth builds marketing and corporate websites purpose-built for performance and conversion. We don't use bloated templates or drag-and-drop page builders. Every site is architected from the ground up with clean code, responsive design, and performance-first engineering — so your pages load fast, rank well, and turn visitors into leads.",
      "Whether you're launching a brand-new business or replacing an outdated site, our process starts with understanding your market positioning, target audience, and commercial objectives before any design work begins.",
    ],
    features: [
      { title: "Custom UI/UX Design", description: "Bespoke layouts designed around your brand identity, audience expectations, and conversion goals — no generic templates." },
      { title: "Responsive & Mobile-First", description: "Every page adapts flawlessly from desktop monitors down to mobile screens, ensuring a consistent experience across all devices." },
      { title: "SEO-Ready Architecture", description: "Clean semantic HTML, optimized meta tags, structured data, sitemap generation, and fast Core Web Vitals built in from day one." },
      { title: "CMS Integration", description: "Headless CMS or traditional WordPress backend so your team can update content, blog posts, and landing pages without developer involvement." },
      { title: "Analytics & Tracking", description: "Google Analytics 4, conversion tracking pixels, heatmaps, and event tracking configured during launch — not as an afterthought." },
      { title: "Performance Optimization", description: "Image compression, lazy loading, code splitting, CDN delivery, and caching strategies that keep page load under 2 seconds." },
      { title: "Contact & Lead Forms", description: "Custom forms with validation, spam protection, CRM integration, and automated email confirmations." },
      { title: "SSL & Security Hardening", description: "HTTPS enforcement, security headers, XSS/CSRF protection, and regular dependency updates." },
    ],
    benefits: [
      { title: "Higher Conversion Rates", description: "Strategically designed landing pages and CTAs that guide visitors toward inquiries, sign-ups, or purchases." },
      { title: "Better Search Rankings", description: "SEO-optimized architecture means your site appears where your customers are already searching." },
      { title: "Faster Page Loads", description: "Sub-2-second load times reduce bounce rates and improve user engagement across all devices." },
      { title: "Lower Maintenance Costs", description: "Clean, well-documented code means fewer bugs, easier updates, and reduced long-term developer dependency." },
      { title: "Scalable Foundation", description: "Architecture designed to grow with your business — add new pages, features, or integrations without rebuilding." },
      { title: "Professional Credibility", description: "A polished, modern website establishes trust and positions your brand as a serious market player." },
    ],
    useCases: [
      { title: "Startup Launch", description: "A new B2B SaaS company needs a professional marketing website to establish credibility, explain their product, and capture early leads before their product launch." },
      { title: "Corporate Rebrand", description: "An established company is refreshing their brand identity and needs their website redesigned to reflect the new positioning, tone, and visual language." },
      { title: "Lead Generation Site", description: "A professional services firm needs a website optimized for local SEO and lead capture, with service pages, case studies, and consultation booking." },
      { title: "Multi-Location Business", description: "A business with multiple physical locations needs individual location pages, store locators, and location-specific content for local search visibility." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "We study your brand, competitors, target audience, and business goals to define the site's strategic direction and content hierarchy." },
      { step: "02", title: "Planning", description: "Sitemap, wireframes, content requirements, and technical specifications are documented and reviewed before any design work begins." },
      { step: "03", title: "Design", description: "High-fidelity mockups in Figma covering every page, responsive breakpoint, and interactive state — reviewed and approved before development." },
      { step: "04", title: "Development", description: "Frontend built with modern frameworks (Next.js/React), CMS integration, form setup, analytics configuration, and SEO implementation." },
      { step: "05", title: "Testing", description: "Cross-browser testing, mobile responsiveness checks, performance audits, accessibility review, and content QA across all pages." },
      { step: "06", title: "Launch & Support", description: "DNS migration, SSL setup, search console submission, 301 redirects, launch monitoring, and ongoing support and maintenance." },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WordPress", "Contentful", "Sanity", "Vercel", "Cloudflare", "Google Analytics 4"],
    deliverables: [
      "Fully responsive, production-ready website",
      "CMS access with content management documentation",
      "SEO audit report and optimization checklist",
      "Google Analytics & Search Console setup",
      "Performance benchmark report (Core Web Vitals)",
      "Source code repository access",
      "30-day post-launch support and bug fixes",
    ],
    faqs: [
      { question: "How long does it take to build a business website?", answer: "Most business websites take 4–8 weeks from kickoff to launch, depending on the number of pages, custom features, and content readiness. A simple 5-page site can launch in 3–4 weeks; a larger site with CMS, blog, and integrations typically takes 6–8 weeks." },
      { question: "Do you work with WordPress or custom code?", answer: "Both. We build custom-coded sites with Next.js/React for maximum performance, and also deliver WordPress sites when clients need a familiar CMS. We'll recommend the best approach based on your team's needs and technical comfort." },
      { question: "Can I update the website content myself?", answer: "Absolutely. Every site we deliver includes a content management system (CMS) so your team can update text, images, blog posts, and pages without touching code. We provide training documentation and a walkthrough session." },
      { question: "What about hosting and ongoing maintenance?", answer: "We handle deployment to fast, reliable hosting (Vercel, AWS, or your preferred provider). We also offer monthly maintenance plans covering updates, security patches, backups, and minor content changes." },
      { question: "Will my website be optimized for search engines?", answer: "Yes — SEO is built into our development process, not bolted on afterward. This includes semantic HTML, meta tags, structured data, XML sitemaps, image optimization, and Core Web Vitals performance tuning." },
    ],
    ctaHeadline: "Ready to build a website that actually drives results?",
    ctaDescription: "Tell us about your business and goals. We'll scope the project and get back to you with a clear plan and timeline.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // WEB — E-commerce Development
  // ═══════════════════════════════════════════════════════════════════════════
  "ecommerce-development": {
    overviewParagraphs: [
      "An online store is more than a product catalog with a checkout button. It's a revenue engine that needs to handle inventory management, payment processing, tax calculation, shipping logistics, and customer accounts — all while delivering a fast, intuitive shopping experience that converts browsers into buyers.",
      "Zeroboth builds e-commerce platforms that are engineered for scale and optimized for conversion. Whether you're launching a direct-to-consumer brand or digitizing an existing retail operation, we architect every layer — from database to checkout — to handle growing catalogs, traffic spikes, and multi-channel selling.",
      "We work with modern headless commerce architectures and established platforms like Shopify and WooCommerce, recommending the right stack based on your catalog size, customization needs, and growth trajectory.",
    ],
    features: [
      { title: "Custom Storefront Design", description: "Conversion-optimized product pages, category layouts, and checkout flows designed around your brand and customer behavior." },
      { title: "Payment Gateway Integration", description: "Stripe, Razorpay, PayPal, and UPI payment processing with PCI-compliant handling and multi-currency support." },
      { title: "Inventory & Order Management", description: "Real-time stock tracking, automated low-stock alerts, order processing workflows, and warehouse integration." },
      { title: "Product Catalog System", description: "Flexible product variants, attributes, filters, search, and bulk import/export for catalogs of any size." },
      { title: "Cart & Checkout Optimization", description: "Guest checkout, saved carts, abandoned cart recovery, coupon codes, and one-click reordering." },
      { title: "Shipping & Tax Configuration", description: "Multi-carrier shipping calculation, flat/zone-based rates, GST/tax computation, and invoice generation." },
      { title: "Customer Accounts & Loyalty", description: "User registration, order history, wishlists, product reviews, and points-based loyalty programs." },
      { title: "Analytics & Reporting", description: "Sales dashboards, conversion funnels, product performance reports, and customer behavior analytics." },
    ],
    benefits: [
      { title: "Increased Revenue", description: "Optimized checkout flows, upselling, and cross-selling features that measurably improve average order value." },
      { title: "Reduced Cart Abandonment", description: "Streamlined checkout, guest checkout options, and automated recovery emails that recapture lost sales." },
      { title: "Scalable Infrastructure", description: "Architecture that handles Black Friday traffic spikes and growing catalog sizes without performance degradation." },
      { title: "Multi-Channel Selling", description: "Sell through your website, mobile app, marketplaces, and social media from a single unified backend." },
      { title: "Automated Operations", description: "Automated order processing, inventory updates, and customer notifications that reduce manual overhead." },
    ],
    useCases: [
      { title: "D2C Brand Launch", description: "A direct-to-consumer brand needs a custom storefront with subscription options, referral programs, and influencer tracking." },
      { title: "Retail Digitization", description: "A brick-and-mortar retailer wants to sell online with real-time inventory sync between their physical store and e-commerce platform." },
      { title: "B2B Wholesale Portal", description: "A manufacturer needs a wholesale ordering portal with tiered pricing, bulk discounts, and customer-specific catalogs." },
      { title: "Marketplace Platform", description: "An entrepreneur wants to build a multi-vendor marketplace where independent sellers can list and manage their products." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "We analyze your product catalog, target market, competitors, and revenue goals to define the e-commerce strategy." },
      { step: "02", title: "Planning", description: "Technical architecture, payment flow design, shipping configuration, and integration mapping are documented in detail." },
      { step: "03", title: "Design", description: "Storefront mockups, product page layouts, cart/checkout flows, and mobile shopping experience — all reviewed before development." },
      { step: "04", title: "Development", description: "Frontend build, backend API, payment integration, inventory system, admin dashboard, and third-party service connections." },
      { step: "05", title: "Testing", description: "End-to-end transaction testing, payment gateway validation, load testing, security audit, and cross-device checkout verification." },
      { step: "06", title: "Launch & Support", description: "Soft launch, monitoring, performance tuning, staff training, and ongoing support for updates and feature additions." },
    ],
    technologies: ["Next.js", "React", "Shopify", "WooCommerce", "Stripe", "Razorpay", "PostgreSQL", "Redis", "Algolia", "Vercel"],
    deliverables: [
      "Production-ready e-commerce storefront",
      "Admin dashboard for products, orders, and customers",
      "Payment gateway integration and testing",
      "Shipping and tax configuration",
      "Product import/migration from existing systems",
      "Staff training documentation",
      "60-day post-launch support",
    ],
    faqs: [
      { question: "Should I use Shopify or a custom-built store?", answer: "It depends on your needs. Shopify is great for fast launches with standard features. Custom builds (headless commerce) are better for unique checkout flows, complex pricing, or when you need full control. We'll recommend based on your specific requirements." },
      { question: "Can you migrate my existing store?", answer: "Yes. We handle data migration from any platform — products, customers, order history, and SEO redirects. We ensure zero downtime during the transition and preserve your search rankings." },
      { question: "How do you handle payment security?", answer: "We never store credit card data on your servers. All payments are processed through PCI-compliant gateways (Stripe, Razorpay). We implement HTTPS, secure headers, and follow OWASP security practices throughout." },
      { question: "Can the store handle high traffic during sales events?", answer: "Absolutely. We build on scalable infrastructure with CDN caching, database optimization, and auto-scaling configurations. We also offer load testing before major sales events." },
    ],
    ctaHeadline: "Ready to launch a store that actually sells?",
    ctaDescription: "Share your product catalog and business goals. We'll design an e-commerce solution built for conversion and growth.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SOFTWARE — Custom Software Development
  // ═══════════════════════════════════════════════════════════════════════════
  "custom-software-development": {
    overviewParagraphs: [
      "Off-the-shelf software forces you to adapt your workflows to someone else's product. Custom software does the opposite — it's built around how your business actually operates, automating the specific processes that matter to you and eliminating the workarounds your team has learned to live with.",
      "Zeroboth builds purpose-built software systems for businesses that have outgrown spreadsheets, manual processes, or generic SaaS tools. From internal dashboards and workflow engines to customer-facing platforms and data pipelines, we architect solutions that fit your operations precisely.",
      "Our approach is pragmatic: we start with the highest-impact workflows, deliver working software in short iterations, and expand scope based on real usage data — not assumptions. You see progress every two weeks, not after six months of silence.",
    ],
    features: [
      { title: "Requirements Engineering", description: "Structured discovery sessions to map your workflows, pain points, and success criteria before writing a single line of code." },
      { title: "Architecture Design", description: "Scalable system architecture with clear separation of concerns, API-first design, and documented technical decisions." },
      { title: "Full-Stack Development", description: "Frontend interfaces, backend APIs, database design, and infrastructure — all built by one team with end-to-end ownership." },
      { title: "Third-Party Integrations", description: "API integrations with your existing tools — CRM, ERP, accounting software, payment gateways, email services, and more." },
      { title: "Role-Based Access Control", description: "Granular permission systems that control who sees what, who can edit what, and who can approve what." },
      { title: "Automated Workflows", description: "Business logic automation — approval chains, notification triggers, scheduled tasks, and conditional routing." },
      { title: "Reporting & Dashboards", description: "Real-time dashboards and exportable reports tailored to your KPIs, not generic analytics." },
      { title: "Data Migration", description: "Structured migration of existing data from spreadsheets, legacy systems, or other software into your new platform." },
    ],
    benefits: [
      { title: "Exact Workflow Fit", description: "Software that matches how your team actually works — no forced compromises or workarounds." },
      { title: "Competitive Advantage", description: "Custom tooling that your competitors can't buy off the shelf, giving you operational leverage." },
      { title: "Reduced Manual Work", description: "Automated processes replace repetitive tasks, freeing your team to focus on higher-value work." },
      { title: "Full Ownership", description: "You own the code, the data, and the infrastructure. No vendor lock-in, no per-seat pricing surprises." },
      { title: "Iterative Delivery", description: "Working software delivered every 2 weeks — not a big-bang launch after months of development." },
      { title: "Long-Term Maintainability", description: "Clean, documented code with automated tests, making future changes and team onboarding straightforward." },
    ],
    useCases: [
      { title: "Operations Dashboard", description: "A logistics company needs a centralized dashboard to track shipments, driver assignments, and delivery confirmations in real time." },
      { title: "Client Portal", description: "A consulting firm wants a branded portal where clients can view project progress, approve deliverables, and access reports." },
      { title: "Internal Workflow Tool", description: "A manufacturing company needs a tool to manage purchase orders, vendor approvals, and quality inspections with role-based workflows." },
      { title: "Data Processing Pipeline", description: "A financial services company needs automated data ingestion, validation, transformation, and reporting from multiple source systems." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Deep-dive into your business operations, pain points, existing tools, and success metrics through structured workshops." },
      { step: "02", title: "Planning", description: "Technical architecture, database design, API contracts, sprint plan, and milestone timeline — all documented and reviewed." },
      { step: "03", title: "Design", description: "UI/UX design for all user-facing screens, workflow diagrams, and user story mapping." },
      { step: "04", title: "Development", description: "Agile sprints with biweekly demos. Each sprint delivers working, tested features you can interact with." },
      { step: "05", title: "Testing", description: "Unit tests, integration tests, user acceptance testing (UAT), security review, and performance benchmarking." },
      { step: "06", title: "Launch & Support", description: "Production deployment, data migration, user training, documentation, and ongoing maintenance and feature development." },
    ],
    technologies: ["Node.js", "TypeScript", "React", "Next.js", "PostgreSQL", "Redis", "Docker", "AWS", "GraphQL", "Prisma"],
    deliverables: [
      "Production-deployed custom software application",
      "Technical architecture documentation",
      "API documentation",
      "Admin and user training sessions",
      "Source code repository with CI/CD pipeline",
      "Automated test suite",
      "90-day post-launch support and bug fixes",
    ],
    faqs: [
      { question: "How much does custom software cost?", answer: "Costs vary significantly based on complexity. A focused internal tool might start at $15K–$30K; a full customer-facing platform can range from $50K–$150K+. We provide detailed estimates after discovery, broken down by feature and phase." },
      { question: "How long does development take?", answer: "A minimum viable product (MVP) typically takes 8–12 weeks. Full-featured platforms take 4–6 months. We deliver working software every 2 weeks, so you see progress throughout — not just at the end." },
      { question: "Can you work with our existing systems?", answer: "Yes. We regularly integrate with existing databases, APIs, CRMs (Salesforce, HubSpot), ERPs (SAP, Oracle), accounting tools (QuickBooks, Tally), and other enterprise systems." },
      { question: "What happens after launch?", answer: "We offer ongoing maintenance plans covering bug fixes, security updates, performance monitoring, and new feature development. Most clients continue working with us long-term as their software evolves." },
      { question: "Who owns the source code?", answer: "You do. 100%. The code, data, and infrastructure belong to your company. We provide full repository access, documentation, and knowledge transfer." },
    ],
    ctaHeadline: "Ready to build software that fits your business?",
    ctaDescription: "Tell us about the workflows you want to automate and the problems you're solving. We'll scope the project and outline a pragmatic path forward.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SOFTWARE — CRM Development
  // ═══════════════════════════════════════════════════════════════════════════
  "crm-development": {
    overviewParagraphs: [
      "Generic CRMs are built for everyone, which means they're optimized for no one. Your sales process, customer lifecycle, and reporting needs are unique to your business — and your CRM should reflect that, not force your team into someone else's workflow.",
      "Zeroboth builds custom CRM systems designed around how your team actually sells, supports, and retains customers. Instead of paying for 200 features you'll never use, you get exactly the pipeline stages, data fields, automations, and reports that match your real operations.",
      "We integrate your CRM with the tools your team already uses — email, calendar, invoicing, marketing automation — so everything flows in one direction: toward closing deals and retaining customers.",
    ],
    features: [
      { title: "Custom Sales Pipeline", description: "Pipeline stages, deal fields, and probability scoring designed around your actual sales process — not a generic template." },
      { title: "Contact & Company Management", description: "Unified customer profiles with interaction history, notes, documents, and custom fields relevant to your business." },
      { title: "Task & Activity Tracking", description: "Automated follow-up reminders, call logging, email tracking, and activity timelines for every contact." },
      { title: "Email Integration", description: "Two-way email sync with Gmail/Outlook, email templates, sequence automation, and open/click tracking." },
      { title: "Reporting & Forecasting", description: "Custom dashboards showing pipeline value, conversion rates, team performance, and revenue forecasts." },
      { title: "Lead Scoring & Routing", description: "Automatic lead scoring based on behavior and profile data, with rules-based assignment to the right team members." },
    ],
    benefits: [
      { title: "Higher Close Rates", description: "A CRM built for your sales process keeps deals moving and ensures no opportunity falls through the cracks." },
      { title: "Complete Customer View", description: "Every interaction, email, call, and document in one place — your team never asks 'what happened with this account?'" },
      { title: "No Per-Seat Surprises", description: "Fixed cost ownership instead of escalating monthly fees as your team grows. No feature gates or enterprise upsells." },
      { title: "Process Enforcement", description: "Required fields, approval steps, and automated workflows ensure your team follows the sales process consistently." },
      { title: "Data Ownership", description: "Your customer data stays on your infrastructure. No vendor lock-in, no export limitations, no data hostage situations." },
    ],
    useCases: [
      { title: "B2B Sales Team", description: "A growing B2B company needs a CRM that tracks complex, multi-stakeholder deals with long sales cycles and custom approval workflows." },
      { title: "Real Estate Agency", description: "A real estate firm needs property-linked CRM tracking buyer preferences, viewing history, and agent assignments." },
      { title: "Professional Services", description: "A consulting firm needs CRM that connects client relationships to project delivery, invoicing, and satisfaction tracking." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "We map your sales process, customer lifecycle, team structure, and reporting needs through structured interviews." },
      { step: "02", title: "Planning", description: "Data model design, pipeline configuration, integration mapping, and user role definitions." },
      { step: "03", title: "Design", description: "CRM interface mockups — pipeline views, contact profiles, dashboards, and mobile layouts." },
      { step: "04", title: "Development", description: "Core CRM build, email integration, automation rules, reporting engine, and API connections." },
      { step: "05", title: "Testing", description: "Sales workflow testing, data import validation, integration verification, and team UAT sessions." },
      { step: "06", title: "Launch & Support", description: "Data migration from existing CRM, team training, onboarding support, and ongoing feature additions." },
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Redis", "TypeScript", "Next.js", "SendGrid", "Google APIs", "Prisma"],
    deliverables: [
      "Custom CRM application (web-based)",
      "Admin panel for configuration",
      "Data migration from existing CRM/spreadsheets",
      "Email integration setup",
      "Team training and onboarding",
      "API documentation for future integrations",
      "60-day post-launch support",
    ],
    faqs: [
      { question: "Why not just use Salesforce or HubSpot?", answer: "If your needs are standard, those tools work fine. Custom CRM is for teams whose sales process, data requirements, or integration needs don't fit generic platforms — and who want to stop paying escalating per-seat fees." },
      { question: "Can you migrate data from our current CRM?", answer: "Yes. We handle full data migration including contacts, companies, deals, activities, notes, and historical records. We map fields, clean data, and validate everything before switching over." },
      { question: "How does email integration work?", answer: "We integrate directly with Gmail and Outlook via their APIs. Emails sent and received are automatically logged against the relevant contact/deal. Templates and sequences are built into the CRM interface." },
    ],
    ctaHeadline: "Ready for a CRM that matches your sales process?",
    ctaDescription: "Tell us how your team sells and what's broken in your current setup. We'll design a CRM that fits.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SOFTWARE — ERP Development
  // ═══════════════════════════════════════════════════════════════════════════
  "erp-development": {
    overviewParagraphs: [
      "Enterprise resource planning shouldn't require enterprise-level budgets or 18-month implementation timelines. Most businesses need connected systems for operations, inventory, finance, and HR — but the off-the-shelf ERP market is either too expensive (SAP, Oracle) or too limited (basic accounting tools).",
      "Zeroboth builds modular ERP systems sized for mid-market businesses. Instead of buying a monolithic platform and spending months configuring it, we build exactly the modules you need — inventory, procurement, finance, HR, manufacturing — and connect them into a unified system.",
      "Our ERPs are designed to integrate with your existing tools (accounting software, bank feeds, payroll) rather than replace everything at once, reducing risk and accelerating adoption.",
    ],
    features: [
      { title: "Modular Architecture", description: "Pick the modules you need — inventory, procurement, finance, HR, manufacturing — and add more as your business grows." },
      { title: "Inventory Management", description: "Real-time stock levels, warehouse management, barcode scanning, reorder points, and multi-location tracking." },
      { title: "Procurement & Vendors", description: "Purchase order workflows, vendor management, approval chains, and automated reordering." },
      { title: "Financial Management", description: "General ledger, accounts payable/receivable, bank reconciliation, budgeting, and financial reporting." },
      { title: "HR & Payroll Integration", description: "Employee records, attendance tracking, leave management, and payroll system integration." },
      { title: "Manufacturing & BOM", description: "Bill of materials, production planning, work orders, and quality control tracking." },
      { title: "Reporting & Analytics", description: "Cross-module dashboards, custom reports, data export, and scheduled report delivery." },
    ],
    benefits: [
      { title: "Unified Operations", description: "One system connecting inventory, finance, procurement, and HR — no more data silos or manual reconciliation." },
      { title: "Right-Sized Investment", description: "Pay for exactly what you need. No 500-user minimums, no modules you'll never touch, no implementation consultant armies." },
      { title: "Faster Implementation", description: "Weeks, not months. Modular delivery means you can go live with core modules first and expand over time." },
      { title: "Existing Tool Integration", description: "Connect to Tally, QuickBooks, bank APIs, payroll systems, and other tools you already rely on." },
      { title: "Operational Visibility", description: "Real-time dashboards showing inventory levels, cash flow, pending orders, and team capacity in one place." },
    ],
    useCases: [
      { title: "Manufacturing SME", description: "A manufacturer with 50–200 employees needs connected inventory, BOM, production planning, and financial reporting without SAP's price tag." },
      { title: "Distribution Company", description: "A distributor managing multiple warehouses needs real-time inventory, purchase order automation, and delivery tracking." },
      { title: "Service Business", description: "A services company needs project-based resource planning, time tracking, invoicing, and profitability reporting." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Business process mapping across departments — understanding current workflows, pain points, and integration requirements." },
      { step: "02", title: "Planning", description: "Module selection, data model design, migration planning, and phased rollout strategy." },
      { step: "03", title: "Design", description: "Interface design for each module — forms, dashboards, approval flows, and reporting views." },
      { step: "04", title: "Development", description: "Module-by-module development with integration testing between modules at each milestone." },
      { step: "05", title: "Testing", description: "End-to-end workflow testing, data migration dry runs, user acceptance testing, and load testing." },
      { step: "06", title: "Launch & Support", description: "Phased rollout by department, parallel running period, training, and long-term support." },
    ],
    technologies: ["Node.js", "React", "PostgreSQL", "TypeScript", "Docker", "Redis", "RabbitMQ", "AWS", "Prisma"],
    deliverables: [
      "Modular ERP system with selected modules",
      "Admin configuration panel",
      "Data migration from existing systems",
      "Integration with accounting/payroll tools",
      "Department-level training sessions",
      "System administration documentation",
      "90-day post-launch support",
    ],
    faqs: [
      { question: "How is this different from buying SAP or Odoo?", answer: "SAP requires massive budgets and long timelines. Odoo is flexible but often needs heavy customization. Our approach builds exactly what you need from scratch — faster, cheaper, and perfectly fitted to your processes." },
      { question: "Can we start with just one module?", answer: "Absolutely. Most clients start with inventory + finance or procurement + finance, then add HR, manufacturing, or other modules as the system proves its value." },
      { question: "How long does ERP implementation take?", answer: "A core 2-module ERP can be deployed in 8–12 weeks. A full multi-module system typically takes 4–6 months with phased rollouts. This is significantly faster than traditional ERP implementations." },
    ],
    ctaHeadline: "Ready to connect your operations?",
    ctaDescription: "Tell us which departments and processes need unification. We'll design a modular ERP that fits your business without the enterprise complexity.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MOBILE — Flutter App Development
  // ═══════════════════════════════════════════════════════════════════════════
  "flutter-app-development": {
    overviewParagraphs: [
      "Building separate native apps for iOS and Android doubles your development cost, timeline, and maintenance burden. Flutter eliminates this trade-off by delivering truly native performance from a single Dart codebase — with pixel-perfect UI on both platforms.",
      "Zeroboth builds production-grade Flutter applications for startups and enterprises. We don't just write Flutter code — we architect scalable app foundations with proper state management, offline support, push notifications, and backend integration that work reliably at scale.",
      "Whether you're building a customer-facing app, an internal operations tool, or an IoT companion app, our Flutter team delivers native-quality experiences without the cost and complexity of maintaining two separate codebases.",
    ],
    features: [
      { title: "Cross-Platform from Day One", description: "Single codebase that compiles to native ARM code for iOS and Android — no web-view wrappers or performance compromises." },
      { title: "Custom UI Components", description: "Pixel-perfect custom widgets matching your brand design system, with smooth animations and gesture handling." },
      { title: "State Management", description: "Production-grade state architecture using Riverpod, Bloc, or Provider — chosen based on app complexity and team preferences." },
      { title: "Offline-First Architecture", description: "Local data persistence, background sync, and conflict resolution for apps that need to work without connectivity." },
      { title: "Push Notifications", description: "Firebase Cloud Messaging integration with deep linking, notification channels, and user preference management." },
      { title: "Backend Integration", description: "REST and GraphQL API integration, authentication flows, real-time data sync, and file upload/download handling." },
      { title: "App Store Deployment", description: "Complete App Store and Play Store submission — screenshots, metadata, compliance review, and release management." },
    ],
    benefits: [
      { title: "50% Lower Development Cost", description: "One codebase instead of two means significantly lower development and ongoing maintenance costs." },
      { title: "Faster Time to Market", description: "Ship to both platforms simultaneously instead of building iOS first and Android later (or vice versa)." },
      { title: "Native Performance", description: "Flutter compiles to native ARM code — no JavaScript bridge, no performance overhead, no compromises." },
      { title: "Consistent Brand Experience", description: "Identical UI and behavior across iOS and Android, ensuring every user gets the same quality experience." },
      { title: "Easier Maintenance", description: "Bug fixes, feature updates, and design changes are made once and deployed to both platforms simultaneously." },
    ],
    useCases: [
      { title: "Customer-Facing App", description: "A retail brand needs a shopping app with product browsing, wishlists, order tracking, and loyalty rewards — live on both platforms." },
      { title: "Field Service Tool", description: "A services company needs a mobile app for field technicians to view assignments, capture photos, collect signatures, and sync data offline." },
      { title: "Health & Fitness App", description: "A health startup needs an app with activity tracking, meal logging, progress charts, and integration with wearable devices." },
      { title: "Internal Operations App", description: "A logistics company needs a mobile app for drivers to manage deliveries, scan barcodes, and update statuses in real time." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "App concept validation, feature prioritization, platform requirements, and target audience analysis." },
      { step: "02", title: "Planning", description: "Technical architecture, state management strategy, API design, offline sync approach, and sprint roadmap." },
      { step: "03", title: "Design", description: "Mobile UI/UX design for iOS and Android, including platform-specific patterns, dark mode, and accessibility." },
      { step: "04", title: "Development", description: "Feature-by-feature Flutter development with backend API integration, testing, and biweekly demo builds." },
      { step: "05", title: "Testing", description: "Device testing matrix, performance profiling, accessibility audit, and beta testing via TestFlight/Play Console." },
      { step: "06", title: "Launch & Support", description: "App Store and Play Store submission, launch monitoring, crash reporting setup, and ongoing updates." },
    ],
    technologies: ["Flutter", "Dart", "Firebase", "REST APIs", "GraphQL", "SQLite", "Hive", "Riverpod", "GitHub Actions"],
    deliverables: [
      "Production Flutter app for iOS and Android",
      "App Store and Play Store listings",
      "Backend API (if applicable)",
      "Push notification infrastructure",
      "Source code repository",
      "CI/CD pipeline for automated builds",
      "60-day post-launch support",
    ],
    faqs: [
      { question: "Is Flutter production-ready?", answer: "Yes. Flutter is used in production by Google, BMW, Alibaba, and thousands of other companies. It's mature, well-documented, and actively maintained by Google's engineering team." },
      { question: "Can Flutter apps access native device features?", answer: "Absolutely. Flutter supports camera, GPS, biometrics, Bluetooth, NFC, file system, and all other native APIs through platform channels and a rich plugin ecosystem." },
      { question: "How do updates work after launch?", answer: "Updates are submitted through App Store and Play Store review processes. We also implement over-the-air content updates where possible to minimize review wait times for non-code changes." },
      { question: "Should we use Flutter or React Native?", answer: "Both are viable. Flutter generally offers better performance and more consistent UI across platforms. React Native has a larger ecosystem and may be preferable if your team already knows JavaScript. We'll recommend based on your specific needs." },
    ],
    ctaHeadline: "Ready to build a mobile app for both platforms?",
    ctaDescription: "Tell us your app concept and target users. We'll scope the Flutter project and outline a path from design to App Store.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // AI — AI Consulting
  // ═══════════════════════════════════════════════════════════════════════════
  "ai-consulting": {
    overviewParagraphs: [
      "Most AI conversations are driven by hype, not substance. Companies are told they 'need AI' without anyone explaining where it will actually reduce cost, improve speed, or create new capabilities. The result is wasted budgets on proof-of-concepts that never reach production.",
      "Zeroboth's AI consulting starts with your business problems, not with the technology. We identify specific workflows where machine learning, natural language processing, computer vision, or generative AI can deliver measurable ROI — and we're honest about where AI isn't the right answer.",
      "Our consultants bridge the gap between business teams who know what needs to improve and technical teams who need clear specifications. The output is an actionable AI roadmap with prioritized use cases, feasibility assessments, data requirements, and implementation timelines.",
    ],
    features: [
      { title: "AI Readiness Assessment", description: "Evaluate your data quality, infrastructure, team capabilities, and organizational readiness for AI adoption." },
      { title: "Use Case Identification", description: "Systematic analysis of your operations to find high-impact, feasible AI applications with clear ROI potential." },
      { title: "Feasibility Analysis", description: "Technical feasibility studies including data availability, model accuracy expectations, and infrastructure requirements." },
      { title: "AI Strategy Roadmap", description: "Prioritized implementation plan with timelines, resource requirements, and expected business impact for each use case." },
      { title: "Vendor & Tool Evaluation", description: "Objective assessment of AI platforms, APIs, and pre-built models vs. custom development for your specific needs." },
      { title: "Proof of Concept Development", description: "Rapid prototyping of highest-priority use cases to validate feasibility before committing to full implementation." },
    ],
    benefits: [
      { title: "Focused Investment", description: "Invest in AI use cases that will actually deliver ROI, not in technology for technology's sake." },
      { title: "Reduced Risk", description: "Feasibility validation and proof-of-concepts before committing to expensive full-scale implementations." },
      { title: "Clear Roadmap", description: "An actionable plan your team can execute — not a 200-page strategy document that sits on a shelf." },
      { title: "Objective Guidance", description: "Vendor-neutral recommendations based on your needs, not partnerships or commission structures." },
      { title: "Team Upskilling", description: "Knowledge transfer that builds internal AI literacy and reduces long-term dependency on external consultants." },
    ],
    useCases: [
      { title: "Customer Service Automation", description: "Evaluating whether AI chatbots, email classification, or automated ticket routing can reduce support costs without degrading customer experience." },
      { title: "Document Processing", description: "Assessing AI-powered extraction of data from invoices, contracts, and forms to eliminate manual data entry." },
      { title: "Demand Forecasting", description: "Evaluating ML-based demand forecasting for inventory optimization, procurement planning, and revenue projection." },
      { title: "Quality Control", description: "Exploring computer vision for automated visual inspection in manufacturing, reducing defect rates and manual inspection costs." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Stakeholder interviews, process mapping, and data audit to understand your operations and identify potential AI applications." },
      { step: "02", title: "Planning", description: "Use case prioritization based on business impact, technical feasibility, and data readiness." },
      { step: "03", title: "Design", description: "Solution architecture for top use cases — data pipelines, model selection, integration points, and success metrics." },
      { step: "04", title: "Development", description: "Proof-of-concept development for the highest-priority use case using your actual data." },
      { step: "05", title: "Testing", description: "PoC evaluation against defined success metrics, accuracy benchmarks, and business impact assessment." },
      { step: "06", title: "Launch & Support", description: "Delivery of AI strategy roadmap, PoC results, implementation recommendations, and team training." },
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "OpenAI API", "LangChain", "Hugging Face", "AWS SageMaker", "Google Cloud AI", "Jupyter"],
    deliverables: [
      "AI Readiness Assessment report",
      "Prioritized use case matrix with ROI estimates",
      "Feasibility analysis for top 3–5 use cases",
      "AI Strategy Roadmap with implementation timeline",
      "Proof of Concept for highest-priority use case",
      "Vendor/tool recommendation document",
      "Executive presentation and team training session",
    ],
    faqs: [
      { question: "We don't have a data science team — can we still use AI?", answer: "Yes. Many high-value AI applications use pre-built APIs and models (OpenAI, Google Cloud AI, AWS) that don't require in-house data scientists. Our consulting identifies which approach fits your team and capabilities." },
      { question: "How do you measure AI ROI?", answer: "We define specific, measurable KPIs for each use case before development begins — cost reduction, time savings, accuracy improvement, or revenue impact. PoCs are evaluated against these metrics, not abstract accuracy scores." },
      { question: "What if AI isn't the right solution for our problem?", answer: "We'll tell you. Not every problem needs AI — some are better solved with rule-based automation, better data collection, or process redesign. Our job is to find the right solution, not sell AI for its own sake." },
      { question: "How long does an AI consulting engagement take?", answer: "A typical engagement runs 4–8 weeks: 1–2 weeks for discovery and assessment, 1–2 weeks for analysis and strategy, and 2–4 weeks for proof-of-concept development and evaluation." },
    ],
    ctaHeadline: "Ready to find where AI actually makes sense for your business?",
    ctaDescription: "Tell us about your operations and the problems you're trying to solve. We'll identify the highest-impact AI opportunities.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // AI — Business Process Automation
  // ═══════════════════════════════════════════════════════════════════════════
  "business-process-automation": {
    overviewParagraphs: [
      "Every business has processes that eat hours of manual work every week — data entry, report generation, approval workflows, invoice processing, customer onboarding. These tasks are repetitive, error-prone, and expensive when done manually at scale.",
      "Zeroboth identifies and automates the most impactful workflows in your business using a combination of API integrations, workflow engines, robotic process automation (RPA), and AI-powered processing. We connect your existing systems so data flows automatically instead of being manually copied between tools.",
      "Our automation solutions are pragmatic — we start with the processes that waste the most time, deliver measurable savings, and expand from there. No unnecessary complexity, no over-engineered solutions for simple problems.",
    ],
    features: [
      { title: "Workflow Mapping & Analysis", description: "Detailed mapping of current manual processes to identify automation opportunities with the highest time and cost savings." },
      { title: "System Integration", description: "API-based connections between your existing tools — CRM, ERP, email, accounting, databases, and cloud services." },
      { title: "Document Automation", description: "Automated document generation, PDF creation, template filling, digital signatures, and document routing." },
      { title: "Data Pipeline Automation", description: "Scheduled data extraction, transformation, validation, and loading between systems — eliminating manual data entry." },
      { title: "Approval Workflows", description: "Multi-step approval chains with conditional routing, escalation rules, and audit trails." },
      { title: "Notification & Alert Systems", description: "Automated notifications via email, Slack, SMS, or WhatsApp triggered by business events and conditions." },
      { title: "Scheduled Reporting", description: "Automated report generation and delivery — daily, weekly, or monthly — to stakeholders' inboxes." },
    ],
    benefits: [
      { title: "Hours Saved Per Week", description: "Most clients save 15–40+ hours per week in manual work after automating their top 3–5 workflows." },
      { title: "Fewer Errors", description: "Automated data transfer and processing eliminates copy-paste errors, missed steps, and inconsistent formatting." },
      { title: "Faster Turnaround", description: "Processes that took days (approvals, onboarding, reporting) complete in minutes or hours." },
      { title: "Employee Satisfaction", description: "Your team spends time on strategic work instead of repetitive tasks they were hired to be too good for." },
      { title: "Scalability", description: "Handle 10x volume without hiring 10x staff — automated processes scale without proportional cost increases." },
    ],
    useCases: [
      { title: "Invoice Processing", description: "Automatically extract data from vendor invoices, validate against purchase orders, route for approval, and sync to accounting software." },
      { title: "Employee Onboarding", description: "Automated provisioning of accounts, sending welcome emails, scheduling training sessions, and collecting signed documents." },
      { title: "Sales Report Generation", description: "Automated daily/weekly sales reports pulling data from CRM, aggregating metrics, and delivering formatted reports via email." },
      { title: "Customer Follow-up Sequences", description: "Triggered email and WhatsApp sequences based on customer actions — inquiry follow-ups, renewal reminders, and satisfaction surveys." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Process audit and mapping — documenting every manual workflow, its frequency, time cost, and error rate." },
      { step: "02", title: "Planning", description: "Automation feasibility assessment, tool selection, integration architecture, and prioritized implementation plan." },
      { step: "03", title: "Design", description: "Workflow diagrams, trigger/action definitions, exception handling rules, and user notification design." },
      { step: "04", title: "Development", description: "Integration building, workflow configuration, testing with real data, and error handling implementation." },
      { step: "05", title: "Testing", description: "Parallel running (automated + manual) to validate accuracy, exception handling, and edge cases." },
      { step: "06", title: "Launch & Support", description: "Go-live, monitoring dashboard setup, team training, and ongoing optimization based on usage patterns." },
    ],
    technologies: ["n8n", "Zapier", "Node.js", "Python", "REST APIs", "PostgreSQL", "SendGrid", "Twilio", "AWS Lambda"],
    deliverables: [
      "Automated workflow implementations",
      "Integration documentation and API mappings",
      "Monitoring dashboard",
      "Exception handling procedures",
      "Team training and runbooks",
      "ROI measurement report (before vs. after)",
      "60-day post-launch support and optimization",
    ],
    faqs: [
      { question: "Which processes should we automate first?", answer: "Start with high-frequency, rule-based tasks that consume the most manual hours: data entry, report generation, invoice processing, and customer notifications. We help prioritize based on time savings, error reduction, and implementation complexity." },
      { question: "Will automation replace our employees?", answer: "Our goal is to free your team from repetitive tasks so they can focus on higher-value work — strategy, client relationships, creative problem-solving. Automation handles the tasks people shouldn't be spending time on." },
      { question: "What happens when an automated process encounters an error?", answer: "Every automation includes exception handling — retries, fallback routes, and human-in-the-loop escalation for cases that need manual review. You'll see errors in a monitoring dashboard with clear remediation steps." },
      { question: "Can you automate processes across different software tools?", answer: "Yes — that's our core strength. We connect CRMs, ERPs, accounting tools, email systems, databases, and cloud services through their APIs to create seamless cross-tool workflows." },
    ],
    ctaHeadline: "Ready to stop doing work that should be automated?",
    ctaDescription: "Tell us about the manual processes eating your team's time. We'll identify the highest-impact automations and show you the time you'll get back.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // WEB — WordPress Development
  // ═══════════════════════════════════════════════════════════════════════════
  "wordpress-development": {
    overviewParagraphs: [
      "WordPress powers over 40% of the web — and for good reason. It offers a familiar content management interface, a massive ecosystem of plugins, and enough flexibility to build anything from a simple blog to a complex membership site. But WordPress done poorly is slow, insecure, and fragile.",
      "Zeroboth delivers WordPress development that takes the platform seriously. We build custom themes with clean, optimized code — not bloated page builders stacked with unused plugins. The result is a site that's fast, secure, easy to manage, and built to your exact specifications.",
      "Whether you need a content-driven marketing site, a WooCommerce store, a membership portal, or a multi-site network, we configure and develop WordPress to work as a proper content platform — not a hacked-together collection of incompatible plugins.",
    ],
    features: [
      { title: "Custom Theme Development", description: "Bespoke themes built from scratch with clean PHP, proper hooks/filters, and no page builder dependency." },
      { title: "Advanced Custom Fields", description: "Flexible content management using ACF Pro for custom post types, repeaters, and structured content that editors love." },
      { title: "WooCommerce Integration", description: "E-commerce functionality with custom checkout flows, payment gateways, and inventory management." },
      { title: "Security Hardening", description: "Login protection, file permissions, security headers, malware scanning, and automated backup systems." },
      { title: "Performance Optimization", description: "Caching (Redis/Varnish), image optimization, lazy loading, database cleanup, and CDN configuration." },
      { title: "Multilingual Support", description: "WPML or Polylang integration for multi-language content management and hreflang configuration." },
    ],
    benefits: [
      { title: "Content Independence", description: "Your team updates content, publishes blog posts, and manages pages without needing a developer." },
      { title: "Proven Ecosystem", description: "Access to thousands of well-maintained plugins for forms, SEO, analytics, email, and more." },
      { title: "Lower Total Cost", description: "WordPress developers are widely available, reducing your long-term dependency on any single agency." },
      { title: "SEO Strength", description: "WordPress with proper configuration is an SEO powerhouse — clean URLs, XML sitemaps, and schema markup out of the box." },
      { title: "Fast Time to Market", description: "WordPress's mature ecosystem means faster development for standard features like blogs, forms, and galleries." },
    ],
    useCases: [
      { title: "Content Marketing Site", description: "A company needs a blog-heavy site with category pages, author profiles, newsletter signup, and social sharing." },
      { title: "Membership Portal", description: "An organization needs gated content, user registration, subscription management, and member directories." },
      { title: "Multi-Site Network", description: "A franchise or agency needs a WordPress multisite network with shared plugins but individual site management." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Content audit, feature requirements, plugin assessment, and hosting environment evaluation." },
      { step: "02", title: "Planning", description: "Site architecture, custom post type definitions, plugin selection, and development timeline." },
      { step: "03", title: "Design", description: "Custom theme design in Figma — homepage, interior pages, blog layouts, and mobile responsive views." },
      { step: "04", title: "Development", description: "Theme development, plugin configuration, ACF setup, WooCommerce integration, and staging deployment." },
      { step: "05", title: "Testing", description: "Cross-browser testing, plugin compatibility, performance audit, security scan, and content entry QA." },
      { step: "06", title: "Launch & Support", description: "DNS migration, SSL setup, security configuration, editor training, and ongoing maintenance plan." },
    ],
    technologies: ["WordPress", "PHP", "MySQL", "ACF Pro", "WooCommerce", "Redis", "Cloudflare", "Yoast SEO", "Elementor"],
    deliverables: [
      "Custom WordPress theme",
      "Plugin configuration and documentation",
      "Content management training",
      "Security hardening checklist",
      "Performance optimization report",
      "Staging and production environments",
      "30-day post-launch support",
    ],
    faqs: [
      { question: "Why custom theme vs. a page builder?", answer: "Page builders add significant code bloat, slowing your site by 2–5 seconds. Custom themes are lean, fast, and maintainable. We use page builders only when rapid content editing flexibility outweighs performance needs." },
      { question: "How do you handle WordPress security?", answer: "We implement login rate limiting, two-factor authentication, file integrity monitoring, automated backups, security headers, and regular plugin/core updates. We also remove default WordPress metadata that reveals version information." },
      { question: "Can you improve my existing WordPress site's performance?", answer: "Yes. We offer WordPress performance audits covering caching, database optimization, plugin cleanup, image compression, and hosting evaluation — typically improving load times by 50–70%." },
    ],
    ctaHeadline: "Ready for WordPress that's actually fast and secure?",
    ctaDescription: "Tell us about your content needs and current WordPress situation. We'll build (or fix) a WordPress site that performs.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CLOUD — Cloud Migration
  // ═══════════════════════════════════════════════════════════════════════════
  "cloud-migration": {
    overviewParagraphs: [
      "Migrating to the cloud isn't just about moving servers — it's about rethinking how your applications are deployed, scaled, and maintained. A poorly planned migration creates more problems than it solves: unexpected costs, performance regressions, and security gaps.",
      "Zeroboth handles cloud migrations for businesses moving from on-premise servers, colocation facilities, or one cloud provider to another. We assess your current infrastructure, design the target architecture, execute the migration with minimal downtime, and optimize costs post-migration.",
      "We work with AWS, Google Cloud, and Azure — recommending the right platform based on your workload requirements, compliance needs, and budget constraints rather than defaulting to a single vendor.",
    ],
    features: [
      { title: "Infrastructure Assessment", description: "Comprehensive audit of your current servers, databases, applications, and network to plan the migration accurately." },
      { title: "Architecture Design", description: "Cloud-native target architecture using managed services, auto-scaling, and proper network segmentation." },
      { title: "Database Migration", description: "Zero-downtime database migration with data validation, replication setup, and rollback procedures." },
      { title: "Application Containerization", description: "Dockerize applications for consistent deployment across environments with Kubernetes orchestration where appropriate." },
      { title: "CI/CD Pipeline Setup", description: "Automated build, test, and deploy pipelines that eliminate manual deployment processes." },
      { title: "Cost Optimization", description: "Right-sizing instances, reserved capacity planning, spot instances, and ongoing cost monitoring and alerting." },
      { title: "Security & Compliance", description: "IAM policies, encryption at rest and in transit, VPC configuration, security groups, and compliance controls." },
    ],
    benefits: [
      { title: "Reduced Infrastructure Costs", description: "Pay only for what you use, with auto-scaling that handles traffic spikes without over-provisioning." },
      { title: "Improved Reliability", description: "Multi-AZ deployments, automated failover, and managed services with 99.9%+ uptime SLAs." },
      { title: "Faster Deployments", description: "CI/CD pipelines and infrastructure-as-code enable deployments in minutes instead of days." },
      { title: "Global Scalability", description: "Deploy to multiple regions worldwide, reducing latency for international users and customers." },
      { title: "Disaster Recovery", description: "Automated backups, cross-region replication, and tested recovery procedures that protect against data loss." },
    ],
    useCases: [
      { title: "On-Premise to Cloud", description: "A company running servers in their office or data center needs to migrate to AWS/GCP/Azure for reliability and scalability." },
      { title: "Cloud-to-Cloud Migration", description: "A business locked into an expensive cloud provider needs to migrate to a more cost-effective alternative." },
      { title: "Legacy App Modernization", description: "An older application running on bare-metal servers needs to be containerized and deployed on modern cloud infrastructure." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Infrastructure inventory, application dependency mapping, performance baselines, and migration risk assessment." },
      { step: "02", title: "Planning", description: "Target architecture design, migration sequence, downtime windows, rollback procedures, and timeline." },
      { step: "03", title: "Design", description: "Cloud infrastructure design — VPC, subnets, security groups, IAM, monitoring, and cost controls." },
      { step: "04", title: "Development", description: "Infrastructure provisioning, application containerization, CI/CD setup, and data replication configuration." },
      { step: "05", title: "Testing", description: "Load testing on target infrastructure, failover testing, security audit, and performance comparison vs. baseline." },
      { step: "06", title: "Launch & Support", description: "Cutover execution, DNS migration, monitoring validation, cost tracking setup, and 90-day post-migration support." },
    ],
    technologies: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "CloudWatch", "Prometheus"],
    deliverables: [
      "Cloud architecture documentation",
      "Migrated and validated production environment",
      "CI/CD pipeline configuration",
      "Infrastructure-as-code (Terraform) repository",
      "Security and compliance audit report",
      "Cost optimization report and monitoring setup",
      "90-day post-migration support",
    ],
    faqs: [
      { question: "How much downtime should we expect?", answer: "For most migrations, we achieve near-zero downtime using database replication, blue-green deployments, and DNS failover. We plan maintenance windows for the final cutover, typically during off-peak hours." },
      { question: "Will cloud hosting be more expensive?", answer: "Initial costs may be similar or slightly higher, but cloud's pay-as-you-go model, auto-scaling, and elimination of hardware refresh cycles typically result in 20–40% total cost reduction over 3 years." },
      { question: "Which cloud provider should we use?", answer: "It depends on your workload. AWS has the broadest service catalog, GCP excels at data/AI workloads, and Azure integrates well with Microsoft ecosystems. We recommend based on your specific technical and business requirements." },
    ],
    ctaHeadline: "Ready to move to the cloud without the risk?",
    ctaDescription: "Tell us about your current infrastructure and what you're hoping to achieve. We'll design a migration plan with clear timelines and minimal disruption.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SECURITY — Security Assessment
  // ═══════════════════════════════════════════════════════════════════════════
  "security-assessment": {
    overviewParagraphs: [
      "You can't protect what you don't understand. A security assessment reveals the actual vulnerabilities in your applications, infrastructure, and processes — not theoretical risks from a compliance checklist, but real, exploitable weaknesses that an attacker would find.",
      "Zeroboth conducts structured security assessments for web applications, APIs, cloud infrastructure, and internal networks. We combine automated scanning with manual testing to find vulnerabilities that automated tools miss — business logic flaws, authentication bypasses, and privilege escalation paths.",
      "Our assessments produce actionable reports with clear severity ratings, reproduction steps, and specific remediation guidance. We don't just tell you what's wrong — we tell you exactly how to fix it, prioritized by real-world risk.",
    ],
    features: [
      { title: "Web Application Testing", description: "OWASP Top 10 coverage — injection, broken auth, XSS, CSRF, SSRF, and business logic testing against your web apps." },
      { title: "API Security Testing", description: "Authentication, authorization, rate limiting, input validation, and data exposure testing for REST and GraphQL APIs." },
      { title: "Cloud Configuration Review", description: "AWS/GCP/Azure security review — IAM policies, S3 bucket permissions, network segmentation, and encryption settings." },
      { title: "Infrastructure Scanning", description: "Network scanning, port analysis, service enumeration, and vulnerability assessment for servers and network devices." },
      { title: "Code Review", description: "Manual source code review for security vulnerabilities — injection points, hardcoded secrets, and insecure dependencies." },
      { title: "Social Engineering Assessment", description: "Phishing simulation, pretexting, and employee security awareness evaluation." },
    ],
    benefits: [
      { title: "Know Your Real Risk", description: "Understand your actual attack surface, not a theoretical risk register. Prioritize fixes based on exploitability." },
      { title: "Prevent Breaches", description: "Find and fix vulnerabilities before attackers find them. Most breaches exploit known, unpatched vulnerabilities." },
      { title: "Compliance Readiness", description: "Meet security requirements for SOC 2, ISO 27001, HIPAA, PCI DSS, and GDPR with documented assessment evidence." },
      { title: "Customer Trust", description: "Demonstrate security diligence to enterprise customers, partners, and investors who require security documentation." },
      { title: "Actionable Remediation", description: "Every finding comes with specific fix instructions, code examples, and configuration changes — not vague recommendations." },
    ],
    useCases: [
      { title: "Pre-Launch Security Review", description: "A startup preparing to launch needs a security assessment before going live with customer data and payment processing." },
      { title: "Annual Security Audit", description: "An established company needs annual penetration testing and security assessment for compliance and insurance requirements." },
      { title: "Post-Incident Assessment", description: "After a security incident, a company needs a thorough assessment to identify the attack vector and ensure it's been closed." },
      { title: "M&A Due Diligence", description: "An acquiring company needs to assess the security posture of a target company's technology stack before completing the acquisition." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Scope definition, asset inventory, testing boundaries, and rules of engagement agreement." },
      { step: "02", title: "Planning", description: "Test plan development, tool selection, testing schedule, and communication protocols." },
      { step: "03", title: "Design", description: "Attack surface mapping, threat modeling, and test case development based on your application's architecture." },
      { step: "04", title: "Development", description: "Automated scanning, manual penetration testing, business logic testing, and vulnerability exploitation." },
      { step: "05", title: "Testing", description: "Vulnerability validation, false positive elimination, severity classification, and exploitation proof-of-concept." },
      { step: "06", title: "Launch & Support", description: "Executive report delivery, technical remediation guidance, team debrief, and re-testing after fixes." },
    ],
    technologies: ["Burp Suite", "OWASP ZAP", "Nmap", "Metasploit", "Nuclei", "Terraform", "AWS Inspector", "SonarQube", "Snyk"],
    deliverables: [
      "Executive summary report",
      "Detailed technical findings with reproduction steps",
      "Severity-rated vulnerability list",
      "Remediation guidance for each finding",
      "Re-testing of fixed vulnerabilities (1 round)",
      "Security architecture recommendations",
      "Compliance mapping document (if applicable)",
    ],
    faqs: [
      { question: "Will security testing break our production systems?", answer: "No. We conduct testing in a controlled manner, avoiding destructive tests on production systems. We agree on testing boundaries beforehand and coordinate timing to minimize any potential impact." },
      { question: "How often should we do security assessments?", answer: "At minimum, annually. Ideally, after any major release, infrastructure change, or security incident. Many compliance frameworks require quarterly vulnerability scanning and annual penetration testing." },
      { question: "What's the difference between a vulnerability scan and a penetration test?", answer: "Vulnerability scanning is automated tool-based detection. Penetration testing includes manual exploitation, business logic testing, and creative attack chaining that automated tools can't perform. We recommend both." },
      { question: "Do you provide compliance-specific assessments?", answer: "Yes. We tailor assessments to meet SOC 2, ISO 27001, PCI DSS, HIPAA, and GDPR requirements, providing the documentation and evidence needed for auditors." },
    ],
    ctaHeadline: "Ready to find out where you're actually vulnerable?",
    ctaDescription: "Tell us about your applications and infrastructure. We'll scope a security assessment and show you your real risk profile.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MARKETING — Performance Marketing
  // ═══════════════════════════════════════════════════════════════════════════
  "performance-marketing": {
    overviewParagraphs: [
      "Performance marketing is advertising that's measured by results, not impressions. Every dollar you spend should be traceable to a specific business outcome — a lead, a sale, a sign-up, or a qualified prospect. If it's not measurable, it's not performance marketing.",
      "Zeroboth runs paid acquisition programs across Google Ads, Meta (Facebook/Instagram), LinkedIn, and other channels with a relentless focus on cost per acquisition. We don't just 'manage your ads' — we build complete acquisition funnels with landing pages, tracking, A/B testing, and conversion optimization.",
      "Our approach is data-driven and iterative. We start with controlled experiments, measure results against your unit economics, and scale what works while cutting what doesn't. You get transparent reporting with actual business metrics, not vanity metrics like impressions and reach.",
    ],
    features: [
      { title: "Paid Search (Google Ads)", description: "Search, display, and shopping campaigns with keyword research, ad copy testing, bid management, and quality score optimization." },
      { title: "Social Media Advertising", description: "Meta, LinkedIn, and platform-specific campaigns with audience targeting, creative testing, and retargeting sequences." },
      { title: "Landing Page Design", description: "Conversion-optimized landing pages built for each campaign — A/B tested headlines, CTAs, and layouts." },
      { title: "Conversion Tracking", description: "End-to-end tracking setup — pixel installation, event tracking, UTM parameters, and CRM attribution." },
      { title: "A/B Testing Program", description: "Structured testing of ad creatives, landing pages, audiences, and bid strategies to continuously improve performance." },
      { title: "Retargeting & Remarketing", description: "Multi-channel retargeting sequences that re-engage website visitors and abandoned leads." },
    ],
    benefits: [
      { title: "Measurable ROI", description: "Every campaign is measured against cost per lead, cost per acquisition, and return on ad spend — not vanity metrics." },
      { title: "Predictable Lead Flow", description: "Consistent pipeline of qualified leads with predictable cost per acquisition and volume." },
      { title: "Faster Market Feedback", description: "Paid campaigns provide immediate market feedback on messaging, positioning, and audience resonance." },
      { title: "Scalable Growth", description: "Once unit economics are proven, campaigns can be scaled with predictable cost-per-lead curves." },
      { title: "Competitive Intelligence", description: "Paid campaign data reveals what your competitors are bidding on, their messaging, and their market positioning." },
    ],
    useCases: [
      { title: "B2B Lead Generation", description: "A software company needs qualified demo requests from decision-makers in specific industries and company sizes." },
      { title: "E-commerce Revenue Growth", description: "An online store needs to increase ROAS through shopping ads, retargeting, and seasonal campaign optimization." },
      { title: "App Install Campaigns", description: "A mobile app needs to drive downloads while maintaining a target cost-per-install across iOS and Android." },
      { title: "Local Business Advertising", description: "A service business needs to generate phone calls and form submissions from customers in their service area." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Business goals, target audience, competitive landscape, unit economics, and historical marketing data review." },
      { step: "02", title: "Planning", description: "Channel strategy, budget allocation, campaign structure, audience segments, and KPI definitions." },
      { step: "03", title: "Design", description: "Ad creative development, landing page design, tracking implementation, and A/B test planning." },
      { step: "04", title: "Development", description: "Campaign launch, pixel/tracking setup, landing page deployment, and initial optimization." },
      { step: "05", title: "Testing", description: "A/B testing cycles, bid strategy experiments, audience refinement, and creative rotation." },
      { step: "06", title: "Launch & Support", description: "Ongoing campaign management, weekly performance reporting, monthly strategy reviews, and continuous optimization." },
    ],
    technologies: ["Google Ads", "Meta Ads Manager", "LinkedIn Campaign Manager", "Google Analytics 4", "Google Tag Manager", "Hotjar", "Unbounce", "HubSpot", "Looker Studio"],
    deliverables: [
      "Campaign strategy and media plan",
      "Ad creative assets (copy + visuals)",
      "Conversion-optimized landing pages",
      "Tracking and attribution setup",
      "Weekly performance reports",
      "Monthly strategy review presentations",
      "A/B test results and recommendations",
    ],
    faqs: [
      { question: "How much should we budget for paid advertising?", answer: "Minimum viable budgets typically start at $2K–5K/month per channel to generate statistically significant data. Optimal budgets depend on your cost-per-acquisition targets and desired lead volume. We help calculate this based on your unit economics." },
      { question: "How long before we see results?", answer: "Initial data starts flowing within the first week. Meaningful optimization typically takes 4–8 weeks as we test audiences, creatives, and landing pages. Month 3+ is where campaigns reach optimized performance with predictable costs." },
      { question: "Do you manage the ad spend or do we?", answer: "You own and fund the ad accounts directly. We manage the campaigns, optimization, and strategy. This ensures full transparency and you retain access to all historical data regardless of our engagement." },
      { question: "What reporting do we receive?", answer: "Weekly automated reports with key metrics (spend, leads, CPA, ROAS). Monthly strategy calls with detailed analysis, test results, and recommendations. Real-time dashboard access to your campaign data." },
    ],
    ctaHeadline: "Ready to grow with marketing you can measure?",
    ctaDescription: "Tell us your growth targets and current marketing situation. We'll build a performance marketing program that delivers predictable, measurable results.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // Additional stubs for services that share slugs from navbar mega menu
  // ═══════════════════════════════════════════════════════════════════════════
  "website-redesign": {
    overviewParagraphs: [
      "A website redesign isn't just a visual refresh — it's an opportunity to fix the structural problems that have been holding back your online performance. Outdated design, poor mobile experience, slow load times, and weak SEO don't just look bad — they cost you customers every day.",
      "Zeroboth approaches redesigns strategically. We audit your current site's analytics, user behavior, and conversion data before touching design. This ensures the new site fixes actual problems instead of just looking different.",
      "Our redesign process preserves your existing SEO equity through proper redirect mapping, maintains content continuity, and delivers a modern, high-performance site that converts better than its predecessor.",
    ],
    features: [
      { title: "Current Site Audit", description: "Comprehensive analysis of existing site performance, user behavior, SEO rankings, and conversion bottlenecks." },
      { title: "Competitive Analysis", description: "Review of competitor websites to identify design patterns, features, and messaging approaches in your market." },
      { title: "Information Architecture Redesign", description: "Restructured navigation, content hierarchy, and user flows based on actual user behavior data." },
      { title: "Modern UI/UX Design", description: "Contemporary design language with improved typography, layout, imagery, and interactive elements." },
      { title: "SEO Migration", description: "301 redirect mapping, URL structure preservation, metadata migration, and search ranking protection." },
      { title: "Performance Engineering", description: "Speed optimization ensuring the redesigned site loads significantly faster than the original." },
    ],
    benefits: [
      { title: "Higher Conversion Rates", description: "Data-informed redesign that fixes actual conversion bottlenecks, not just aesthetic preferences." },
      { title: "Preserved SEO Rankings", description: "Proper redirect mapping and content migration that protects your hard-earned search rankings." },
      { title: "Modern User Experience", description: "Contemporary design patterns and mobile-first layouts that meet current user expectations." },
      { title: "Improved Performance", description: "Faster load times, better Core Web Vitals scores, and reduced bounce rates across all devices." },
      { title: "Stronger Brand Perception", description: "A modern, polished website signals that your business is current, professional, and trustworthy." },
    ],
    useCases: [
      { title: "Outdated Corporate Site", description: "A 5+ year old website that no longer reflects the company's current brand, offerings, or market position." },
      { title: "Poor Mobile Experience", description: "A site with declining mobile traffic due to a non-responsive design or poor mobile usability." },
      { title: "Low Conversion Rates", description: "A site getting decent traffic but converting poorly due to confusing navigation, weak CTAs, or slow performance." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Analytics review, user behavior analysis, stakeholder interviews, and competitive benchmarking." },
      { step: "02", title: "Planning", description: "Information architecture, content strategy, SEO redirect map, and technical requirements." },
      { step: "03", title: "Design", description: "Wireframes and high-fidelity mockups for all key pages, reviewed and approved before development." },
      { step: "04", title: "Development", description: "Frontend build, CMS migration, content transfer, redirect implementation, and tracking setup." },
      { step: "05", title: "Testing", description: "Cross-browser testing, redirect verification, SEO audit, performance benchmarking, and content QA." },
      { step: "06", title: "Launch & Support", description: "DNS cutover, search console monitoring, ranking tracking, and 30-day post-launch optimization." },
    ],
    technologies: ["Next.js", "React", "WordPress", "Contentful", "Tailwind CSS", "Google Analytics 4", "Vercel", "Cloudflare"],
    deliverables: [
      "Redesigned production website",
      "SEO redirect map and implementation",
      "Performance benchmark comparison (before vs. after)",
      "Content migration documentation",
      "Analytics and tracking setup",
      "CMS training for content team",
      "30-day post-launch monitoring and support",
    ],
    faqs: [
      { question: "Will the redesign hurt our search rankings?", answer: "Not if done properly. We map every existing URL to its new equivalent, implement 301 redirects, preserve metadata, and monitor rankings closely post-launch. Most properly executed redesigns see improved rankings within 2–3 months." },
      { question: "Can we keep our existing content?", answer: "Absolutely. We migrate and restructure existing content, improving copy where needed. We also identify content gaps and recommend new pages that could improve SEO and user experience." },
      { question: "How long does a full website redesign take?", answer: "Typically 6–10 weeks depending on the size and complexity of the existing site. A 10-page corporate site takes about 6 weeks; a 50+ page site with custom features takes 8–12 weeks." },
    ],
    ctaHeadline: "Ready to transform your website into a competitive advantage?",
    ctaDescription: "Tell us about your current site and what's not working. We'll audit the problems and design a redesign that measurably improves performance.",
  },

  "ai-chatbots": {
    overviewParagraphs: [
      "AI chatbots have evolved far beyond simple FAQ responders. Modern conversational AI can understand context, handle complex multi-turn conversations, access your business data, and perform actions — booking appointments, processing orders, and resolving support tickets without human intervention.",
      "Zeroboth builds AI chatbot solutions powered by large language models (GPT-4, Claude, Gemini) that are trained on your specific business knowledge. Unlike generic chatbot platforms, our solutions understand your products, services, policies, and terminology — providing responses that are accurate, consistent, and on-brand.",
      "We deploy chatbots across your website, WhatsApp, Slack, and other channels with proper guardrails — ensuring they stay on-topic, escalate to humans when appropriate, and never hallucinate or provide incorrect information.",
    ],
    features: [
      { title: "Custom Knowledge Base", description: "Train the chatbot on your documentation, FAQs, product catalogs, and policies for accurate, domain-specific responses." },
      { title: "Multi-Channel Deployment", description: "Deploy across website, WhatsApp, Slack, Microsoft Teams, and other channels from a single conversation engine." },
      { title: "Conversation Flow Design", description: "Structured conversation flows for common scenarios — lead qualification, appointment booking, and order inquiries." },
      { title: "Human Handoff", description: "Seamless escalation to human agents when the chatbot reaches its knowledge boundary or detects customer frustration." },
      { title: "Analytics & Insights", description: "Conversation analytics showing common questions, resolution rates, customer satisfaction, and knowledge gaps." },
      { title: "Guardrails & Safety", description: "Content filtering, topic boundaries, and response validation that prevent off-topic, incorrect, or harmful responses." },
    ],
    benefits: [
      { title: "24/7 Customer Support", description: "Answer customer questions instantly, any time of day, without staffing night shifts or weekend support teams." },
      { title: "Reduced Support Volume", description: "Handle 40–70% of incoming queries automatically, freeing human agents for complex, high-value interactions." },
      { title: "Instant Response Time", description: "Zero wait time for customers — answers in seconds instead of minutes or hours." },
      { title: "Consistent Quality", description: "Every response is accurate, on-brand, and follows your policies — no bad days, no inconsistent answers." },
      { title: "Scalable Support", description: "Handle 10x support volume without proportional cost increase during product launches or seasonal peaks." },
    ],
    useCases: [
      { title: "Customer Support Bot", description: "An e-commerce company needs a chatbot that handles order status inquiries, return requests, and product questions." },
      { title: "Lead Qualification Bot", description: "A B2B company needs a chatbot that qualifies website visitors, collects contact information, and books sales demos." },
      { title: "Internal Knowledge Bot", description: "A company needs an internal chatbot that helps employees find information across HR policies, IT procedures, and company guidelines." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Analyze support ticket data, FAQ documents, and customer interaction patterns to identify chatbot scope and knowledge requirements." },
      { step: "02", title: "Planning", description: "Conversation flow design, knowledge base structure, channel selection, and integration requirements." },
      { step: "03", title: "Design", description: "Chat interface design, conversation personality, response templates, and escalation flow mapping." },
      { step: "04", title: "Development", description: "LLM integration, knowledge base indexing, conversation engine build, channel deployment, and API integrations." },
      { step: "05", title: "Testing", description: "Conversation testing with edge cases, accuracy validation, guardrail verification, and user acceptance testing." },
      { step: "06", title: "Launch & Support", description: "Production deployment, monitoring setup, knowledge base updates, and ongoing conversation optimization." },
    ],
    technologies: ["OpenAI GPT-4", "LangChain", "Pinecone", "Node.js", "Python", "WhatsApp Business API", "Slack API", "Redis", "PostgreSQL"],
    deliverables: [
      "Deployed AI chatbot across selected channels",
      "Custom knowledge base",
      "Conversation flow documentation",
      "Analytics dashboard",
      "Admin panel for knowledge base updates",
      "Escalation workflow configuration",
      "60-day post-launch optimization support",
    ],
    faqs: [
      { question: "How accurate will the chatbot be?", answer: "With proper knowledge base training and guardrails, our chatbots achieve 85–95% accuracy on in-scope questions. For out-of-scope queries, the bot clearly communicates its limitations and escalates to a human agent." },
      { question: "Can the chatbot handle multiple languages?", answer: "Yes. Modern LLMs support 95+ languages natively. We configure and test the chatbot for your specific language requirements and ensure accurate responses across all supported languages." },
      { question: "What happens when the chatbot doesn't know the answer?", answer: "The bot is configured with explicit boundaries. When it can't confidently answer, it acknowledges the limitation, offers to connect the user with a human agent, and logs the question for knowledge base improvement." },
    ],
    ctaHeadline: "Ready to automate customer conversations with AI?",
    ctaDescription: "Tell us about your support volume and common customer questions. We'll design a chatbot that handles the routine while your team focuses on what matters.",
  },

  "workflow-automation": {
    overviewParagraphs: [
      "Workflow automation connects your tools, triggers actions based on events, and eliminates the manual steps between systems. It's the difference between someone manually copying data from a form submission into a spreadsheet and having it flow automatically into your CRM, trigger a Slack notification, and send a confirmation email.",
      "Zeroboth designs and implements workflow automations that connect your existing software stack — CRM, project management, accounting, email, messaging, and databases — into seamless, automated processes.",
      "We use platforms like n8n, Zapier, and custom Node.js scripts depending on complexity, volume, and reliability requirements. The goal is always the same: eliminate manual data shuffling and let your team focus on work that requires human judgment.",
    ],
    features: [
      { title: "Cross-App Integration", description: "Connect 200+ apps through API integrations — CRM, email, project management, accounting, and messaging tools." },
      { title: "Trigger-Based Automations", description: "Workflows that fire automatically based on events — form submissions, database changes, calendar events, or scheduled times." },
      { title: "Conditional Logic", description: "If/then routing, data transformations, filters, and branching logic for complex multi-step workflows." },
      { title: "Error Handling", description: "Retry logic, fallback routes, error notifications, and audit logging for reliable automated processes." },
      { title: "Data Transformation", description: "Format conversion, field mapping, data enrichment, and validation between incompatible systems." },
      { title: "Monitoring Dashboard", description: "Real-time visibility into workflow execution, success rates, error logs, and processing volume." },
    ],
    benefits: [
      { title: "Zero Manual Data Entry", description: "Data flows between systems automatically — no copy-paste, no manual exports, no human data entry errors." },
      { title: "Instant Processing", description: "Workflows execute in seconds, not the hours or days it takes for manual processing." },
      { title: "Always-On Reliability", description: "Automations run 24/7 without breaks, sick days, or forgotten steps." },
      { title: "Process Consistency", description: "Every transaction follows the exact same steps every time — no missed steps or inconsistent handling." },
      { title: "Audit Trail", description: "Complete logging of every action, decision, and data transformation for compliance and troubleshooting." },
    ],
    useCases: [
      { title: "Lead-to-CRM Pipeline", description: "Website form submissions automatically create CRM contacts, trigger assignment rules, and send personalized follow-up emails." },
      { title: "Invoice Processing", description: "Incoming invoices are automatically parsed, matched to POs, routed for approval, and synced to accounting software." },
      { title: "Project Kickoff Automation", description: "When a deal closes in CRM, automatically create project tasks, Slack channels, shared folders, and onboarding emails." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Map current manual workflows, identify integration points, and prioritize automations by time savings and error reduction." },
      { step: "02", title: "Planning", description: "Tool selection (n8n/Zapier/custom), integration architecture, data mapping, and implementation timeline." },
      { step: "03", title: "Design", description: "Workflow diagrams with triggers, actions, conditions, error handling, and notification logic." },
      { step: "04", title: "Development", description: "Build and configure automations, API connections, data transformations, and error handling." },
      { step: "05", title: "Testing", description: "End-to-end testing with real data, edge case handling, error scenario validation, and parallel running." },
      { step: "06", title: "Launch & Support", description: "Production deployment, monitoring setup, team training, and ongoing maintenance and optimization." },
    ],
    technologies: ["n8n", "Zapier", "Node.js", "REST APIs", "Webhooks", "PostgreSQL", "Redis", "AWS Lambda", "SendGrid"],
    deliverables: [
      "Configured and tested workflow automations",
      "Integration architecture documentation",
      "Monitoring and alerting setup",
      "Error handling and fallback procedures",
      "Team training and runbooks",
      "ROI measurement (time saved per week)",
      "30-day post-launch support",
    ],
    faqs: [
      { question: "Should we use Zapier or a custom solution?", answer: "Zapier is great for simple, low-volume automations (under 1,000 tasks/month). For complex logic, high volume, or sensitive data, we recommend n8n (self-hosted) or custom Node.js scripts for full control and lower per-task costs." },
      { question: "What if one of our connected apps changes their API?", answer: "We monitor API changes and update integrations proactively. Our error handling ensures workflows fail gracefully and alert you when manual intervention is needed." },
      { question: "How many workflows can be automated?", answer: "There's no limit. Most businesses start with 3–5 high-impact workflows and expand as they see results. We typically identify 10–20 automatable workflows during the discovery phase." },
    ],
    ctaHeadline: "Ready to connect your tools and eliminate manual work?",
    ctaDescription: "Tell us which tools you use and where you're manually moving data. We'll design automations that save hours every week.",
  },

  "ai-integration": {
    overviewParagraphs: [
      "AI integration is about embedding intelligence into your existing applications and workflows — not building standalone AI projects. It's adding smart document processing to your claims system, intelligent search to your knowledge base, or predictive analytics to your dashboard.",
      "Zeroboth integrates AI capabilities into your existing software stack using APIs from OpenAI, Google Cloud AI, AWS, and open-source models. We handle the full integration — from model selection and prompt engineering to API implementation, error handling, and cost optimization.",
      "Our pragmatic approach focuses on specific, measurable improvements to your existing workflows rather than ambitious AI overhauls. We start with the highest-impact use case, prove the value, and expand from there.",
    ],
    features: [
      { title: "LLM API Integration", description: "OpenAI, Anthropic, Google Gemini, and open-source model integration with proper prompt engineering and response handling." },
      { title: "Document Intelligence", description: "AI-powered document classification, data extraction, summarization, and content analysis for your business documents." },
      { title: "Intelligent Search", description: "Semantic search and RAG (Retrieval-Augmented Generation) that understands meaning, not just keywords." },
      { title: "Predictive Analytics", description: "ML models for demand forecasting, churn prediction, lead scoring, and anomaly detection integrated into your dashboards." },
      { title: "Content Generation", description: "AI-assisted content creation — product descriptions, email drafts, report summaries, and response templates." },
      { title: "Cost Optimization", description: "Caching, model selection, prompt optimization, and usage monitoring to keep AI API costs under control." },
    ],
    benefits: [
      { title: "Enhanced Existing Tools", description: "Add intelligence to your current software instead of replacing it — lower risk, faster time to value." },
      { title: "Measurable Productivity Gains", description: "Quantifiable time savings on document processing, content creation, data analysis, and customer interactions." },
      { title: "Controlled Costs", description: "Pay-per-use API pricing with optimization strategies that keep AI costs predictable and proportional to value." },
      { title: "Gradual Adoption", description: "Start with one integration, prove the value, and expand — no big-bang AI transformation required." },
      { title: "Competitive Edge", description: "AI-enhanced operations that your competitors are still doing manually." },
    ],
    useCases: [
      { title: "Smart Document Processing", description: "Automatically extract key data from contracts, invoices, and forms, and populate your business systems." },
      { title: "AI-Enhanced Search", description: "Replace keyword search in your knowledge base or product catalog with semantic search that understands user intent." },
      { title: "Automated Reporting", description: "AI-generated executive summaries, trend analysis, and anomaly detection from your business data." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Identify integration opportunities, evaluate data availability, and define success metrics for AI enhancement." },
      { step: "02", title: "Planning", description: "Model selection, API architecture, prompt engineering strategy, and cost estimation." },
      { step: "03", title: "Design", description: "Integration architecture, user experience for AI-enhanced features, and fallback handling design." },
      { step: "04", title: "Development", description: "API integration, prompt optimization, response processing, caching, and error handling implementation." },
      { step: "05", title: "Testing", description: "Accuracy testing, edge case handling, latency benchmarks, cost per transaction analysis, and user acceptance." },
      { step: "06", title: "Launch & Support", description: "Production deployment, monitoring, cost tracking, prompt refinement, and ongoing optimization." },
    ],
    technologies: ["OpenAI API", "LangChain", "Pinecone", "Python", "Node.js", "PostgreSQL", "Redis", "AWS", "Docker"],
    deliverables: [
      "AI integration in your existing application",
      "API documentation and architecture guide",
      "Prompt library and optimization guide",
      "Cost monitoring dashboard",
      "Error handling and fallback procedures",
      "Team training on AI feature management",
      "60-day post-launch support and optimization",
    ],
    faqs: [
      { question: "Which AI model should we use?", answer: "It depends on the task. GPT-4 excels at complex reasoning and content generation. Claude is strong at analysis and following instructions. Smaller models work for classification and extraction at lower cost. We benchmark options for your specific use case." },
      { question: "How much does AI API usage cost?", answer: "Costs vary by model and volume. Simple classification tasks might cost $0.001 per request; complex document analysis might cost $0.05–0.15. We optimize with caching, model selection, and prompt engineering to minimize costs." },
      { question: "What about data privacy with AI APIs?", answer: "We review data handling policies of every AI provider. For sensitive data, we use providers that don't train on your data (OpenAI's enterprise tier, Azure OpenAI) or deploy self-hosted models." },
    ],
    ctaHeadline: "Ready to add AI to your existing applications?",
    ctaDescription: "Tell us about your current software and where AI could make a difference. We'll identify the highest-impact integration and build it.",
  },
};

// ── Public API ──────────────────────────────────────────────────────────────

/**
 * Get rich service detail content for a given slug.
 * Returns undefined if we don't have custom content — the detail page
 * should still render with generic fallbacks.
 */
export function getServiceDetailContent(slug: string): ServiceDetailData | undefined {
  return serviceDetailMap[slug];
}

/**
 * Provide sensible default content for services that don't have custom
 * detail data yet. This ensures every service detail page renders fully
 * even if we haven't written specific content for it.
 */
export function getDefaultServiceDetailContent(serviceName: string, categoryName: string): ServiceDetailData {
  return {
    overviewParagraphs: [
      `${serviceName} is part of our ${categoryName} service line, designed to help businesses achieve measurable results through proven methodologies and modern technology. We approach every engagement with a focus on understanding your specific requirements before recommending solutions.`,
      `Our team brings deep experience across ${categoryName.toLowerCase()} projects of varying scale and complexity. Whether you're starting from scratch or improving existing systems, we deliver solutions that are practical, maintainable, and aligned with your business objectives.`,
      `Every engagement begins with a thorough discovery phase to ensure we understand your goals, constraints, and success criteria. This upfront investment in understanding pays dividends throughout the project lifecycle.`,
    ],
    features: [
      { title: "Requirements Analysis", description: "Structured discovery to define scope, priorities, and success criteria before any implementation work begins." },
      { title: "Solution Architecture", description: "Technical design that balances current needs with future scalability, documented and reviewed before development." },
      { title: "Iterative Development", description: "Agile delivery with regular demos and feedback cycles, ensuring the solution evolves based on real input." },
      { title: "Quality Assurance", description: "Comprehensive testing at every stage — unit tests, integration tests, and user acceptance testing." },
      { title: "Documentation", description: "Clear technical and user documentation that enables your team to understand and maintain the solution." },
      { title: "Knowledge Transfer", description: "Training sessions and handoff documentation to ensure your team can confidently manage the deliverables." },
    ],
    benefits: [
      { title: "Tailored Solution", description: "Built specifically for your requirements, not a one-size-fits-all approach." },
      { title: "Predictable Delivery", description: "Clear timelines, milestones, and communication throughout the engagement." },
      { title: "Reduced Risk", description: "Iterative approach with early feedback reduces the risk of building the wrong thing." },
      { title: "Long-Term Value", description: "Solutions designed for maintainability and growth, not just immediate needs." },
      { title: "Expert Guidance", description: "Access to specialists who have delivered similar projects across multiple industries." },
    ],
    useCases: [
      { title: "New Initiative", description: `Organizations looking to implement ${serviceName.toLowerCase()} for the first time and need a trusted partner to guide the process.` },
      { title: "Improvement Project", description: `Businesses with existing ${categoryName.toLowerCase()} capabilities that need optimization, modernization, or expansion.` },
      { title: "Strategic Investment", description: `Companies making a strategic investment in ${categoryName.toLowerCase()} to gain competitive advantage or operational efficiency.` },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Understanding your business context, requirements, constraints, and success criteria through structured workshops." },
      { step: "02", title: "Planning", description: "Detailed project plan with scope, timeline, resource allocation, and risk mitigation strategies." },
      { step: "03", title: "Design", description: "Solution design covering architecture, user experience, integrations, and technical specifications." },
      { step: "04", title: "Development", description: "Iterative implementation with biweekly demos and stakeholder feedback integration." },
      { step: "05", title: "Testing", description: "Thorough quality assurance including functional testing, performance testing, and user acceptance." },
      { step: "06", title: "Launch & Support", description: "Production deployment, team training, documentation delivery, and post-launch support period." },
    ],
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker"],
    deliverables: [
      "Production-ready deliverable",
      "Technical documentation",
      "User training and onboarding",
      "Source code and repository access",
      "Post-launch support period",
    ],
    faqs: [
      { question: `What makes Zeroboth's approach to ${serviceName.toLowerCase()} different?`, answer: "We focus on understanding your specific needs before prescribing solutions. Our iterative delivery approach means you see progress every two weeks and can course-correct based on real results, not assumptions." },
      { question: "How do you handle project scope changes?", answer: "We use an agile approach with clear sprint planning. Scope changes are evaluated for impact on timeline and budget, discussed transparently, and incorporated through formal change requests." },
      { question: "What ongoing support do you provide?", answer: "Every engagement includes a post-launch support period. We also offer ongoing maintenance and development plans for clients who need continued partnership." },
    ],
    ctaHeadline: `Ready to get started with ${serviceName.toLowerCase()}?`,
    ctaDescription: "Tell us about your project and goals. We'll scope the engagement and provide a clear plan with timeline and investment.",
  };
}
