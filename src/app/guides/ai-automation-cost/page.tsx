import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "AI Automation Cost: Prices From 14 Firms | Spaciva AI";
const DESCRIPTION =
  "What 14 firms charge for AI automation, from one process to a connected system, plus the monthly running costs and when it isn't worth paying for.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/ai-automation-cost",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/ai-automation-cost",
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

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

const DATA: GuideData = {
  slug: "ai-automation-cost",
  headline: "How much does AI automation cost a small business?",
  description: DESCRIPTION,
  intro:
    "Most articles on this give a huge range and no sources. We read the websites of 14 firms that publish their prices, and we've linked every one so you can check. We sell automation too, so our own prices are here as well.",
  published: "2026-12-31",
  sections: [
    {
      heading: "What does AI automation cost?",
      body: (
        <>
          <p>To automate one process, firms that publish US prices start between $950 and $2,750. UK firms start between £500 and £4,000. Harder single jobs reach $13,000 or £10,000. A system that connects several tools usually costs $5,000 to $24,000. After that, expect about $250 to $600 a month if you pay someone to look after it.</p>
          <PlainTable
            head={["What you're buying", "Published prices", "Ours"]}
            rows={[
              ["Assessment or scoping", "$500 to $4,000, or £499 to £6,000", "$1,200, taken off the build price"],
              ["One automated process", "From $950, up to $13,000. From £500, up to £10,000", "Fixed price in writing after a call"],
              ["Several connected systems", "$4,900 to $24,000. From £3,900 to £10,000 and up", "Custom software: $8,000 to $45,000 or more"],
              ["Care, per month", "Mostly $250 to $625, or £99 to £495", "$249, $599, or $1,499"],
            ]}
          />
          <p>All prices were read on 31 December 2026. Most of the UK prices exclude VAT, and some pages don&apos;t say. This isn&apos;t a survey of the whole market. It covers firms we found that show their prices, and many don&apos;t.</p>
          <p>We don&apos;t publish a price for a single automation, so hold that against us if you like. You&apos;ll get a fixed one in writing before you commit.</p>
        </>
      ),
    },
    {
      heading: "What do firms charge to automate one process?",
      body: (
        <>
          <p>One process means something like reading supplier invoices, sending new enquiries to the right person, or building a weekly report.</p>
          <PlainTable
            head={["Firm", "Published price", "What the page says it covers"]}
            rows={[
              [<Ext key="f" href="https://smartopsit.co.uk/for-accountants/">SmartOps IT</Ext>, "£500 to £2,000", "One project for an accounting firm, as a guide price"],
              [<Ext key="f" href="https://tenaxity.ai/pricing/">Tenaxity</Ext>, "From $950 or £750", "A starter automation. AI workflows start at $1,900 or £1,500"],
              [<Ext key="f" href="https://www.faithlineai.com">FaithlineAI</Ext>, "From $997", "Workflow automation. AI agents and chatbots are $3,500"],
              [<Ext key="f" href="https://www.softomatesolutions.com/business-process-automation-london/">Softomate</Ext>, "From £1,500", "A simple n8n or Make workflow. A limited AI integration starts at £4,000"],
              [<Ext key="f" href="https://heybrb.ai/pricing">HeyBRB</Ext>, "£1,500 to £3,000", "A no-code automation"],
              [<Ext key="f" href="https://aiagencyplus.com/pricing/">AI Agency Plus</Ext>, "£1,500 to £5,000", "A first build, one to three weeks"],
              [<Ext key="f" href="https://innovate247.ai/industries/accountancy/">Innovate 24&#8209;7</Ext>, "£2,000 to £5,000", "One workflow, such as invoice processing"],
              [<Ext key="f" href="https://codeleapusa.com/services/ai-process-automation/">CodeLeap</Ext>, "$2,600 to $13,000", "One process from start to finish"],
              [<Ext key="f" href="https://www.innovatrixinfotech.com/pricing">Innovatrix</Ext>, "$2,750 to $4,900, or £2,200 to £3,850", "One workflow, up to three connections, 30 days of support"],
              [<Ext key="f" href="https://www.augustova.co.uk/ai-automation-agency">Augustova</Ext>, "£4,000 to £10,000", "One automated process"],
            ]}
          />
          <p>The cheapest and dearest aren&apos;t selling the same thing. A low price often covers a job where every input looks alike. A higher one should include testing, handling for errors, and help after launch. Ask, because the price alone won&apos;t tell you.</p>
        </>
      ),
    },
    {
      heading: "What does a bigger system cost?",
      body: (
        <>
          <p>Once several tools have to work together, prices step up:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><Ext href="https://www.innovatrixinfotech.com/pricing">Innovatrix</Ext>: $4,900 to $11,400 for 5 to 15 connected workflows.</li>
            <li><Ext href="https://www.2vautomation.ai/pricing/">2V Automation</Ext>: $6,000 to $24,000 per project.</li>
            <li><Ext href="https://tenaxity.ai/pricing/">Tenaxity</Ext>: from $7,500 or £6,000.</li>
            <li><Ext href="https://automatenexus.com/pricing">AutomateNexus</Ext>: from $7,500.</li>
            <li><Ext href="https://www.enovate.co.uk/services/ai-for-business">Enovate</Ext>: from £10,000.</li>
            <li><Ext href="https://codeleapusa.com/services/ai-process-automation/">CodeLeap</Ext>: from $13,000 for a wider automation programme.</li>
          </ul>
          <p>If you need screens, logins, and a database as well, that&apos;s custom software. Ours typically runs from $8,000 to $45,000 or more. For AI that answers from your own documents, see <Link href="/services/generative-ai-custom-llms#cost">what custom generative AI costs to build and run</Link>.</p>
          <p>US businesses should also check <Link href="/guides/section-174-offshore-software-development">what an offshore build costs after tax</Link>, because the deduction is spread over 15 years.</p>
        </>
      ),
    },
    {
      heading: "What will you pay every month?",
      body: (
        <>
          <p>There are three running costs, and quotes often mention only one.</p>
          <p><strong>AI usage is often the smallest.</strong> Say you process 400 one-page invoices a month. If each takes 5,000 tokens (the units AI models charge by) to read and 500 to answer, a capable model costs about $12 a month at <Ext href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic&apos;s list price</Ext> for Claude Opus 5.6. Those token counts are our assumption. Long documents cost much more, and so does <Link href="/guides/ai-agent-cost">an AI agent</Link> that takes many steps per job.</p>
          <p><strong>Automation tools vary a lot.</strong> In our <Link href="/guides/zapier-vs-n8n-vs-custom-code">comparison of Zapier, Make, and n8n</Link>, the same month of work cost €24 on one and more than $190 on another.</p>
          <p><strong>Care is often the biggest.</strong> Suppliers change their invoices, and software companies change their systems, so something will need fixing. Published plans include Softomate from £99, Tenaxity at $250 and $625, AutomateNexus at $350, and CodeLeap from $520. <Ext href="https://www.xray.tech/pricing">XRAY</Ext>, which works with larger projects, starts at $2,500. <Link href="/services/ai-monitoring-maintenance">Ours</Link> are $249, $599, and $1,499, and the first month of monitoring is included with anything we build.</p>
          <p>You may not need a plan at all. Our guide to <Link href="/guides/automation-maintenance">automation maintenance</Link> explains when you can skip one. For larger systems, see <Link href="/guides/software-maintenance-cost">what software maintenance costs a year</Link>.</p>
        </>
      ),
    },
    {
      heading: "Should you pay for an assessment first?",
      body: (
        <>
          <p>For one clear process, usually not. A short call and a <Link href="/guides/scope-automation-project">one-page description of the job</Link> should be enough for a quote. For anything that crosses several systems, paid scoping can stop you buying the wrong thing.</p>
          <p>Prices run from £499 at HeyBRB and $500 at <Ext href="https://automatenexus.com/pilot">AutomateNexus</Ext> to $4,000 at 2V Automation for a team of 21 to 50, and £6,000 at Augustova. Check whether the fee comes off the build. At AutomateNexus, Tenaxity, AI Agency Plus, and Augustova it does, though most set a time limit. At HeyBRB it doesn&apos;t. Our <Link href="/services/discovery-sprint">discovery sprint</Link> is $1,200, and it comes off the price if you build with us. For software projects in general, see <Link href="/guides/discovery-sprint-cost">what 21 firms charge for discovery</Link>.</p>
        </>
      ),
    },
    {
      heading: "What pushes the price up?",
      body: (
        <ol className="list-decimal pl-6 space-y-3 mb-5">
          <li><strong>Messy inputs.</strong> The same PDF layout every month is easy. Forty suppliers with forty layouts, plus some phone photos, is not.</li>
          <li><strong>The number of systems.</strong> Each one brings its own login, limits, and surprises.</li>
          <li><strong>The cost of a mistake.</strong> If an error loses money, you need checks, an approval step, and a record of who approved what. That&apos;s extra work, and it&apos;s worth paying for.</li>
          <li><strong>Old software with no way in.</strong> If a system can&apos;t connect to anything else, the workaround can cost more than the automation.</li>
        </ol>
      ),
    },
    {
      heading: "Will it pay for itself?",
      body: (
        <>
          <p>Take one process and do the sums. Here&apos;s an example with invoices, where someone&apos;s time costs $30 an hour:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>400 invoices a month at 6 minutes each is 40 hours, or $1,200.</li>
            <li>If 70% need no typing afterwards, you save $840 a month.</li>
            <li>Take off a $249 care plan, and you keep $591.</li>
          </ul>
          <p>At $591 a month, a $3,000 build pays for itself in about 5 months. An $8,000 build takes about 14.</p>
          <p>Now try 50 invoices a month. The same sums save $105, which doesn&apos;t even cover the care plan. That build never pays for itself, whoever you hire.</p>
          <p>These sums leave out tool and AI fees. Put your own numbers into our <Link href="/guides/invoice-automation-calculator">invoice automation calculator</Link>.</p>
        </>
      ),
    },
    {
      heading: "When shouldn't you spend the money?",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>The job takes less than five hours a month in total.</li>
            <li>An app you already pay for can do it. Check first, because it often can.</li>
            <li>The process changes every few weeks. Settle it, then automate it.</li>
            <li>Nobody can write the steps down. Software can&apos;t follow rules that only exist in someone&apos;s head.</li>
          </ul>
          <p>If the job is simple, try building it yourself in Zapier, Make, or n8n before you pay anyone. Our guide to <Link href="/guides/what-to-automate-first">what to automate first</Link> lists jobs your software may already do.</p>
        </>
      ),
    },
    {
      heading: "What should you ask before you accept a quote?",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Is the price fixed, and what would change it?</li>
            <li>What will the tools and AI cost each month at our volume?</li>
            <li>What happens when it gets something wrong, and who notices?</li>
            <li>Do we own the code and the accounts?</li>
            <li>What does care cost after the first month, and can we stop?</li>
            <li>Would something off the shelf do this?</li>
          </ol>
          <p>If a firm&apos;s answer to the last one is always no, ask someone else. That includes us. If you&apos;re not sure an agency is the right choice, compare an <Link href="/guides/ai-automation-agency-vs-freelancer-vs-in-house">agency, a freelancer, and an in-house hire</Link>.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Workflow automation",
    href: "/services/workflow-automation",
    pitch: "What we automate, how a project runs, and what's included after launch.",
  },
  faqs: [
    { q: "How much does it cost to automate one process?", a: "Firms that publish US prices start between $950 and $2,750, and UK firms start between £500 and £4,000. Harder jobs reach $13,000 or £10,000. The price depends mostly on how messy the inputs are, how many systems are involved, and what a mistake would cost." },
    { q: "Is AI automation cheaper than hiring someone?", a: "For one repetitive task, usually. It doesn't replace a person's whole job, so compare the cost with the hours you'd save and not with a salary." },
    { q: "How much does AI usage cost per month?", a: "Often very little for simple document work. Reading 400 one-page invoices costs about $12 a month on our assumptions at Claude Opus 5.6 list prices from December 2026. AI agents that take many steps, or work through long documents, cost much more, so ask for an estimate at your own volume." },
    { q: "Why do quotes for the same job vary so much?", a: "Some cover only the case where everything goes right. Ask each firm what its quote includes for errors, testing, and upkeep. The gap often explains itself." },
    { q: "Can I start for free?", a: "Often, yes. Zapier has a free plan, and n8n has a free version you can host yourself. If your task is simple, try that first." },
  ],
  ctaHeading: "Want a fixed price for one process?",
  ctaBody: "Book a 30-minute call and bring the task that takes the most hours. We'll tell you whether it's worth automating, and give you a price in writing if it is.",
};

export default function AiAutomationCostPage() {
  return <GuideArticle data={DATA} />;
}
