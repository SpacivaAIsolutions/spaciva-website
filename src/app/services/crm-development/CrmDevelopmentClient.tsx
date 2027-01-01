"use client";

import Link from "@/components/SiteLink";
import {
  ArrowRight,
  Home, Users, Percent,
  ShieldCheck, Cloud,
  Lock, FolderGit2,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PlainTable } from "@/components/AiDevelopmentPage";
import AnimatedCtaButton from "@/components/AnimatedCtaButton";
import CaseStudyCards from "@/components/CaseStudyCards";
import SpecPanel from "@/components/SpecPanel";

const SPEC_ITEMS = [
  { section: "Stack", label: "Frontend", value: "Next.js · React · TypeScript" },
  { section: "Stack", label: "Backend", value: "Node · Python · REST and GraphQL APIs" },
  { section: "Stack", label: "Data", value: "PostgreSQL · MySQL · Redis" },
  { section: "Stack", label: "Auth", value: "Role-based access, SSO, audit logging" },
  { section: "Delivery", label: "Hosting", value: "Your cloud account, your region" },
  { section: "Delivery", label: "Integrations", value: "Email, calendar, billing, telephony, WhatsApp, e-signature" },
  { section: "Delivery", label: "Typical first release", value: "Scoped once we've seen your data model" },
  { section: "Delivery", label: "Engagement", value: "Fixed scope, retainer, or embedded team" },
  { section: "Delivery", label: "Base", value: "Ahmedabad, India · 2–3 hr daily US & UK overlap" },
  { section: "Ownership", label: "You own", value: "Source code, database, deployment pipeline, documentation" },
];

const TESTS = [
  {
    n: "01",
    title: "Your core object isn’t a contact, a company, or a deal",
    desc: "Standard CRMs are built around people and opportunities. If the thing your business actually revolves around is a property, a shipment, a candidate placement, a matter, a vessel, a production run, or a patient episode, you’ll spend forever bending custom objects into a shape they resist, and every report, permission, and automation inherits that distortion.",
  },
  {
    n: "02",
    title: "Your process has real structural complexity",
    desc: "Not “we have a lot of steps”, everyone does, and workflow builders handle that. Structural complexity means multi-party relationships where several sides of a transaction each need their own view, dependencies between records that must stay consistent, rules that vary by jurisdiction or contract, or stages that can run concurrently rather than in sequence. This is where configuration stops and engineering starts.",
  },
  {
    n: "03",
    title: "Per-seat licensing has stopped making sense",
    desc: "If you need to give access to a hundred field staff, a network of contractors, or your own clients, per-seat pricing scales badly against you fast. At that point the licence cost over a few years exceeds the build cost, and you own nothing at the end of it. It’s a spreadsheet question rather than a technical one.",
  },
  {
    n: "04",
    title: "The CRM is part of your product",
    desc: "If your clients log in to it, if it’s white-labelled, or if it’s a feature of what you sell rather than a tool you use internally, you can’t build it on someone else’s platform and pricing. That’s product engineering, and it needs to be owned.",
  },
];

const REAL_ESTATE_ITEMS = [
  "Properties as first-class records rather than notes on a contact",
  "Listings, viewings, offers, and chains tracked as related entities",
  "Buyer and seller sides of the same transaction, with separate views and separate permissions",
  "Commission splits calculated rather than typed",
  "Portal feeds, e-signature, and document packs handled inside the system instead of alongside it",
];

const PROCESS = [
  { step: "01", title: "Data model and discovery", duration: "1–2 weeks", desc: "The most important stage, and the one most vendors rush. We map your entities, relationships, states, and rules before anything is designed. A CRM built on the wrong data model can be redesigned visually but not structurally, and that’s the mistake that can’t be fixed cheaply later." },
  { step: "02", title: "Fixed scope and price", duration: "3–5 days", desc: "A written specification, a fixed price, a delivery date, and an explicit list of what’s out of scope for the first release. Approved before any code is written." },
  { step: "03", title: "Core build", duration: "scoped per project", desc: "The data layer, permissions, and core workflows first. You see working software on your own data early rather than a design mockup that becomes something else." },
  { step: "04", title: "Integrations", duration: "concurrent", desc: "Email, calendar, billing, telephony, e-signature, WhatsApp, and your existing systems, with proper error handling rather than a nightly sync that fails silently." },
  { step: "05", title: "Migration and rollout", duration: "1–2 weeks", desc: "Covered in detail below. It’s the stage that most often decides whether the project succeeds." },
  { step: "06", title: "Live, then maintained", duration: "ongoing", desc: "Monitoring, backups, dependency and security updates, and new feature work on a monthly plan with a named engineer. A custom CRM is a long-term commitment, not a delivery." },
];

