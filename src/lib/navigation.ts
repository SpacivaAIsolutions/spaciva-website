// Single source for the site's service and industry directories: the navbar mega-menu, the
// footer, and the /services hub all render from these lists, so a new page only needs adding once.

export type NavLink = { label: string; href: string; desc: string };
export type NavGroup = { title: string; shortTitle: string; blurb: string; items: NavLink[] };

export const SERVICE_GROUPS: NavGroup[] = [
  {
    title: "AI Automation & Agents",
    shortTitle: "AI Automation",
    blurb: "Agents and automations that take repetitive work off your team, built on your data and monitored for the first month.",
    items: [
      { label: "AI Development", href: "/services/ai-development", desc: "What we build with AI, what it costs, and how to tell whether you need it." },
      { label: "AI Agents", href: "/services/ai-agent-development", desc: "Agents that handle support, intake, and document work, live in about 3 weeks." },
      { label: "AI Chatbots (RAG-powered)", href: "/services/rag-chatbot-development", desc: "Chatbots that answer from your own docs, cite sources, and escalate when unsure." },
      { label: "Workflow Automation", href: "/services/workflow-automation", desc: "Onboarding, reporting, data entry, and follow-ups automated end to end." },
      { label: "Document & Invoice Processing", href: "/services/document-invoice-processing", desc: "Invoices, POs, and contracts read, checked, and posted into your systems." },
      { label: "Email & Inbox Automation", href: "/services/email-inbox-automation", desc: "Shared inboxes sorted, routed, and drafted, with nothing sent outside your rules." },
      { label: "WhatsApp Automation", href: "/services/whatsapp-automation", desc: "Support, order updates, and lead capture on the official Business API." },
      { label: "CRM Automation", href: "/services/crm-automation", desc: "CRM data cleaned up, connected, and kept current without manual entry." },
      { label: "AI Assistants", href: "/services/ai-assistants", desc: "Assistants in Slack, Teams, or your own app that know your clients and process." },
      { label: "Generative AI & Custom LLMs", href: "/services/generative-ai-custom-llms", desc: "Model selection, retrieval, fine-tuning, and evaluation for teams with a product or data." },
    ],
  },
  {
    title: "Custom Software & Internal Tools",
    shortTitle: "Custom Software",
    blurb: "The systems automation runs on: CRMs, dashboards, ERPs, and internal tools you own outright.",
    items: [
      { label: "Custom Software Development", href: "/services/custom-software-development", desc: "Bespoke web applications, internal tools, and cloud platforms engineered to a fixed price." },
      { label: "CRM Development", href: "/services/crm-development", desc: "A CRM built around your data model and workflow when HubSpot or Salesforce don't fit." },
      { label: "Custom Dashboards", href: "/services/custom-dashboards", desc: "Ops and client-reporting dashboards on a real, auto-refreshing data layer." },
      { label: "Internal Business Tools", href: "/services/internal-business-tools", desc: "Admin panels, trackers, approval systems, and internal portals." },
      { label: "Excel to Web App", href: "/services/spreadsheet-to-web-app", desc: "Your Excel or Google Sheets file rebuilt as an app with logins and checks." },
      { label: "ERP Systems", href: "/services/erp-systems", desc: "Integrations and custom modules for NetSuite, Sage, Business Central, and other ERPs." },
      { label: "QuickBooks & Xero Integration", href: "/services/quickbooks-xero-integration", desc: "Custom accounting connections for when the app store connector falls short." },
      { label: "Inventory Management", href: "/services/inventory-management", desc: "One accurate stock number across every channel and location." },
      { label: "Business Intelligence", href: "/services/business-intelligence", desc: "A governed metric layer and self-serve analytics on top of your data." },
    ],
  },
  {
    title: "Web & Product Engineering",
    shortTitle: "Web & Product",
    blurb: "Web applications and SaaS products in Next.js, React, and Node, shipped in two-week loops.",
    items: [
      { label: "Web Applications (Next.js / React)", href: "/services/web-applications", desc: "Custom web apps built to a fixed price and handed over with tests and docs." },
      { label: "SaaS Platforms", href: "/services/saas-platforms", desc: "Multi-tenant B2B SaaS with billing and onboarding, without giving up equity." },
      { label: "Client Portals", href: "/services/client-portals", desc: "Portals where clients, vendors, and partners self-serve instead of emailing you." },
      { label: "Discovery Sprint", href: "/services/discovery-sprint", desc: "A fixed-fee scoping sprint that ends in a specification you own." },
      { label: "Software Project Rescue", href: "/services/software-project-rescue", desc: "We take over software when the developer who built it is gone." },
      { label: "Progressive Web Apps", href: "/guides/pwa-vs-native-app", desc: "Guide: when a PWA is enough and when you really need a native app." },
      { label: "UI/UX Design", href: "/guides/ux-for-internal-software", desc: "Guide: UX design for internal tools and B2B software." },
    ],
  },
  {
    title: "Cloud, Data & Managed Services",
    shortTitle: "Cloud & Data",
    blurb: "Pipelines, warehouses, forecasting, infrastructure, and the monthly plan that keeps it all running.",
    items: [
      { label: "Cloud & DevOps (AWS, Docker, CI/CD)", href: "/services/cloud-devops", desc: "Lower cloud bills, boring deploys, and alerts before customers notice." },
      { label: "Data Warehousing & ETL Pipelines", href: "/services/data-warehousing-etl", desc: "Ingestion, warehouse, orchestration, and monitoring, built and run for you." },
      { label: "Predictive Analytics", href: "/services/predictive-analytics", desc: "Churn, demand, and revenue forecasting, tested against a simple baseline first." },
      { label: "Ongoing Maintenance & AI Monitoring (retainer)", href: "/services/ai-monitoring-maintenance", desc: "Monitoring, tuning, and fixes on AI systems, ours or someone else's." },
    ],
  },
];

