import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import IndustryPage, { type IndustryData } from "@/components/IndustryPage";

const TITLE = "E-commerce Automation & Custom Software | Spaciva AI";
const DESCRIPTION =
  "Stop overselling across your website, Amazon, and eBay. What to buy, what to build, which cancellation and returns rules apply, and when to start.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/industries/retail-ecommerce",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/industries/retail-ecommerce",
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
  slug: "retail-ecommerce",
  name: "E-commerce & DTC",
  eyebrow: "For Online Shops, DTC Brands & Retailers",
  h1: "E-commerce automation for shops that sell in more than one place",
  intro:
    "The same jumper is on your website, on Amazon, and on a rail in the shop. Sell it twice and someone gets an apology instead of a parcel. We build the software that keeps stock, orders, returns, and customer replies in step, and we'll tell you when an app you can subscribe to will do.",
  trustLine: "Fixed price in writing · You own the code · Works with the platforms you already sell on",
  problemsHeading: "What breaks first as a shop grows",
  problems: [
    { title: "The last one sells twice", desc: "Your website and a marketplace both show one left, and both take the order before either hears about the other." },
    { title: "\"Where's my order?\" fills the inbox", desc: "Someone opens the order, copies the tracking number, and pastes it into a reply, dozens of times a day." },
    { title: "Returns vanish for a week", desc: "The parcel is back, but it isn't inspected, refunded, or on sale again, and the customer has emailed twice." },
    { title: "Nobody knows which products make money", desc: "Sales are in one place, marketplace fees in another, and ad spend in a third, so margin per product is a guess." },
  ],
  offersHeading: "What we build for online shops and retailers",
  offersIntro: "Each one is a separate fixed-price project. Most shops should start with stock, because the others depend on it.",
  offers: [
    { title: "One stock number everywhere", desc: "Each sale, return, and delivery changes one count, and your website, marketplaces, and shop tills all follow it.", href: "/services/inventory-management" },
    { title: "Order questions answered", desc: "A support agent that looks up the customer's own order, explains your returns policy, and passes anything unusual to a person.", href: "/services/rag-chatbot-development" },
    { title: "WhatsApp order updates", desc: "Dispatch and delivery messages on the official WhatsApp Business API, with replies landing in one shared place.", href: "/services/whatsapp-automation" },
    { title: "Profit by product and channel", desc: "Sales, marketplace fees, refunds, and ad spend on one screen, so you can see which products earn their shelf space.", href: "/services/custom-dashboards" },
    { title: "Supplier invoices checked", desc: "Each invoice compared with what you ordered and what arrived, with short deliveries and price rises flagged before you pay.", href: "/services/document-invoice-processing" },
    { title: "Customer emails sorted", desc: "Returns, damaged parcels, and trade enquiries sent to the right person, with a draft reply waiting for a check.", href: "/services/email-inbox-automation" },
  ],
  guide: { lead: "Selling on Shopify and keeping books in QuickBooks?", label: "Find out why the two stock counts drift apart", href: "/guides/shopify-quickbooks-inventory-sync" },
  proof: {
    heading: "The closest work we've published",
    intro:
      "PartsFlow is a spare-parts distributor with more than 5,000 products. We moved its stock work off spreadsheets and into a live link with its accounts. It sells to the trade, not through an online shop. We haven't published an online shop project yet, so ask us how we'd approach yours.",
    studies: ["partsflow"],
  },
  faqs: [
    { q: "Can you connect Shopify, Amazon, eBay, and our tills?", a: "Usually, through each platform's official connection for developers. We check your exact setup, including your warehouse and accounting software, before we give you a price. If one of them can't be connected reliably, you'll hear that before you pay for anything." },
    { q: "We have an old custom app in Shopify. Does it still work?", a: "Yes. Shopify stopped new custom apps being created in the store admin on 1 January 2026, but it says existing ones carry on working. New ones are made in Shopify's Dev Dashboard and then installed on your store." },
    { q: "Should we hold back some stock as a safety margin?", a: "Hold back a little on fast sellers while you fix the cause. A margin on every product means you're refusing sales on stock you have, so it shouldn't be the permanent answer." },
    { q: "Can an AI agent give refunds by itself?", a: "It can, but we'd start with it preparing the refund and a person pressing the button. Once you've seen it get a few hundred right, you can let it handle small, simple refunds under a limit you choose." },
    { q: "What does it cost to run afterwards?", a: "The first month of monitoring is included, and monthly plans start at $249 after that. You'll also pay your own hosting, WhatsApp messages, and AI usage directly. Shop platforms change how they connect, so budget for upkeep." },
  ],
  ctaHeading: "Which product did you last sell twice?",
  ctaBody: "Bring that order to a 30-minute call. We'll trace where the count went wrong and tell you whether you need a setting, an app, or a build.",
};