const MIGRATION_PRINCIPLES = [
  { title: "Migrate the data, not the mess", desc: "A migration is the one moment you can leave a decade of duplicates, dead fields, and inconsistent values behind. It’s easier to clean records on the way in than to fix them once people are working on them." },
  { title: "Run in parallel before switching", desc: "The old system stays live while the new one is used alongside it for real work. It costs a few extra weeks and it’s the difference between a rollout and an incident." },
  { title: "Migrate history, not just current state", desc: "A CRM without last year’s context is a CRM your team doesn’t trust and quietly works around. Closed deals, old notes, and past correspondence matter more to adoption than any feature." },
  { title: "Train on the real thing", desc: "People learn a system on their own accounts and their own records, not on demo data. Sessions by role, plus written documentation they can actually search afterwards." },
  { title: "Expect a dip", desc: "Work slows down for a while after any CRM change. Plan for it, and don’t go live in your busiest month." },
];

const OWNERSHIP_BLOCKS = [
  { title: "Source code and database", desc: "Everything, in your repository, on final payment. No proprietary framework, no runtime licence, no component that stops working if we do.", icon: FolderGit2 },
  { title: "Your infrastructure", desc: "It runs in your cloud account, in your chosen region, on your billing. You can revoke our access at any point and it keeps running.", icon: Cloud },
  { title: "Documentation built for a stranger", desc: "Architecture, data model, deployment, and runbooks written so a developer who has never met us can take it over. That's the test, not whether documentation exists, but whether someone else can use it.", icon: ShieldCheck },
  { title: "No lock-in by design", desc: "If you move to another agency or hire in-house, that's a normal outcome, not a failure. We'd rather be kept because the work is good.", icon: Lock },
];

const ENGAGEMENT_MODELS = [
  { label: "Fixed scope", bestFor: "A defined first release", commitment: "Per project", youGet: "Written spec, fixed price, fixed date", typical: "Core CRM build, migration", from: "Scoped and quoted after we've seen your data model" },
  { label: "Monthly retainer", bestFor: "Continuous development after launch", commitment: "Rolling monthly", youGet: "Set capacity each month, reprioritised as you need", typical: "Feature work, integrations, scaling", from: "Sized to your capacity needs" },
  { label: "Embedded team", bestFor: "Extending your own engineering team", commitment: "Rolling monthly", youGet: "Named engineers in your process and tooling", typical: "Long-running product development", from: "Sized to your team" },
];

