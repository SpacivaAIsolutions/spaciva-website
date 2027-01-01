import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import AnimatedCtaButton from "@/components/AnimatedCtaButton";
import CaseStudyCards from "@/components/CaseStudyCards";
import FaqAccordion from "@/components/FaqAccordion";

const URL = "https://www.spaciva.tech/services/spreadsheet-to-web-app";
const TITLE = "Excel to Web App Development Service | Spaciva AI";
const DESCRIPTION =
  "Turn the Excel or Google Sheets file you depend on into a web app with logins, checks and history. Fixed price, and you own the code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/spreadsheet-to-web-app",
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

const SIGNS = [
  { title: "Keep the spreadsheet", desc: "One or two people use it, a mistake is easy to spot and cheap to fix, or the process is still changing every month." },
  { title: "Tidy the spreadsheet", desc: "The layout is the problem. Lock the formula cells, add dropdowns, keep one shared copy, and name one person who may change the structure." },
  { title: "Move to an app", desc: "Each person should see only their part, a bad paste could change real money or stock, or the same rows get retyped into another system." },
  { title: "Move soon", desc: "The person who built it has left, or nobody dares to touch the formulas. The rules are easier to recover while someone still remembers them." },
];

const TOOLS = [
  {
    name: "AppSheet",
    fits: "Your data is in Google Sheets and people need a simple phone or web form over it.",
    price: "Core is $10 per user a month, and is included in most paid Google Workspace plans",
    href: "https://about.appsheet.com/pricing/",
  },
  {
    name: "Airtable",
    fits: "It's mostly linked lists with a few views, and you want to leave the spreadsheet behind.",
    price: "Team is $20 per user a month, billed annually",
    href: "https://airtable.com/pricing",
  },
  {
    name: "Power Apps",
    fits: "You already run on Microsoft 365 and someone in-house can look after it.",
    price: "Premium is $20 per user a month, paid yearly",
    href: "https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing",
  },
  {
    name: "A custom app",
    fits: "Your rules don't fit those tools, per-user fees add up, or it has to connect to a system they can't reach.",
    price: "One fixed price for the build, then hosting and any monthly plan",
    href: null,
  },
];

const FIRST_VERSION = [
  { title: "The one job people open the file for", desc: "Usually one main list, a form to add or edit a record, and search." },
  { title: "Logins and roles", desc: "Who can view, edit and approve. This replaces the shared link." },
  { title: "Your rules, checked on entry", desc: "Required fields, duplicates, allowed ranges, and the calculations that sit in your formulas today." },
  { title: "A change history", desc: "Who changed what, when, and what it said before." },
  { title: "Excel import and export", desc: "Bulk updates still work, and anyone who likes a sheet can still have one." },
];

const H2 = "text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900";
const INLINE_LINK = "font-bold text-[#7C3AED] hover:underline";

function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer" className={INLINE_LINK}>{children}</a>;
}

const MOVE_STEPS: { title: string; body: ReactNode }[] = [
  {
    title: "Map the whole file, hidden parts included",
    body: (
      <>
        We list every tab, formula, macro and link to another file. Hidden tabs matter: Microsoft notes that data on a{" "}
        <Source href="https://support.microsoft.com/en-us/office/hide-or-show-worksheets-or-workbooks-69f2701a-21f5-4186-87d7-341a8cf53344">hidden worksheet</Source>{" "}
        can still feed other sheets. You tell us which rules are real and which are old workarounds.
      </>
    ),
  },
  {
    title: "Look for damage already in the data",
    body: (
      <>
        Excel{" "}
        <Source href="https://support.microsoft.com/en-us/office/keeping-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7">drops leading zeros and keeps only 15 significant digits</Source>{" "}
        when it reads a code as a number. Part 00123 becomes 123. We check codes, dates and phone numbers before anything is copied.
      </>
    ),
  },
  {
    title: "Do a trial import",
    body: "Rows that break a rule go back to you in a list with the reason. Nothing is dropped or corrected without you knowing.",
  },
  {
    title: "Compare the totals",
    body: "Row counts, sums and a sample of single records should match between the sheet and the app. Every difference gets an explanation.",
  },
  {
    title: "Run both, then lock the old file",
    body: "Your team uses the app while the sheet stays as a check, ideally through one full month-end. Then the sheet becomes read-only. You keep it.",
  },
];