const AMAZON_CANCEL = "https://sellercentral.amazon.com/help/hub/reference/external/200285210";
const EBAY_STANDARDS = "https://www.ebay.com/help/policies/selling-policies/seller-standards-policy?id=4347";
const US_SHIPPING_RULE = "https://www.law.cornell.edu/cfr/text/16/435.2";
const UK_RETURNS = "https://www.gov.uk/accepting-returns-and-giving-refunds";
const SHOPIFY_EU = "https://help.shopify.com/en/manual/compliance/legal/eu-right-of-withdrawal";
const SHOPIFY_TRACKING = "https://help.shopify.com/en/manual/inventory-and-locations/setup/initial-inventory-setup";
const SHOPIFY_SET_STOCK = "https://shopify.dev/docs/api/admin-graphql/latest/mutations/inventorySetQuantities";
const SHOPIFY_WEBHOOKS = "https://shopify.dev/docs/apps/build/webhooks";
const EU_AI_ACT = "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai";

const H2 = "text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900";
const H3 = "text-xl font-bold text-slate-900 mb-3";
const INLINE_LINK = "font-bold text-[#7C3AED] hover:underline";

const Source = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>{children}</a>
);

const DOUBLE_SALE = [
  { time: "10:00", event: "One lamp left. Your website and the marketplace both show it." },
  { time: "10:02", event: "It sells on your website, which now shows none." },
  { time: "10:09", event: "The marketplace still shows one, and sells it again." },
  { time: "10:15", event: "The update runs. The marketplace shows none, six minutes too late." },
];

const RULES = [
  {
    where: "Amazon, US store",
    rule: (
      <>
        Amazon wants you to cancel <Source href={AMAZON_CANCEL}>fewer than 2.5% of the orders you ship yourself</Source>, measured over seven days. Go over and it may switch off those offers. At 100 orders a week, three cancellations is 3%.
      </>
    ),
  },
  {
    where: "eBay, US site",
    rule: (
      <>
        Cancelling because you&apos;ve run out <Source href={EBAY_STANDARDS}>counts as a defect</Source>, and up to 2% of sales can have one. Above that, with more than four buyers affected, you can be rated Below Standard, which may mean selling limits and higher fees.
      </>
    ),
  },
  {
    where: "Your website, US customers",
    rule: (
      <>
        If you don&apos;t state a dispatch time, you need good reason to expect you&apos;ll <Source href={US_SHIPPING_RULE}>ship within 30 days</Source>. If you can&apos;t, you have to offer the customer a choice between waiting and a prompt refund.
      </>
    ),
  },
  {
    where: "Your website, UK customers",
    rule: (
      <>
        Customers have 14 days after delivery to cancel, then 14 more to send the item back. You then have <Source href={UK_RETURNS}>14 days from getting it back to refund them</Source>, including standard delivery if they paid for it.
      </>
    ),
  },
  {
    where: "Your website, EU customers",
    rule: (
      <>
        Since 19 June 2026, shops selling to people in the EU need <Source href={SHOPIFY_EU}>a clear button or link for cancelling an order</Source> during the 14-day cooling-off period, and an automatic confirmation. It applies wherever your business is based. Some goods, such as personalised items, are exempt.
      </>
    ),
  },
];

const JOBS = [
  { job: "The shop itself: products, basket, payment", answer: "Buy it. Shopify and WooCommerce already do this well, and a custom checkout is rarely worth the risk." },
  { job: "Stock across two or three ordinary channels", answer: "Try a product first, such as Linnworks or Cin7. Test it with your most awkward items before you commit." },
  { job: "Stock with bundles, made-to-order items, or unusual warehouse rules", answer: "Test a product on these first. Build if it can't count the parts correctly or follow your rules." },
  { job: "Dispatch and tracking messages", answer: "Switch on the ones your shop platform already sends. Build only if customers need answers that sit in two or more systems." },
  { job: "Return requests and labels", answer: "Use your platform's returns tools. Shopify says its return and cancellation rules can help you meet the EU requirement above." },
  { job: "Putting returns back on sale", answer: "Often worth a small build, because it joins the warehouse check, the refund, and the stock count." },
  { job: "Prices that change automatically", answer: "Leave it alone until you know the profit on each product after fees, postage, and returns." },
  { job: "Arguments over damaged or missing parcels", answer: "Keep a person on these. Software can collect the photos, order, and tracking history for them." },
];

const PEAK = [
  { when: "By early July", what: "Agree the scope and price. A stock system can take the full 12 weeks to build." },
  { when: "End of September", what: "Finished and tested with your real product list, including bundles and returns." },
  { when: "October", what: "Run it beside your old way of working and compare the counts every day." },
  { when: "From 1 November", what: "No changes except fixes. Decide who gets the alerts at weekends." },
  { when: "26 November", what: "Black Friday. Nobody should be trying anything new." },
];

