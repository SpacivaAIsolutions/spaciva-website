import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "Shopify QuickBooks Inventory Sync: Fix Errors | Spaciva AI";
const DESCRIPTION =
  "Why Shopify and QuickBooks stock counts and order totals drift apart, what the official connector does, a check to run this week, and when to go custom.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/shopify-quickbooks-inventory-sync",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/shopify-quickbooks-inventory-sync",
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

const INTUIT_CONNECT = "https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-integrations/connect-shopify-quickbooks-online/L1Xv7ZCFB_US_en_US";
const INTUIT_STOCK = "https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-integrations/sync-inventory-e-commerce-channels-quickbooks-online/L7PZh09sA_US_en_US";
const INTUIT_POS = "https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-integrations/use-shopify-pos-quickbooks-online/L3z0XVdaR_US_en_US";
const INTUIT_REQUEST_ID = "https://static.developer.intuit.com/output_html/qbo/docs/learn/learn-basic-field-definitions.html";
const INTUIT_LIMITS = "https://static.developer.intuit.com/output_html/qbo/docs/learn/limits-and-throttles.html";
const SHOPIFY_BUNDLES = "https://help.shopify.com/en/manual/products/bundles/eligibility-and-considerations";
const SHOPIFY_REFUNDS = "https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders";
const SHOPIFY_DUPLICATES = "https://shopify.dev/docs/apps/build/webhooks/verify-deliveries";
const SHOPIFY_MISSED = "https://shopify.dev/docs/apps/build/webhooks";

