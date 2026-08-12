import type { ReactNode } from "react";
import { KanbanPreview } from "./KanbanPreview";
import { MetricsGridPreview } from "./MetricsGridPreview";
import { CalendarPreview } from "./CalendarPreview";
import { TablePreview } from "./TablePreview";
import { ChatPreview } from "./ChatPreview";
import { MediaGridPreview } from "./MediaGridPreview";
import { FileManagerPreview } from "./FileManagerPreview";
import { InboxPreview } from "./InboxPreview";
import { StorePreview } from "./StorePreview";
import { EditorPreview } from "./EditorPreview";

/**
 * Returns a solution-specific visual preview for the given slug, or null
 * if none is configured. These are illustrative UI mockups only — sample
 * data hardcoded in each component — not wired to any real backend or the
 * Solution record's actual content. Detail page renders this in a "How it
 * looks" section, only when a preview exists for that slug.
 */
export function getSolutionPreview(slug: string): ReactNode | null {
  switch (slug) {
    case "crm":
      return (
        <KanbanPreview
          columns={[
            { title: "New Lead", accent: "#3D63FF", items: [{ title: "Acme Corp", meta: "$12,000" }, { title: "Nova Retail", meta: "$4,500" }] },
            { title: "Contacted", accent: "#22D3EE", items: [{ title: "Bright Labs", meta: "$8,200" }] },
            { title: "Proposal Sent", accent: "#8B5CF6", items: [{ title: "Kestrel Inc", meta: "$21,000" }, { title: "Fenwick Co", meta: "$6,750" }] },
            { title: "Won", accent: "#10B981", items: [{ title: "Harbor Group", meta: "$15,300" }] },
          ]}
        />
      );
    case "recruitment":
      return (
        <KanbanPreview
          columns={[
            { title: "Applied", accent: "#3D63FF", items: [{ title: "J. Ramirez", meta: "Product Designer" }, { title: "A. Kim", meta: "Backend Engineer" }] },
            { title: "Screening", accent: "#22D3EE", items: [{ title: "M. Osei", meta: "Sales Lead" }] },
            { title: "Interview", accent: "#8B5CF6", items: [{ title: "T. Novak", meta: "Product Designer" }] },
            { title: "Offer", accent: "#10B981", items: [{ title: "R. Singh", meta: "Backend Engineer" }] },
          ]}
        />
      );
    case "project":
      return (
        <KanbanPreview
          columns={[
            { title: "Backlog", accent: "#6B7280", items: [{ title: "Redesign onboarding" }, { title: "Audit page speed" }] },
            { title: "In Progress", accent: "#3D63FF", items: [{ title: "API rate limiting" }, { title: "Q3 report export" }] },
            { title: "Review", accent: "#8B5CF6", items: [{ title: "Mobile nav fix" }] },
            { title: "Done", accent: "#10B981", items: [{ title: "Billing page redesign" }] },
          ]}
        />
      );
    case "support":
    case "helpdesk":
      return (
        <KanbanPreview
          columns={[
            { title: "New", accent: "#3D63FF", items: [{ title: "Can't reset password", meta: "High" }, { title: "Invoice question", meta: "Low" }] },
            { title: "In Progress", accent: "#22D3EE", items: [{ title: "Export not working", meta: "Medium" }] },
            { title: "Waiting on Customer", accent: "#8B5CF6", items: [{ title: "Feature request follow-up", meta: "Low" }] },
            { title: "Resolved", accent: "#10B981", items: [{ title: "Login issue", meta: "High" }] },
          ]}
        />
      );

    case "erp":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Revenue (MTD)", value: "$482K", delta: "+6.2%", deltaUp: true },
            { label: "Open Purchase Orders", value: "34", delta: "-3", deltaUp: true },
            { label: "Headcount", value: "128", delta: "+4", deltaUp: true },
            { label: "Inventory Value", value: "$1.2M", delta: "-1.4%", deltaUp: false },
          ]}
        />
      );
    case "finance":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Revenue (MTD)", value: "$482K", delta: "+6.2%", deltaUp: true },
            { label: "Expenses (MTD)", value: "$291K", delta: "+2.1%", deltaUp: false },
            { label: "Net Cash Flow", value: "$191K", delta: "+11%", deltaUp: true },
            { label: "Outstanding Invoices", value: "$64K", delta: "-8%", deltaUp: true },
          ]}
          chart={[40, 55, 48, 62, 58, 70, 66, 74]}
        />
      );
    case "analytics":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Page Views (7d)", value: "24.8K", delta: "+9.4%", deltaUp: true },
            { label: "Unique Visitors", value: "6.1K", delta: "+5.2%", deltaUp: true },
            { label: "Avg. Session", value: "3m 42s", delta: "+0:18", deltaUp: true },
            { label: "Bounce Rate", value: "38%", delta: "-2.1%", deltaUp: true },
          ]}
          chart={[22, 35, 28, 44, 39, 52, 47, 61]}
        />
      );

    case "booking":
      return <CalendarPreview showSlots />;
    case "calendar":
      return <CalendarPreview />;

    case "inventory":
      return (
        <TablePreview
          columns={["Product", "SKU", "Warehouse", "Qty"]}
          rows={[
            { cells: ["Wireless Mouse", "WM-2201", "East", "142"], status: "ok" },
            { cells: ["USB-C Cable 2m", "UC-1105", "East", "18"], status: "low" },
            { cells: ["Laptop Stand", "LS-3390", "West", "0"], status: "out" },
            { cells: ["Desk Mat", "DM-0872", "West", "76"], status: "ok" },
          ]}
        />
      );

    case "chatbot":
      return <ChatPreview />;

    case "video":
      return <MediaGridPreview />;

    case "files":
    case "drive":
      return <FileManagerPreview />;

    case "mail":
      return <InboxPreview />;

    case "ecommerce":
      return <StorePreview />;

    case "cms":
    case "editor":
      return <EditorPreview />;

    // ---- Remaining 78 solutions: reusing the same 10 components ----

    case "leads":
    case "pipeline":
      return (
        <KanbanPreview
          columns={[
            { title: "New", accent: "#3D63FF", items: [{ title: "Priya Shah", meta: "Website form" }, { title: "Tom Reilly", meta: "Referral" }] },
            { title: "Qualified", accent: "#22D3EE", items: [{ title: "Dana Vu", meta: "Website form" }] },
            { title: "Engaged", accent: "#8B5CF6", items: [{ title: "Marcus Lee", meta: "Event" }] },
            { title: "Converted", accent: "#10B981", items: [{ title: "Ella Torres", meta: "Referral" }] },
          ]}
        />
      );
    case "tickets":
      return (
        <KanbanPreview
          columns={[
            { title: "Open", accent: "#3D63FF", items: [{ title: "GA-1042", meta: "General admission" }] },
            { title: "Checked In", accent: "#22D3EE", items: [{ title: "GA-1039", meta: "VIP" }, { title: "GA-1040", meta: "General admission" }] },
            { title: "Cancelled", accent: "#6B7280", items: [{ title: "GA-1031", meta: "General admission" }] },
          ]}
        />
      );
    case "roadmap":
      return (
        <KanbanPreview
          columns={[
            { title: "Planned", accent: "#6B7280", items: [{ title: "Bulk export" }, { title: "Dark mode" }] },
            { title: "In Progress", accent: "#3D63FF", items: [{ title: "Mobile app" }] },
            { title: "Shipped", accent: "#10B981", items: [{ title: "SSO support" }, { title: "API v2" }] },
          ]}
        />
      );
    case "deploy":
      return (
        <KanbanPreview
          columns={[
            { title: "Build", accent: "#6B7280", items: [{ title: "main @ a3f21c" }] },
            { title: "Test", accent: "#3D63FF", items: [{ title: "main @ 9be014" }] },
            { title: "Staging", accent: "#8B5CF6", items: [{ title: "main @ 7cd882" }] },
            { title: "Live", accent: "#10B981", items: [{ title: "main @ 4f1a09" }] },
          ]}
        />
      );
    case "launchpad":
      return (
        <KanbanPreview
          columns={[
            { title: "Planning", accent: "#6B7280", items: [{ title: "Q3 pricing update" }] },
            { title: "Building", accent: "#3D63FF", items: [{ title: "Mobile app launch" }] },
            { title: "Launched", accent: "#10B981", items: [{ title: "New onboarding flow" }] },
          ]}
        />
      );
    case "partners":
      return (
        <KanbanPreview
          columns={[
            { title: "Applied", accent: "#6B7280", items: [{ title: "Northwind Co" }] },
            { title: "Onboarding", accent: "#3D63FF", items: [{ title: "Blue Ridge Partners" }] },
            { title: "Active", accent: "#10B981", items: [{ title: "Solstice Group" }, { title: "Cedar & Co" }] },
          ]}
        />
      );
    case "workflow":
      return (
        <KanbanPreview
          columns={[
            { title: "Triggered", accent: "#6B7280", items: [{ title: "New signup" }] },
            { title: "Processing", accent: "#3D63FF", items: [{ title: "Sync to CRM" }] },
            { title: "Complete", accent: "#10B981", items: [{ title: "Welcome email sent" }, { title: "Account provisioned" }] },
          ]}
        />
      );
    case "modpanel":
      return (
        <KanbanPreview
          columns={[
            { title: "Flagged", accent: "#3D63FF", items: [{ title: "Post #4821", meta: "Reported: spam" }] },
            { title: "Reviewing", accent: "#8B5CF6", items: [{ title: "Post #4819", meta: "Reported: abuse" }] },
            { title: "Resolved", accent: "#10B981", items: [{ title: "Post #4810", meta: "Approved" }] },
          ]}
        />
      );
    case "whiteboard":
      return (
        <KanbanPreview
          columns={[
            { title: "Ideas", accent: "#6B7280", items: [{ title: "Redesign empty states" }] },
            { title: "Discussing", accent: "#3D63FF", items: [{ title: "Onboarding v2 concept" }] },
            { title: "Decided", accent: "#10B981", items: [{ title: "New pricing layout" }] },
          ]}
        />
      );

    case "hr":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Headcount", value: "128", delta: "+4", deltaUp: true },
            { label: "Open Roles", value: "6", delta: "-2", deltaUp: true },
            { label: "PTO Requests", value: "9", delta: "+3", deltaUp: false },
            { label: "Avg. Tenure", value: "2.4 yrs", delta: "+0.2", deltaUp: true },
          ]}
        />
      );
    case "ai":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Requests (24h)", value: "18.2K", delta: "+12%", deltaUp: true },
            { label: "Avg. Latency", value: "312ms", delta: "-18ms", deltaUp: true },
            { label: "Error Rate", value: "0.4%", delta: "-0.1%", deltaUp: true },
            { label: "Cost (MTD)", value: "$1,204", delta: "+9%", deltaUp: false },
          ]}
        />
      );
    case "iot":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Devices Online", value: "482", delta: "+3", deltaUp: true },
            { label: "Devices Offline", value: "6", delta: "-2", deltaUp: true },
            { label: "Avg. Battery", value: "74%", delta: "-2%", deltaUp: false },
            { label: "Alerts (24h)", value: "3", delta: "-5", deltaUp: true },
          ]}
        />
      );
    case "ads":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Spend (MTD)", value: "$9,420", delta: "+6%", deltaUp: false },
            { label: "Conversions", value: "312", delta: "+18%", deltaUp: true },
            { label: "CPA", value: "$30.20", delta: "-9%", deltaUp: true },
            { label: "ROAS", value: "3.4x", delta: "+0.3x", deltaUp: true },
          ]}
          chart={[30, 42, 38, 50, 46, 58, 54, 63]}
        />
      );
    case "marketing":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Campaigns Active", value: "5", delta: "+1", deltaUp: true },
            { label: "Email Open Rate", value: "42%", delta: "+3%", deltaUp: true },
            { label: "New Leads (7d)", value: "212", delta: "+14%", deltaUp: true },
            { label: "Conversion Rate", value: "3.8%", delta: "+0.4%", deltaUp: true },
          ]}
        />
      );
    case "status":
    case "monitor":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Uptime (30d)", value: "99.98%", delta: "+0.02%", deltaUp: true },
            { label: "Avg. Response", value: "184ms", delta: "-12ms", deltaUp: true },
            { label: "Open Incidents", value: "0", delta: "0", deltaUp: true },
            { label: "Alerts (7d)", value: "2", delta: "-4", deltaUp: true },
          ]}
        />
      );
    case "experiments":
    case "lab":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Active Tests", value: "3", delta: "+1", deltaUp: true },
            { label: "Variant B Lift", value: "+7.2%", delta: "+1.1%", deltaUp: true },
            { label: "Confidence", value: "96%", delta: "+4%", deltaUp: true },
            { label: "Sample Size", value: "14.2K", delta: "+2.1K", deltaUp: true },
          ]}
        />
      );
    case "dataview":
    case "metrics":
    case "insights":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Weekly Active Users", value: "8.4K", delta: "+5.6%", deltaUp: true },
            { label: "Retention (D30)", value: "61%", delta: "+2%", deltaUp: true },
            { label: "Avg. Revenue/User", value: "$18.40", delta: "+$1.10", deltaUp: true },
            { label: "Churn Rate", value: "2.1%", delta: "-0.3%", deltaUp: true },
          ]}
          chart={[35, 40, 38, 46, 44, 52, 50, 58]}
        />
      );
    case "seo":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Avg. Position", value: "8.2", delta: "-1.4", deltaUp: true },
            { label: "Indexed Pages", value: "1,204", delta: "+32", deltaUp: true },
            { label: "Organic Clicks (7d)", value: "6.8K", delta: "+11%", deltaUp: true },
            { label: "Backlinks", value: "342", delta: "+9", deltaUp: true },
          ]}
        />
      );
    case "wallet":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Total Balance", value: "$42,180", delta: "+3.1%", deltaUp: true },
            { label: "Transactions (24h)", value: "218", delta: "+14", deltaUp: true },
            { label: "Pending Payouts", value: "$3,400", delta: "-$600", deltaUp: true },
            { label: "Active Wallets", value: "1,842", delta: "+22", deltaUp: true },
          ]}
        />
      );
    case "billing":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "MRR", value: "$28,400", delta: "+4.2%", deltaUp: true },
            { label: "Outstanding", value: "$2,100", delta: "-8%", deltaUp: true },
            { label: "Overdue Invoices", value: "3", delta: "-2", deltaUp: true },
            { label: "Churned (MTD)", value: "$640", delta: "+$120", deltaUp: false },
          ]}
        />
      );
    case "portal":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Active Users (24h)", value: "1,204", delta: "+6%", deltaUp: true },
            { label: "Connected Apps", value: "8", delta: "+1", deltaUp: true },
            { label: "Support Tickets", value: "2", delta: "-3", deltaUp: true },
            { label: "Avg. Session", value: "6m 12s", delta: "+0:40", deltaUp: true },
          ]}
        />
      );

    case "events":
      return <CalendarPreview showSlots />;
    case "conference":
    case "scheduler":
      return <CalendarPreview showSlots />;

    case "scanner":
    case "scannerhub":
      return (
        <TablePreview
          columns={["Target", "Type", "Last Scan", "Findings"]}
          rows={[
            { cells: ["api.internal", "API", "2h ago", "0 critical"], status: "ok" },
            { cells: ["app.internal", "Web App", "6h ago", "2 medium"], status: "low" },
            { cells: ["legacy-service", "Service", "3d ago", "1 critical"], status: "out" },
          ]}
        />
      );
    case "vpn":
    case "sso":
      return (
        <TablePreview
          columns={["User", "Device", "Location", "Connected"]}
          rows={[
            { cells: ["j.ramirez", "MacBook Pro", "New York", "2h ago"] },
            { cells: ["a.kim", "iPhone 15", "Seoul", "14m ago"] },
            { cells: ["m.osei", "ThinkPad X1", "London", "1d ago"] },
          ]}
        />
      );
    case "login":
      return (
        <TablePreview
          columns={["User", "IP Address", "Result", "Time"]}
          rows={[
            { cells: ["priya.shah", "104.28.x.x", "Success", "2m ago"] },
            { cells: ["unknown", "91.203.x.x", "Failed", "18m ago"] },
            { cells: ["tom.reilly", "76.14.x.x", "Success", "1h ago"] },
          ]}
        />
      );
    case "access":
      return (
        <TablePreview
          columns={["User", "Role", "System", "Granted"]}
          rows={[
            { cells: ["dana.vu", "Admin", "Billing", "Jan 2026"] },
            { cells: ["marcus.lee", "Editor", "CMS", "Mar 2026"] },
            { cells: ["ella.torres", "Viewer", "Analytics", "Jun 2026"] },
          ]}
        />
      );
    case "watcher":
    case "devlogs":
      return (
        <TablePreview
          columns={["Timestamp", "Service", "Level", "Message"]}
          rows={[
            { cells: ["12:04:11", "api", "info", "Deployed v2.4.1"] },
            { cells: ["11:58:02", "worker", "warn", "Queue depth elevated"] },
            { cells: ["11:40:19", "api", "error", "Timeout on /export"] },
          ]}
        />
      );
    case "directory":
      return (
        <TablePreview
          columns={["Name", "Role", "Team", "Location"]}
          rows={[
            { cells: ["Priya Shah", "Product Manager", "Product", "New York"] },
            { cells: ["Tom Reilly", "Engineer", "Platform", "Remote"] },
            { cells: ["Dana Vu", "Designer", "Design", "London"] },
          ]}
        />
      );
    case "devtools":
      return (
        <TablePreview
          columns={["Key Name", "Scope", "Last Used", "Requests (24h)"]}
          rows={[
            { cells: ["prod-key-01", "Full access", "3m ago", "8,204"] },
            { cells: ["staging-key", "Read only", "1h ago", "412"] },
            { cells: ["mobile-key", "Limited", "6h ago", "1,908"] },
          ]}
        />
      );
    case "logistics":
      return (
        <TablePreview
          columns={["Order", "Carrier", "Status", "ETA"]}
          rows={[
            { cells: ["#10231", "FastFreight", "In Transit", "Tomorrow"], status: "ok" },
            { cells: ["#10228", "FastFreight", "Delayed", "2 days"], status: "low" },
            { cells: ["#10219", "RegionalEx", "Delivered", "—"], status: "ok" },
          ]}
        />
      );
    case "clients":
      return (
        <TablePreview
          columns={["Client", "Owner", "Status", "Last Contact"]}
          rows={[
            { cells: ["Acme Corp", "Priya Shah", "Healthy", "2d ago"], status: "ok" },
            { cells: ["Nova Retail", "Tom Reilly", "At Risk", "9d ago"], status: "low" },
            { cells: ["Kestrel Inc", "Dana Vu", "Healthy", "1d ago"], status: "ok" },
          ]}
        />
      );
    case "affiliates":
      return (
        <TablePreview
          columns={["Affiliate", "Referrals", "Earnings", "Tier"]}
          rows={[
            { cells: ["Marcus Lee", "42", "$1,260", "Gold"] },
            { cells: ["Ella Torres", "18", "$540", "Silver"] },
            { cells: ["J. Ramirez", "9", "$270", "Bronze"] },
          ]}
        />
      );
    case "timesheet":
      return (
        <TablePreview
          columns={["Employee", "Project", "Hours", "Status"]}
          rows={[
            { cells: ["Priya Shah", "Website Redesign", "32.5", "Approved"], status: "ok" },
            { cells: ["Tom Reilly", "API Migration", "38.0", "Pending"], status: "low" },
            { cells: ["Dana Vu", "Mobile App", "29.0", "Approved"], status: "ok" },
          ]}
        />
      );
    case "quotes":
      return (
        <TablePreview
          columns={["Quote #", "Client", "Amount", "Status"]}
          rows={[
            { cells: ["Q-2201", "Acme Corp", "$12,400", "Accepted"], status: "ok" },
            { cells: ["Q-2202", "Nova Retail", "$4,800", "Sent"], status: "low" },
            { cells: ["Q-2198", "Kestrel Inc", "$21,000", "Viewed"], status: "low" },
          ]}
        />
      );
    case "resume":
      return (
        <TablePreview
          columns={["Candidate", "Role", "Fit Score", "Status"]}
          rows={[
            { cells: ["J. Ramirez", "Product Designer", "94%", "Shortlisted"], status: "ok" },
            { cells: ["A. Kim", "Backend Engineer", "88%", "Shortlisted"], status: "ok" },
            { cells: ["M. Osei", "Sales Lead", "61%", "Reviewing"], status: "low" },
          ]}
        />
      );
    case "register":
      return (
        <TablePreview
          columns={["Name", "Email", "Signed Up", "Verified"]}
          rows={[
            { cells: ["Priya Shah", "priya@acme.com", "2m ago", "Yes"], status: "ok" },
            { cells: ["Tom Reilly", "tom@nova.com", "1h ago", "Pending"], status: "low" },
            { cells: ["Dana Vu", "dana@kestrel.com", "3h ago", "Yes"], status: "ok" },
          ]}
        />
      );
    case "profile":
      return (
        <TablePreview
          columns={["Field", "Value", "Visibility"]}
          rows={[
            { cells: ["Display Name", "Priya Shah", "Public"] },
            { cells: ["Email", "priya@acme.com", "Private"] },
            { cells: ["Bio", "Product manager, ex-Nova", "Public"] },
          ]}
        />
      );
    case "internals":
    case "tools":
      return (
        <TablePreview
          columns={["Tool", "Category", "Last Used"]}
          rows={[
            { cells: ["Invoice Generator", "Finance", "1h ago"] },
            { cells: ["Slug Checker", "Content", "3h ago"] },
            { cells: ["Access Auditor", "Security", "1d ago"] },
          ]}
        />
      );
    case "community":
    case "forum":
      return (
        <TablePreview
          columns={["Thread", "Category", "Replies", "Last Activity"]}
          rows={[
            { cells: ["How do I connect the API?", "Developers", "12", "2h ago"] },
            { cells: ["Feature request: dark mode", "Ideas", "34", "5h ago"] },
            { cells: ["Billing question", "Support", "3", "1d ago"] },
          ]}
        />
      );

    case "connect":
      return <ChatPreview />;

    case "academy":
    case "learning":
    case "training":
    case "traininghub":
      return <MediaGridPreview />;
    case "design":
      return <MediaGridPreview />;

    case "notes":
    case "vault":
    case "library":
    case "devportal":
    case "archive":
    case "workspace":
      return <FileManagerPreview />;

    case "notifications":
    case "survey":
    case "feedback":
    case "feedbackhub":
    case "social":
    case "alerts":
      return <InboxPreview />;

    case "dashboard":
      return (
        <MetricsGridPreview
          tiles={[
            { label: "Active Users (24h)", value: "1,204", delta: "+6%", deltaUp: true },
            { label: "Revenue (MTD)", value: "$28,400", delta: "+4.2%", deltaUp: true },
            { label: "Open Tickets", value: "5", delta: "-3", deltaUp: true },
            { label: "System Uptime", value: "99.98%", delta: "+0.02%", deltaUp: true },
          ]}
          chart={[30, 42, 38, 50, 46, 58, 54, 63]}
        />
      );
    case "shop":
      return <StorePreview />;

    case "apphub":
      return <StorePreview />;

    case "blog":
    case "docs":
    case "cmsbuilder":
    case "newsroom":
    case "translator":
      return <EditorPreview />;

    case "tasks":
      return (
        <KanbanPreview
          columns={[
            { title: "To Do", accent: "#6B7280", items: [{ title: "Renew domain" }, { title: "Update pricing page" }] },
            { title: "Doing", accent: "#3D63FF", items: [{ title: "Draft Q3 newsletter" }] },
            { title: "Done", accent: "#10B981", items: [{ title: "Fix footer links" }] },
          ]}
        />
      );

    default:
      return null;
  }
}