const FAQS = [
  { q: "How much does it cost to turn an Excel file into a web app?", a: "It depends on how many rules are in the file, how many kinds of user need access, how clean the data is, and what it must connect to. The number of rows matters much less. You get a fixed price in writing before work starts. If the file is too tangled to price after a call, a $1,200 discovery sprint maps it, and that fee comes off the build." },
  { q: "How long does it take to convert a spreadsheet to a web app?", a: "A one-tab tracker and a thirty-tab pricing workbook are very different jobs, so we don't quote a standard time. You get a delivery date with the fixed price, before you commit. Unclear rules and messy data are the usual causes of delay." },
  { q: "What happens to our Excel formulas and macros?", a: "They aren't copied across as they are. We work out what each one does, agree which are still needed, and rebuild those as rules in the app. We then test them against answers from your own file. After that they run the same way for everyone, on any computer with a browser." },
  { q: "Can you turn a Google Sheet into an app too?", a: "Yes, and the steps are the same. Try AppSheet first if you use Google Workspace and need a simple form or list, because your plan may already include it. A custom app is for sheets with rules, roles or connections that AppSheet can't handle well enough for you." },
  { q: "Can we still use Excel afterwards?", a: "Yes. We can include Excel or CSV import and export, so people can still do their own analysis. The difference is that the app holds the real record, and an exported file is only a copy." },
  { q: "Who owns the app, and who looks after it?", a: "You own the code after final payment. The first month of monitoring is included. After that, plans start at $249 a month, or your own developer can take it over." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Excel to Web App Development",
    serviceType: "Spreadsheet to web application development",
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
      { "@type": "ListItem", position: 3, name: "Excel to Web App", item: URL },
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

export default function SpreadsheetToWebAppPage() {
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
              Excel &amp; Google Sheets to Web App
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">
              Turn the Excel file you depend on into a web app
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              We rebuild your Excel workbook or Google Sheet as a web app your team opens in a browser. It keeps the rules you
              need and adds logins, checks on every entry, and a record of who changed what. Before you switch, we compare its
              numbers with your file.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6">
              <AnimatedCtaButton href="/contact" label="Book a 30-minute call" hoverLabel="Let's Talk" />
              <Link href="/case-studies/partsflow" className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-[#7C3AED] transition-colors">
                See the workbooks we replaced
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <p className="text-sm font-semibold text-slate-500">Fixed price · You own the code · First month of monitoring included</p>
          </div>
        </div>
      </section>

      {/* When a spreadsheet is fine */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-6 max-w-3xl`}>When is a spreadsheet still fine?</h2>
          <p className="mb-12 text-slate-600 max-w-3xl leading-relaxed">
            A spreadsheet is fine while few people use it and mistakes are cheap. Wanting a change history isn&apos;t enough
            reason to pay for an app: Excel has{" "}
            <Source href="https://support.microsoft.com/en-us/office/show-changes-that-were-made-in-a-workbook-978ceea7-bbf6-4337-bca7-22e7cc9892e8">Show Changes</Source>{" "}
            and Google Sheets has{" "}
            <Source href="https://support.google.com/docs/answer/190843?hl=en&co=GENIE.Platform%3DDesktop">cell edit history</Source>.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {SIGNS.map((s) => (
              <div key={s.title} className="rounded-3xl border border-[#E2E8F0] bg-slate-50 p-6 md:p-8">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready-made tools */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-6 max-w-3xl`}>Is AppSheet, Airtable or Power Apps enough?</h2>
          <p className="mb-12 text-slate-600 max-w-3xl leading-relaxed">
            Often, yes. If your file is a list with a few views and simple rules, start with one of these. It will usually cost less than
            hiring us, and you can test it this week.
          </p>
          <div className="overflow-x-auto rounded-3xl border border-[#E2E8F0] bg-white">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">Option</th>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">Good fit when</th>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">What you pay</th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map((t) => (
                  <tr key={t.name} className="border-t border-[#E2E8F0] align-top">
                    <th scope="row" className="px-2.5 md:px-6 py-4 font-bold text-slate-900">{t.name}</th>
                    <td className="px-2.5 md:px-6 py-4 text-slate-600">{t.fits}</td>
                    <td className="px-2.5 md:px-6 py-4 text-slate-600">
                      {t.href ? <Source href={t.href}>{t.price}</Source> : t.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-slate-600 max-w-3xl leading-relaxed">
            These are US list prices from each company&apos;s own page, checked on 30 December 2026. For ten people that is $100 a
            month on AppSheet Core, or $200 a month on Airtable Team or Power Apps Premium. If the only problem is retyping into
            your accounts, you may just need a{" "}
            <Link href="/services/quickbooks-xero-integration" className={INLINE_LINK}>QuickBooks or Xero connection</Link>. If
            there&apos;s no spreadsheet to replace and you&apos;re starting from a process, see{" "}
            <Link href="/services/internal-business-tools" className={INLINE_LINK}>internal business tools</Link>. If the sheet tracks customers and deals, see <Link href="/services/crm-development" className={INLINE_LINK}>custom CRM development</Link>.
          </p>
        </div>
      </section>

      {/* First version */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-6 max-w-3xl`}>What does the first version include?</h2>
          <p className="mb-12 text-slate-600 max-w-3xl leading-relaxed">
            Enough to stop using the file for its main job, and no more. If your workbook has tabs nobody opens any more, those
            stay behind.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FIRST_VERSION.map((f) => (
              <div key={f.title} className="rounded-3xl border border-[#E2E8F0] bg-slate-50 p-6 md:p-8">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-slate-600 max-w-3xl leading-relaxed">
            Charts, automatic emails and links to other systems usually wait for version two, unless one of them is the reason
            you&apos;re moving. The written scope says what is in and what is out.
          </p>
        </div>
      </section>

      {/* Moving the data */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-12 max-w-3xl`}>How do you move the data without losing anything?</h2>
          <ol className="max-w-4xl">
            {MOVE_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5 md:gap-8 py-6 border-t border-[#E2E8F0]">
                <span aria-hidden="true" className="text-2xl font-light text-[#7C3AED] tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{s.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 max-w-4xl rounded-3xl border border-[#E2E8F0] bg-white p-6 md:p-8">
            <h3 className="font-bold text-slate-900 text-lg mb-2">A made-up example</h3>
            <p className="text-slate-600 leading-relaxed">
              An equipment hire firm keeps 1,840 bookings in one Excel file. The trial import returns 37 rows: 21 duplicates, 11
              with no customer, and 5 with dates typed as text. The owner fixes the 16 real bookings and removes the duplicates,
              which leaves 1,819. The sheet says deposits total £96,400. The app says £94,150. The £2,250 gap is the 21 duplicates,
              counted twice in the sheet. Once that is explained, the firm can trust the new total and switch.
            </p>
          </div>
        </div>
      </section>

      <CaseStudyCards
        studies={["partsflow"]}
        heading="Have you done this before?"
        intro="Yes, for stock. PartsFlow replaced several Excel workbooks with overlapping part lists at a spare-parts distributor. It's our one published spreadsheet replacement, so we have no public example for quoting, rota or finance workbooks."
        sectionClassName="py-16 md:py-24 bg-white"
      />

      {/* FAQ */}
      <section className="pb-16 md:pb-24 px-5 lg:px-10 max-w-3xl mx-auto">
        <h2 className={`${H2} mb-12 text-center`}>Common questions</h2>
        <FaqAccordion faqs={FAQS} />
        <p className="mt-8 text-slate-600">
          Not sure what your file does any more?{" "}
          <Link href="/services/discovery-sprint" className={INLINE_LINK}>See how the discovery sprint works</Link>. If the
          workbook tracks stock, read about{" "}
          <Link href="/services/inventory-management" className={INLINE_LINK}>inventory systems</Link>.
        </p>
      </section>

      {/* Closing CTA */}
      <section className="px-5 lg:px-10 max-w-7xl mx-auto pb-16 md:pb-24">
        <div className="bg-[#0F172A] rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#7C3AED]/30 via-[#0F172A]/0 to-[#0F172A]/0 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white">Show us the file nobody wants to touch</h2>
            <p className="text-lg text-white/70 mb-10 font-medium">
              Share your screen on a 30-minute call, with anything private removed. We&apos;ll say whether it needs an app, a cheaper
              tool, or a tidy-up.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <AnimatedCtaButton href="/contact" label="Book a 30-minute call" hoverLabel="Let's Talk" />
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          Excel, Microsoft 365 and Power Apps are trademarks of Microsoft. Google Sheets, Google Workspace and AppSheet are
          trademarks of Google. Airtable is a trademark of Airtable. Spaciva AI is independent and isn&apos;t affiliated with or
          endorsed by any of them.
        </p>
      </section>

      </main>
      <Footer />
    </div>
  );
}
