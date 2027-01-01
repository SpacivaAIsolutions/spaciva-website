import Link from "@/components/SiteLink";
import AiDevelopmentPage, { aiDevelopmentMetadata, PlainTable, type AiDevelopmentData } from "@/components/AiDevelopmentPage";

const DATA: AiDevelopmentData = {
  slug: "ai-development-uae",
  title: "AI Development Company for Dubai & UAE Teams | Spaciva AI",
  description:
    "AI agents, chatbots, and document automation for UAE businesses at a fixed price. What to know about e-invoicing dates, data law, and Arabic documents.",
  name: "AI Development for UAE Businesses",
  badge: "AI Development · United Arab Emirates",
  headline: "AI development for businesses in Dubai and the UAE",
  intro:
    "We build AI agents, chatbots, and document automation for UAE companies at a fixed price. We work from Ahmedabad, India, an hour and a half ahead of Dubai, and don't have a UAE office. This page covers the local rules that change what you should build.",
  areaServed: ["AE"],
  parent: { name: "AI Development", slug: "ai-development" },
  sections: [
    {
      heading: "E-invoicing: check your date before automating invoices",
      body: (
        <>
          <p>The UAE is moving business invoices to a structured electronic format, sent through a provider the Ministry of Finance has accredited. The dates depend on revenue:</p>
          <PlainTable
            head={["Your business", "Appoint a provider by", "Must be live by"]}
            rows={[
              ["Revenue of AED 50 million or more", "30 October 2026", "1 January 2027"],
              ["Revenue below AED 50 million", "31 March 2027", "1 July 2027"],
            ]}
          />
          <p>The Ministry says a PDF, scan, or emailed invoice isn&apos;t an e-invoice. So an AI tool that only reads or creates PDFs won&apos;t make you compliant. Check the current dates and the list of accredited providers on the <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/" target="_blank" rel="noopener">Ministry of Finance e-invoicing page</a>. We last checked on 31 December 2026.</p>
          <p>We aren&apos;t an accredited provider, and you&apos;ll need one. What we can build is the work on either side of it:</p>
          <ul className="list-disc pl-6 space-y-3 mb-6">
            <li>Customer and item records cleaned up before they reach the provider.</li>
            <li>Purchase orders and delivery notes matched to invoices, with differences sent to a person.</li>
            <li>PDFs from overseas suppliers <Link href="/services/document-invoice-processing">read and entered for approval</Link>.</li>
            <li>Your <Link href="/services/erp-systems">ERP</Link> or accounting system connected to the tools around it.</li>
          </ul>
          <p>If your invoices come from your own software or a spreadsheet, our guide to <Link href="/guides/uae-e-invoicing-custom-software">UAE e-invoicing with custom software</Link> covers what your system must supply, and a plan for the 2027 dates.</p>
        </>
      ),
    },
    {
      heading: "Find out which data law covers you",
      body: (
        <>
          <p>The UAE has more than one data protection law, and it depends on where your company is registered:</p>
          <PlainTable
            head={["Where you're registered", "The main law"]}
            rows={[
              ["Mainland, and free zones without their own data law", "Federal Decree-Law No. 45 of 2021"],
              ["Dubai International Financial Centre (DIFC)", "DIFC Data Protection Law No. 5 of 2020"],
              ["Abu Dhabi Global Market (ADGM)", "ADGM Data Protection Regulations 2021"],
            ]}
          />
          <p>Health, banking, and government work can have extra rules. The detailed regulations under the federal law still hadn&apos;t been issued when <a href="https://www.morganlewis.com/pubs/2026/06/uae-establishes-federal-authority-for-artificial-intelligence-and-data" target="_blank" rel="noreferrer">a law firm reported on them</a> in June 2026, and <a href="https://business-ciso.com/blog/uae-pdpl-executive-regulations-status" target="_blank" rel="noreferrer">a later check</a> on 3 December 2026 found none. Ask your adviser where they stand now.</p>
          <p>The DIFC updated its rules on 22 December 2026, including the part on AI systems that use personal data. If you&apos;re registered there, read <a href="https://assets.difc.com/v1/media/edge/images/dubaiintern0078-difcexperie96c5-production-3253/media/project/difcexperiences/difc/difcwebsite/documents/laws--regulations/data-protection-regulation.pdf" target="_blank" rel="noreferrer">Regulation 10</a> with your adviser before you agree the scope.</p>
          <p>For an AI project, settle three things before the build: where the system is hosted, where the AI model provider processes data, and who outside the UAE can open live records. That last one includes us. We can build with made-up or anonymised records, and the finished system runs in your own accounts.</p>
          <p>This is general information, not legal advice.</p>
        </>
      ),
    },
    {
      heading: "VAT with an overseas supplier",
      body: (
        <>
          <p>If your business is registered for UAE VAT, you normally put the 5% on your own return when you buy services from abroad. This is called the reverse charge, and it&apos;s in Article 48 of the <a href="https://mof.gov.ae/wp-content/uploads/2025/12/Federal-Decree-Law-No.-8-of-2017-and-amendments-en-3.12.25.pdf" target="_blank" rel="noreferrer">VAT law</a>. You then claim back what you&apos;re allowed to. If you can reclaim all your VAT, it doesn&apos;t add to the cost.</p>
          <p>The supplier doesn&apos;t usually have to send you a UAE e-invoice for this. The <a href="https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf" target="_blank" rel="noreferrer">Ministry&apos;s guidelines</a> say importing services this way isn&apos;t subject to e-invoicing requirements. Keep the ordinary invoice for your records.</p>
          <p>If you&apos;re not registered for VAT, get tax advice before you sign, because the purchase can count towards the registration threshold. Our guide to <Link href="/guides/hire-ai-company-in-india-from-uae">hiring an AI company in India from the UAE</Link> has a worked example. This is general information, so check your own position with your accountant.</p>
        </>
      ),
    },
    {
      heading: "Arabic and English in the same system",
      body: (
        <>
          <p>AI models can read and write Arabic, but results vary with dialect, handwriting, and scan quality. A demo in English tells you nothing about that. Tell us early if Arabic matters, and then:</p>
          <ol className="list-decimal pl-6 space-y-3">
            <li>Collect real examples: customer messages as people actually type them, and scans as they actually arrive.</li>
            <li>Test the models on those examples before agreeing the scope.</li>
            <li>Have an Arabic speaker on your team mark the answers right or wrong.</li>
            <li>Send anything the system isn&apos;t sure about to a person.</li>
          </ol>
        </>
      ),
    },
    {
      heading: "Where UAE teams could start",
      body: (
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Property companies:</strong> enquiries answered, sorted, and passed to the right agent. See <Link href="/industries/real-estate">real estate</Link>.</li>
          <li><strong>Sales and support by message:</strong> <Link href="/services/whatsapp-automation">WhatsApp automation</Link> on the official Business API. Check <Link href="/guides/whatsapp-business-api-cost">what the WhatsApp API costs to run</Link> before you plan around it.</li>
          <li><strong>Trading and distribution:</strong> stock, orders, and accounts kept in step. See <Link href="/services/inventory-management">inventory management</Link>.</li>
          <li><strong>Finance teams:</strong> several company ledgers kept in step. See <Link href="/industries/fintech">finance and accounting</Link>.</li>
        </ul>
      ),
    },
    {
      heading: "What working with us is like from the UAE",
      body: (
        <>
          <p>Ahmedabad is 1½ hours ahead of the UAE all year, because neither place changes its clocks. A question you send in the morning reaches us during our working day.</p>
          <p>You speak to the engineers building your system, and you get a written update every week. If you need someone on site, or a supplier with a UAE trade licence, choose a local company. Our <Link href="/guides/choosing-ai-development-company">guide to choosing an AI development company</Link> will help you compare them.</p>
        </>
      ),
    },
  ],
  faqs: [
    { q: "Do you have an office in Dubai?", a: "No. We're based in Ahmedabad, India, and work with UAE clients by video call and in writing. We're an hour and a half ahead of Dubai." },
    { q: "Can AI make our invoices compliant with UAE e-invoicing?", a: "Not by itself. E-invoices must be in a structured format and sent through a provider accredited by the Ministry of Finance. AI can help with the work around that, such as cleaning records, matching orders, and reading supplier PDFs." },
    { q: "Do we pay UAE VAT if we hire you from India?", a: "If you're registered for VAT, you normally declare the 5% on your own return under the reverse charge and claim back what you're allowed to. If you're not registered, ask a tax adviser before you sign, because the purchase can count towards the registration threshold." },
    { q: "Can your chatbots work in Arabic?", a: "The AI models we use can handle Arabic, but quality varies by dialect and by document. We'd test it on your own examples before promising anything, and you'd need an Arabic speaker on your team to judge the answers." },
    { q: "How much does AI development cost for a UAE business?", a: "The same as for any client. Custom software typically runs from $8,000 to $45,000 or more, and a single automation is usually smaller. Our prices are in US dollars, and you get a fixed price in writing before work starts." },
    { q: "Can the system be hosted in the UAE?", a: "Yes, if your cloud provider has a UAE region or you have your own servers. Not every AI model is available in every region, so we check that before choosing one." },
  ],
  ctaHeading: "What should stop landing on your team's desk?",
  ctaBody: "Book a 30-minute call. We'll say whether AI would help, and which local rules to check before you build.",
};

export const metadata = aiDevelopmentMetadata(DATA);

export default function AiDevelopmentUaePage() {
  return <AiDevelopmentPage data={DATA} />;
}
