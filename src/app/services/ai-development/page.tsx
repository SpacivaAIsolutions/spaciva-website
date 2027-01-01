import Link from "@/components/SiteLink";
import AiDevelopmentPage, { aiDevelopmentMetadata, PlainTable, type AiDevelopmentData } from "@/components/AiDevelopmentPage";

const DATA: AiDevelopmentData = {
  slug: "ai-development",
  title: "AI Development Company for US, UK & UAE Teams | Spaciva AI",
  description:
    "Spaciva is an AI development company building agents, chatbots, and document AI at a fixed price. You own the code. Clients in the US, UK, UAE, and India.",
  name: "AI Development",
  badge: "AI Development",
  headline: "An AI development company that works to a fixed price",
  intro:
    "We build AI agents, chatbots, document processing, and assistants that use your data and work inside the tools you already have. We're a small team in Ahmedabad, India, with clients in the US, UK, UAE, and India.",
  areaServed: ["US", "GB", "AE", "IN"],
  sections: [
    {
      heading: "What we build",
      body: (
        <>
          <PlainTable
            head={["What you need", "What we'd build"]}
            rows={[
              ["Customer or staff questions answered from your own documents", <Link key="l" href="/services/rag-chatbot-development">A RAG chatbot that cites its sources</Link>],
              ["A task finished from start to end, with judgment along the way", <Link key="l" href="/services/ai-agent-development">An AI agent</Link>],
              ["Invoices, orders, or contracts read and entered", <Link key="l" href="/services/document-invoice-processing">Document processing with a review step</Link>],
              ["A shared inbox sorted and replies drafted", <Link key="l" href="/services/email-inbox-automation">Email and inbox automation</Link>],
              ["Help inside Slack, Teams, or your own app", <Link key="l" href="/services/ai-assistants">An AI assistant for your team</Link>],
              ["Support and order updates by message", <Link key="l" href="/services/whatsapp-automation">WhatsApp automation</Link>],
              ["Demand, churn, or revenue forecast", <Link key="l" href="/services/predictive-analytics">Predictive analytics</Link>],
              ["A model tuned, tested, or run on your own servers", <Link key="l" href="/services/generative-ai-custom-llms">Generative AI and custom LLM engineering</Link>],
            ]}
          />
          <p>AI rarely works alone. It needs somewhere to read from and write to, so we also build the <Link href="/services/custom-software-development">custom software</Link> around it. That can be a <Link href="/services/web-applications">web application your team signs in to</Link>, or a connection to <Link href="/services/erp-systems">the ERP you already run</Link>.</p>
        </>
      ),
    },
    {
      heading: "Check whether you need AI first",
      body: (
        <>
          <p>Some of the people who ask us for AI need something simpler and cheaper. This is the test we use:</p>
          <ul className="list-disc pl-6 space-y-3 mb-6">
            <li><strong>The steps never change.</strong> Use <Link href="/services/workflow-automation">workflow automation</Link>. It costs less to run and is easier to fix.</li>
            <li><strong>One step needs reading or judgment.</strong> Use automation, with AI for that step only.</li>
            <li><strong>Every case is different.</strong> This is where an AI agent earns its cost, with limits on what it can do and a person to pass hard cases to.</li>
            <li><strong>A product you can buy already does it.</strong> Buy it. We&apos;ll tell you on the call if we know of one.</li>
          </ul>
          <p>Our guide on <Link href="/guides/automation-vs-ai-agent">automation or an AI agent</Link> goes through the test with examples.</p>
        </>
      ),
    },
    {
      heading: "What it costs and how long it takes",
      body: (
        <>
          <PlainTable
            head={["Work", "Price", "Time"]}
            rows={[
              ["One automation or AI workflow", "Fixed price after the first call", "Usually 2 to 4 weeks"],
              ["Discovery sprint, if the scope isn't clear", "$1,200, taken off the build price", "1 to 2 weeks"],
              ["Custom software with AI inside it", "Typically $8,000 to $45,000+", "Set out in your quote"],
              ["Monitoring and fixes after launch", "First month included, then from $249 a month", "Month to month"],
            ]}
          />
          <p>Running costs are separate. AI model providers charge by use, so the bill depends on how much you send and which model you pick. We estimate it before you commit.</p>
        </>
      ),
    },
    {
      heading: "How a project runs",
      body: (
        <ol className="list-decimal pl-6 space-y-4">
          <li><strong>A 30-minute call.</strong> You show us the work. We say whether AI is the right tool.</li>
          <li><strong>A fixed price in writing.</strong> If the scope is too open to price, we suggest the <Link href="/services/discovery-sprint">discovery sprint</Link>. You keep the specification either way.</li>
          <li><strong>A test set from your real cases.</strong> We collect examples and the right answers first, so &quot;is it good enough?&quot; has a number.</li>
          <li><strong>The build, with written updates every week.</strong> It runs in your accounts.</li>
          <li><strong>Launch, then watching it.</strong> The first month of monitoring is included. After that, a <Link href="/services/ai-monitoring-maintenance">monthly plan</Link> is optional.</li>
        </ol>
      ),
    },
    {
      heading: "Working with us from the US, UK, or UAE",
      body: (
        <>
          <p>We don&apos;t have offices in those countries. Everything happens by video call and in writing, which suits some companies and not others.</p>
          <ul className="list-disc pl-6 space-y-3 mb-6">
            <li><strong>United States:</strong> we keep 2 to 3 hours of overlap with US working hours each day, and prices are in US dollars. See <Link href="/services/ai-development-us">AI development for US businesses</Link>, and ask your CPA about <Link href="/guides/section-174-offshore-software-development">how Section 174 treats software built abroad</Link>.</li>
            <li><strong>United Kingdom:</strong> the same daily overlap, plus UK data rules to plan for. See <Link href="/services/ai-development-uk">AI development for UK businesses</Link>, and our guide to <Link href="/guides/hire-ai-developers-in-india-from-uk">hiring AI developers in India from the UK</Link>.</li>
            <li><strong>United Arab Emirates:</strong> we&apos;re an hour and a half ahead of Dubai. See <Link href="/services/ai-development-uae">AI development for UAE businesses</Link>, and our guide to <Link href="/guides/hire-ai-company-in-india-from-uae">hiring an AI company in India from the UAE</Link>.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "When we're not the right company",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-3 mb-6">
            <li>You need people on site, or a supplier with an office in your city.</li>
            <li>You want a new foundation model trained from scratch.</li>
            <li>You need dozens of engineers at once.</li>
          </ul>
          <p>Comparing several companies? Our <Link href="/guides/choosing-ai-development-company">guide to choosing an AI development company</Link> has nine questions to ask each one, including us. For smaller jobs, see <Link href="/guides/ai-automation-cost">what firms charge to automate one process</Link> and <Link href="/guides/ai-agent-cost">what an AI agent costs</Link>.</p>
        </>
      ),
    },
  ],
  faqs: [
    { q: "What does an AI development company do?", a: "It builds software that uses AI models to do a job: answering questions, reading documents, sorting requests, or making forecasts. Most of the work is around the model: connecting it to your data and tools, testing its answers, limiting what it can do, and fixing it when something changes." },
    { q: "How much does AI development cost?", a: "Custom software projects with us typically run from $8,000 to $45,000 or more. A single automation is usually smaller, and you get a fixed price in writing before work starts. Model usage is charged separately by the provider, and we estimate it before you commit." },
    { q: "How long does it take to build an AI system?", a: "Most single automations go live in 2 to 4 weeks. Larger systems take longer, mainly because of how many tools they connect to and how clean the data is. The date comes with your quote." },
    { q: "Is our data used to train AI models?", a: "No. We use model providers on business terms with training switched off, or models you host yourself." },
    { q: "Who owns the code?", a: "You do. The code, prompts, and documentation transfer to you on final payment, whether or not you keep a monthly plan." },
    { q: "Which AI models do you use?", a: "Whichever does your job well enough at the lowest running cost. We test the options on your own examples, and we build so the model can be changed later without a rewrite." },
  ],
  ctaHeading: "What would you hand to AI first?",
  ctaBody: "Tell us on a 30-minute call. We'll say whether AI is the right tool, and what we'd build if it is.",
};

export const metadata = aiDevelopmentMetadata(DATA);

export default function AiDevelopmentServicePage() {
  return <AiDevelopmentPage data={DATA} />;
}