export default function RetailEcommercePage() {
  return (
    <IndustryPage data={DATA}>
      <section id="overselling" className="py-16 md:py-24 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-4`}>How the same item gets sold twice</h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Overselling usually isn&apos;t a counting mistake. It happens in the gap between a sale and the moment your other channels find out. Here&apos;s a made-up morning with stock updated every 15 minutes.
          </p>
          <ol className="rounded-3xl border border-[#E2E8F0] bg-slate-50 divide-y divide-[#E2E8F0] mb-12">
            {DOUBLE_SALE.map((row) => (
              <li key={row.time} className="flex gap-4 md:gap-8 p-4 md:p-6">
                <span className="shrink-0 font-bold text-[#7C3AED] tabular-nums">{row.time}</span>
                <span className="text-slate-700 leading-relaxed">{row.event}</span>
              </li>
            ))}
          </ol>
          <h3 className={H3}>Four things to ask for in any stock sync</h3>
          <ul className="grid md:grid-cols-2 gap-x-10 gap-y-6 text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">Updates on each sale.</strong> A timer always leaves a gap. Updating when something sells makes the gap much smaller, though never zero.
            </li>
            <li>
              <strong className="text-slate-900">A check before each change.</strong> Shopify&apos;s newer versions make software say <Source href={SHOPIFY_SET_STOCK}>what it thinks the count is before changing it</Source>, and refuse if that&apos;s out of date. Ask whether your supplier uses this check or switches it off.
            </li>
            <li>
              <strong className="text-slate-900">A nightly comparison.</strong> Shopify tells developers that <Source href={SHOPIFY_WEBHOOKS}>its update messages aren&apos;t always delivered</Source>. Comparing every count once a day finds the ones that went missing.
            </li>
            <li>
              <strong className="text-slate-900">The shop floor included.</strong> Shopify&apos;s till lets staff <Source href={SHOPIFY_TRACKING}>keep selling after the count reaches zero</Source>. It warns them first, but the count online can still go below what you have.
            </li>
          </ul>
        </div>
      </section>

      <section id="rules" className="py-16 md:py-24 bg-slate-50 border-y border-[#E2E8F0] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-4`}>What a cancelled or returned order can cost you</h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Marketplaces and consumer law set limits on this. Any system you buy or build should show you how close you are to them.
          </p>
          <dl className="rounded-3xl border border-[#E2E8F0] bg-white divide-y divide-[#E2E8F0]">
            {RULES.map((row) => (
              <div key={row.where} className="p-4 md:p-6 md:grid md:grid-cols-[14rem_1fr] md:gap-8">
                <dt className="font-bold text-slate-900 mb-2 md:mb-0">{row.where}</dt>
                <dd className="text-slate-600 leading-relaxed">{row.rule}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-slate-600 leading-relaxed max-w-3xl">
            Planning a chatbot? EU rules in force since August 2026 say people should <Source href={EU_AI_ACT}>know when they&apos;re talking to a machine</Source>. We&apos;d label it for everyone, wherever they live.
          </p>
          <p className="mt-6 text-sm text-slate-500 max-w-3xl">
            Checked against the linked pages on 2 January 2027. Limits differ between countries and change, so look at your own seller account too. This is general information, not legal advice.
          </p>
        </div>
      </section>

      <section id="buy-or-build" className="py-16 md:py-24 bg-white scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-4`}>Which retail jobs need custom software?</h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Fewer than you might expect. If you do need a build, see{" "}
            <Link href="/guides/software-maintenance-cost" className={INLINE_LINK}>what it costs to keep running</Link> before you agree to it.
          </p>
          <div className="rounded-3xl border border-[#E2E8F0] overflow-hidden">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-slate-50 text-slate-900">
                <tr>
                  <th scope="col" className="p-4 md:p-6 font-bold w-2/5">Retail job</th>
                  <th scope="col" className="p-4 md:p-6 font-bold">What we&apos;d do</th>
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

      <section id="peak-season" className="py-16 md:py-24 bg-slate-50 border-y border-[#E2E8F0] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-4`}>When to start if you want it ready for Black Friday 2027</h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Work backwards from the date. These are the latest sensible dates for a new stock system. Smaller jobs, such as order updates, can start in September.
          </p>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PEAK.map((step) => (
              <li key={step.when} className="rounded-3xl border border-[#E2E8F0] bg-white p-5">
                <h3 className="font-bold text-slate-900 mb-2">{step.when}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.what}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-slate-600 max-w-3xl">
            Started too late? Fix your product codes, count your 50 best sellers every morning, and leave the new system until January.
          </p>
        </div>
      </section>
    </IndustryPage>
  );
}