// Primary buyer groups first, then the sectors with a dedicated page.
export const INDUSTRY_LINKS: NavLink[] = [
  { label: "Agencies", href: "/industries/agencies", desc: "Client reporting, onboarding, lead routing, and inbox automation for agencies." },
  { label: "Professional Services", href: "/industries/professional-services", desc: "Document processing, intake, and client portals for accounting, legal, and consulting firms." },
  { label: "E-commerce & DTC", href: "/industries/retail-ecommerce", desc: "Inventory sync, order and support automation, and reporting for DTC brands." },
  { label: "Startups & SaaS", href: "/industries/startups", desc: "MVPs and SaaS platforms for founders, scoped before you commit." },
  { label: "Accounting Firms", href: "/industries/accounting-firms", desc: "Client documents, ledger sync, and document chasing for accounting and bookkeeping firms." },
  { label: "Finance & Accounting", href: "/industries/fintech", desc: "Ledger sync, invoice processing, and ERP integration for finance teams." },
  { label: "Manufacturing", href: "/industries/manufacturing", desc: "Inventory, ERP integration, and document automation for manufacturers." },
  { label: "Real Estate", href: "/industries/real-estate", desc: "Lead routing, CRM automation, and client portals for real-estate teams." },
];

export const CASE_STUDY_LINKS = [
  { title: "Unified Accounting", href: "/case-studies/unified-accounting", desc: "Multi-Platform Sync" },
  { title: "PartsFlow", href: "/case-studies/partsflow", desc: "Spare Parts Inventory" },
];

