import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "AI Agent Development Cost: 9 Firms' Prices | Spaciva AI";
const DESCRIPTION =
  "What nine firms charge to build an AI agent, what one costs to run each month, and when renting a ready-made agent is cheaper than building your own.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/ai-agent-cost",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/ai-agent-cost",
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
  slug: "ai-agent-cost",
  headline: "What does an AI agent cost to build and run?",
  description: DESCRIPTION,
  intro:
    "An AI agent reads a request, decides what to do, and does it in your software. We read the websites of nine firms that publish a price for building one, and linked them all so you can check. We build agents too, so bear that in mind.",
  published: "2027-01-01",
  sections: [
    {
      heading: "How much does an AI agent cost?",
      body: (
        <>
          <p>For a first agent that does one job, firms with US prices start between $2,000 and $7,000. UK firms mostly start between £3,500 and £6,500, and one starts at £20,000. Agents that work across several systems start around $13,000. After launch, expect to pay for AI usage and for someone to look after it.</p>
          <PlainTable
            head={["What you're paying for", "Published prices", "Ours"]}
            rows={[
              ["Building one agent", "From $2,000 to $7,000, or £3,500 to £20,000", "Fixed price in writing after a call"],
              ["An agent across several systems", "From $13,000, or up to £15,000", "Fixed price in writing after a call"],
              ["AI usage, per month", "About $3 to $228 for 500 conversations, in our example below", "You pay the AI provider directly"],
              ["Care, per month", "From $250 to $2,000, or £195 to £1,000", "$249, $599, or $1,499"],
              ["Renting a support agent instead", "$0.50 to $2 per conversation", "We don't sell one"],
            ]}
          />
          <p>All prices were read on 1 January 2027, and most UK ones exclude VAT. This isn&apos;t a survey of the whole market, because many firms don&apos;t show a price.</p>
          <p>That includes us. We quote each agent separately, so we don&apos;t have a starting price to show you. The nearest we publish is for custom software, with or without AI in it, which typically runs from $8,000 to $45,000 or more.</p>
          <p>If you pay US tax, a quote from abroad isn&apos;t as cheap as it looks. Compare it with a US one in our <Link href="/guides/section-174-offshore-software-development">Section 174 calculator</Link>.</p>
        </>
      ),
    },
    {
      heading: "What do firms charge to build an AI agent?",
      body: (
        <>
          <PlainTable
            head={["Firm", "Published price", "What the page says it covers"]}
            rows={[
              [<Ext key="f" href="https://insidea.com/ai/pricing">INSIDEA</Ext>, "From $2,000", "One agent in production, on a four-week plan"],
              [<Ext key="f" href="https://www.faithlineai.com">FaithlineAI</Ext>, "From $3,500", "AI agents and chatbots"],
              [<Ext key="f" href="https://tenaxity.ai/pricing/">Tenaxity</Ext>, "From $4,500 or £3,500", "An agent that takes actions in your CRM or helpdesk"],
              [<Ext key="f" href="https://softdoes.com/pricing/ai-agent-development-cost">SoftDoes</Ext>, "From $7,000. From $13,000 for three or more systems", "One job from start to finish, connected to one or two systems"],
              [<Ext key="f" href="https://www.augustova.co.uk/ai-automation-agency">Augustova</Ext>, "£4,000 to £15,000", "One agent. The top price covers several systems and messy inputs"],
              [<Ext key="f" href="https://heybrb.ai/pricing">HeyBRB</Ext>, "£5,000 to £10,000 and up", "Tasks with many steps"],
              [<Ext key="f" href="https://aiagencyplus.com/ai-development/">AI Agency Plus</Ext>, "£5,000 to £20,000", "Planning, building, and testing on real cases"],
              [<Ext key="f" href="https://www.softomatesolutions.com/ai-chatbot-development-cost-uk/">Softomate</Ext>, "From £6,500", "A chatbot that reads and updates your CRM"],
              [<Ext key="f" href="https://magora-systems.com/ai-agent-development-uk/">Magora</Ext>, "From £20,000", "One internal workflow, with limits, an audit log, and monitoring"],
            ]}
          />
          <p>The word &quot;agent&quot; covers very different things here. At one end it&apos;s a chatbot with a link to your CRM. At the other, it&apos;s software trusted to act alone, with a record of every decision. Before you compare two prices, compare what each agent is allowed to do.</p>
          <p>Large organisations pay far more. We also collected <Link href="/guides/uk-public-sector-ai-costs">140 UK public sector contracts</Link> for chatbots and AI note-taking tools, with the price of each.</p>
        </>
      ),
    },
    {
      heading: "What pushes the build price up?",
      body: (
        <ol className="list-decimal pl-6 space-y-3 mb-5">
          <li><strong>What it can change.</strong> Looking up an order is low risk. Issuing a refund needs limits, approvals, and far more testing.</li>
          <li><strong>How many systems it touches.</strong> SoftDoes nearly doubles its starting price at three systems. Each one has its own logins, rules, and ways to fail.</li>
          <li><strong>The state of your information.</strong> If two policies disagree, the agent can&apos;t know which is right. Someone has to settle that first.</li>
          <li><strong>Testing.</strong> An agent can word or handle the same request differently each time. You need a set of real past cases to check it against, before launch and after every change.</li>
        </ol>
      ),
    },
    {
      heading: "What does an AI agent cost to run each month?",
      body: (
        <>
          <p><strong>AI usage depends on how many steps it takes.</strong> A chatbot might call the AI model once per question. An agent calls it at every step, and usually sends the whole conversation again each time.</p>
          <p>Say your agent handles 500 conversations a month. Each one takes six steps, and each step sends 8,000 tokens and gets 300 back. Tokens are the pieces of words that AI models charge for.</p>
          <PlainTable
            head={["Model", "Price per million tokens", "Per month"]}
            rows={[
              ["Small", "$0.10 in and $0.50 out", "About $3"],
              ["Mid-priced", "$2 in and $10 out", "$57"],
              ["Top", "$8 in and $40 out", "$228"],
            ]}
          />
          <p><Ext href="https://developers.openai.com/api/docs/pricing">OpenAI</Ext> and <Ext href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic</Ext> both list models at these prices. The step and token counts are our assumptions, so ask for an estimate based on your own work. Storing repeated text, called caching, can bring the bill down.</p>
          <p><strong>Set a spending limit.</strong> An agent that gets stuck can repeat the same step again and again, and you pay for each one. Ask for a cap on steps per job and a monthly limit with the AI provider.</p>
          <p><strong>Care often costs more than the AI.</strong> Models get retired, connected software changes, and answers drift. Tenaxity charges $250 or $625 a month, SoftDoes starts at $500, Magora at £1,000, and INSIDEA at $2,000. <Link href="/services/ai-monitoring-maintenance">Our plans</Link> are $249, $599, and $1,499, and the first month is included with anything we build.</p>
        </>
      ),
    },
    {
      heading: "Is it cheaper to rent an AI agent?",
      body: (
        <>
          <p>For customer support, often yes. Three big products publish a price per conversation:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><Ext href="https://www.hubspot.com/products/service/ai-customer-service-agent">HubSpot</Ext>: $0.50 for each conversation it resolves. You need a paid HubSpot plan.</li>
            <li><Ext href="https://fin.ai/pricing">Fin</Ext>: $0.99 for each one it resolves or completes a set task in. It costs at least $49 a month with your existing helpdesk.</li>
            <li><Ext href="https://www.salesforce.com/agentforce/pricing/">Salesforce Agentforce</Ext>: $2 per conversation, or credits for each action.</li>
          </ul>
          <p>Here&apos;s how two of them compare with your own agent, if each resolves half the conversations. Your own costs are AI usage on the mid-priced model plus a $249 care plan.</p>
          <PlainTable
            head={["Conversations a month", "HubSpot", "Fin", "Your own"]}
            rows={[
              ["300", "$75", "$149", "$283"],
              ["2,000", "$500", "$990", "$477"],
              ["5,000", "$1,250", "$2,475", "$819"],
            ]}
          />
          <p>And your own agent has to be built first. Take a $7,000 build:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>At 300 conversations, it never pays for itself.</li>
            <li>At 2,000, it takes about 14 months against Fin. Against HubSpot it would take about 25 years.</li>
            <li>At 5,000, it takes about 4 months against Fin and 16 against HubSpot.</li>
          </ul>
          <p>So if you mostly answer common customer questions, try a rented agent first. Building makes sense when the job happens inside your own systems, follows your own rules, or isn&apos;t support at all. These sums leave out HubSpot&apos;s plan fee, your helpdesk, and hosting.</p>
        </>
      ),
    },
    {
      heading: "When is an AI agent the wrong choice?",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>You can write the rules down.</strong> Then ordinary automation will do it for less. See <Link href="/guides/ai-automation-cost">what 14 firms charge for automation</Link>.</li>
            <li><strong>People only need answers from your documents.</strong> That&apos;s a chatbot or search tool, and it&apos;s simpler. We cover <Link href="/services/generative-ai-custom-llms#cost">what those cost</Link> separately.</li>
            <li><strong>The job comes up a few times a week.</strong> The care plan alone could cost more than the time you save.</li>
            <li><strong>One mistake would be serious, and nobody can check the work.</strong> Keep a person in charge of that decision.</li>
          </ul>
          <p>Not sure? Our <Link href="/guides/automation-vs-ai-agent">test for automation or an AI agent</Link> has three worked examples.</p>
        </>
      ),
    },
    {
      heading: "How can you keep the first one affordable?",
      body: (
        <ol className="list-decimal pl-6 space-y-3 mb-5">
          <li><strong>Pick one job with one clear finish.</strong> &quot;Sort new enquiries and book a call&quot; works. &quot;Help the sales team&quot; doesn&apos;t.</li>
          <li><strong>Let it draft before it acts.</strong> A person approves each action for the first few weeks. You&apos;ll see its mistakes before your customers do.</li>
          <li><strong>Collect 50 real cases.</strong> Include the awkward ones, with the right answer for each. It&apos;s the cheapest testing you can do, and you can start today.</li>
          <li><strong>Automate the fixed steps without AI.</strong> Use the agent only where judgment is needed. That cuts both the build and the monthly bill.</li>
        </ol>
      ),
    },
    {
      heading: "What should you ask before you accept a quote?",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>What can the agent do without a person approving it?</li>
            <li>How will you test it, and can we see the results?</li>
            <li>What will AI usage cost at our volume, and what&apos;s the cap?</li>
            <li>What happens when it isn&apos;t sure?</li>
            <li>Who updates it when the AI model is retired, and what does that cost?</li>
            <li>Do we own the code, the instructions, and the test cases?</li>
            <li>Could we rent something that does this?</li>
          </ol>
          <p>If you don&apos;t know what to build yet, paid scoping can help. Our <Link href="/services/discovery-sprint">discovery sprint</Link> is $1,200, and it comes off the price if you build with us. You can compare that with <Link href="/guides/discovery-sprint-cost">21 other firms&apos; discovery prices</Link>.</p>
        </>
      ),
    },
  ],
  service: {
    label: "AI agent development",
    href: "/services/ai-agent-development",
    pitch: "What we build, how a project runs, and what you own at the end.",
  },
  faqs: [
    { q: "How much does it cost to build an AI agent?", a: "Firms that publish US prices start between $2,000 and $7,000 for one agent. UK firms mostly start between £3,500 and £6,500, and one starts at £20,000. Agents that connect several systems start around $13,000. The price depends mostly on what the agent can change and how many systems it touches." },
    { q: "How much does an AI agent cost per month?", a: "In our example, 500 conversations a month cost about $3 to $228 in AI usage, depending on the model. Care from the firms we checked costs between $250 and $2,000 a month on top, or £195 to £1,000." },
    { q: "How much does an AI customer service agent cost?", a: "Ready-made ones charge per conversation. HubSpot charges $0.50 and Fin charges $0.99 for each one resolved, and Salesforce Agentforce charges $2 per conversation. At low volumes that's usually cheaper than building your own." },
    { q: "Why does an AI agent cost more than a chatbot?", a: "A chatbot answers. An agent also takes action in your systems, so it needs connections, limits, approvals, and more testing. It also uses more AI for each request, because it works in steps." },
    { q: "Can I build an AI agent myself?", a: "For a simple job, yes. Tools such as n8n and Zapier let you build a basic agent without much code. Get help when it can spend money, change customer records, or write to customers without anyone checking." },
  ],
  ctaHeading: "Want to know what yours would cost?",
  ctaBody: "Book a 30-minute call and bring one job you'd like to hand over. We'll tell you whether to build, rent, or use simple automation, and give you a fixed price in writing if it's worth building.",
};

export default function AiAgentCostPage() {
  return <GuideArticle data={DATA} />;
}
