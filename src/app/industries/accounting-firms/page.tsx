import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import IndustryPage, { type IndustryData } from "@/components/IndustryPage";

const TITLE = "AI Automation for Accounting Firms | Spaciva AI";
const DESCRIPTION =
  "Automation for accounting and bookkeeping firms: client documents read, ledgers kept in step, and a person approving what posts. Fixed price, code you own.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/industries/accounting-firms",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/industries/accounting-firms",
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

const DATA: IndustryData = {
  slug: "accounting-firms",
  name: "Accounting Firms",
  eyebrow: "For Accounting & Bookkeeping Firms",
  h1: "AI automation for accounting firms",
  intro:
    "Your clients use four different ledgers. Your team shouldn't have to type into all of them. We build automation that reads client documents, keeps books in step across systems, and waits for a person to approve anything that matters.",
  trustLine: "NDA before discovery · Fixed scope, fixed price · You own the code",
  problemsHeading: "Where the hours go",
  problems: [
    { title: "Chasing", desc: "The same few clients, the same missing statements, every month." },
    { title: "Typing", desc: "Bills and receipts keyed in one field at a time, for clients on different software." },
    { title: "Copying between ledgers", desc: "The same vendor set up in QuickBooks, then again in Xero." },
    { title: "Checking", desc: "Review time spent finding typos when it should go on the numbers." },
  ],
  offersHeading: "What we build for accounting firms",
  offersIntro: "Each is a fixed-price build. Start with the one that costs your team the most hours.",
  offers: [
    { title: "Ledgers kept in step", desc: "Vendors, invoices, and payments synced between QuickBooks, Xero, and the other systems your clients use, with failed items listed for someone to fix.", href: "/services/quickbooks-xero-integration" },
    { title: "Client documents read", desc: "Bills, receipts, and statements read, checked against your rules, and saved as drafts with the source document attached.", href: "/services/document-invoice-processing" },
    { title: "Document chasing", desc: "Requests and reminders sent on a schedule, stopping when the file arrives, with a list of who still owes you what.", href: "/services/workflow-automation" },
    { title: "One place for clients to upload", desc: "Clients send files, see what's outstanding, and sign off in a portal, and each sees only their own records.", href: "/services/client-portals" },
    { title: "Shared inbox sorted", desc: "Client emails routed to the right person, with routine replies drafted for someone to check and send.", href: "/services/email-inbox-automation" },
    { title: "Answers from your procedures", desc: "Staff questions answered from your own written procedures, with a link to the page the answer came from.", href: "/services/rag-chatbot-development" },
  ],
  guide: { lead: "Not sure typing costs you enough to bother?", label: "Work it out with the invoice automation calculator", href: "/guides/invoice-automation-calculator" },
  proof: {
    heading: "The closest work we've published",
    intro:
      "This sync keeps vendors, invoices, and payments aligned across 12+ accounting platforms. The client was a business with many ledgers, not an accounting firm. We haven't published a project for a firm like yours yet, and we'd rather say so here than on the call.",
    studies: ["unified-accounting"],
  },
  faqs: [
    { q: "Does this replace our practice management software?", a: "No. It fills the gaps between the systems you already have. If your current software can do the job with a setting, we'll point you to the setting." },
    { q: "Can AI post to a client's ledger without anyone checking?", a: "Only if you allow it. Entries can arrive as drafts with the source document attached, and you decide which kinds may post on their own. Tax judgement and sign-off stay with your team." },
    { q: "Can you see our clients' data?", a: "That's decided with you before the build starts. We can build and test on made-up records and run the finished system in your own cloud account. US firms that prepare tax returns need to settle this first, because showing tax return information to a developer outside the US generally needs the client's written consent." },
    { q: "What does it cost?", a: "You get a fixed price in writing before you commit. It depends on how many systems are involved and how much checking the work needs. The first month of monitoring is included, and monthly plans start at $249 after that." },
    { q: "How long does it take?", a: "Most single automations go live in 2 to 3 weeks. Keeping several ledgers in step takes 6 to 12 weeks. You get the timeline with the price." },
    { q: "When should an accounting firm start?", a: "Outside your busy season. For most US firms that means after mid-April. UK firms with clients joining Making Tax Digital for Income Tax on 6 April 2027 should start by February, so there's time to test." },
  ],
  ctaHeading: "Which client takes the most typing?",
  ctaBody: "Bring that one to a 30-minute call. We'll tell you what's worth automating and what your current software can already do.",
};