const FAQS = [
  {
    q: "Is bespoke CRM development the same as custom CRM development?",
    a: "Yes. Bespoke is the more common word in the UK and custom in the US. Both mean a system built around your own process and owned by you, rather than a licence for a standard product.",
  },
  {
    q: "Our team copies data between systems by hand. Do we need a new CRM?",
    a: "Usually not. If your CRM fits how you work and only the updating is manual, connecting your tools is quicker and cheaper than replacing it. That's CRM automation, and we'd start there. A new CRM makes sense when the records themselves don't fit.",
  },
  {
    q: "Should we build a custom CRM or use HubSpot or Salesforce?",
    a: "Use the platform unless your core object isn’t a contact or a deal, your process has real structural complexity, per-seat licensing has stopped scaling for you, or the CRM is part of what you sell. If none of those apply, configuring what you have will cost less and serve you better.",
  },
  {
    q: "What does custom CRM development cost?",
    a: "Published prices start at about £10,000, or $25,000, for a small custom CRM and pass $100,000 for a large one. Our custom software typically runs from $8,000 to $45,000 or more. The price depends on how many record types, user roles, and connections you need. You get a fixed price in writing before any code is written.",
  },
  {
    q: "How long does it take?",
    a: "Other firms publish 8 to 16 weeks for a first version. Ours depends on your record types, user roles, and connections, so we give you a date in writing after one to two weeks of discovery. You’ll see working software on your own data early, not only at the end.",
  },
  {
    q: "Can HubSpot or Zoho hold our own record types?",
    a: "Yes, on the right plan. HubSpot calls them custom objects and needs an Enterprise subscription. Zoho CRM calls them custom modules and includes them from its Standard plan. Try that first. A custom build makes sense when the links between those records, or who can see them, are the hard part.",
  },
  {
    q: "Is a custom CRM worth it for a small business?",
    a: "Usually not. With about ten users and a normal sales process, a standard CRM is cheaper and faster to start. It can be worth it for a small firm when the main record isn't a contact or a deal, when many outside people need access, or when the CRM is part of what you sell.",
  },
  {
    q: "Can we migrate our existing data?",
    a: "Yes, including history, closed deals, old notes, past correspondence. History matters more to adoption than most people expect. Migration is also the one moment you can leave duplicates and dead fields behind rather than importing them.",
  },
  {
    q: "Will it work on phones for field staff?",
    a: "Yes, if we plan for it from the start. We build web-based systems that open in a phone's browser, so there's nothing to install from an app store. Tell us early if people work without a signal, because saving work offline is a bigger job and changes the price.",
  },
  {
    q: "How is our customer data protected?",
    a: "Each role sees only the records it should, changes are logged, and the system runs in your own cloud account and region, so you control access and can remove ours. If your clients require a supplier with a formal security certification, tell us on the first call so we can say whether we fit.",
  },
  {
    q: "Do you have a published CRM case study?",
    a: "Not yet. Our two published case studies are PartsFlow, a stock system for a spare-parts distributor, and Unified Accounting, which connects 12+ accounting and ERP platforms. They cover custom data models, bulk data imports, and syncing between systems, but they aren't CRMs. If a published CRM project is a must for you, we're not the right choice today.",
  },
  {
    q: "What happens if we stop working with you?",
    a: "Everything runs in your accounts on your infrastructure, with source code and documentation written so a developer who's never met us can take over. You can revoke our access and nothing stops.",
  },
  {
    q: "Who maintains it afterwards?",
    a: "Us on a monthly plan, or your own team. Either way you get documentation built for handover. What you shouldn't do is treat a custom CRM as a one-off cost, it needs a permanent maintenance line, and any vendor not saying that upfront is leaving it for you to discover.",
  },
  {
    q: "Can it integrate with the tools we already use?",
    a: "Yes, email, calendar, billing, telephony, e-signature, WhatsApp, accounting, and your existing systems. Custom builds are usually easier to integrate than platforms, because you're not limited to what a marketplace happens to offer.",
  },
  {
    q: "Can you add AI features?",
    a: "Yes, and it's easier in a custom system because we control the data model. Assistants, document extraction, lead scoring, and drafting can be built in, see our work on AI assistants and the model layer underneath them. We'd usually ship the CRM first and add them once real data is in it, AI on an empty system demos well and does nothing.",
  },
  {
    q: "What technology do you use?",
    a: "Next.js, React, and TypeScript on the front end; Node or Python with PostgreSQL behind it. Mainstream, well-documented, and easy to hire for, which matters more than novelty when you're the one who owns the code.",
  },
  {
    q: "Can you take over a stalled build?",
    a: "Yes. We'd begin with an assessment of what exists, including telling you honestly if rebuilding is cheaper than continuing.",
  },
  {
    q: "How do you work with clients abroad?",
    a: "We're in Ahmedabad, India, with 2–3 hours of daily overlap with US Eastern and UK working hours and a same-business-day response commitment on anything urgent. A written update every Friday plus a short Loom walkthrough.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom CRM Development",
  provider: {
    "@type": "Organization",
    name: "Spaciva AI",
    url: "https://www.spaciva.tech",
  },
  areaServed: ["US", "GB", "IN", "AE"],
  description:
    "Custom CRM software built on your own data model for businesses whose process doesn't fit HubSpot, Salesforce, or Zoho. Full source code ownership.",
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.spaciva.tech/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://www.spaciva.tech/services" },
    { "@type": "ListItem", position: 3, name: "CRM Development", item: "https://www.spaciva.tech/services/crm-development" },
  ],
};

