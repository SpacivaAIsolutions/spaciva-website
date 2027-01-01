import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "Zapier vs n8n vs Custom Code: Which One? | Spaciva AI";
const DESCRIPTION =
  "Zapier, Make, n8n, or custom code? One monthly volume priced on each, what n8n's licence allows, and a clear rule for when to move off Zapier.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/zapier-vs-n8n-vs-custom-code",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/zapier-vs-n8n-vs-custom-code",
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
  slug: "zapier-vs-n8n-vs-custom-code",
  headline: "Zapier vs n8n vs custom code: which should you use?",
  description: DESCRIPTION,
  intro:
    "Zapier, Make, and n8n each count your usage differently, so their prices are hard to compare. Here's the same month of work priced on all three, the costs that don't show on a pricing page, and when custom code is worth paying for.",
  published: "2026-12-30",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>Use Zapier if your workflows are short and nobody on your team is technical. Use Make if the Zapier bill hurts and someone can learn a more visual, detailed tool. Use n8n if your workflows have many steps and a technical person can look after them. Pay for custom code only when the rules are too unusual for any of these, or when a mistake costs more than the build.</p>
          <p>Move off Zapier when the yearly saving is clearly bigger than the cost of rebuilding and looking after the replacement. A large task count isn&apos;t enough on its own.</p>
          <p>We build automations for a living, so we have an interest here. We&apos;re not a partner or reseller of Zapier, Make, or n8n. This guide compares published prices and terms, not hands-on tests.</p>
        </>
      ),
    },
    {
      heading: "What's the difference between tasks, credits, and executions?",
      body: (
        <>
          <p>Zapier and Make mostly charge for steps. n8n charges for complete runs. These were the rules on 30 December 2026:</p>
          <PlainTable
            head={["Tool", "What it counts", "What a check with nothing new costs"]}
            rows={[
              ["Zapier", <>One <a href="https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier" target="_blank" rel="noreferrer">task</a> for most successful actions. Triggers, filters, and formatting steps are free</>, "Nothing"],
              ["Make", <>One credit for most <a href="https://help.make.com/operations" target="_blank" rel="noreferrer">operations</a>, including the trigger. Some AI features use more</>, "One credit"],
              ["n8n", <>One <a href="https://docs.n8n.io/build/understand-workflows/understand-executions" target="_blank" rel="noreferrer">execution</a> per automatic run, however many steps it has</>, "Nothing for an app trigger that checks for new data. One execution each time a schedule starts the workflow"],
            ]}
          />
          <p>The last column catches people out. A Make scenario that checks for new orders every five minutes uses 8,640 credits in a 30-day month, even if no orders arrive. An n8n workflow started by a five-minute schedule uses 8,640 executions. If your app can send the data the moment something happens (a webhook), use that instead.</p>
        </>
      ),
    },
    {
      heading: "What does the same work cost on Zapier, Make, and n8n?",
      body: (
        <>
          <p>Here&apos;s a made-up example. A wholesaler gets 2,000 online orders a month. Each order starts one workflow with five actions: find the customer, update the CRM, create the invoice, add a row to a sheet, and message the warehouse. The shop sends each order straight away, so no checks are wasted.</p>
          <PlainTable
            head={["Tool", "The count", "Usage a month", "Smallest plan that fits, billed monthly"]}
            rows={[
              ["Zapier", "2,000 x 5 actions", "10,000 tasks", "Professional, 10,000 tasks: $193.50"],
              ["Make", "2,000 x 6 (trigger and 5 actions)", "12,000 credits", "Core, 20,000 credits: $28"],
              ["n8n Cloud", "2,000 x 1 run", "2,000 executions", "Starter, 2,500 executions: €24"],
            ]}
          />
          <p>Now suppose orders grow to 10,000 a month:</p>
          <PlainTable
            head={["Tool", "Usage a month", "Smallest plan that fits, billed monthly"]}
            rows={[
              ["Zapier", "50,000 tasks", "Professional, 50,000 tasks: $433.50"],
              ["Make", "60,000 credits", "Core, 80,000 credits: $97 in the US, $81 in the UK"],
              ["n8n Cloud", "10,000 executions", "Pro, 10,000 executions: €60"],
            ]}
          />
          <p>Prices are from the <a href="https://zapier.com/pricing" target="_blank" rel="noreferrer">Zapier</a>, <a href="https://www.make.com/en/pricing" target="_blank" rel="noreferrer">Make</a>, and <a href="https://n8n.io/pricing/" target="_blank" rel="noreferrer">n8n</a> pricing pages on 30 December 2026. Paying yearly costs less on all three. n8n lists its prices in euros.</p>
          <p>Check Make&apos;s page from your own country. We were shown Core, Pro, and Teams plans for the US and UK, at slightly different prices. From India we were shown a single &quot;Make Plan&quot; instead, at $34.12 for 20,000 credits.</p>
          <p>The number of steps drives the gap. With one action per order instead of five, the first example needs 2,000 Zapier tasks, which is $73.50. The n8n price stays the same.</p>
        </>
      ),
    },
    {
      heading: "Is self-hosted n8n really free?",
      body: (
        <>
          <p>The software can be. n8n&apos;s <a href="https://docs.n8n.io/deploy/host-n8n/community-edition-features" target="_blank" rel="noreferrer">Community edition</a> costs nothing to run on your own server and has most of the features. You still pay for the server and for someone&apos;s time.</p>
          <p>n8n advises <a href="https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/update-n8n" target="_blank" rel="noreferrer">updating at least once a month</a>. You also need <a href="https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore" target="_blank" rel="noreferrer">backups that include the encryption key</a>, because saved logins can&apos;t be restored without it. Say that takes two hours a month at $60 an hour. That&apos;s $120, or several times the n8n Cloud Starter price. So don&apos;t self-host only to save €24.</p>
          <p>Single sign-on, shared workflows, and Git version control aren&apos;t in the free edition. The self-hosted Business plan was €800 a month, or €667 a month billed yearly, on 30 December 2026.</p>
        </>
      ),
    },
    {
      heading: "What does n8n's licence allow?",
      body: (
        <>
          <p>Running your own company on self-hosted n8n is fine. Selling n8n to other people usually isn&apos;t. n8n says itself that it <a href="https://docs.n8n.io/n8n-community-license/community-license" target="_blank" rel="noreferrer">isn&apos;t open source</a>, because its Sustainable Use License limits commercial use.</p>
          <p>According to n8n&apos;s <a href="https://docs.n8n.io/n8n-community-license/community-license/license-faq" target="_blank" rel="noreferrer">licence FAQ</a>, as read on 30 December 2026:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Allowed:</strong> automating your own business, and paying an agency to build and maintain the workflows. If the agency hosts n8n for you, you can use the results but not edit the workflows.</li>
            <li><strong>Allowed:</strong> using n8n behind your own product, if customers only use automations you built. Selling the automation itself as the product is a different case, so ask n8n first.</li>
            <li><strong>Not allowed:</strong> letting customers build or change their own workflows through your product.</li>
            <li><strong>Not allowed:</strong> removing the n8n branding and offering it as your own tool.</li>
          </ul>
          <p>If you sell software and want automation inside it, ask n8n in writing before you build. This is a summary, not legal advice.</p>
        </>
      ),
    },
    {
      heading: "When should you move off Zapier?",
      body: (
        <>
          <p>Do this sum first: monthly Zapier bill, minus the monthly cost of the replacement, times 12. The replacement cost includes hosting and the hours someone spends looking after it. If the rebuild costs more than that yearly saving, be slow to move.</p>
          <p>In the 2,000-order example, a saving of about $165 a month on Make comes to roughly $2,000 a year, before anyone&apos;s time. That could justify a small rebuild. It wouldn&apos;t justify a large custom project.</p>
          <p>Before you leave, try to shrink the bill:</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Sort your workflows by tasks used, and start at the top.</li>
            <li>Put filters before the actions, so unwanted records stop early. Zapier doesn&apos;t charge for filter steps.</li>
            <li>Turn off anything nobody uses.</li>
            <li>Move only the one or two expensive workflows, and leave the rest where they are.</li>
          </ol>
          <p>Treat each move as a rebuild. Run the new version on real past records, compare the results, and switch the old one off before the new one goes live, so you don&apos;t create every invoice twice.</p>
        </>
      ),
    },
    {
      heading: "Which one should you choose?",
      body: (
        <>
          <PlainTable
            head={["Choose", "When all of this is true", "Don't choose it when"]}
            rows={[
              ["Zapier", "Workflows have one to three actions, volume is modest, and a non-technical person will own them", "Long workflows run thousands of times a month"],
              ["Make", "You have several steps or branches, and someone is happy to learn how credits are used", "You'd be checking for new data every minute, all day"],
              ["n8n Cloud", "Workflows are long, and someone technical can fix them", "Nobody on your side can read an error message"],
              ["Self-hosted n8n", "The data must stay on your server, and someone already runs servers for you", "The only reason is to save the subscription"],
              ["Custom code", "Several systems must agree, the rules are unusual, or an error costs real money", "Two popular apps need a simple link"],
            ]}
          />
          <p>You can mix them, and you may need none of them. Check first whether your apps already connect to each other.</p>
        </>
      ),
    },
    {
      heading: "When is custom code worth it?",
      body: (
        <>
          <p>Custom code has no charge per step, but you pay more at the start and you still need hosting and an owner. It makes sense when you have to match messy records by unusual rules or keep many systems in agreement.</p>
          <p>Our <Link href="/case-studies/unified-accounting">unified accounting project</Link> is an example. It connects 12+ accounting and ERP platforms through one layer, and it cut manual data entry by 70%.</p>
          <p>On cost alone, custom code loses at small volumes. Our own monitoring plans start at $249 a month after the first month, which is more than the whole Zapier bill in the 2,000-order example.</p>
          <p>If people need screens to work in, not only steps running in the background, compare <Link href="/guides/retool-vs-custom-internal-tools">Retool and custom internal tools</Link> instead.</p>
        </>
      ),
    },
    {
      heading: "When to hire us, and when not to",
      body: (
        <>
          <p>Don&apos;t hire us for a two-step workflow, or if Zapier costs you less than the time it saves. Set it up yourself and keep the money. We also don&apos;t have a published case study of moving a company from Zapier to n8n, so ask us how we&apos;d do yours and judge the answer.</p>
          <p>We&apos;re more useful when a workflow keeps failing, crosses several systems, or has outgrown the tool. We&apos;re a small team in Ahmedabad, India, with 2 to 3 hours of daily overlap with US and UK hours. You get a fixed price in writing before work starts, and you own the code after final payment. Most automations go live in 2 to 4 weeks.</p>
          <p>To get comparable quotes from anyone, <Link href="/guides/scope-automation-project">map the process on one page</Link> first. Whichever tool you pick, decide who will notice when it stops. Our guide to <Link href="/guides/automation-maintenance">why automations break</Link> covers that.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Workflow Automation",
    href: "/services/workflow-automation",
    pitch: "We connect the tools you already use, on whichever platform fits, and hand over something your team can own.",
  },
  faqs: [
    { q: "Is n8n cheaper than Zapier?", a: "Usually for long workflows that run often, because n8n charges per run and Zapier charges per action. For 2,000 runs of a five-action workflow, list prices on 30 December 2026 were €24 a month on n8n Cloud and $193.50 on Zapier Professional, both billed monthly. Add the time someone technical spends looking after n8n." },
    { q: "Is Make cheaper than Zapier?", a: "Often, at the same volume. In our 2,000-order example, Make needs 12,000 credits and Zapier needs 10,000 tasks, but Make's Core plan was $28 a month and Zapier's Professional plan was $193.50 on 30 December 2026. Make also counts the trigger, and each check for new data, so frequent checking can use up credits." },
    { q: "Can I use n8n for free in my business?", a: "Yes, if you host it yourself and use it to run your own business. The Community edition has no licence fee, but you pay for the server and the upkeep. You can't let your customers build their own workflows on it without a commercial agreement with n8n." },
    { q: "When should I replace Zapier with custom code?", a: "When the rules don't fit the tool, several systems have to agree, or an error is expensive. A high bill alone is a weak reason, because Make or n8n may cut it for far less than a custom build. Move one workflow first and compare the results." },
    { q: "What happens when I reach my Zapier task limit?", a: "It depends on your settings. As of 30 December 2026, with pay-per-task billing on, extra tasks cost 2.5 times the base rate on monthly plans and 1.25 times on annual plans, up to three times your plan's tasks. With it off, new runs stop until the next billing cycle, unless you upgrade." },
  ],
  ctaHeading: "Not sure which one fits?",
  ctaBody: "Book a 30-minute call and bring your busiest workflow and last month's bill. If Zapier is still the right answer, we'll tell you.",
};

export default function ZapierVsN8nVsCustomCodePage() {
  return <GuideArticle data={DATA} />;
}
