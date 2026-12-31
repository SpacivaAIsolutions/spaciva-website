import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import InvoiceCalculator from "./InvoiceCalculator";

const TITLE = "Invoice Automation Calculator: Is It Worth It? | Spaciva AI";
const DESCRIPTION =
  "Work out what entering invoices by hand costs you each year, the most an automation build should cost, and when it isn't worth building.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/invoice-automation-calculator",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/invoice-automation-calculator",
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
  slug: "invoice-automation-calculator",
  headline: "Is invoice automation worth it for you?",
  description: DESCRIPTION,
  intro: "Put in your own numbers. Sometimes the answer is no, and this will tell you when.",
  published: "2026-12-28",
  sections: [
    {
      heading: "Your numbers",
      body: (
        <>
          <p>The numbers below are examples, so replace them with yours. Nothing you type here is saved or sent to us.</p>
          <InvoiceCalculator />
        </>
      ),
    },
    {
      heading: "How it's worked out",
      body: (
        <ol className="list-decimal pl-6 space-y-2">
          <li>Invoices a month, times minutes each, gives the hours you spend now.</li>
          <li>The share that needs no typing gives the hours you&apos;d get back.</li>
          <li>Those hours, times the hourly cost, less the care plan, gives the monthly saving.</li>
          <li>Twelve months of that saving is the most a build could cost and still pay for itself in a year.</li>
        </ol>
      ),
    },
    {
      heading: "What it leaves out",
      body: (
        <>
          <p>
            It counts entry time only. Late fees, duplicate payments, and month-end corrections would add to the saving, but they
            vary too much to guess.
          </p>
          <p>
            It also leaves out hosting, licences, and AI usage, which you pay the providers directly. Ask for an estimate of those
            with any quote.
          </p>
          <p>
            And it assumes the freed hours go to other work. If they don&apos;t, you&apos;ve saved time and not money. The care plan
            prices are the ones on our <Link href="/services/ai-monitoring-maintenance">maintenance page</Link>.
          </p>
          <p>
            If you enter invoices for clients rather than your own company, see{" "}
            <Link href="/industries/accounting-firms">what to buy and what to build at an accounting firm</Link>.
          </p>
        </>
      ),
    },
  ],
  service: {
    label: "Document & Invoice Processing",
    href: "/services/document-invoice-processing",
    pitch: "How we read, check, and post invoices into your accounting system, and what happens to the ones the software isn't sure about.",
  },
  faqs: [
    { q: "What does it cost to enter one invoice by hand?", a: "Multiply the minutes it takes by the hourly cost of the person doing it. At 6 minutes and $30 an hour, that's $3 an invoice, before any corrections." },
    { q: "What share of invoices can be automated?", a: "It depends on the documents. Clean digital PDFs from repeat suppliers do best, and poor scans and handwriting do worst. The 70% in the calculator is an example, not a promise. Test a handful of your own invoices before you rely on any figure." },
    { q: "When is an off-the-shelf tool the better choice?", a: "Usually when you handle fewer than about 100 documents a month, or when your invoices are standard and the tool already connects to your accounting system. A custom build makes more sense when you need your own approval rules, matching, or more than one ledger." },
  ],
  ctaHeading: "Want a second opinion on your numbers?",
  ctaBody: "Book a 30-minute call. We'll go through them with you and say plainly if it isn't worth building.",
};

export default function InvoiceCalculatorPage() {
  return <GuideArticle data={DATA} />;
}
