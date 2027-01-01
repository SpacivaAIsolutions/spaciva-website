import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "Hire an AI Company in India from the UAE | Spaciva AI";
const DESCRIPTION =
  "Hiring an AI company in India from the UAE: how the 5% VAT works, whether you need an e-invoice, who can see your data, and when to buy locally.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/hire-ai-company-in-india-from-uae",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/hire-ai-company-in-india-from-uae",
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
  slug: "hire-ai-company-in-india-from-uae",
  headline: "How to hire an AI company in India from the UAE",
  description: DESCRIPTION,
  intro:
    "We're an AI team in Ahmedabad, India, so we'd like some of this work. We've still included the cases where a UAE-licensed firm is the better choice. This is general information, checked on 31 December 2026. Ask your own accountant and lawyer before you sign.",
  published: "2026-12-31",
  sections: [
    {
      heading: "Should a UAE business hire an AI company in India?",
      body: (
        <>
          <p>It can suit a private company that can describe the job in writing, test the result itself, and work by video call. Choose a UAE-licensed firm for government work, for people on site, or when a contract says the supplier must be local.</p>
          <PlainTable
            head={["Your situation", "Where we'd start"]}
            rows={[
              ["You're a private company with one clear process to fix", "An overseas team is a fair option"],
              ["The work is for a Dubai government entity", "A UAE-licensed firm. Ask whether it holds the Dubai AI Seal"],
              ["Your customer's contract requires a local supplier", "A UAE-licensed firm that doesn't pass the work abroad"],
              ["You're not registered for VAT", "Speak to a tax adviser first. See the VAT section below"],
              ["Live customer records can't be opened from outside the UAE", "A local team, or a build that only uses made-up records"],
              ["You need workshops in person, or help within the hour", "A UAE-based firm"],
            ]}
          />
          <p>There are other drawbacks. You can&apos;t visit the office easily. If there&apos;s a dispute, chasing a company in another country is usually slower and harder. Small stages, each paid for once you&apos;ve tested it, limit what you can lose.</p>
        </>
      ),
    },
    {
      heading: "Can an Indian company do AI work for the Dubai government?",
      body: (
        <>
          <p>Don&apos;t plan on it, if it isn&apos;t licensed in the UAE. In October 2025, Dubai&apos;s Department of Finance <a href="https://www.mediaoffice.ae/en/news/2025/october/19-10/dubai-finance-calls-on-government-entities-to-contract-ai-certified-suppliers" target="_blank" rel="noreferrer">urged Dubai government entities</a> to limit AI service and consultancy contracts to companies holding the Dubai AI Seal. It said this matches a Dubai law on using companies licensed and registered in the UAE. That law, <a href="https://www.gdrfad.gov.ae/themes/gdrfad/content/pdf/law_no.(12)of2020_en.pdf" target="_blank" rel="noreferrer">as issued in 2020</a>, does let a government entity contract with a foreign company if its other conditions are met (Article 16). Ask the entity what it accepts now.</p>
          <p>The <a href="https://dub.ai/en/ai-seal/" target="_blank" rel="noreferrer">seal</a> is free, and it&apos;s for AI businesses that operate legally in Dubai. So don&apos;t expect a team based only in India to have one. We don&apos;t have a UAE office, and we&apos;re not the right choice for this work.</p>
          <p>That instruction was addressed to government entities, not to private buyers. If your own customer is a government body, though, read your contract before you bring in any supplier from abroad.</p>
        </>
      ),
    },
    {
      heading: "Do you pay UAE VAT on an overseas AI supplier?",
      body: (
        <>
          <p>Yes, but if you&apos;re registered for VAT you normally handle it on your own return. This is called the reverse charge. The supplier&apos;s invoice doesn&apos;t include UAE VAT. You declare the 5%, then claim it back in the same way as other business VAT, as far as you&apos;re allowed to.</p>
          <p>Article 48 of the <a href="https://mof.gov.ae/wp-content/uploads/2025/12/Federal-Decree-Law-No.-8-of-2017-and-amendments-en-3.12.25.pdf" target="_blank" rel="noreferrer">VAT law</a> covers this. Since 1 January 2026, you <a href="https://mof.gov.ae/en/news/ministry-of-finance-to-implement-vat-law-amendments-starting-january-2026/" target="_blank" rel="noreferrer">no longer issue an invoice to yourself</a> for it. You must still keep the supplier&apos;s invoice, showing the details and the amount paid, under Article 48 of the <a href="https://mof.gov.ae/wp-content/uploads/2026/10/Cabinet-Decision-No.-52-of-2017-of-the-Executive-Regulation-of-Federal-Decree-Law-No-8-of-2017-and-its-amendments_En.pdf" target="_blank" rel="noreferrer">VAT regulations</a>.</p>
          <p>Here&apos;s a made-up AED 40,000 invoice from an Indian supplier. It isn&apos;t one of our prices.</p>
          <PlainTable
            head={["Example", "You can reclaim all your VAT", "You can reclaim 60% of it"]}
            rows={[
              ["Supplier's invoice", "AED 40,000", "AED 40,000"],
              ["VAT you declare (5%)", "AED 2,000", "AED 2,000"],
              ["VAT you claim back", "AED 2,000", "AED 1,200"],
              ["What it costs you", "AED 40,000", "AED 40,800"],
            ]}
          />
          <p>Businesses that make exempt sales often can&apos;t reclaim everything, so the second column matters if that&apos;s you. When you compare an overseas quote with a local one, compare both without VAT, then add whatever you can&apos;t reclaim.</p>
        </>
      ),
    },
    {
      heading: "What if your UAE business isn't registered for VAT?",
      body: (
        <>
          <p>Get tax advice before you sign, for two reasons.</p>
          <p><strong>The invoice can push you over the threshold.</strong> Registration is required above <a href="https://mof.gov.ae/wp-content/uploads/2026/10/Cabinet-Decision-No.-52-of-2017-of-the-Executive-Regulation-of-Federal-Decree-Law-No-8-of-2017-and-its-amendments_En.pdf" target="_blank" rel="noreferrer">AED 375,000</a>, and taxable services you import count towards it under Article 19 of the VAT law. Say you made AED 350,000 of taxable sales in the last 12 months and bought the AED 40,000 build above. That&apos;s AED 390,000, so you&apos;d have to register. With AED 300,000 of sales, you&apos;d be at AED 340,000 and under the line.</p>
          <p><strong>Your supplier may need to register.</strong> Article 13 says a business with no UAE base must register if it makes supplies here and nobody else has to pay the VAT on them. That could apply to any overseas supplier, including us. Ask who will account for the VAT, and get the answer in writing.</p>
          <p>Ask your accountant about other taxes on payments abroad too. We haven&apos;t covered those here.</p>
        </>
      ),
    },
    {
      heading: "Does an overseas supplier have to send you a UAE e-invoice?",
      body: (
        <>
          <p>Usually not. The Ministry of Finance says importing services under the reverse charge <a href="https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf" target="_blank" rel="noreferrer">isn&apos;t subject to any e-invoicing requirements</a>. That&apos;s in section 10.5 of its guidelines, version 2.1, dated 25 November 2026. An ordinary invoice, such as a PDF, should do, and you keep it with your VAT records.</p>
          <p>There&apos;s an exception. If a supplier with no UAE base has to issue UAE tax invoices, the same guidelines say those should be e-invoices.</p>
          <p>None of this changes your own duties. If your sales to other businesses are covered, you need an accredited provider and a go-live date. Our guide to <Link href="/guides/uae-e-invoicing-custom-software">UAE e-invoicing with custom software</Link> has the dates and a step plan.</p>
        </>
      ),
    },
    {
      heading: "Can a team in India see your customers' data?",
      body: (
        <>
          <p>It depends on where your company is registered, because the UAE has more than one data law. The simplest answer everywhere is to build with made-up records, so nobody abroad needs to see the real ones.</p>
          <PlainTable
            head={["Where you're registered", "What we found on access from India"]}
            rows={[
              [
                "Mainland UAE",
                <>The federal law covers processing <a href="https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" target="_blank" rel="noreferrer">inside or outside the country</a> and sets requirements for sending data abroad. In June 2026, a law firm reported that the detailed regulations <a href="https://www.morganlewis.com/pubs/2026/06/uae-establishes-federal-authority-for-artificial-intelligence-and-data" target="_blank" rel="noreferrer">still hadn&apos;t been issued</a>, and <a href="https://business-ciso.com/blog/uae-pdpl-executive-regulations-status" target="_blank" rel="noreferrer">a later check</a> on 3 December found none. Ask your lawyer where they stand now.</>,
              ],
              [
                "Dubai International Financial Centre (DIFC)",
                <>India isn&apos;t on the list of places treated as having adequate protection, in Appendix 3 of the <a href="https://assets.difc.com/v1/media/edge/images/dubaiintern0078-difcexperie96c5-production-3253/media/project/difcexperiences/difc/difcwebsite/documents/laws--regulations/data-protection-regulation.pdf" target="_blank" rel="noreferrer">DIFC regulations</a> in force on 22 December 2026. You&apos;d normally need extra safeguards, such as the DIFC&apos;s <a href="https://www.difc.com/business/registrars-and-commissioners/commissioner-of-data-protection/data-export-and-sharing" target="_blank" rel="noreferrer">standard contract clauses</a>.</>,
              ],
              [
                "Abu Dhabi Global Market (ADGM)",
                <>Giving someone abroad a login <a href="https://assets.adgm.com/download/assets/ADGM+Data+Transfers+Brochure.pdf/d0458c2c58a611efa409e27828504259" target="_blank" rel="noreferrer">counts as a transfer</a>, even if the data stays put. Check ADGM&apos;s current list of approved places. If India isn&apos;t on it, you&apos;d normally need approved contract clauses.</>,
              ],
              ["Another free zone", "Ask the free zone authority or your lawyer which law applies."],
            ]}
          />
          <p>Health, banking, and government data can have extra rules. The DIFC also has its own AI rules, which it updated in December 2026. If you&apos;re based there and your system will score, profile, or predict things about people, get legal advice before you agree the scope.</p>
          <p>Remember support after launch. A build can avoid personal data completely, and then one login to fix a fault undoes that. Decide who can open live records, for how long, and how you&apos;d know they had. Ask the same about the AI model provider, because it may process data in another country.</p>
        </>
      ),
    },
    {
      heading: "Will the AI work in Arabic?",
      body: (
        <>
          <p>Don&apos;t assume it until you&apos;ve tested it on your own examples. AI models can read and write Arabic, but results vary with dialect, handwriting, and scan quality. A good demo in English tells you nothing about that.</p>
          <p>Before you agree a price, give the supplier 50 real examples with personal details removed. Include messages as customers type them, with Arabic and English mixed. Have an Arabic speaker on your side mark each answer right or wrong, and agree the score you need before launch.</p>
          <p>Ask who on the supplier&apos;s team reads Arabic. If the answer is nobody, you&apos;ll be doing the checking. With us, you&apos;d need an Arabic speaker on your team to judge the answers.</p>
        </>
      ),
    },
    {
      heading: "How do working hours compare between the UAE and India?",
      body: (
        <>
          <p>They overlap for most of the day. India is 1½ hours ahead of the UAE all year, because neither country changes its clocks. When it&apos;s 9am in Dubai, it&apos;s 10:30am in Ahmedabad.</p>
          <p>For example, someone who works 10am to 6:30pm in India is at their desk from 8:30am to 5pm UAE time. The gap that catches people out is late afternoon in Dubai, when the Indian team may have gone home.</p>
          <p>Weekends and public holidays can differ as well. Ask which days the team works, and who answers if something breaks when they&apos;re off.</p>
        </>
      ),
    },
    {
      heading: "What should you ask any supplier?",
      body: (
        <>
          <p>Copy these into an email and send them to every supplier on your list, including UAE firms. Some local firms pass the work to a team abroad.</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>What&apos;s the full legal name of the company we&apos;d sign with, and where is it registered and licensed?</li>
            <li>Who will do the work, and in which country? Do you use freelancers or other companies?</li>
            <li>Will your invoice include UAE VAT? If not, who accounts for it? Please send a sample invoice.</li>
            <li>Can you build and test this without seeing our live personal data?</li>
            <li>Who could open live records after launch, for what reason, and how would we see that they had?</li>
            <li>Which AI model provider will you use? Where does it process our data, and does it train on it?</li>
            <li>Will you sign the data terms our lawyer asks for before anyone gets access?</li>
            <li>How will you test Arabic, and who will mark the answers?</li>
            <li>Does your contract transfer ownership of the code to us in writing? On what date, and what isn&apos;t included?</li>
            <li>Which country&apos;s law and courts would the contract use?</li>
            <li>What do we keep, and what do we owe, if either of us stops halfway?</li>
            <li>Which hours and days can we reach you in UAE time?</li>
            <li>What will it cost to run and support each month after launch?</li>
          </ol>
          <p>Have a local lawyer check the answers on ownership and courts if the system matters to your business. For questions about quality and past work, use our guide to <Link href="/guides/choosing-ai-development-company">choosing an AI development company</Link>.</p>
        </>
      ),
    },
    {
      heading: "Where we fit, and when not to hire us",
      body: (
        <>
          <p>We&apos;re a small team in Ahmedabad, founded in 2023, with clients in the UAE, UK, US, and India. We don&apos;t have a UAE office. You get a fixed price in writing before work starts, and you own the code on final payment.</p>
          <p>Custom software typically costs $8,000 to $45,000 or more. If you&apos;re not sure what to build, a <Link href="/services/discovery-sprint">discovery sprint</Link> is $1,200, and that comes off the build price. Most automations go live in 2 to 4 weeks. The first month of monitoring is included, then plans start at $249 a month.</p>
          <p>Don&apos;t hire us for Dubai government work, if you need someone on site, or if your contracts require a UAE-licensed supplier. If you&apos;re still deciding what kind of help you need, compare <Link href="/guides/ai-automation-agency-vs-freelancer-vs-in-house">an agency, a freelancer, and an in-house hire</Link>.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Working with an overseas team",
    href: "/services/ai-development-uae",
    pitch: "What we build for UAE businesses from India, and the local rules to check before you start.",
  },
  faqs: [
    { q: "Do I pay VAT on software or AI work from an overseas supplier in the UAE?", a: "If you're registered for VAT, you normally account for the 5% on your own return under the reverse charge, and claim back what you're allowed to. If you can reclaim all your VAT, it doesn't add to the cost. If you're not registered, get tax advice before you sign." },
    { q: "Does a foreign supplier need to send me a UAE e-invoice?", a: "Usually not. The Ministry of Finance guidelines say importing services under the reverse charge isn't subject to e-invoicing requirements. Keep the supplier's ordinary invoice for your VAT records. The exception is a foreign supplier that has to issue UAE tax invoices." },
    { q: "Do I need to issue an invoice to myself for the reverse charge?", a: "Not since 1 January 2026. You still declare the VAT on your return, and you must keep the supplier's invoice showing the details and the amount paid." },
    { q: "Does my AI supplier need the Dubai AI Seal?", a: "Dubai government entities have been urged to limit AI service and consultancy contracts to companies that hold it. That instruction was addressed to government entities, not to private companies. If your own customer is a government body, check your contract." },
    { q: "Is it a problem if developers in India can see our customer data?", a: "It can be. The rules depend on whether you're registered on the mainland, in the DIFC, in ADGM, or in another free zone. Building with made-up records avoids most of it. If anyone abroad will open live records, ask your lawyer what has to be in place first." },
    { q: "What's the time difference between Dubai and India?", a: "India is 1 hour 30 minutes ahead of the UAE all year, so 9am in Dubai is 10:30am in Ahmedabad. Most of the working day overlaps." },
  ],
  ctaHeading: "Comparing a local firm with an overseas team?",
  ctaBody: "Book a 30-minute call and bring the questions above. If a UAE-licensed firm would suit you better, we'll say so.",
};

export default function HireAiCompanyIndiaFromUaePage() {
  return <GuideArticle data={DATA} />;
}
