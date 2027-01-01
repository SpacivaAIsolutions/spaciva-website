import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "Build vs License a CRM: The Five-Year Cost Math | Spaciva AI";
const DESCRIPTION =
  "How to compare building a custom CRM with paying per-seat licences over five years, and when each one wins. Build cost against annual licence misleads.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/build-vs-license-crm",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/build-vs-license-crm",
    siteName: "Spaciva AI",
    images: ["/opengraph-image"],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const DATA: GuideData = {
  slug: "build-vs-license-crm",
  headline: "Build vs license a CRM: the five-year cost math",
  description: DESCRIPTION,
  intro:
    "The comparison most teams make is a custom build's cost against one year of licences, and it makes building look expensive. The comparison that matters runs over the life of the system. Here's how to run it, and the four situations where building actually wins.",
  published: "2026-10-29",
  updated: "2027-01-01",
  sections: [
    {
      heading: "Start with the default: license",
      body: (
        <p>For most teams, an off-the-shelf CRM configured well is the right answer. If you have a sales team selling to contacts through a deal pipeline, HubSpot, Salesforce, Pipedrive, and their peers were designed for exactly that, and configuring what you have will cost less and serve you better than any build. The rest of this guide is about the cases where that stops being true.</p>
      ),
    },
    {
      heading: "How the two cost curves differ",
      body: (
        <>
          <p><strong>Off-the-shelf costs scale with headcount:</strong> per-seat licences, higher tiers to unlock features you need, paid add-ons, connector subscriptions, and implementation or consultancy. The number rises as you grow, and you own nothing at the end of it.</p>
          <p><strong>A custom build costs more upfront and then flattens:</strong> development, hosting, and ongoing maintenance. Adding a hundred users changes your hosting bill, not your licence bill, and you own the asset.</p>
          <p>Where the curves cross depends almost entirely on user count. At ten users on an entry or mid-tier plan, off-the-shelf wins. At a couple of hundred users on a mid-tier plan, five years of licences can cost several times a custom build. Somewhere between those, it flips.</p>
        </>
      ),
    },
    {
      heading: "Run the arithmetic yourself",
      body: (
        <>
          <p>You don&apos;t need a vendor to do this. Take these four numbers:</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Your current cost per user per month, on the tier you actually need.</li>
            <li>Your realistic headcount in three years, including anyone who&apos;d need access: field staff, contractors, clients.</li>
            <li>Sixty months.</li>
            <li>Add-ons, connectors, and implementation fees over the same period.</li>
          </ol>
          <p>Multiply the first three and add the fourth. That&apos;s the figure to compare against a build&apos;s fixed price plus five years of hosting and maintenance. If the licence figure isn&apos;t clearly higher, license.</p>
        </>
      ),
    },
    {
      heading: "What five years of licences cost at today's prices",
      body: (
        <>
          <p>These are list prices per user a month, checked on 1 January 2027, multiplied by 60 months. They leave out tax, add-ons, and setup help. You may be offered a discount.</p>
          <PlainTable
            head={["Users", "Salesforce Starter, $25", "HubSpot Professional, $90", "Salesforce Pro Suite, $100", "Salesforce Core, $195"]}
            rows={[
              ["10", "$15,000", "$55,500", "$60,000", "$117,000"],
              ["25", "$37,500", "$136,500", "$150,000", "$292,500"],
              ["60", "$90,000", "$325,500", "$360,000", "$702,000"],
              ["200", "$300,000", "$1,081,500", "$1,200,000", "$2,340,000"],
            ]}
          />
          <p>Sources: <a href="https://www.salesforce.com/sales/pricing/" target="_blank" rel="noreferrer">Salesforce</a> and <a href="https://www.hubspot.com/pricing/sales" target="_blank" rel="noreferrer">HubSpot Sales Hub</a>. The HubSpot figures use its yearly price and include the required $1,500 onboarding fee.</p>
          <p>Now compare that with a build. These two are made-up examples. Each adds our $599 monthly care plan, with the first month included, and $100 a month for hosting:</p>
          <PlainTable
            head={["Build price", "Five-year total", "Users to beat a $100 plan", "Users to beat a $25 plan"]}
            rows={[
              ["$45,000", "$86,341", "15", "58"],
              ["$90,000", "$131,341", "22", "88"],
            ]}
          />
          <p>The plan matters as much as the number of people. If a $25 plan does the job, most small firms will never earn back a build. Big new features cost extra on a custom CRM too, so leave room for them. For other company software, we&apos;ve done the same sums for <Link href="/guides/retool-vs-custom-internal-tools">Retool and a custom build</Link>.</p>
          <p>For what firms charge to build one, see <Link href="/services/crm-development#cost">published custom CRM prices</Link>. If you&apos;re in the US and the builder isn&apos;t, work out <Link href="/guides/section-174-offshore-software-development">the real cost after tax</Link> too.</p>
        </>
      ),
    },
    {
      heading: "The four situations where building wins",
      body: (
        <ul className="list-disc pl-6 space-y-3 mb-5">
          <li><strong>Your core object isn&apos;t a contact or a deal.</strong> If your business revolves around properties, shipments, cases, or projects, you spend your time bending a contact-centred tool around something it wasn&apos;t built for. If properties are your core object, see <Link href="/industries/real-estate">what we build for real estate teams</Link>.</li>
          <li><strong>Your process has real structural complexity.</strong> Not &quot;lots of steps&quot;, which workflow builders handle, but several parties to a transaction each needing their own view, records that must stay consistent with each other, or rules that vary by contract or jurisdiction.</li>
          <li><strong>Per-seat licensing has stopped making sense.</strong> Giving a hundred field staff, a contractor network, or your own clients access is where per-seat pricing scales against you fastest. This is the most common reason teams build, and it&apos;s a spreadsheet question rather than a technical one. If those people only need a screen or two, a small <Link href="/services/web-applications">web application</Link> beside the CRM you keep may be enough.</li>
          <li><strong>The CRM is part of your product.</strong> If clients log in to it, or it&apos;s white-labelled as part of what you sell, it can&apos;t live on someone else&apos;s platform and pricing.</li>
        </ul>
      ),
    },
    {
      heading: "What ownership has to include",
      body: (
        <>
          <p>The reason to build rather than license is ownership, and ownership you can&apos;t exercise isn&apos;t ownership. A build is only cheaper over five years if you receive the source code, the database, and the documentation in your own accounts, with no proprietary framework or runtime licence that stops working if the agency does.</p>
          <p>If your problem is that the CRM you have is messy or disconnected rather than wrong for your business, you probably don&apos;t need a new one: <Link href="/services/crm-automation">CRM automation and cleanup</Link> fixes that for a fraction of the cost. If the records are simply out of date, start with <Link href="/guides/keep-crm-up-to-date">keeping your CRM current automatically</Link>.</p>
        </>
      ),
    },
  ],
  service: {
    label: "CRM Development",
    href: "/services/crm-development",
    pitch: "When your process doesn't fit HubSpot or Salesforce, we build the CRM that does: your data model, your workflow, and your code, fully owned by you. We'll run the five-year comparison with you before quoting.",
  },
  faqs: [
    { q: "How much does a custom CRM cost?", a: "Firms that publish prices quote from about £10,000, or $25,000, for a small one, and over $100,000 for a large one. Our custom software typically runs from $8,000 to $45,000 or more. It depends on how many record types, connections, and user roles you need, so compare five-year totals, not only the build price." },
    { q: "Can we migrate our existing data?", a: "Yes. Migration is scoped as part of the build, with validation so duplicates and bad records are caught rather than imported." },
    { q: "Isn't a custom build risky to maintain?", a: "Only if you don't own it. With the code, database, and documentation in your accounts, any competent team can maintain it, including your own." },
  ],
  ctaHeading: "Want us to run the numbers with you?",
  ctaBody: "Book a 30-minute call. We'll run the five-year comparison at your headcount, and if licensing wins, we'll say so.",
};

export default function BuildVsLicenseCrmPage() {
  return <GuideArticle data={DATA} />;
}