// Newest first. The /guides index and each guide's "more guides" list render from this.
export const GUIDES = [
  { title: "What a Progressive Web App Costs", href: "/guides/progressive-web-app-cost", desc: "Published prices from 14 firms, what offline use adds, and when an ordinary website will do.", published: "2027-01-02" },
  { title: "What Software Maintenance Costs a Year", href: "/guides/software-maintenance-cost", desc: "Published plans from 19 firms, why the 15% to 25% rule can mislead you, and a full year's bill worked out.", published: "2027-01-01" },
  { title: "What a Discovery Sprint Costs", href: "/guides/discovery-sprint-cost", desc: "Published prices from 21 firms, whether the fee comes off the build, and when you can skip it.", published: "2027-01-01" },
  { title: "Retool or Custom Internal Tools", href: "/guides/retool-vs-custom-internal-tools", desc: "What Retool costs at 10 to 100 people, when a custom build costs less, and what you can take if you leave.", published: "2027-01-01" },
  { title: "What UK Public Bodies Pay for AI and Chatbots", href: "/guides/uk-public-sector-ai-costs", desc: "140 published contracts for chatbots and AI note-taking tools, with the price and supplier of each.", published: "2027-01-01" },
  { title: "What to Automate First in a Small Business", href: "/guides/what-to-automate-first", desc: "Four questions for choosing, what your software may already do, and six everyday jobs ranked.", published: "2027-01-01" },
  { title: "What an AI Agent Costs to Build and Run", href: "/guides/ai-agent-cost", desc: "Nine firms' published prices, a worked monthly bill, and when renting an agent is cheaper than building one.", published: "2027-01-01" },
  { title: "What AI Automation Costs a Small Business", href: "/guides/ai-automation-cost", desc: "Published prices from 14 firms, what you'll pay every month, and the sums that show when it isn't worth it.", published: "2026-12-31" },
  { title: "Hiring AI Developers in India From the UK", href: "/guides/hire-ai-developers-in-india-from-uk", desc: "UK GDPR, VAT, R&D tax relief, and code ownership when your AI team is overseas, with questions to send any supplier.", published: "2026-12-31" },
  { title: "Offshore Software Development and Section 174", href: "/guides/section-174-offshore-software-development", desc: "How US tax rules treat software built abroad, with a calculator that compares an offshore quote with a US one.", published: "2026-12-31" },
  { title: "Hiring an AI Company in India From the UAE", href: "/guides/hire-ai-company-in-india-from-uae", desc: "VAT, contracts, data law, and working hours, and when a UAE-licensed firm is the better choice.", published: "2026-12-31" },
  { title: "UAE E-Invoicing With Custom Software", href: "/guides/uae-e-invoicing-custom-software", desc: "What your own system has to supply, what the accredited provider does, and the dates to plan around.", published: "2026-12-31" },
  { title: "AI Automation Agency vs Freelancer vs In-House", href: "/guides/ai-automation-agency-vs-freelancer-vs-in-house", desc: "Who should build it, worked out from the hours you lose each week and official pay figures.", published: "2026-12-30" },
  { title: "Zapier vs n8n vs Custom Code", href: "/guides/zapier-vs-n8n-vs-custom-code", desc: "The same month of work priced on Zapier, Make, and n8n, and a clear rule for when to move.", published: "2026-12-30" },
  { title: "How to Automate Client Reporting at an Agency", href: "/guides/automate-client-reporting-agency", desc: "What to automate, what a person should still write, which tool to buy, and how to check the numbers.", published: "2026-12-30" },
  { title: "What the WhatsApp Business API Costs", href: "/guides/whatsapp-business-api-cost", desc: "What Meta charges per message in the US, UK, UAE, and India, plus provider fees and a worked monthly bill.", published: "2026-12-30" },
  { title: "How to Scope an Automation Project", href: "/guides/scope-automation-project", desc: "Map one process before you ask for a quote, with a worked example and what paid discovery should include.", published: "2026-12-30" },
  { title: "Why Automations Break, and What Maintenance Covers", href: "/guides/automation-maintenance", desc: "Five common causes, what to do in the first hour, and when you can skip a maintenance plan.", published: "2026-12-30" },
  { title: "How to Keep Your CRM Up to Date Without Typing", href: "/guides/keep-crm-up-to-date", desc: "What to automate first, which system wins when two disagree, and how to avoid duplicates.", published: "2026-12-30" },
  { title: "Shopify and QuickBooks Inventory Sync: Fix the Errors", href: "/guides/shopify-quickbooks-inventory-sync", desc: "Why stock counts and order totals drift apart, a check you can do this week, and app versus custom build.", published: "2026-12-30" },
  { title: "How to Choose an AI Development Company", href: "/guides/choosing-ai-development-company", desc: "Nine questions to ask before you sign, what a good answer sounds like, and how to compare quotes.", published: "2026-12-29" },
  { title: "Invoice Automation Calculator: Is It Worth It?", href: "/guides/invoice-automation-calculator", desc: "Put in your own numbers to see what entering invoices by hand costs, and the most a build should cost you.", published: "2026-12-28", cta: "Open the calculator" },
  { title: "RAG vs Fine-Tuning vs Prompting, Explained", href: "/guides/rag-vs-fine-tuning-vs-prompting", desc: "Five ways to make a model work on your problem, ordered by cost, and how to tell which one you need.", published: "2026-10-29" },
  { title: "Workflow Automation or AI Agent? How to Choose", href: "/guides/automation-vs-ai-agent", desc: "Most processes need automation, not an agent. A practical test for telling the two apart.", published: "2026-10-29" },
  { title: "Build vs License a CRM: The Five-Year Cost Math", href: "/guides/build-vs-license-crm", desc: "Why build-cost-versus-annual-licence is the wrong comparison, and the arithmetic to run instead.", published: "2026-10-29" },
  { title: "UX Design for Internal Tools & B2B Software", href: "/guides/ux-for-internal-software", desc: "Design for software people have to use, not choose, and the symptoms that show it's failing.", published: "2026-08-26" },
  { title: "PWA vs Native App: Differences, Pros and Cons", href: "/guides/pwa-vs-native-app", desc: "Cost, offline use, notifications, app stores, and iPhone limits compared, with five questions to help you choose.", published: "2026-08-25" },
];
