import Link from "@/components/SiteLink";
import AiDevelopmentPage, { aiDevelopmentMetadata, PlainTable, type AiDevelopmentData } from "@/components/AiDevelopmentPage";

const DATA: AiDevelopmentData = {
  slug: "ai-development-us",
  title: "Offshore AI Development for US Businesses | Spaciva AI",
  description:
    "Offshore AI development for small US businesses at a fixed price, from a team in India. Working hours, paperwork, the tax drawback, and when to hire locally.",
  name: "AI Development for US Businesses",
  badge: "AI Development · For US Businesses",
  headline: "Offshore AI development for small US businesses, at a fixed price",
  intro:
    "We build AI agents, chatbots, and document automation for US companies from Ahmedabad, India. We don't have a US office. You get a fixed price in US dollars before work starts. This page covers the parts that are harder with an overseas team: hours, paperwork, and tax.",
  areaServed: ["US"],
  parent: { name: "AI Development", slug: "ai-development" },
  sections: [
    {
      heading: "What are the working hours like from Eastern to Pacific time?",
      body: (
        <>
          <p>We keep 2 to 3 hours of overlap with US working hours each day, and calls are best in your morning. It&apos;s easiest from the East Coast and hardest from the West Coast. India doesn&apos;t change its clocks, so the gap shrinks by an hour in your summer.</p>
          <PlainTable
            head={["Your time zone", "Ahmedabad is ahead by", "9:00 a.m. for you is"]}
            rows={[
              ["Eastern", "10½ hours in winter, 9½ in summer", "7:30 p.m. or 6:30 p.m. here"],
              ["Central", "11½ hours in winter, 10½ in summer", "8:30 p.m. or 7:30 p.m. here"],
              ["Mountain", "12½ hours in winter, 11½ in summer", "9:30 p.m. or 8:30 p.m. here"],
              ["Pacific", "13½ hours in winter, 12½ in summer", "10:30 p.m. or 9:30 p.m. here"],
            ]}
          />
          <p>If you&apos;re on Pacific time, agree the exact call hours with us in writing before you sign. Wherever you are, don&apos;t count on a live reply in your afternoon. It&apos;s the middle of the night here.</p>
          <p>The gap suits work you can describe in writing. Send a question at the end of your day, and we can work on it while you sleep. It doesn&apos;t suit work that changes hour by hour.</p>
        </>
      ),
    },
    {
      heading: "What does the fixed price cover?",
      body: (
        <>
          <p>It covers the build we describe in your quote. Hosting and AI model usage are separate, because those companies charge by use. Custom software typically runs from $8,000 to $45,000 or more, and a single automation is usually smaller.</p>
          <p>Here&apos;s a first year on a made-up $15,000 project. It&apos;s an example, not a quote:</p>
          <PlainTable
            head={["First-year cost", "Amount"]}
            rows={[
              ["Build, at a fixed price", "$15,000"],
              ["First month of monitoring", "Included"],
              ["Optional support for the other 11 months, on the lowest plan at $249 a month", "$2,739"],
              ["Total before hosting and model usage", "$17,739"],
            ]}
          />
          <p>If the scope isn&apos;t clear enough to price, a <Link href="/services/discovery-sprint">discovery sprint</Link> costs $1,200, and we take that off the build price. Whoever you ask for a quote, find out what happens to the price when you change your mind halfway through.</p>
        </>
      ),
    },
    {
      heading: "What paperwork should you ask a foreign supplier for?",
      body: (
        <>
          <p>Ask for these three before the first payment, from us or anyone else outside the US:</p>
          <ol className="list-decimal pl-6 space-y-3 mb-6">
            <li><strong>Form W-8BEN-E.</strong> A foreign company fills this in to document its status for US withholding tax. It goes to you, not to the IRS, and you should have it before you pay. If you ask for it and don&apos;t get it, payments may face withholding at 30%, or at the backup rate. It generally lasts until the end of the third calendar year after it&apos;s signed. See the <a href="https://www.irs.gov/instructions/iw8bene" target="_blank" rel="noreferrer">IRS instructions</a>.</li>
            <li><strong>A signed copyright assignment.</strong> Paying for code doesn&apos;t make it yours. Under <a href="https://www.copyright.gov/title17/92chap2.html" target="_blank" rel="noreferrer">US copyright law</a>, a transfer of ownership has to be in writing and signed by the owner of the rights. Don&apos;t rely on the words &quot;work made for hire&quot; alone. For commissioned work, they only apply to <a href="https://www.copyright.gov/title17/92chap1.html" target="_blank" rel="noreferrer">certain listed categories</a>, and software isn&apos;t named among them.</li>
            <li><strong>Assignments from subcontractors.</strong> A supplier can only pass on rights it holds. Ask who will write the code, whether any of them are freelancers, and whether each one has signed their rights over to the supplier.</li>
          </ol>
          <p>With us, you own the code on final payment. Have your lawyer check that the contract says so, and which country&apos;s law it follows. This is general information, not legal or tax advice, so ask your own lawyer and CPA what your business needs.</p>
        </>
      ),
    },
    {
      heading: "What's the tax drawback of hiring us?",
      body: (
        <>
          <p>Software developed outside the US is generally deducted over 15 years, starting from the midpoint of the tax year. Software developed in the US can generally be deducted in the year you pay for it. On a $15,000 build, that could mean a $500 deduction in the first year, not $15,000 (<a href="https://www.law.cornell.edu/uscode/text/26/174" target="_blank" rel="noreferrer">Section 174</a> and <a href="https://www.law.cornell.edu/uscode/text/26/174A" target="_blank" rel="noreferrer">Section 174A</a>).</p>
          <p>Don&apos;t assume a fixed price gets around this. Our guide to <Link href="/guides/section-174-offshore-software-development">Section 174 and offshore software</Link> has a calculator that compares an offshore quote with a US one after tax, and a list of questions for your CPA.</p>
        </>
      ),
    },
    {
      heading: "Where could a small US team start?",
      body: (
        <>
          <p>Start with one job that you can explain on a page and test on last month&apos;s examples. That&apos;s the safest first project with any team you can&apos;t sit next to.</p>
          <ul className="list-disc pl-6 space-y-3 mb-6">
            <li><strong>Bills typed into QuickBooks:</strong> AI <Link href="/services/document-invoice-processing">reads each invoice</Link> and a person approves it before it posts. We&apos;ve built <Link href="/case-studies/unified-accounting">accounting connections across more than 12 platforms</Link>.</li>
            <li><strong>Online orders and stock that don&apos;t match the books:</strong> our guide to <Link href="/guides/shopify-quickbooks-inventory-sync">syncing Shopify and QuickBooks inventory</Link> helps you check whether an app is enough.</li>
            <li><strong>A shared inbox nobody owns:</strong> <Link href="/services/email-inbox-automation">messages sorted and replies drafted</Link>, with your team pressing send.</li>
            <li><strong>One spreadsheet that runs the business:</strong> turned into <Link href="/services/spreadsheet-to-web-app">a web app</Link> that several people can use at once.</li>
          </ul>
          <p>Most automations go live in 2 to 4 weeks. For the full list of what we build, see <Link href="/services/ai-development">AI development</Link>.</p>
        </>
      ),
    },
    {
      heading: "When should you choose a US company?",
      body: (
        <>
          <p>Choose a US company if any of these is true:</p>
          <ul className="list-disc pl-6 space-y-3 mb-6">
            <li>A customer, insurer, regulator, or contract says the work or the data must stay in the US.</li>
            <li>You need someone on site, or answering all through your working day.</li>
            <li>A first-year tax deduction matters to your budget. Check that the work itself will be done in the US, because some US agencies use developers abroad.</li>
            <li>You want a supplier you could take to a local court without much trouble. Settling a dispute across borders is usually slower and harder.</li>
            <li>The US quote is close to ours. After tax, it may be the cheaper one.</li>
          </ul>
          <p>A team like ours fits when the job is clear, the test is agreed up front, and mornings are enough for calls. Use the same <Link href="/guides/choosing-ai-development-company">nine questions</Link> on every company you talk to.</p>
        </>
      ),
    },
  ],
  faqs: [
    { q: "Do you have an office in the US?", a: "No. We're based in Ahmedabad, India, and work with US clients by video call and in writing. We keep 2 to 3 hours of overlap with US working hours each day." },
    { q: "How much does offshore AI development cost for a small US business?", a: "Our custom software typically runs from $8,000 to $45,000 or more, and a single automation is usually smaller. You get a fixed price in US dollars, in writing, before work starts. Hosting and AI model usage are charged separately." },
    { q: "Do I need a W-8 form from an Indian software company?", a: "Ask for Form W-8BEN-E before you pay a foreign company. It goes to you, not to the IRS. If you ask for it and don't get it, payments may face withholding at 30% or the backup rate. Your CPA can tell you what else applies." },
    { q: "Who owns the code?", a: "You do, on final payment. With any supplier, get a signed copyright assignment as well, because US law requires a transfer of ownership to be in writing and signed by the owner of the rights." },
    { q: "Can I deduct the cost in the year I pay?", a: "Usually not in full. Software developed outside the US is generally deducted over 15 years from the midpoint of the tax year. Ask your CPA how your project would be treated before you compare quotes." },
    { q: "What if something breaks in the afternoon, US time?", a: "It's the middle of the night here, so don't count on a live reply. Before launch, agree who on your side can pause the system and what your team does by hand until we're online." },
  ],
  ctaHeading: "Tell us the job you'd hand over first",
  ctaBody: "Book a 30-minute call. We'll say whether AI would help, whether an app you can buy would do it, and whether a US team would suit you better.",
};

export const metadata = aiDevelopmentMetadata(DATA);

export default function AiDevelopmentUsPage() {
  return <AiDevelopmentPage data={DATA} />;
}
