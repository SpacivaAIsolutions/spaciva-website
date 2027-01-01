import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "UAE E-Invoicing With Custom Software | Spaciva AI";
const DESCRIPTION =
  "Connect custom software or spreadsheets to UAE e-invoicing: what the accredited provider does, what data you must supply, and a plan for 2027 dates.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/uae-e-invoicing-custom-software",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/uae-e-invoicing-custom-software",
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
  slug: "uae-e-invoicing-custom-software",
  headline: "How to connect custom software or spreadsheets to UAE e-invoicing",
  description: DESCRIPTION,
  intro:
    "We build custom software, and we're not an accredited e-invoicing provider. You'll need one of those whatever you do about your software. Many small firms won't need custom work at all, and this guide shows how to tell. It's general information, checked on 31 December 2026, so ask your own tax adviser before you decide.",
  published: "2026-12-31",
  sections: [
    {
      heading: "Can you connect your own software or a spreadsheet to UAE e-invoicing?",
      body: (
        <>
          <p>Yes, but not straight to the tax authority. Your invoice data goes to a company accredited by the Ministry of Finance, called an accredited service provider. The provider checks it, puts it in the official format, sends it to your customer&apos;s provider, and reports the tax data.</p>
          <p>So your own system has one job: give the provider complete, correct data for every invoice and credit note. There are usually three ways to do that:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Type or upload it</strong> in the provider&apos;s own screen, if it has one.</li>
            <li><strong>Use an accounting product</strong> that already works with an accredited provider.</li>
            <li><strong>Connect your software</strong> to the provider, so invoices go across without retyping.</li>
          </ul>
          <p>A PDF made by your system doesn&apos;t count. The Ministry says PDFs, Word files, images, scans, and emails <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/" target="_blank" rel="noreferrer">aren&apos;t e-invoices</a>.</p>
        </>
      ),
    },
    {
      heading: "What are the UAE e-invoicing dates?",
      body: (
        <>
          <p>If your revenue is below AED 50 million, you must appoint a provider by 31 March 2027 and be live by 1 July 2027. If it&apos;s AED 50 million or more, the first date has passed and you must be live by 1 January 2027.</p>
          <PlainTable
            head={["Who", "Appoint a provider by", "Be live by"]}
            rows={[
              ["Revenue of AED 50 million or more", "30 October 2026", "1 January 2027"],
              ["Revenue below AED 50 million", "31 March 2027", "1 July 2027"],
              ["Government entities", "31 March 2027", "1 October 2027"],
            ]}
          />
          <p>These come from <a href="https://mof.gov.ae/wp-content/uploads/2025/10/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf" target="_blank" rel="noreferrer">Ministerial Decision 244 of 2025</a>, as changed by <a href="https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf" target="_blank" rel="noreferrer">Decision 66 of 2026</a>. Revenue means your gross income in your most recent accounting period, based on your financial statements.</p>
          <p>Being too small for VAT doesn&apos;t get you out of it. The rules cover anyone doing business in the UAE unless they&apos;re excluded. Sales to consumers aren&apos;t covered for now, so a business that only sells to consumers doesn&apos;t have to join yet. Individuals who aren&apos;t registered for VAT, and don&apos;t have to be, are excluded too.</p>
          <p>The rules are still moving. The <a href="https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf" target="_blank" rel="noreferrer">Ministry&apos;s guidelines</a> we used are version 2.1, dated 25 November 2026. The <a href="https://mof.gov.ae/wp-content/uploads/2026/12/Ministerial-Decision-No.-243-of-2025-and-its-amendments-%E2%80%93-Consolidated-version-En.pdf" target="_blank" rel="noreferrer">list of exclusions</a> changed again on 10 December 2026. Check the Ministry&apos;s page before you commit money.</p>
        </>
      ),
    },
    {
      heading: "What does the accredited provider do, and what's left for you?",
      body: (
        <>
          <p>The provider handles the format, the sending, and the reporting. You&apos;re still responsible for the numbers, the customer details, and the records. The Ministry&apos;s guidelines split the work like this:</p>
          <PlainTable
            head={["Job", "You or your system", "The provider"]}
            rows={[
              ["Work out every amount and the VAT", "Yes", "No"],
              ["Get your customer's e-invoicing ID", "Yes, ask the customer", "Looks it up on the network"],
              ["Put the data in the official XML format", "Only if you agree to", "Yes"],
              ["Give each invoice its unique system ID", "No", "Yes"],
              ["Send it to your customer's provider", "No", "Yes"],
              ["Report the tax data to the Federal Tax Authority", "No, but check it happened", "Yes"],
              ["Act on a rejected invoice", "Yes", "Tells you it failed"],
              ["Keep records for the legal period", "Yes, even if the provider stores copies", "Only if your contract says so"],
            ]}
          />
          <p>You can appoint only one provider, and it handles the invoices you receive as well as the ones you send. So think about supplier bills too, not only sales.</p>
        </>
      ),
    },
    {
      heading: "What data does your own system have to supply?",
      body: (
        <>
          <p>More than most invoice templates hold. The Ministry&apos;s <a href="https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoice-Mandatory-Field-Requirements.pdf" target="_blank" rel="noreferrer">list of mandatory fields</a>, version 1.1 of 28 October 2026, has 51 fields for a tax invoice and 49 for an ordinary commercial one. A few have a fixed value, so ask your provider which ones it fills in for you.</p>
          <PlainTable
            head={["Part of the invoice", "Examples of what's required", "What to look for in a spreadsheet"]}
            rows={[
              ["Invoice details", "Number, date, due date, type code, currency, how it will be paid", "Repeated numbers, or no due date"],
              ["Your business", "Legal name, tax number, trade licence number, address, emirate", "A trading name instead of the legal one"],
              ["Your customer", "Name, electronic address, tax or licence number, address, emirate, country", "Details kept in someone's inbox"],
              ["Each line", "Quantity, unit code, price before and after discount, tax category and rate, name, description", "One line saying \"as per quote\""],
              ["Totals", "Net, VAT, gross, amount due, and a split by tax category", "Totals typed by hand, or rounded differently"],
            ]}
          />
          <p>Three rules affect how your software has to behave:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Mistakes need an electronic credit note.</strong> You can&apos;t just edit an invoice you&apos;ve already sent and save it again.</li>
            <li><strong>Tax invoices need dirham amounts.</strong> If you invoice in dollars, you still give the VAT and the total for each line in AED, and the invoice total in AED at the Central Bank&apos;s rate.</li>
            <li><strong>There&apos;s a time limit.</strong> If you&apos;re registered for VAT, the <a href="https://mof.gov.ae/wp-content/uploads/2025/12/Federal-Decree-Law-No.-8-of-2017-and-amendments-en-3.12.25.pdf" target="_blank" rel="noreferrer">VAT law&apos;s limit</a> applies, normally 14 days from the date of supply. If you&apos;re not, it&apos;s 14 business days from the sale or the payment, whichever comes first. A month-end catch-up may be too late, so ask your tax adviser.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "Do you need custom work or a ready-made accounting product?",
      body: (
        <>
          <p>Start with a ready-made product or the provider&apos;s own screen. Pay for custom work only when you send a lot of invoices from a system you want to keep, and nothing ready-made connects to it.</p>
          <PlainTable
            head={["Your situation", "Where we'd start"]}
            rows={[
              ["A few dozen simple invoices a month from a spreadsheet", "The provider's own screen, or a small accounting product"],
              ["You already use an accounting or ERP product", "Ask that vendor which accredited providers it works with"],
              ["Your spreadsheet also runs stock, jobs, or commission", "Move invoicing to a product first, and keep the rest"],
              ["Your own software creates hundreds of invoices a month", "A connection from your software to the provider"],
              ["Your software can't be changed, and nobody supports it", "Replace the invoicing part before you connect anything"],
              ["Invoices start in several systems", "Bring them into one place first, then connect once"],
            ]}
          />
          <p>Here&apos;s a made-up example. Suppose retyping an invoice into the provider&apos;s screen takes 4 minutes, and a connection would cost $8,000 to build. That&apos;s an example figure, not a quote, and it leaves out running costs.</p>
          <PlainTable
            head={["Sum", "40 invoices a month", "600 invoices a month"]}
            rows={[
              ["Invoices a year", "480", "7,200"],
              ["Hours a year at 4 minutes each", "32", "480"],
              ["Hours saved over three years", "96", "1,440"],
              ["Cost for each hour saved", "About $83", "About $5.60"],
            ]}
          />
          <p>The small firm should keep typing, or buy a cheap product. For the larger one, a connection is worth a proper quote. Put your own numbers in before you talk to anyone who sells either.</p>
        </>
      ),
    },
    {
      heading: "What should a business under AED 50 million do before July 2027?",
      body: (
        <>
          <p>Choose your provider first, then change your software to suit it. If you build first, you may have to redo the work. The months below are our suggestion. Only 31 March and 1 July are legal dates.</p>
          <ol className="list-decimal pl-6 space-y-3 mb-5">
            <li><strong>Early January: confirm you&apos;re covered.</strong> Check your revenue band, and whether you sell to businesses or only to consumers.</li>
            <li><strong>January: check your tax details.</strong> Your e-invoicing ID is built on your Tax Identification Number, the first 10 digits of your tax registration number. If you&apos;re covered and have no tax registration, you need to register with the Federal Tax Authority to get one. Make sure your licence and address are right in EmaraTax, its online portal.</li>
            <li><strong>January: test your data.</strong> Take 20 recent invoices and 5 credit notes. Compare them with the Ministry&apos;s field list, and write down every gap.</li>
            <li><strong>February: compare three providers.</strong> Pick them from the <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/einvoicing-accredited-service-providers-asps/" target="_blank" rel="noreferrer">Ministry&apos;s list</a> and send the questions below.</li>
            <li><strong>By 31 March: appoint one.</strong> Sign the contract, then start onboarding through EmaraTax. The guidelines say you start this step, not the provider.</li>
            <li><strong>April and May: fix the gaps.</strong> Clean customer and item records. Build the connection, if you need one.</li>
            <li><strong>June: test the awkward cases.</strong> Try a credit note, a dollar invoice, a rejected invoice, and a supplier&apos;s bill coming in.</li>
            <li><strong>By 1 July: go live.</strong> Name one person who checks for failed invoices every day.</li>
          </ol>
          <p>Keep your PDF template for now. If you send a tax invoice to a customer who isn&apos;t on the system yet, the guidelines say you need to give them a regular tax invoice as well as the electronic one.</p>
        </>
      ),
    },
    {
      heading: "What happens if you miss the dates?",
      body: (
        <>
          <p>There are fines, and the 31 March date counts as well as the July one. <a href="https://mof.gov.ae/wp-content/uploads/2026/10/Cabinet-Decision-No.-173-of-2026-On-the-Violations-and-Administrative-Penalties-Resulting-from-Violation-of-the-Legislation-Regulating-the-Electronic-Invoicing-System_En.pdf" target="_blank" rel="noreferrer">Cabinet Decision 173 of 2026</a> sets AED 5,000 for not implementing the system on time, including not appointing a provider. It adds AED 5,000 for each further month or part of a month, up to AED 50,000 in any 12 months.</p>
          <p>Once you have to be live, an invoice you should have sent through the system and didn&apos;t can cost AED 100, up to AED 5,000 a month. This decision replaced an earlier one, so older articles may show different rules. The fines don&apos;t apply to e-invoices you send by choice before your own go-live date, which is a good reason to test before July.</p>
        </>
      ),
    },
    {
      heading: "What should you ask an accredited provider?",
      body: (
        <>
          <p>Copy these into an email. The Ministry has its own <a href="https://mof.gov.ae/wp-content/uploads/2026/10/Considerations-for-selecting-an-Accredited-Service-Provider.pdf" target="_blank" rel="noreferrer">list of things to consider</a>, and ours adds the ones that matter if you use your own software.</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Can we type or upload invoices, or do we have to connect a system?</li>
            <li>Which formats do you accept from our software, and can our developer see the documentation before we sign?</li>
            <li>Is there a test environment, and does it cost extra?</li>
            <li>Which mandatory fields do you fill in, and which must we send?</li>
            <li>How do we find out that an invoice failed, and how quickly?</li>
            <li>How will we receive our suppliers&apos; e-invoices?</li>
            <li>What does it cost for our number of invoices, both sent and received?</li>
            <li>Providers must offer each customer <a href="https://mof.gov.ae/wp-content/uploads/2026/10/Ministerial-Decision-No-168-of-2026-on-Eligibility-criteria-and-Accreditation-Procedure-EN-FINAL.pdf" target="_blank" rel="noreferrer">100 free e-invoice exchanges a year</a>. How do you count them?</li>
            <li>Do you store our records, for how long, and how do we export them if we leave?</li>
            <li>Who gives support, in which languages, and during which hours?</li>
          </ol>
        </>
      ),
    },
    {
      heading: "Where we fit, and when not to hire us",
      body: (
        <>
          <p>We can build the part on your side: cleaning the records, adding the missing fields, and connecting your software to the provider you&apos;ve chosen. We&apos;re not an accredited provider, and we can&apos;t tell you that your invoices comply. Your provider and your tax adviser have to answer that.</p>
          <p>We&apos;re a small team in Ahmedabad, India, without a UAE office. You get a fixed price in writing before work starts, and you own the code on final payment. Custom software typically costs $8,000 to $45,000 or more. Our closest published example is an <Link href="/case-studies/unified-accounting">accounting integration</Link>, not a UAE e-invoicing project.</p>
          <p>Don&apos;t hire us if you send a few dozen invoices a month, if your accounting product already works with a provider, or if you need someone on site. If your invoices live in a spreadsheet that has grown too big, read about <Link href="/services/spreadsheet-to-web-app">turning a spreadsheet into a web app</Link>. For the tax and data side of using a team abroad, see <Link href="/guides/hire-ai-company-in-india-from-uae">hiring an AI company in India from the UAE</Link>.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Custom modules and integrations",
    href: "/services/erp-systems",
    pitch: "How we connect, extend, and build ERP systems, and when we'd tell you not to.",
  },
  faqs: [
    { q: "Can I use Excel for UAE e-invoicing?", a: "You can keep preparing invoices in Excel, but an Excel file or a PDF made from it isn't an e-invoice. The data has to go through an accredited provider in the official format. Ask providers whether you can type or upload invoices on their own screen." },
    { q: "Do I need an accredited service provider if I have my own software?", a: "Yes, if you're covered by the rules. Your own software can prepare and send the data, but an accredited provider has to exchange the invoice and report it to the Federal Tax Authority." },
    { q: "When is UAE e-invoicing mandatory for small businesses?", a: "If your revenue is below AED 50 million, you must appoint an accredited provider by 31 March 2027 and be live by 1 July 2027. Sales to consumers aren't covered for now." },
    { q: "Does UAE e-invoicing apply if I'm not registered for VAT?", a: "Usually, yes, if you're a company selling to other businesses or to government. The rules apply regardless of VAT registration. Individuals who aren't registered for VAT, and don't have to be, are excluded." },
    { q: "Is Spaciva an accredited e-invoicing provider?", a: "No. We can prepare your data and connect your own software to the provider you choose. You need to appoint the provider yourself, from the list on the Ministry of Finance website." },
    { q: "Do I need an e-invoice from my overseas suppliers?", a: "Usually not. The Ministry's guidelines say importing services or goods under the VAT reverse charge isn't subject to e-invoicing requirements. Keep the supplier's ordinary invoice for your VAT records." },
  ],
  ctaHeading: "Not sure your software needs changing?",
  ctaBody: "Book a 30-minute call and bring one sample invoice with the names removed. If a ready-made product would do, we'll say so.",
};

export default function UaeEInvoicingCustomSoftwarePage() {
  return <GuideArticle data={DATA} />;
}