const JOBS = [
  { job: "Reading supplier bills into one ledger", answer: "Buy a product first. Dext and Hubdoc both read bills and send them to QuickBooks and Xero. A custom build makes sense when you also need matching, your own approval steps, or several ledgers at once." },
  { job: "Keeping several ledgers in step", answer: "Build it, if ready-made connectors don't cover your systems. This is our strongest work." },
  { job: "Chasing clients for documents", answer: "Check your practice software first, because some already sends reminders. If yours doesn't, this is a small build." },
  { job: "Moving data between practice, billing, and accounting software", answer: "Build it when there's no good connector." },
  { job: "Filing for Making Tax Digital", answer: "Buy it. HMRC requires compatible software and lists what's available. We can help get clean records into it." },
  { job: "Tax judgement and sign-off", answer: "Neither. That stays with a qualified person." },
];

const H2 = "text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900";
const H3 = "text-xl font-bold text-slate-900 mb-3";
const INLINE_LINK = "font-bold text-[#7C3AED] hover:underline";

export default function AccountingFirmsPage() {
  return (
    <IndustryPage data={DATA}>
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-4`}>What to buy, what to build, and what to leave alone</h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Plenty of this work is already covered by software you can subscribe to. Custom work earns its price in the gaps, so check{" "}
            <Link href="/guides/ai-automation-cost" className={INLINE_LINK}>what automation costs</Link> before you decide.
          </p>
          <div className="rounded-3xl border border-[#E2E8F0] overflow-hidden">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-slate-50 text-slate-900">
                <tr>
                  <th scope="col" className="p-4 md:p-6 font-bold w-2/5">Job</th>
                  <th scope="col" className="p-4 md:p-6 font-bold">Our answer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {JOBS.map((row) => (
                  <tr key={row.job}>
                    <th scope="row" className="p-4 md:p-6 align-top font-bold text-slate-900">{row.job}</th>
                    <td className="p-4 md:p-6 align-top text-slate-600 leading-relaxed">{row.answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="client-data" className="py-16 md:py-24 bg-slate-50 border-y border-[#E2E8F0] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-4`}>Client data, when your developer is in India</h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Our team is in Ahmedabad. For an accounting firm that raises real questions, so ask them of us and of any other overseas supplier.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 md:p-8">
              <h3 className={H3}>US firms that prepare tax returns</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Federal rules treat a contractor who sees tax return information as a tax return preparer. If that contractor is outside the US, you{" "}
                  <a href="https://www.law.cornell.edu/cfr/text/26/301.7216-3" target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>need the client&apos;s signed, dated consent first</a>. For individual returns, Social Security numbers generally have to be masked even with consent.
                </p>
                <p>
                  The simplest answer is to avoid the disclosure. Build and test on made-up records, run the live system in your own cloud account, and let only your US staff open real files. Support after launch counts too, and so does where the AI service processes each file, so agree all of it in the scope.
                </p>
                <p>
                  Tax preparation firms also come under the{" "}
                  <a href="https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know" target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>FTC Safeguards Rule</a>, which expects you to choose service providers carefully, put security terms in the contract, and check on them.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 md:p-8">
              <h3 className={H3}>UK firms</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Letting a developer in India open personal data held in the UK is normally a restricted transfer under UK GDPR, so it needs safeguards in place first. Our guide to{" "}
                  <Link href="/guides/hire-ai-developers-in-india-from-uk" className={INLINE_LINK}>hiring AI developers in India from the UK</Link> goes through the steps, along with VAT.
                </p>
                <p>
                  Making Tax Digital for Income Tax adds a deadline. Sole traders and landlords whose income from self-employment and property, before expenses, was over £30,000 in the 2025 to 2026 tax year{" "}
                  <a href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax" target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>must use it from 6 April 2027</a>. They&apos;ll{" "}
                  <a href="https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates" target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>send HMRC an update every three months</a>, and the first is due by 7 August 2027. Clients who hand over a year of receipts in January will need a different routine.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-8 text-sm text-slate-500 max-w-3xl">
            Checked against the linked sources on 31 December 2026. This is general information, not legal or tax advice, so confirm it with your own adviser.
          </p>
        </div>
      </section>
    </IndustryPage>
  );
}
