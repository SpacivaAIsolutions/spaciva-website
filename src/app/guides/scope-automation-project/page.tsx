import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "How to Scope an Automation Project | Spaciva AI";
const DESCRIPTION =
  "Map one process before you ask for a quote. A worked weekly report example, what paid discovery should include, who owns the output, and when to skip it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/scope-automation-project",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/scope-automation-project",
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
  slug: "scope-automation-project",
  headline: "How to scope an automation project before you ask for a quote",
  description: DESCRIPTION,
  intro:
    "Two suppliers can only quote for the same job if you've described the same job to both. Here's how to map one process yourself, using a weekly backlog report as the example, and how to buy help with it if you need to.",
  published: "2026-12-30",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>To scope an automation project, pick one process and write down every step, where the data comes from, how long it takes, the rule behind each decision, and what goes wrong. Then say what the first version will do and what it won&apos;t. If you can&apos;t fill in those gaps yourself, pay for a short discovery before you ask for a fixed price.</p>
          <p>For one report that one person makes, you can probably do this in an afternoon. For a process that crosses several teams or systems, outside help is easier to justify.</p>
        </>
      ),
    },
    {
      heading: "What discovery is",
      body: (
        <>
          <p>Discovery is a short piece of work done before anything is built. Someone talks to the people who do the job, looks at the systems involved, and works out what should be built, if anything.</p>
          <p>The UK government&apos;s <a href="https://www.gov.uk/service-manual/phases/discovery" target="_blank" rel="noreferrer">guide to the discovery phase</a> (last updated June 2021) is a useful free reference. It says not to start building during discovery, and that stopping at the end isn&apos;t a failure if the research points that way. It gives around four to eight weeks as typical, but that&apos;s for government services. One internal report should need far less.</p>
          <p>By the end, you should have these in writing:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>A map of the process as it&apos;s really done, including the exceptions.</li>
            <li>A list of the systems involved, and whether each one lets other software read its data.</li>
            <li>What&apos;s in the first version, what waits, and what&apos;s left out.</li>
            <li>How you&apos;ll check that it works, using real past examples.</li>
            <li>The main risks, and a price or price range with its assumptions.</li>
            <li>A recommendation, which can be &quot;don&apos;t build this&quot;.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "Map one process yourself: a weekly backlog report",
      body: (
        <>
          <p>Say your operations coordinator builds a report every Monday showing which customer orders are still open and which are late. Sit beside them while they make the next one. Don&apos;t work from memory or from the written procedure, because small fixes get left out of both.</p>
          <p>Write one row per step. This example is made up, but yours should look similar:</p>
          <PlainTable
            head={["Step", "Where the data is", "Minutes", "The rule", "What goes wrong"]}
            rows={[
              ["1. Export open orders", "Order system", "10", "Everything not marked delivered", "Cancelled orders are included"],
              ["2. Clean the list", "Spreadsheet", "25", "Remove cancelled and duplicate lines", "Split deliveries look like duplicates"],
              ["3. Add supplier dates", "Shared inbox", "40", "Use the newest date the supplier sent", "Some dates are inside PDFs, some never arrive"],
              ["4. Mark late orders", "Spreadsheet", "10", "Late if the due date has passed", "Customer has already agreed a new date"],
              ["5. Write the summary", "Coordinator's head", "20", "Name the five orders that matter most", "Nobody has written down what \"matters\" means"],
              ["6. Check and send", "Email", "15", "Manager approves first", "Manager is away"],
            ]}
          />
          <p>That&apos;s two hours a week, or about 100 hours over 50 working weeks. Now you have a number to compare with any quote.</p>
          <p>The table also shows where the work is. Steps 1, 2, and 4 follow clear rules, so ordinary automation may cover them. Step 3 means reading messy emails, where AI might help. Step 5 needs a decision from you before anyone can automate it. Our guide to <Link href="/guides/automation-vs-ai-agent">choosing between automation and an AI agent</Link> explains that difference.</p>
        </>
      ),
    },
    {
      heading: "Turn the map into a one-page scope",
      body: (
        <>
          <p>Add these five things under your table. Together they make a brief that a supplier can price.</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li><strong>The result you want.</strong> &quot;The report is ready for the manager to check by 9am on Monday.&quot;</li>
            <li><strong>Version one.</strong> Perhaps steps 1, 2, and 4 only, with the coordinator still adding supplier dates.</li>
            <li><strong>What&apos;s out.</strong> &quot;No changes to the order system. No customer emails.&quot;</li>
            <li><strong>The test.</strong> Four past reports. The new version should match them, or you should be able to explain why it doesn&apos;t.</li>
            <li><strong>Who decides.</strong> One name for questions about the rules, and one for access to each system.</li>
          </ol>
          <p>Before you send it, ask who reads the report and what they do with it. If nobody acts on it, stop making it. If they only want to look up late orders, a <Link href="/services/custom-dashboards">live dashboard</Link> may suit them better than a weekly file. If it goes to clients of a marketing agency, see our guide to <Link href="/guides/automate-client-reporting-agency">automating client reporting</Link>.</p>
        </>
      ),
    },
    {
      heading: "What paid discovery should include",
      body: (
        <>
          <p>Some agencies sell discovery as a separate first step, so you can stop when it ends. Ours, for example, is a fixed $1,200 and takes one to two weeks. We also compared <Link href="/guides/discovery-sprint-cost">what 21 firms charge for discovery</Link>.</p>
          <p>Whoever you ask, get these points in writing first:</p>
          <PlainTable
            head={["Ask about", "What you want to hear"]}
            rows={[
              ["Price and length", "A fixed fee and an end date"],
              ["Who they'll talk to", "The person who does the job, as well as the manager"],
              ["Your systems", "They'll log in and check what data can be read, not only ask you for a list"],
              ["What you'll receive", "Named documents that another supplier could price from"],
              ["The build", "A separate decision, with no obligation to continue"],
              ["Who owns the output", "You do, and you can show it to anyone"],
            ]}
          />
          <p>Don&apos;t assume the last one. In the UK, whoever you commission usually owns the copyright in what they write, unless you&apos;ve agreed otherwise in writing. You may only have a limited right to use it, according to <a href="https://www.gov.uk/guidance/ownership-of-copyright-works" target="_blank" rel="noreferrer">GOV.UK&apos;s guidance on copyright ownership</a>. Rules differ by country, so put ownership in the agreement wherever you are.</p>
          <p>Once you have the documents, send the same set to two or three firms. Our guide to <Link href="/guides/choosing-ai-development-company">choosing an AI development company</Link> covers what to ask them and how to compare the quotes.</p>
        </>
      ),
    },
    {
      heading: "When to skip paid discovery",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>The job is small and clear.</strong> If your table has no blanks and uses one or two common systems, ask for a fixed quote straight away.</li>
            <li><strong>A setting would fix it.</strong> Check whether your order system can already email a scheduled report.</li>
            <li><strong>The process is about to change.</strong> If you&apos;re replacing the order system in spring, wait.</li>
            <li><strong>Your team disagrees about the rules.</strong> Settle what counts as &quot;late&quot; first. You don&apos;t need to pay a supplier for that meeting.</li>
            <li><strong>The sums don&apos;t work.</strong> If discovery and the build would cost more than the hours are worth over a year or two, leave it alone. Our guide to <Link href="/guides/ai-automation-cost">AI automation costs</Link> has real prices to work with.</li>
          </ul>
          <p>It&apos;s worth paying when several systems are involved, nobody knows whether they can be connected, or the quotes you&apos;ve had are far apart.</p>
        </>
      ),
    },
    {
      heading: "How we do it",
      body: (
        <>
          <p>We sell discovery on its own, as a <Link href="/services/discovery-sprint">discovery sprint</Link>. It costs a fixed $1,200, takes one to two weeks, and ends in a written specification you own. If you build with us, the fee comes off the price. Hold it up against the table above, as you would with any other firm.</p>
          <p>If your map is already clear, skip the sprint and send it to us. We&apos;ll quote a fixed price in writing before work starts. Most automations go live in 2 to 4 weeks, and our <Link href="/services/workflow-automation">workflow automation page</Link> shows what that work covers.</p>
          <p>We&apos;re a small team in Ahmedabad, India, with 2 to 3 hours of daily overlap with US Eastern and UK working hours. If you want someone in the room watching the process, hire locally. We&apos;re also the wrong choice if you want an adviser on call every month with no set result.</p>
        </>
      ),
    },
  ],
  service: {
    label: "A discovery sprint",
    href: "/services/discovery-sprint",
    pitch: "What the sprint covers, what it costs, what you receive, and what it doesn't include.",
  },
  faqs: [
    { q: "Can an agency do paid discovery before a fixed-price proposal?", a: "Yes. Some agencies, including us, sell it as a separate piece of work with its own fee and end date. Check that the build is a separate decision, that you'll own the documents, and that they're detailed enough for another firm to price." },
    { q: "Do I need a long-term contract to start with discovery?", a: "You shouldn't. Discovery works best as a small agreement of its own, with a fixed fee, named documents, and no obligation to continue. If a supplier will only do it as part of a long contract, ask why." },
    { q: "Who can help us map a weekly report before we automate it?", a: "Start with the person who makes the report, since they know the exceptions. If the map still has gaps, or you don't know whether your systems can be connected, an automation firm that sells discovery separately can fill them in." },
    { q: "Isn't a free scoping call enough?", a: "It can be, for a small job with clear rules and one or two common systems. A call can't show what's in your data or whether your systems can be connected. If a price depends on those things, someone needs to look before you agree to it." },
  ],
  ctaHeading: "Bring us your map",
  ctaBody: "Book a 30-minute call and bring your table, even if it has gaps. We'll tell you if it's ready to quote, needs discovery, or isn't worth automating.",
};

export default function ScopeAutomationProjectPage() {
  return <GuideArticle data={DATA} />;
}