const DATA: GuideData = {
  slug: "shopify-quickbooks-inventory-sync",
  headline: "Shopify and QuickBooks inventory sync: why the numbers go wrong and how to fix them",
  description: DESCRIPTION,
  intro:
    "Your shelf says 14, Shopify says 11, and QuickBooks says 19. Here's where the gaps usually come from, how to find yours in an afternoon, and how to tell whether you need a different app, a custom build, or just cleaner SKUs.",
  published: "2026-12-30",
  sections: [
    {
      heading: "Why Shopify and QuickBooks don't match",
      body: (
        <>
          <p>Shopify and QuickBooks drift apart when both are allowed to change the stock count, or when a product in one can&apos;t be matched to the same product in the other. To fix it, pick one system to own stock, give every product and variant its own SKU, and compare the two on a schedule. Order totals are a separate problem: they often look wrong because a payout, with fees and refunds already taken out, is being compared with sales.</p>
          <p>Start with the official connector if you have one store and one set of books. Look further only when you&apos;ve found something it can&apos;t do.</p>
        </>
      ),
    },
    {
      heading: "What the official QuickBooks connector does",
      body: (
        <>
          <p>We checked Intuit&apos;s help pages in December 2026. The points that matter for stock are these:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Orders come in one by one.</strong> Each sale and refund is <a href={INTUIT_CONNECT} target="_blank" rel="noreferrer">imported as its own record</a>, usually for you to review. Payouts arrive as summaries.</li>
            <li><strong>Stock goes out from QuickBooks.</strong> When a quantity changes in QuickBooks, it&apos;s sent to your store. A count you edit by hand in Shopify <a href={INTUIT_STOCK} target="_blank" rel="noreferrer">isn&apos;t imported, and gets overwritten later</a>.</li>
            <li><strong>The first sync replaces your Shopify counts.</strong> Every product with a matching SKU takes the QuickBooks number, so correct QuickBooks before you turn it on.</li>
            <li><strong>It can still oversell.</strong> Intuit warns that a sale made in the middle of a sync can still sell stock you don&apos;t have.</li>
            <li><strong>There&apos;s one count per product.</strong> QuickBooks holds <a href={INTUIT_POS} target="_blank" rel="noreferrer">a single quantity for the whole company</a>, and you choose which Shopify location receives it.</li>
          </ul>
          <p>Stock sync needs QuickBooks Online Plus, Advanced, or Intuit Enterprise Suite. You may see it described as two-way. In practice, orders and refunds travel one way and stock counts travel the other.</p>
        </>
      ),
    },
    {
      heading: "Which system should own stock?",
      body: (
        <>
          <p>One system should hold the real number, and the others should copy it. People can look at stock anywhere, but they should correct it in one place.</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>QuickBooks</strong> suits a business with one stock location, where the person who receives goods already works in QuickBooks. It&apos;s also what the official stock sync expects.</li>
            <li><strong>Shopify</strong> suits a business that sells almost everything there and counts stock there. Leave the stock sync to Shopify switched off, and use QuickBooks for the money.</li>
            <li><strong>A separate stock system</strong> suits several warehouses, several sales channels, or products you assemble. Shopify and QuickBooks both take their numbers from it. Our page on <Link href="/services/inventory-management">custom inventory management software</Link> covers that setup, and our page for <Link href="/industries/retail-ecommerce">online shops and retailers</Link> shows how the same item gets sold twice.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "Five common causes of wrong stock and order totals",
      body: (
        <>
          <p><strong>1. SKUs that don&apos;t match.</strong> The stock sync matches on SKU. A product with a blank SKU, or one that isn&apos;t in QuickBooks, can&apos;t sync, and QuickBooks can&apos;t tell apart two products that share one. Also check that product tracking is on. When it&apos;s off, every sale is recorded against <a href={INTUIT_CONNECT} target="_blank" rel="noreferrer">one default sales item</a>, so your real products never go down.</p>
          <p><strong>2. Bundles.</strong> Shopify works out how many bundles you can sell from the parts, and the bundle has <a href={SHOPIFY_BUNDLES} target="_blank" rel="noreferrer">its own SKU, separate from theirs</a>. If your books record one &quot;gift set&quot; sold and don&apos;t reduce the three items inside it, those counts will be too high. The Intuit pages we read don&apos;t mention bundles, so test one before you rely on it.</p>
          <p><strong>3. Refunds.</strong> Returning money and returning stock are two separate decisions. Shopify <a href={SHOPIFY_REFUNDS} target="_blank" rel="noreferrer">ticks &quot;Restock items&quot; by default</a> when you track stock for the items. That&apos;s wrong for a broken item, so agree who unticks it, then check that QuickBooks shows the same result.</p>
          <p><strong>4. Fees and tax.</strong> Say a customer pays $100 and $3 goes in fees. Your bank gets $97, but the sale was still $100. Record $97 as the sale and both your sales and your costs are too low. Sales tax you collect is normally kept in its own account too, but ask your accountant how to record it. With Shopify Payments, <a href={SHOPIFY_REFUNDS} target="_blank" rel="noreferrer">card fees aren&apos;t returned when you refund</a>, which leaves a small gap on every refunded order.</p>
          <p><strong>5. Retries that post twice.</strong> Shopify says an app <a href={SHOPIFY_DUPLICATES} target="_blank" rel="noreferrer">might receive the same message more than once</a>. QuickBooks can also save an invoice while the reply gets lost, so the app sends it again. Intuit&apos;s answer is <a href={INTUIT_REQUEST_ID} target="_blank" rel="noreferrer">a unique ID on each request</a>, which lets QuickBooks recognise the repeat. An integration that skips this can create a second invoice without anyone noticing.</p>
        </>
      ),
    },
    {
      heading: "A check you can do this week",
      body: (
        <>
          <p>Do this before you buy or build anything. Keep the results, because any supplier will need them.</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li><strong>Compare the SKU lists.</strong> Export products from both systems into one spreadsheet. Mark blanks, repeats, and SKUs that exist on only one side.</li>
            <li><strong>Count 20 products.</strong> Choose five best sellers, five that go into bundles, five with recent refunds, and five slow movers. Write down the shelf, Shopify, and QuickBooks counts.</li>
            <li><strong>Follow one payout.</strong> Add up its sales, then take off refunds and fees. The result should equal the bank deposit, once any other adjustments listed on the payout are included.</li>
            <li><strong>Look for doubles.</strong> Search QuickBooks for ten recent Shopify order numbers. Each sale should be there once.</li>
            <li><strong>Try the awkward orders.</strong> Place a test bundle order, edit an order after it has synced, and refund one with restock and one without. See what reaches QuickBooks.</li>
          </ol>
          <p>If only the bundle products are wrong, you have a bundle problem. If the errors look random, suspect hand edits or missed messages.</p>
        </>
      ),
    },
    {
      heading: "Should you use an app or a custom build?",
      body: (
        <>
          <PlainTable
            head={["Your situation", "Ready-made app", "Custom build"]}
            rows={[
              ["One store, one set of books, clean SKUs", "Yes. Start with the official connector.", "No. You'd pay for something that already exists."],
              ["Bundles or kits", "Maybe. Ask for a test with your own bundle.", "Yes, if no app reduces the parts correctly."],
              ["Several warehouses", "Look for an app that keeps a count per location.", "Worth it when your transfer rules are unusual."],
              ["Several companies' books", "Check how it separates each one.", "Often a good fit, with one place to see errors."],
              ["Thousands of syncs at once", "Ask how it queues, retries, and reports failures.", "A good fit if you need to control all three."],
              ["Who fixes it", "The app's support team, on their schedule.", "Whoever you pay to maintain it. Budget for that."],
            ]}
          />
          <p>Volume needs its own question. Intuit limits apps to <a href={INTUIT_LIMITS} target="_blank" rel="noreferrer">500 requests a minute for each QuickBooks company</a>, as of December 2026. Changing supplier won&apos;t raise that limit. A good system puts work in a queue for each company, slows down when QuickBooks tells it to, and carries on from where it stopped.</p>
          <p>Don&apos;t build yet if your SKUs are a mess or nobody has agreed who owns stock. Custom software would copy the same errors faster. If you&apos;re ready to ask for quotes, our <Link href="/guides/choosing-ai-development-company">questions to ask a development company</Link> work for this kind of project too.</p>
        </>
      ),
    },
    {
      heading: "What good sync logging looks like",
      body: (
        <>
          <p>You should be able to pick any order and see what happened to it, without calling a developer. Ask to see these on screen:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>The Shopify order number next to the QuickBooks record it created.</li>
            <li>What was sent, when, and what QuickBooks replied.</li>
            <li>How many times it was tried, and whether it will be tried again.</li>
            <li>A list of failures in plain words, such as &quot;SKU not found&quot;, with a button to resend.</li>
            <li>Who changed a stock count, with the number before and after.</li>
            <li>A daily comparison of orders, totals, and stock, with an alert when they differ.</li>
          </ul>
          <p>The daily comparison matters most. Shopify tells developers that <a href={SHOPIFY_MISSED} target="_blank" rel="noreferrer">delivery of its messages isn&apos;t guaranteed</a> and recommends checking its data regularly. A log only shows the messages that arrived. A comparison finds the ones that didn&apos;t. Someone also has to read the alerts, which is what <Link href="/services/ai-monitoring-maintenance">monitoring and maintenance</Link> is for.</p>
        </>
      ),
    },
    {
      heading: "When we're the right choice, and when we're not",
      body: (
        <>
          <p>Two of our case studies are close to this work, though neither mentions Shopify. <Link href="/case-studies/partsflow">PartsFlow</Link> covers more than 5,000 SKUs, with 80% faster data entry and 65% less reconciliation. <Link href="/case-studies/unified-accounting">Unified Accounting</Link> connects more than 12 accounting platforms through one system, with 70% less manual data entry.</p>
          <p>Don&apos;t hire us if the official connector passes your checks, or if you need someone on site. We&apos;re a small team in Ahmedabad, India, with no office in the US, UK, or UAE. If you do need a build, you get a fixed price in writing first, and you own the code on final payment.</p>
        </>
      ),
    },
  ],
  service: {
    label: "QuickBooks & Xero Integration",
    href: "/services/quickbooks-xero-integration",
    pitch: "What we connect, how we stop records posting twice, and when a ready-made app is the better choice.",
  },
  faqs: [
    { q: "Does QuickBooks Online sync inventory with Shopify?", a: "Yes, on QuickBooks Online Plus, Advanced, and Intuit Enterprise Suite, as of December 2026. Shopify sales and refunds update the count in QuickBooks, and QuickBooks sends the new count back to Shopify. Stock you edit by hand in Shopify doesn't go to QuickBooks." },
    { q: "Why doesn't my Shopify payout match my sales in QuickBooks?", a: "A payout is what's left after fees, refunds, and adjustments, and it can cover several orders. Sales are the full amount customers paid. Record the sales, refunds, and fees separately, then check that together they equal the deposit." },
    { q: "Should Shopify or QuickBooks be the master for inventory?", a: "Choose QuickBooks if you have one stock location and want to use the official stock sync. Choose Shopify if you sell and count nearly everything there. With several warehouses or sales channels, a separate stock system that feeds both is usually safer." },
    { q: "How do I stop duplicate invoices when a sync retries?", a: "The integration should give each order a unique ID, send that same ID on every retry, and check whether the record already exists before creating one. Ask your supplier to show you a retry on a test order, and confirm that only one record appears." },
  ],
  ctaHeading: "Not sure where your numbers go wrong?",
  ctaBody: "Do the checks above, then bring the results to a 30-minute call. If an app will fix it, we'll tell you.",
};

export default function ShopifyQuickBooksInventorySyncPage() {
  return <GuideArticle data={DATA} />;
}