export default function CrmDevelopmentClient() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white selection:bg-[#7C3AED]/30 selection:text-white font-sans overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <main>
      {/* Hero — dark base, data-model diagram as the hero element. Built from the one industry
          shape confirmed as genuine delivery experience: property, connected to viewings,
          offers, and a deal with separate buyer/seller sides. */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#7C3AED]/15 via-[#0F172A] to-[#0F172A] -z-10" />

        <div className="max-w-7xl mx-auto px-5 lg:px-10 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-rise max-w-[620px]">
              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/30 text-[#C4B5FD] text-xs font-bold uppercase tracking-widest mb-6">
                CRM Development
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white">
                Custom CRM development services, built around how you work
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-8 leading-relaxed">
                Some companies work in a way no off-the-shelf CRM was designed for. We build bespoke CRMs around your own records, stages, and rules, connect them to the systems you already use, and hand over code you own outright.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6">
                <AnimatedCtaButton href="/contact" label="Book a technical call" hoverLabel="Let's Talk" />
                <a href="#four-tests" className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#C4B5FD] transition-colors">
                  Should you build one?
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <p className="text-sm font-semibold text-white/50">
                Fixed scope or retainer · Full source code ownership · Built to be maintained
              </p>
            </div>

            <div
              className="animate-rise w-full max-w-sm mx-auto lg:max-w-none"
              role="img"
              aria-label="Diagram: a data model for a property CRM. Property is the central record. It connects to Viewings and Offers, and to a Deal record. The Deal splits into a Buyer side and a Seller side, each with its own view and permissions, plus a calculated commission split. This is not the standard contact-company-deal shape a platform like HubSpot ships with."
            >
              <div className="bg-white/5 border border-white/10 rounded-[2rem] p-5 sm:p-7 backdrop-blur-sm">
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-2.5 bg-[#7C3AED] text-white rounded-xl px-4 py-3 shadow-lg shadow-[#7C3AED]/25 w-full max-w-[220px] justify-center">
                    <Home className="w-4 h-4" />
                    <span className="font-bold text-sm">Property</span>
                  </div>
                  <span className="w-px h-6 bg-white/20" aria-hidden="true" />
                  <div className="grid grid-cols-3 gap-2 w-full mb-2">
                    {["Viewings", "Offers", "Deal"].map((label) => (
                      <div key={label} className="flex flex-col items-center gap-1.5">
                        <span className="w-px h-3 bg-white/20" aria-hidden="true" />
                        <div className="bg-white/[0.07] border border-white/10 rounded-lg px-2 py-2.5 text-center w-full">
                          <span className="font-bold text-xs text-white/90">{label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <span className="w-px h-5 bg-white/20 ml-auto mr-[16.5%]" aria-hidden="true" />
                  <div className="grid grid-cols-2 gap-2 w-2/3 ml-auto">
                    <div className="bg-white/[0.07] border border-white/10 rounded-lg px-2.5 py-2 flex items-center gap-1.5 justify-center">
                      <Users className="w-3 h-3 text-[#C4B5FD]" />
                      <span className="font-semibold text-[11px] text-white/70">Buyer side</span>
                    </div>
                    <div className="bg-white/[0.07] border border-white/10 rounded-lg px-2.5 py-2 flex items-center gap-1.5 justify-center">
                      <Users className="w-3 h-3 text-[#C4B5FD]" />
                      <span className="font-semibold text-[11px] text-white/70">Seller side</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-3 text-white/60">
                    <Percent className="w-3 h-3" />
                    <span className="text-[11px] font-semibold">Commission split, calculated</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content column + sticky spec panel — stretches to the height of the main column
          (no items-start), so the sticky child inside has room to track scroll across sections
          3 through 9, then releases naturally once the column ends. */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16 md:py-20">
        <div className="min-[1200px]:grid min-[1200px]:grid-cols-[1fr_300px] min-[1200px]:gap-14">
          <div className="flex flex-col gap-16 md:gap-24 min-w-0">
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">What is custom CRM development?</h2>
              <p className="text-slate-600 leading-relaxed mb-4 max-w-[720px]">
                Custom CRM development means building a customer system around your own records, stages, and rules, instead of fitting your business into a standard product. You pay to build it and maintain it, not per user, and you own the code. It suits firms whose work doesn&apos;t fit contacts and deals, or whose licence bill grows with every new user.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">It&apos;s also the most expensive way to start. Check the three cheaper options first.</p>
              <PlainTable
                head={["Option", "Choose it when", "Watch out for"]}
                rows={[
                  ["Set up a standard CRM", "You track people, companies, and deals", "Paying for a higher tier to get one feature"],
                  [<Link key="automation" href="/services/crm-automation" className="font-bold text-[#7C3AED] hover:underline">Automate the CRM you have</Link>, "The CRM fits, but people copy data by hand", "Automating records that are already wrong"],
                  ["Use a no-code builder", "A small team needs a simple tracker soon", "Record limits, access rules, and leaving later"],
                  ["Build a custom CRM", "The records, rules, or user count don't fit the rest", "Upkeep is yours for as long as you use it"],
                ]}
              />
              <p className="text-slate-600 leading-relaxed max-w-[720px]">
                Need an internal tool that isn&apos;t really a CRM? See <Link href="/services/internal-business-tools" className="font-bold text-[#7C3AED] hover:underline">internal business tools</Link>. If it&apos;s mainly your clients who need to log in, a <Link href="/services/client-portals" className="font-bold text-[#7C3AED] hover:underline">client portal</Link> on top of your current CRM may be enough.
              </p>
            </section>

            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Can a standard CRM do it instead?</h2>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                Often, yes. Standard CRMs have become more flexible, so check these three things before you pay anyone to build. We looked at each page on 1 January 2027.
              </p>
              <PlainTable
                head={["What you need", "What a standard CRM may offer", "What to check"]}
                rows={[
                  ["Your own record types, such as homes or jobs", <><a href="https://www.zoho.com/crm/zohocrm-pricing.html" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">Zoho CRM</a> includes custom modules from its Standard plan. HubSpot&apos;s <a href="https://knowledge.hubspot.com/object-settings/create-custom-objects" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">custom objects</a> need an Enterprise plan</>, "Whether reports and access rules cover them"],
                  ["Many people who only look things up", <>HubSpot&apos;s <a href="https://knowledge.hubspot.com/account-management/manage-seats" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">view-only seats</a> are free and unlimited on paid plans</>, "They can't edit records, so they don't suit field staff who fill things in"],
                  ["Clients or partners logging in", <><a href="https://www.zoho.com/crm/zohocrm-pricing.html" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">Zoho CRM</a> lists custom portals from its Professional plan</>, "How many can log in, and what you can change"],
                ]}
              />
              <p className="text-slate-600 leading-relaxed  max-w-[720px]">
                If one of these covers it, use it. You&apos;ll start sooner and pay less. Look for a ready-made product for your trade as well, because recruitment, training, and property all have them.
              </p>
            </section>

            {/* Should you actually build one — the signature section, framed as a self-test */}
            <section id="four-tests" className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl scroll-mt-24">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Four tests. If you fail all four, don&apos;t build one.</h2>
              <p className="text-slate-600 leading-relaxed mb-3 max-w-[720px]">
                Most businesses asking about custom CRM development are better served by configuring an off-the-shelf platform properly. HubSpot, Salesforce, and Zoho are enormously capable, and a custom build that merely reproduces what they already do is an expensive way to own a worse product.
              </p>
              <p className="text-slate-600 leading-relaxed mb-10 max-w-[720px]">
                But some businesses genuinely don&apos;t fit, and it&apos;s usually for one of four structural reasons. <span className="font-bold text-slate-900">If one or more of these describes you, a custom build is a real conversation.</span>
              </p>

              <div className="flex flex-col gap-8 mb-10">
                {TESTS.map((test) => (
                  <div key={test.n} className="flex gap-5">
                    <span className="text-3xl font-light text-[#7C3AED] tabular-nums shrink-0">{test.n}</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg mb-2">{test.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{test.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <blockquote className="border-l-4 border-[#7C3AED] bg-[#F5F3FF] rounded-r-2xl px-6 py-6 text-slate-800 leading-relaxed">
                <span className="font-bold text-slate-900">Failed all four?</span> Then you probably want your existing CRM configured and connected properly rather than replaced, that&apos;s{" "}
                <Link href="/services/crm-automation" className="font-bold text-[#7C3AED] hover:underline">CRM automation</Link>, it costs a fraction of this, and it&apos;s a genuinely better outcome. We&apos;ll tell you that on the call rather than after the proposal.
              </blockquote>
            </section>

            {/* What we build — single genuine industry shape, not a multi-tab component, since
                only one sector was confirmed as real delivery experience. A tabbed component
                implying five verticals when only one is backed up would be exactly the liability
                the source spec warns against. */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-bold uppercase tracking-widest mb-4">
                What We Build
              </div>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">What our CRM development services include</h2>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                A first release usually covers the parts below. We agree the exact list, and what&apos;s left out, before any code is written.
              </p>
              <PlainTable
                head={["Part", "What you get"]}
                rows={[
                  ["Records and stages", "Your own customers, jobs, properties, or orders as the main record, with the stages you really use"],
                  ["Roles and access", "Each person, team, or partner sees only what they should, with a log of changes"],
                  ["Automatic updates", "Data passed between your tools by the system, so nobody copies it by hand"],
                  ["Reports", "The figures your managers ask for, straight from live records"],
                  ["Data migration", "Your old records cleaned, moved, and checked, with the history kept"],
                  ["Handover", "Source code, documentation, and training by role"],
                ]}
              />
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mt-12 mb-8 text-slate-900">The shape that doesn&apos;t fit a standard CRM</h2>

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 md:p-8 mb-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                    <Home className="w-5 h-5 text-[#7C3AED]" />
                  </span>
                  <h3 className="font-bold text-slate-900 text-lg">Real estate and property</h3>
                </div>
                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {REAL_ESTATE_ITEMS.map((item) => (
                    <li key={item} className="text-slate-600 text-sm leading-relaxed flex gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="text-xl md:text-2xl font-extrabold tracking-tight mb-4 text-slate-900">The same idea in other businesses</h3>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                These are examples of how the main record changes, not a list of past clients.
              </p>
              <PlainTable
                head={["Business", "The main record", "What has to hang off it"]}
                rows={[
                  ["Recruitment agency", "A candidate put forward for a job", "Interviews, both sides' feedback, and the fee"],
                  ["Training provider", "A course date", "Places left, attendance, and certificates"],
                  ["Trades and field service", "A job at an address", "Visits, parts used, and photos from site"],
                  ["Law or consulting firm", "A matter or project", "Deadlines, related parties, and who mustn't see it"],
                  ["Distributor", "A customer account", "Agreed prices, stock, and repeat orders"],
                ]}
              />
              <p className="text-slate-600 leading-relaxed  max-w-[720px]">
                Don&apos;t see yours? Tell us what you track and we&apos;ll tell you within a week whether a custom build is justified.
              </p>
            </section>

            {/* How we build it — six stages, tighter than a full timeline since the detail that
                matters (migration, ownership) gets its own sections */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">How long does custom CRM development take?</h2>
              <p className="text-slate-600 leading-relaxed mb-4 max-w-[720px]">
                Discovery, pricing, and rollout take roughly three to five weeks between them. The build in the middle depends on how many record types, user roles, and connections you need, so we put a delivery date in writing once we&apos;ve seen them.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                For comparison, two other firms publish 8 to 14 weeks and 10 to 16 weeks for a first version (see <a href="#cost" className="font-bold text-[#7C3AED] hover:underline">their prices below</a>). Be wary of anyone who gives you a date before asking what you track.
              </p>
              <h3 className="text-lg font-bold text-slate-900 mb-6">Six stages to a first release</h3>

              <div className="flex flex-col gap-7">
                {PROCESS.map((item, idx) => (
                  <div key={item.step} className="flex gap-5">
                    <div className="flex flex-col items-center shrink-0">
                      <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white font-bold flex items-center justify-center text-xs shadow-md shadow-[#7C3AED]/25">
                        {item.step}
                      </span>
                      {idx < PROCESS.length - 1 && <span className="w-px flex-1 bg-slate-200 mt-2" />}
                    </div>
                    <div className="pb-2">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <h3 className="font-bold text-slate-900">{item.title}</h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wide">{item.duration}</span>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed max-w-[640px]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Migration — prominent, two columns, not tucked near the FAQ per the source spec */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">CRM data migration: the stage that decides whether anyone uses it</h2>
              <p className="text-slate-600 leading-relaxed mb-10 max-w-[720px]">
                A new CRM can work perfectly and still fail, because nobody trusts what&apos;s in it or moves over to it. Our guide to <Link href="/guides/ux-for-internal-software" className="font-bold text-[#7C3AED] hover:underline">designing software your team will actually use</Link> covers the design side.
              </p>

              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
                {MIGRATION_PRINCIPLES.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-bold text-slate-900 mb-1.5">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* What it actually costs — second heavy section: the honest comparison, the
                five-year chart, then the ongoing-cost warning */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 id="cost" className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900 scroll-mt-28">How much does custom CRM development cost?</h2>
              <p className="text-slate-600 leading-relaxed mb-4 max-w-[720px]">
                Firms that publish prices quote from about £10,000, or $25,000, for a small custom CRM, and well over $100,000 for a large one. Our custom software typically runs from $8,000 to $45,000 or more. We price each CRM in writing, before work starts, once we&apos;ve seen your data.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                These are other firms&apos; own published figures, checked on 1 January 2027:
              </p>
              <PlainTable
                head={["Firm", "Smaller CRM", "Larger CRM"]}
                rows={[
                  [<a key="d" href="https://www.dotsquares.com/press-and-events/tech/custom-crm-development-cost" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">Dotsquares</a>, "$30,000 to $60,000. UK small business: £10,000 to £25,000", "$100,000 to $200,000 or more"],
                  [<a key="s" href="https://www.softomatesolutions.com/blog/custom-crm-development-cost-uk/" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">Softomate</a>, "£15,000 to £35,000, in 8 to 14 weeks", "£35,000 to £350,000 or more, in 14 to 40 weeks"],
                  [<a key="m" href="https://magora-systems.com/custom-crm-development-cost/" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">Magora</a>, "From £10,000 for one team's first version", "£40,000 to £120,000 for sales and service"],
                  [<a key="a" href="https://appwrk.com/insights/crm-software-development-cost-guide" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">Appwrk</a>, "$25,000 to $45,000, in 3 to 4 months", "$50,000 to $200,000 or more, in 4 to 12 months"],
                  [<a key="w" href="https://webisoft.com/articles/custom-crm-development-cost" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">Webisoft</a>, "$40,000 to $90,000, in 10 to 16 weeks", "$90,000 to $600,000 or more, in 4 to 14 months"],
                ]}
              />
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                Each firm means something different by &quot;small&quot;, so ask what&apos;s included before you compare. The price depends mostly on these five things:
              </p>
              <PlainTable
                head={["What decides it", "Smaller build", "Larger build"]}
                rows={[
                  ["Record types", "About four, such as client, job, quote, invoice", "Twelve or more that depend on each other"],
                  ["User roles", "Staff and managers", "Staff, partners, contractors, and clients, each with their own view"],
                  ["Connections", "Email and calendar", "Accounting, phone system, e-signature, and an old system with no API"],
                  ["Old data", "One tidy export", "Several sources with duplicates and missing history"],
                  ["Who logs in", "Your own team", "Your clients, under your brand"],
                ]}
              />
              <p className="text-slate-600 leading-relaxed mb-10 max-w-[720px]">
                The cheapest way to cut the price is to leave things out of the first release. If you can&apos;t yet say what goes in, a <Link href="/services/discovery-sprint" className="font-bold text-[#7C3AED] hover:underline">discovery sprint</Link> gives you a written scope you can use to compare quotes from any developer.
              </p>
              <h3 className="text-xl md:text-2xl font-extrabold tracking-tight mb-4 text-slate-900">How many users make a build worth it?</h3>
              <p className="text-slate-600 leading-relaxed mb-4 max-w-[720px]">
                It depends on the plan you&apos;d otherwise pay for. Take a made-up build at $45,000, with five years of upkeep on our $599 plan and $100 a month for hosting. That comes to $86,341.
              </p>
              <ul className="flex flex-col gap-3 mb-6 max-w-[720px]">
                <li className="text-slate-600 leading-relaxed flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">Against a $100 plan,</span> such as <a href="https://www.salesforce.com/sales/pricing/" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">Salesforce Pro Suite</a>, the build is cheaper from about 15 users.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">Against a $25 plan,</span> such as Salesforce Starter Suite, it takes about 58.</span>
                </li>
              </ul>
              <p className="text-slate-600 leading-relaxed mb-10 max-w-[720px]">
                So price the cheapest plan that does what you need, not the most popular one. A bigger build needs more users to pay off. <Link href="/guides/build-vs-license-crm" className="font-bold text-[#7C3AED] hover:underline">Our build vs license guide</Link> has the full sums for 10 to 200 users, and shows how to run your own.
              </p>

              <div className="border-t border-slate-100 pt-8">
                <h3 className="font-bold text-slate-900 text-lg mb-3">The cost most people forget</h3>
                <p className="text-slate-600 leading-relaxed max-w-[720px] mb-4">
                  Custom software needs maintenance. Dependencies get security updates, browsers change, integrations break when a provider changes an API, and your business will need features you can&apos;t currently anticipate.
                </p>
                <p className="text-slate-700 font-semibold leading-relaxed max-w-[720px]">
                  Budget for it as a permanent line item, not a contingency. Anyone who quotes you a custom CRM as a one-off build cost is either not planning to be there afterwards or hasn&apos;t told you yet. Our monthly plan is scoped in from day one for exactly that reason (<Link href="/services/ai-monitoring-maintenance" className="font-bold text-[#7C3AED] hover:underline">see what it covers</Link>), and if you&apos;d rather your own team maintains it, we&apos;ll hand over documentation built for that.
                </p>
                <p className="text-slate-600 leading-relaxed max-w-[720px] mt-4">
                  The first month of monitoring is included. After that, monthly plans start at $249, and a CRM with regular new feature work will need a larger one.
                </p>
              </div>
            </section>

            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">What should you prepare before asking for a quote?</h2>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                Five things are enough for a useful first call. None needs technical knowledge, and they&apos;ll get you better quotes from any developer, not only from us.
              </p>
              <ul className="flex flex-col gap-3 mb-8 max-w-[720px]">
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">The things you track.</span> List them in your own words: clients, jobs, sites, quotes, renewals.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">One real case, start to finish.</span> Write down each step, who does it, and where it gets stuck.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">Who needs access.</span> Count them today and in three years, and note what each group must not see.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">The tools it must connect to.</span> Email, accounting, phones, e-signature, and any older system.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">Where the old data lives.</span> An export from your current CRM, or the spreadsheets your team really uses.</span>
                </li>
              </ul>
              <p className="text-slate-600 leading-relaxed max-w-[720px]">
                Ready to talk it through? <Link href="/contact" className="font-bold text-[#7C3AED] hover:underline">Book a 30-minute call</Link> and bring whatever you have.
              </p>
            </section>

            {/* What you own — tight, four blocks, between two heavy sections */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3 text-slate-900">What you own: the whole thing, and the ability to leave</h2>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[680px]">The reason to build rather than licence is ownership. Ownership you can&apos;t exercise isn&apos;t ownership.</p>

              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                {OWNERSHIP_BLOCKS.map((item) => (
                  <div key={item.title} className="flex gap-3.5">
                    <span className="w-9 h-9 rounded-lg bg-[#7C3AED]/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-4.5 h-4.5 text-[#7C3AED]" />
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* How we work together — engagement-model table, same component and styling as
                the Generative AI page. No fabricated pricing: the "Pricing" row states how it's
                set rather than a number, since none is confirmed. */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-8 text-slate-900">Three ways to engage</h2>

              <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0]">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="bg-slate-100 border-b border-[#E2E8F0]">
                      <th scope="col" className="sticky left-0 bg-slate-100 px-5 py-4 text-sm font-bold text-slate-900 whitespace-nowrap"></th>
                      {ENGAGEMENT_MODELS.map((m) => (
                        <th key={m.label} scope="col" className="px-5 py-4 text-sm font-bold text-slate-900 whitespace-nowrap">{m.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#E2E8F0]">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">Best for</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm text-slate-600 align-top">{m.bestFor}</td>)}
                    </tr>
                    <tr className="border-b border-[#E2E8F0]">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">Commitment</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm text-slate-600 align-top">{m.commitment}</td>)}
                    </tr>
                    <tr className="border-b border-[#E2E8F0]">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">You get</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm text-slate-600 align-top">{m.youGet}</td>)}
                    </tr>
                    <tr className="border-b border-[#E2E8F0]">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">Typical use</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm text-slate-600 align-top">{m.typical}</td>)}
                    </tr>
                    <tr>
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">Pricing</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm font-bold text-[#7C3AED] align-top">{m.from}</td>)}
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-8 text-slate-600 leading-relaxed max-w-[720px]">
                Hosting and third-party services are billed directly to you by your providers. We estimate them before you commit and flag any design decision with a significant cost consequence.
              </p>
            </section>

            {/* Or fix the one you have — required routing section, reciprocal to the CRM
                Automation page's own link back to this one */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-8 text-slate-900">Most people who land here should fix their CRM, not replace it</h2>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-slate-600 leading-relaxed">
                    If you got here through the four tests and didn&apos;t pass any of them, the honest answer is that a custom build would cost you more and serve you worse.
                  </p>
                </div>
                <div>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    <span className="font-bold text-slate-900">What usually solves it instead:</span> the data cleaned up so people trust it, the systems your CRM can&apos;t reach natively connected properly, and the manual updating automated so the record stays current without anyone maintaining it. That&apos;s{" "}
                    <Link href="/services/crm-automation" className="font-bold text-[#7C3AED] hover:underline">CRM automation</Link>, weeks rather than months, a fraction of the cost, and it keeps you on a platform someone else maintains.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    <span className="font-bold text-slate-900">Come back here when</span> you&apos;ve done that and you&apos;re still fighting the platform rather than the process. That&apos;s a real signal, and it&apos;s a much better basis for a build decision than frustration. If stale records are the main complaint, <Link href="/guides/keep-crm-up-to-date" className="font-bold text-[#7C3AED] hover:underline">decide which CRM updates to automate first</Link>.
                  </p>
                </div>
              </div>
            </section>

            {/* Mobile/tablet spec panel — collapses here (above the FAQ) below 1200px rather
                than disappearing */}
            <div className="min-[1200px]:hidden">
              <SpecPanel items={SPEC_ITEMS} />
            </div>
          </div>

          <aside className="hidden min-[1200px]:block">
            <div className="sticky top-32">
              <SpecPanel items={SPEC_ITEMS} />
            </div>
          </aside>
        </div>
      </div>

      <CaseStudyCards
        intro="Not CRMs, but the same work underneath one: a custom data model, multi-system sync, and records people trust."
        sectionClassName="py-16 md:py-24 border-t border-white/10"
        tone="dark"
      />

      {/* FAQ — plain two-column list directly on the dark base, matching the Generative AI
          page. Not an accordion. */}
      <section className="max-w-5xl mx-auto px-5 lg:px-10 py-16 md:py-24 border-t border-white/10">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-12 text-white">Common questions</h2>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
          {FAQS.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-bold text-white mb-2">{faq.q}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-white/60 text-sm max-w-[680px]">
          Want AI built into the CRM itself?{" "}
          <Link href="/services/ai-assistants" className="font-bold text-[#C4B5FD] hover:underline">AI assistants</Link>{" "}
          and{" "}
          <Link href="/services/generative-ai-custom-llms" className="font-bold text-[#C4B5FD] hover:underline">Generative AI &amp; Custom LLMs</Link>{" "}
          cover that layer directly. And a custom CRM is one shape of a bigger question, if you&apos;re still evaluating who can build custom software at all, that&apos;s{" "}
          <Link href="/services/web-applications" className="font-bold text-[#C4B5FD] hover:underline">web application development</Link>.
        </p>
      </section>

      {/* Closing CTA — light bordered card on the dark base, matching the Generative AI page */}
      <section className="max-w-4xl mx-auto px-5 lg:px-10 py-16 md:py-24">
        <div className="bg-white text-[#0F172A] rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-16 text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-6 text-slate-900">
            Bring us your data model, not your feature list.
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto">
            Book a technical call. Walk us through how your business actually works and we&apos;ll tell you whether it fits an existing platform, and if it doesn&apos;t, what building it properly would cost over five years. If configuring what you already have is the better answer, we&apos;ll say so.
          </p>
          <div className="flex justify-center">
            <AnimatedCtaButton href="/contact" label="Book a technical call" hoverLabel="Let's Talk" />
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
