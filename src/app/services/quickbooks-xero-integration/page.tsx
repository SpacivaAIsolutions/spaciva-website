import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import AnimatedCtaButton from "@/components/AnimatedCtaButton";
import CaseStudyCards from "@/components/CaseStudyCards";
import FaqAccordion from "@/components/FaqAccordion";

const URL = "https://www.spaciva.tech/services/quickbooks-xero-integration";
const TITLE = "QuickBooks & Xero Integration Developers | Spaciva AI";
const DESCRIPTION =
  "Custom QuickBooks and Xero integrations for when the app store connector falls short. Fixed price, you own the code, first month of monitoring included.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/quickbooks-xero-integration",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Spaciva AI",
    images: ["/opengraph-image"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const PROBLEMS = [
  { title: "It only moves half the record", desc: "The invoice arrives without its line items, tax codes, or project reference, and someone fills in the rest." },
  { title: "It fails quietly", desc: "Nothing says a sync broke. You find out at month-end, when the orders and the books don't match." },
  { title: "You have more than one ledger", desc: "Two companies, two sets of books, and one team typing into both." },
  { title: "The other system is your own", desc: "No app store has a connector for software only you use." },
];

const CONNECTIONS = [
  { from: "Shopify, WooCommerce, Amazon", to: "QuickBooks, Xero", moves: "Orders, refunds, fees, payouts" },
  { from: "Stock or warehouse system", to: "QuickBooks, Xero", moves: "Stock movements, bills, item costs" },
  { from: "CRM", to: "QuickBooks, Xero", moves: "Customers, quotes, invoices, payment status" },
  { from: "Emailed PDFs", to: "QuickBooks, Xero, Sage, NetSuite", moves: "Supplier invoices, as drafts to approve" },
  { from: "One ledger", to: "Another ledger", moves: "Vendors, invoices, payments" },
];

const SAFEGUARDS = [
  { title: "Nothing posts twice", desc: "Every record carries an ID, so a retry updates it instead of creating a duplicate." },
  { title: "Failures go to a list, not a log file", desc: "You see what didn't sync and why, and you can send it again once it's fixed." },
  { title: "Your rules run first", desc: "A wrong tax rate, an unknown vendor, or a total that doesn't add up goes to a person." },
  { title: "Logins renew themselves", desc: "Access is refreshed before it expires, not after a sync has already failed." },
  { title: "Someone is watching", desc: "A named engineer gets the alert. The first month is included, then plans start at $249 a month." },
];

const FAQS = [
  { q: "Do we need a custom integration, or will an app do?", a: "Try the app first if you have one ledger, standard fields, and a common system at each end. Go custom when you need fields the app doesn't map, when you have more than one company's books, or when one of the systems is your own." },
  { q: "How long does it take?", a: "A single connection between two systems usually goes live in 2 to 4 weeks. Syncing several ledgers takes 6 to 12. You get the date with the fixed price, before you commit." },
  { q: "What does it cost?", a: "It depends on the two systems, the fields that need to move, and how clean the data is. You get a fixed price in writing before any work starts. If it can't be priced after the first call, a $1,200 discovery sprint settles the scope, and that fee comes off the build." },
  { q: "Can it post to our books without anyone checking?", a: "Only if you want it to. We suggest starting with everything arriving as a draft, then letting the routine records through once you trust it." },
  { q: "Who owns the integration?", a: "You do. The code and documentation transfer to you on final payment, whether or not you keep a monthly plan." },
  { q: "What happens when QuickBooks or Xero changes something?", a: "That's what the monthly plan is for. We keep up with the changes, update the connection, and get the alert if a sync fails." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "QuickBooks and Xero Integration",
    serviceType: "Accounting software integration",
    url: URL,
    provider: { "@type": "Organization", name: "Spaciva AI", url: "https://www.spaciva.tech" },
    areaServed: ["US", "GB", "IN", "AE"],
    description: DESCRIPTION,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.spaciva.tech/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://www.spaciva.tech/services" },
      { "@type": "ListItem", position: 3, name: "QuickBooks & Xero Integration", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  },
];

const H2 = "text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900";
const INLINE_LINK = "font-bold text-[#7C3AED] hover:underline";

export default function QuickBooksXeroIntegrationPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden selection:bg-[#7C3AED]/20 selection:text-[#7C3AED]">
      <main>
      {SCHEMAS.map((schema) => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-slate-50">
        <div className="absolute top-20 right-0 w-[260px] h-[260px] md:w-[600px] md:h-[600px] bg-[#7C3AED]/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED] text-xs font-bold uppercase tracking-widest mb-6">
              QuickBooks &amp; Xero Integration
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">
              QuickBooks and Xero integrations for when the app store isn&apos;t enough
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              If a ready-made connector does the job, use it. It&apos;ll be cheaper than us. This page is for the cases where it
              doesn&apos;t: it maps the wrong fields, drops records without telling anyone, or can&apos;t reach the other system at all.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6">
              <AnimatedCtaButton href="/contact" label="Book a 30-minute call" hoverLabel="Let's Talk" />
              <Link href="/case-studies/unified-accounting" className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-[#7C3AED] transition-colors">
                See the accounting sync we built
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <p className="text-sm font-semibold text-slate-500">Fixed price · You own the code · First month of monitoring included</p>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-12 max-w-3xl`}>When a ready-made connector stops working</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="rounded-3xl border border-[#E2E8F0] bg-slate-50 p-6 md:p-8">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{p.title}</h3>
                <p className="text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connections */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-12`}>What we connect</h2>
          <div className="overflow-x-auto rounded-3xl border border-[#E2E8F0] bg-white">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">From</th>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">To</th>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">What can move</th>
                </tr>
              </thead>
              <tbody>
                {CONNECTIONS.map((c) => (
                  <tr key={c.from} className="border-t border-[#E2E8F0] align-top">
                    <th scope="row" className="px-2.5 md:px-6 py-4 font-bold text-slate-900">{c.from}</th>
                    <td className="px-2.5 md:px-6 py-4 text-slate-600">{c.to}</td>
                    <td className="px-2.5 md:px-6 py-4 text-slate-600">{c.moves}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-slate-600 max-w-3xl leading-relaxed">
            If your system has an API, we can usually connect it. If it doesn&apos;t, we&apos;ll say so before you commit and suggest a
            file import instead. For supplier PDFs, start with{" "}
            <Link href="/services/document-invoice-processing" className={INLINE_LINK}>document and invoice processing</Link>, or
            check whether it would pay off with the{" "}
            <Link href="/guides/invoice-automation-calculator" className={INLINE_LINK}>invoice automation calculator</Link>. For
            NetSuite, Business Central, or custom modules, see{" "}
            <Link href="/services/erp-systems" className={INLINE_LINK}>ERP systems</Link>. If your Shopify stock and QuickBooks don&apos;t match, find out <Link href="/guides/shopify-quickbooks-inventory-sync" className={INLINE_LINK}>why the two disagree and how to check</Link> before you pay for a build. If the books belong to your clients, see <Link href="/industries/accounting-firms" className={INLINE_LINK}>what we build for accounting firms</Link>.
          </p>
        </div>
      </section>

      {/* Safeguards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-12 max-w-3xl`}>How we stop it failing quietly</h2>
          <ol className="max-w-4xl">
            {SAFEGUARDS.map((s, i) => (
              <li key={s.title} className="flex gap-5 md:gap-8 py-6 border-t border-[#E2E8F0]">
                <span aria-hidden="true" className="text-2xl font-light text-[#7C3AED] tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{s.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-slate-600">
            See <Link href="/services/ai-monitoring-maintenance" className={INLINE_LINK}>what the monthly plan covers</Link>.
          </p>
        </div>
      </section>

      <CaseStudyCards heading="We've done this before" intro="Two builds that keep accounting records in sync." />

      {/* FAQ */}
      <section className="py-16 md:py-24 px-5 lg:px-10 max-w-3xl mx-auto">
        <h2 className={`${H2} mb-12 text-center`}>Common questions</h2>
        <FaqAccordion faqs={FAQS} />
        <p className="mt-8 text-slate-600">
          Scope still unclear?{" "}
          <Link href="/services/discovery-sprint" className={INLINE_LINK}>See how the discovery sprint works</Link>.
        </p>
      </section>

      {/* Closing CTA */}
      <section className="px-5 lg:px-10 max-w-7xl mx-auto pb-16 md:pb-24">
        <div className="bg-[#0F172A] rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#7C3AED]/30 via-[#0F172A]/0 to-[#0F172A]/0 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white">Which two systems does your team type into?</h2>
            <p className="text-lg text-white/70 mb-10 font-medium">
              Tell us on a 30-minute call. We&apos;ll say whether an app would do it, and give you a fixed price if it won&apos;t.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <AnimatedCtaButton href="/contact" label="Book a 30-minute call" hoverLabel="Let's Talk" />
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          QuickBooks is a trademark of Intuit Inc. Xero is a trademark of Xero Limited. Spaciva AI is an independent developer and
          isn&apos;t affiliated with or endorsed by either company.
        </p>
      </section>

      </main>
      <Footer />
    </div>
  );
}
