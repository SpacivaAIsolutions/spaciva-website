import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "Outsource AI Development to India from the UK | Spaciva AI";
const DESCRIPTION =
  "What UK firms should check before hiring AI developers in India: UK GDPR, VAT before and after April 2027, R&D tax relief, and who owns the code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/hire-ai-developers-in-india-from-uk",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/hire-ai-developers-in-india-from-uk",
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
  slug: "hire-ai-developers-in-india-from-uk",
  headline: "How to outsource AI development to India from the UK",
  description: DESCRIPTION,
  intro:
    "We're an AI team in Ahmedabad, India, so we'd like some of this work. Parts of this guide count against us anyway, including the VAT and R&D tax relief rules. It's general information, checked on 31 December 2026. Ask your own accountant and solicitor before you sign.",
  published: "2026-12-31",
  sections: [
    {
      heading: "Should a UK firm outsource AI development to India?",
      body: (
        <>
          <p>It can work well when you can describe the job in writing, test the result yourself, and keep live personal data out of the build. Pick a UK supplier when you need people on site, when a contract rules out overseas access, or when R&amp;D tax relief is part of your budget.</p>
          <PlainTable
            head={["Your situation", "Where we'd start"]}
            rows={[
              ["The job is clear and can be built on made-up records", "An overseas team is a fair option"],
              ["You're VAT registered and can reclaim all your VAT", "Compare prices without VAT. The tax shouldn't decide it"],
              ["You're not VAT registered and the work runs past 1 April 2027", "Compare prices with any UK VAT included"],
              ["You plan to claim R&D tax relief on the build", "Get a UK quote, and speak to your R&D adviser first"],
              ["Your client or insurer says no access from abroad", "A UK supplier that doesn't pass work overseas"],
              ["You need workshops in person, or cover all day", "A UK supplier"],
            ]}
          />
          <p>There are other drawbacks. Most of your afternoon falls outside the team&apos;s working day. If there&apos;s a dispute, chasing a company in another country is usually slower and harder than chasing one down the road. Small stages, each paid for once you&apos;ve tested it, limit what you can lose.</p>
        </>
      ),
    },
    {
      heading: "Does UK GDPR let developers in India see your data?",
      body: (
        <>
          <p>Yes, but you need the right safeguards in place first. If a separate company in India can open personal data you hold, that&apos;s normally a restricted transfer, even if the data never leaves a UK server. The Information Commissioner&apos;s Office (ICO) gives <a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/a-guide-to-international-transfers/are-we-making-a-restricted-transfer/" target="_blank" rel="noreferrer">almost this exact example</a>: an Indian IT support company logging in to a UK firm&apos;s servers.</p>
          <p>Work through these questions in order:</p>
          <PlainTable
            head={["Question", "If yes", "If no"]}
            rows={[
              ["1. Can the build run on made-up data?", "Do that. Your own team connects the live data. Then check question 2 for support after launch.", "Share as little as you can, and go to question 2."],
              ["2. Will anyone abroad see live personal data, even once, to fix a fault?", "Treat it as a restricted transfer. Go to question 3 before you give anyone a login.", "Put that in the contract. Check that error logs and screenshots don't give data away."],
              ["3. Is the country covered by UK adequacy regulations?", "You can usually rely on those. You still need a contract with the supplier.", "You need a transfer agreement and a written risk assessment, as well as the contract."],
            ]}
          />
          <p>For India, the answer to question 3 appears to be no. It isn&apos;t on the <a href="https://www.gov.uk/government/publications/uk-approach-to-international-data-transfers/international-data-transfers-building-trust-delivering-growth-and-firing-up-innovation" target="_blank" rel="noreferrer">GOV.UK list of covered countries</a>. The newest entry there is from September 2023, so check the ICO&apos;s current list too.</p>
          <p><strong>Swapping names for codes isn&apos;t enough.</strong> The ICO says data like that is still personal data, and sending it to your supplier is still a restricted transfer. Made-up records avoid the problem.</p>
        </>
      ),
    },
    {
      heading: "Which data agreements do you need?",
      body: (
        <>
          <p>If a supplier in India will handle live personal data for you, expect three documents:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>A data processing contract.</strong> UK GDPR requires one with any supplier that processes personal data for you, wherever it is.</li>
            <li><strong>A transfer agreement.</strong> This is usually the UK&apos;s International Data Transfer Agreement (IDTA). If you already use the EU&apos;s standard clauses, there&apos;s a UK Addendum that fits on to them.</li>
            <li><strong>A written risk assessment.</strong> It covers things like the other country&apos;s courts and its surveillance laws.</li>
          </ul>
          <p>The government sets out all three in its <a href="https://www.gov.uk/government/publications/ppn-020-guidance-on-data-protection-legislation/ppn-020-guidance-on-data-protection-legislation-html" target="_blank" rel="noreferrer">data protection guidance for public buyers</a>. It&apos;s written for central government and dates from April 2025, but it&apos;s a useful plain summary. Get the current forms from the ICO, and ask your data protection adviser to check them.</p>
          <p>Hiring a UK agency doesn&apos;t always avoid this. If it passes work to a team abroad, that team&apos;s access can be a restricted transfer too. The <a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/a-guide-to-international-transfers/are-we-making-a-restricted-transfer/" target="_blank" rel="noreferrer">ICO says</a> the UK agency is then normally the one that must follow the transfer rules, and it needs your permission to use that team. Ask where the people doing the work are.</p>
        </>
      ),
    },
    {
      heading: "Do you pay VAT on software developers in India?",
      body: (
        <>
          <p><strong>If you&apos;re VAT registered,</strong> you normally put the VAT on your own return. This is called the reverse charge. The same amount goes in as VAT due and VAT reclaimed, so there&apos;s <a href="https://www.gov.uk/vat-on-services-from-abroad" target="_blank" rel="noreferrer">normally nothing extra to pay</a>, unless you&apos;re partly exempt.</p>
          <p><strong>If you&apos;re not VAT registered,</strong> there&apos;s usually no UK VAT to pay on the work today, as long as you stay under the registration threshold. That&apos;s due to change. From 1 April 2027, you should expect overseas suppliers to charge you any UK VAT that&apos;s due, says <a href="https://www.gov.uk/government/publications/revenue-and-customs-brief-17-2026-vat-reverse-charge-on-services-received-from-abroad/vat-reverse-charge-on-services-received-from-abroad" target="_blank" rel="noreferrer">HMRC&apos;s brief</a>.</p>
          <p>This is a planned change, so check it again before you rely on it. When HMRC updated the brief on 22 December 2026, it still had to finish its passage through Parliament. The government&apos;s own <a href="https://www.gov.uk/government/publications/reverse-charge-on-supplies-received-from-abroad/reform-of-the-business-to-business-reverse-charge-for-supplies-of-services-from-overseas" target="_blank" rel="noreferrer">policy paper</a> says costs will rise for businesses that aren&apos;t registered.</p>
          <p>Here&apos;s a made-up £20,000 invoice from an Indian supplier. It isn&apos;t one of our prices. It uses the <a href="https://www.gov.uk/vat-rates" target="_blank" rel="noreferrer">20% standard rate</a> and assumes the work is taxed where you are, which is the <a href="https://www.gov.uk/guidance/vat-place-of-supply-of-services-notice-741a" target="_blank" rel="noreferrer">general rule for services sold to businesses</a>.</p>
          <PlainTable
            head={["Example", "Not registered, today", "Not registered, from 1 April 2027 as planned", "VAT registered, before and after"]}
            rows={[
              ["Supplier's price", "£20,000", "£20,000", "£20,000"],
              ["UK VAT on the invoice", "£0", "£4,000", "£0"],
              ["VAT on your own return", "None", "None", "£4,000 due, £4,000 reclaimed"],
              ["What it costs you", "£20,000", "£24,000", "£20,000, if you can reclaim all your VAT"],
            ]}
          />
        </>
      ),
    },
    {
      heading: "Two VAT traps to check before you sign",
      body: (
        <>
          <p><strong>The invoice can push you over the threshold.</strong> Under today&apos;s rules, overseas services like these count towards the <a href="https://www.gov.uk/register-for-vat" target="_blank" rel="noreferrer">£90,000 VAT registration threshold</a>. Say you made £75,000 of taxable sales in the last 12 months and bought the £20,000 build above. That&apos;s £95,000, so you&apos;d have to register, unless HMRC agrees to an exception because the rise is temporary. With £60,000 of sales, you&apos;d be at £80,000 and under the line.</p>
          <p><strong>Your supplier may need to register for UK VAT.</strong> HMRC says overseas businesses with no UK base don&apos;t get the £90,000 allowance. If they must charge you UK VAT, they have to register from their first taxable sale here. That would apply to any supplier like us. Ask whether the price you&apos;ve been quoted includes UK VAT, and get the answer in writing.</p>
          <p>If your project will still be running on 1 April 2027, ask your accountant how each stage payment will be treated. The two HMRC papers linked above don&apos;t cover projects that cross the date. If everything you sell is VAT exempt, ask about that as well, because HMRC says those businesses will be handled differently.</p>
        </>
      ),
    },
    {
      heading: "Can you claim R&D tax relief on developers in India?",
      body: (
        <>
          <p>Usually not. HMRC&apos;s manual says payments to contractors for <a href="https://www.gov.uk/hmrc-internal-manuals/corporate-intangibles-research-and-development-manual/cird150500" target="_blank" rel="noreferrer">R&amp;D carried out overseas</a> don&apos;t count, unless a narrow exception applies. The current schemes cover <a href="https://www.gov.uk/guidance/research-and-development-rd-tax-relief-the-merged-scheme-and-enhanced-rd-intensive-support" target="_blank" rel="noreferrer">accounting periods beginning on or after 1 April 2024</a>.</p>
          <p>The exception needs all three of these to be true:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>The R&amp;D needs conditions that don&apos;t exist in the UK.</li>
            <li>Those conditions do exist where the work is done.</li>
            <li>It would be wholly unreasonable for you to recreate them in the UK.</li>
          </ul>
          <p>Lower cost doesn&apos;t count as a reason. Neither does a shortage of developers in the UK. If either is why you&apos;re hiring in India, plan on claiming nothing for the overseas invoice. In HMRC&apos;s own <a href="https://www.gov.uk/hmrc-internal-manuals/corporate-intangibles-research-and-development-manual/cird152000" target="_blank" rel="noreferrer">software example</a>, the work passes because US banking rules required a team based in the US.</p>
          <p>Companies registered in Northern Ireland have different rules if they claim the enhanced support for R&amp;D-intensive small firms. Ask your adviser.</p>
          <p>Many AI projects wouldn&apos;t qualify with a UK supplier either. The work has to seek an <a href="https://www.gov.uk/guidance/corporation-tax-research-and-development-rd-relief" target="_blank" rel="noreferrer">advance in the whole field</a>, not only in your business. In our view, connecting an existing AI model to your inbox is unlikely to pass. If your project might, ask an adviser what the relief is worth and add it to the UK side of your comparison.</p>
        </>
      ),
    },
    {
      heading: "Who owns the code if there's no signed agreement?",
      body: (
        <>
          <p>Probably your supplier, even after you&apos;ve paid. When you commission work, whoever creates it is generally the first owner of the copyright unless you agree otherwise in writing, says <a href="https://www.gov.uk/guidance/ownership-of-copyright-works" target="_blank" rel="noreferrer">GOV.UK</a>. A court might decide you have permission to use it, but that isn&apos;t the same as owning it.</p>
          <p>Under UK law, a transfer of copyright only takes effect if it&apos;s <a href="https://www.legislation.gov.uk/ukpga/1988/48/section/90" target="_blank" rel="noreferrer">in writing and signed by or for the person giving it up</a>. So check four things:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>The contract says the supplier <strong>assigns</strong> the copyright to you. A promise that you can use the code is weaker.</li>
            <li>It says when. Many suppliers, including us, transfer ownership on final payment. Ask what you&apos;d get if the project stopped halfway.</li>
            <li>The supplier has the same agreement with its own staff and freelancers. It can&apos;t pass on rights it doesn&apos;t hold.</li>
            <li>It lists what you won&apos;t own, such as open-source code and the AI model itself.</li>
          </ul>
          <p>Ask your solicitor which country&apos;s law and courts the contract should name, and whether Indian law changes any of this. Keep the code store, hosting, and AI accounts in your company&apos;s name from the first day.</p>
        </>
      ),
    },
    {
      heading: "How do working hours overlap between the UK and India?",
      body: (
        <>
          <p>Your morning is their afternoon. India is 5½ hours ahead of the UK in winter and 4½ in summer, so 9am in the UK is 2:30pm or 1:30pm in India. A team that finishes at 6pm in India stops at 12:30pm UK time in winter and 1:30pm in summer.</p>
          <p>That&apos;s enough for a daily call, but not for quick replies all afternoon. Book calls before 11am, put decisions in writing, and agree who answers if something breaks at 4pm.</p>
        </>
      ),
    },
    {
      heading: "What should you ask any overseas supplier?",
      body: (
        <>
          <p>Copy these into an email and send them to every supplier on your list. They work for UK agencies too.</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>What is the full legal name of the company we&apos;d sign with, and where is it registered?</li>
            <li>Who will do the work, and which country will they be in? Do you use freelancers or other companies?</li>
            <li>Can you build and test this without seeing our live personal data?</li>
            <li>Who could open live data after launch, for what reason, and how would we see that they had?</li>
            <li>Will you sign a data processing contract and the IDTA or UK Addendum before you get any access?</li>
            <li>Which AI model provider will you use? Where does it process our data, and does it train on it?</li>
            <li>Will you charge UK VAT now, or after 1 April 2027? Is it included in your price?</li>
            <li>Does your contract assign the copyright to us in writing? On what date, and what isn&apos;t included?</li>
            <li>Have your staff and freelancers signed their rights over to you?</li>
            <li>What do we keep, and what do we owe, if either of us stops halfway?</li>
            <li>Which hours can we reach you in UK time, and who fixes faults outside them?</li>
            <li>What will it cost to run and support each month after launch?</li>
          </ol>
          <p>Be wary if someone says UK GDPR won&apos;t apply because the server is in London, or that you can claim R&amp;D relief on the whole invoice. For questions about quality and past work, use our guide to <Link href="/guides/choosing-ai-development-company">choosing an AI development company</Link>.</p>
        </>
      ),
    },
    {
      heading: "Where we fit, and when not to hire us",
      body: (
        <>
          <p>We&apos;re a small team in Ahmedabad, founded in 2023, with clients in the UK, US, UAE, and India. We don&apos;t have a UK office. You get a fixed price in writing before work starts, and you own the code on final payment. We overlap with UK hours for 2 to 3 hours a day.</p>
          <p>Custom software typically costs $8,000 to $45,000 or more. If you&apos;re not sure what to build, a <Link href="/services/discovery-sprint">discovery sprint</Link> is $1,200, and that comes off the build price. The first month of monitoring is included, then plans start at $249 a month.</p>
          <p>Don&apos;t hire us if you need someone on site, if your contracts require a UK supplier, or if your budget depends on R&amp;D relief. If you&apos;re still deciding what kind of help you need, compare <Link href="/guides/ai-automation-agency-vs-freelancer-vs-in-house">an agency, a freelancer, and an in-house hire</Link>.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Working with an overseas team",
    href: "/services/ai-development-uk",
    pitch: "What we build for UK businesses from India, how we handle your data, and what a normal week looks like.",
  },
  faqs: [
    { q: "Is it legal to outsource software development from the UK to India?", a: "Generally, yes, though your sector's rules or your own contracts may limit it. The main things to get right are the data protection paperwork if anyone in India can see personal data, the VAT treatment, and a signed contract that transfers the copyright to you." },
    { q: "Is it a restricted transfer if our data stays on a UK server?", a: "Usually, yes, if a separate company in India can open personal data on that server. The ICO treats remote access from abroad as a transfer. If the supplier only ever sees made-up data, it isn't receiving your personal data." },
    { q: "Do I pay UK VAT on a developer in India if I'm not VAT registered?", a: "Usually not today, as long as you stay under the £90,000 registration threshold, and the cost of the work counts towards it. From 1 April 2027 you should expect overseas suppliers to charge any UK VAT due. In late December 2026 that change was still going through Parliament." },
    { q: "Can I claim R&D tax relief on overseas contractors?", a: "Usually not. Payments for R&D done overseas are excluded unless it depends on conditions that don't exist in the UK and would be wholly unreasonable to recreate here. Lower cost and a shortage of workers don't count as reasons. Ask your R&D adviser before you budget for it." },
    { q: "Do I own the code once I've paid the invoice?", a: "Not automatically. You need a written transfer of the copyright, signed by or for the supplier. Check whether it takes effect on final payment, and what happens if the project ends early." },
    { q: "Should I choose a UK supplier instead?", a: "Yes, if you need people on site, all-day cover, no access from abroad, or R&D tax relief on the build. Ask the UK supplier whether it passes work overseas, because some do." },
  ],
  ctaHeading: "Thinking about an overseas team?",
  ctaBody: "Book a 30-minute call and bring the questions above. If a UK supplier would suit you better, we'll say so.",
};

export default function HireAiDevelopersIndiaFromUkPage() {
  return <GuideArticle data={DATA} />;
}
