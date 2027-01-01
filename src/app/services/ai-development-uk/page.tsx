import Link from "@/components/SiteLink";
import AiDevelopmentPage, { aiDevelopmentMetadata, PlainTable, type AiDevelopmentData } from "@/components/AiDevelopmentPage";

const DATA: AiDevelopmentData = {
  slug: "ai-development-uk",
  title: "AI Development Company for UK Businesses | Spaciva AI",
  description:
    "AI agents, chatbots, and document automation for UK businesses, built remotely at a fixed price. How we handle working hours, UK GDPR, and ownership.",
  name: "AI Development for UK Businesses",
  badge: "AI Development · United Kingdom",
  headline: "AI development for UK businesses",
  intro:
    "We build AI agents, chatbots, and document automation for UK companies at a fixed price. We work from Ahmedabad, India, and don't have a UK office. This page covers what that means for your working day, your data, and your accounts team.",
  areaServed: ["GB"],
  parent: { name: "AI Development", slug: "ai-development" },
  sections: [
    {
      heading: "What working with us is like from the UK",
      body: (
        <PlainTable
          head={["You might ask", "The answer"]}
          rows={[
            ["When can we talk?", "Ahmedabad is 5½ hours ahead of the UK in winter and 4½ in summer. We keep 2 to 3 hours of overlap a day, so calls are best in your morning."],
            ["Who do we speak to?", "The engineers building it. We're a small team."],
            ["How do we know it's on track?", "You get a written update every week."],
            ["Will you sign an NDA?", "Yes, before discovery if you'd like."],
            ["What if we stop working with you?", "You keep the code and documentation. They transfer to you on final payment, and the system runs in your accounts."],
          ]}
        />
      ),
    },
    {
      heading: "UK GDPR: decide early who sees personal data",
      body: (
        <>
          <p>If we can see your customers&apos; or employees&apos; personal data from India, UK GDPR will usually treat that as a restricted transfer, even if the data stays on a server in the UK. The Information Commissioner&apos;s Office explains this in its <a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/a-brief-guide-to-international-transfers/" target="_blank" rel="noopener">guide to international transfers</a>. It applies to any supplier outside the UK, not only to us.</p>
          <p>There are three common ways to deal with it:</p>
          <ol className="list-decimal pl-6 space-y-3 mb-6">
            <li><strong>Keep personal data out of the build.</strong> We work with made-up or anonymised records, and your own team connects the live data. This is the simplest route when it&apos;s possible.</li>
            <li><strong>Keep it in your own systems and limit access.</strong> The system runs in your accounts, in the region you choose, and you decide who can open live records and for how long. It can still count as a transfer.</li>
            <li><strong>Put the paperwork in place.</strong> That usually means a data processing agreement, the UK&apos;s International Data Transfer Agreement or Addendum, and a written risk assessment.</li>
          </ol>
          <p>Remember the AI model provider too. Ask where it processes your data and whether it trains on it. We use providers with training switched off, or models you host yourself.</p>
          <p>This is general information, not legal advice. Your data protection lead or solicitor should make the final decision.</p>
        </>
      ),
    },
    {
      heading: "UK tax dates to plan around",
      body: (
        <>
          <p>If AI is going to touch your invoices or records, these dates affect what&apos;s worth building:</p>
          <PlainTable
            head={["From", "What changes"]}
            rows={[
              ["6 April 2026", "Making Tax Digital for Income Tax started for sole traders and landlords with qualifying income over £50,000"],
              ["6 April 2027", "The same rules apply over £30,000"],
              ["6 April 2028", "The same rules apply over £20,000"],
              ["1 April 2029, as planned", "VAT-registered businesses must issue and be able to receive VAT invoices as e-invoices, unless they're exempt. The detailed rules aren't out yet"],
            ]}
          />
          <p>Sources: GOV.UK on <a href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax" target="_blank" rel="noopener">Making Tax Digital for Income Tax</a> and <a href="https://www.gov.uk/government/publications/e-invoicing-implementation-roadmap/roadmap-for-e-invoicing-implementation" target="_blank" rel="noopener">e-invoicing</a>. Checked 31 December 2026.</p>
          <p>Reading supplier PDFs with AI can still pay for itself before 2029. Just don&apos;t pay for a system that needs ten years to break even. Our <Link href="/guides/invoice-automation-calculator">invoice automation calculator</Link> shows the payback on your own numbers, and we build <Link href="/services/quickbooks-xero-integration">Xero and QuickBooks connections</Link> when an app won&apos;t do.</p>
        </>
      ),
    },
    {
      heading: "VAT and R&D tax relief with an overseas supplier",
      body: (
        <>
          <p><strong>VAT:</strong> if you&apos;re VAT registered, you normally account for it on your own return, with <a href="https://www.gov.uk/vat-on-services-from-abroad" target="_blank" rel="noreferrer">nothing extra to pay</a> unless you&apos;re partly exempt. If you&apos;re not registered, expect overseas suppliers to add any UK VAT due from 1 April 2027. <a href="https://www.gov.uk/government/publications/revenue-and-customs-brief-17-2026-vat-reverse-charge-on-services-received-from-abroad/vat-reverse-charge-on-services-received-from-abroad" target="_blank" rel="noreferrer">HMRC&apos;s brief</a>, updated on 22 December 2026, says the change still has to finish its passage through Parliament.</p>
          <p><strong>R&amp;D tax relief:</strong> plan on not claiming for our work. Payments to contractors for R&amp;D done overseas are <a href="https://www.gov.uk/hmrc-internal-manuals/corporate-intangibles-research-and-development-manual/cird150500" target="_blank" rel="noreferrer">excluded, with narrow exceptions</a>, and lower cost isn&apos;t one of them.</p>
          <p>Our guide to <Link href="/guides/hire-ai-developers-in-india-from-uk">outsourcing AI development to India from the UK</Link> has a worked VAT example. This is general information, so check your own position with your accountant.</p>
        </>
      ),
    },
    {
      heading: "Where UK teams could start",
      body: (
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Accountants, solicitors, and consultants:</strong> client documents collected, read, and filed, with a person checking. See <Link href="/industries/accounting-firms">accounting firms</Link> and <Link href="/industries/professional-services">professional services</Link>.</li>
          <li><strong>Agencies:</strong> client reports, onboarding, and lead routing. See <Link href="/industries/agencies">agencies</Link>.</li>
          <li><strong>Online shops:</strong> order questions, returns, and stock across channels. See <Link href="/industries/retail-ecommerce">e-commerce</Link> and <Link href="/services/whatsapp-automation">WhatsApp automation</Link>.</li>
          <li><strong>Anyone with a long help folder:</strong> a <Link href="/services/rag-chatbot-development">chatbot that answers from it</Link> and shows where each answer came from.</li>
        </ul>
      ),
    },
    {
      heading: "UK agency or overseas team?",
      body: (
        <>
          <p>Choose a UK company if you need people in the room, if your contracts or insurers require a UK supplier, or if personal data can&apos;t be seen from outside the country.</p>
          <p>A remote team like ours fits when the work can be described and tested in writing, you want a fixed price, and calls in the morning are fine. Whoever you&apos;re considering, ask them the <Link href="/guides/choosing-ai-development-company">nine questions in our guide</Link>. To see what UK councils and NHS trusts agreed to pay other suppliers, read our <Link href="/guides/uk-public-sector-ai-costs">list of 140 public contracts</Link>. If you&apos;re leaning towards an overseas team, read <Link href="/guides/hire-ai-developers-in-india-from-uk">what to check before hiring AI developers in India</Link>.</p>
        </>
      ),
    },
  ],
  faqs: [
    { q: "Do you have an office in the UK?", a: "No. We're based in Ahmedabad, India, and work with UK clients by video call and in writing, with 2 to 3 hours of overlap each working day." },
    { q: "Can the system and its data stay in the UK?", a: "The system can be hosted in a UK region in your own cloud account. If anyone outside the UK can open personal data in it, that access may still count as an international transfer, so agree who has access before the build starts. You also need to check where the AI model provider processes data." },
    { q: "How much does AI development cost for a UK business?", a: "The same as for any client. Custom software typically runs from $8,000 to $45,000 or more, and a single automation is usually smaller. Our prices are in US dollars, and you get a fixed price in writing before work starts." },
    { q: "Do you work with small UK businesses?", a: "Yes. A single automation is a normal first project. If an off-the-shelf app would do the job for less, we'll say so." },
    { q: "Can you connect to Xero, Sage, or QuickBooks?", a: "Yes. We've built accounting connections across more than 12 platforms, including Xero, Sage, and QuickBooks." },
  ],
  ctaHeading: "Tell us what your team keeps retyping",
  ctaBody: "Book a 30-minute call. We'll say whether AI would help, and what data we would and wouldn't need to see.",
};

export const metadata = aiDevelopmentMetadata(DATA);

export default function AiDevelopmentUkPage() {
  return <AiDevelopmentPage data={DATA} />;
}
