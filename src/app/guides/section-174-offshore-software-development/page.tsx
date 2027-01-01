import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";
import { compareOffshore, dollars } from "@/lib/offshore-tax";
import OffshoreCalculator from "./OffshoreCalculator";

const TITLE = "Section 174 Calculator for Offshore Software | Spaciva AI";
const DESCRIPTION =
  "Software built abroad is deducted over 15 years, not at once. Work out what that costs you, and how much cheaper an offshore quote has to be.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/section-174-offshore-software-development",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/section-174-offshore-software-development",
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

// A $15,000 offshore build at four tax rates, with spare cash earning 8% a year.
const RATE_ROWS = [21, 25, 30, 37].map((rate) => {
  const r = compareOffshore({ offshore: 15000, us: 0, rate, growth: 8 });
  return [`${rate}%`, dollars(r.delayCost), dollars(r.matchingUsPrice), `${Math.round(r.discountNeeded)}%`];
});

const DATA: GuideData = {
  slug: "section-174-offshore-software-development",
  headline: "Is offshore software development tax deductible in the US? Section 174 explained",
  description: DESCRIPTION,
  intro:
    "We're a software team in India, and this rule is a drawback of hiring us from the US. Here's how it works, with a calculator for your own quotes and every sum shown. It's general information, not tax advice. Ask your own CPA before you rely on it.",
  published: "2026-12-31",
  updated: "2027-01-01",
  sections: [
    {
      heading: "Can you deduct software built outside the US?",
      body: (
        <>
          <p>Yes, but slowly. If the cost counts as foreign software development, a US business can&apos;t deduct it all in the year it pays. It spreads the deduction evenly over 15 years, starting from the midpoint of the tax year. That&apos;s in <a href="https://www.law.cornell.edu/uscode/text/26/174" target="_blank" rel="noreferrer">Section 174 of the tax code</a>, which treats any amount paid in connection with developing software as a research cost.</p>
          <p>Software developed in the US gets better treatment. Under <a href="https://www.law.cornell.edu/uscode/text/26/174A" target="_blank" rel="noreferrer">Section 174A</a>, a business can generally deduct it in the year it&apos;s paid or incurred. Both rules in their current form cover tax years beginning after December 31, 2024.</p>
          <p>So the money isn&apos;t lost. You get most of the tax benefit years later, and that has a cost.</p>
        </>
      ),
    },
    {
      heading: "How much cheaper does an offshore quote need to be?",
      body: (
        <>
          <p>About 10% to 19% cheaper than a US quote, for a profitable business paying 21% to 37% tax whose spare cash earns 8% a year. Put in your own numbers below. Nothing you type here is saved or sent to us.</p>
          <OffshoreCalculator />
          <p>It assumes a full 12-month tax year and enough profit to use every deduction. It compares tax only. It leaves out the research credit, which work done abroad can&apos;t earn, and the time you&apos;ll spend managing either team. If your state follows the federal rule, add its rate to yours for a rough answer.</p>
          <p>This is how a $15,000 offshore quote compares at four tax rates, if your spare cash earns 8% a year. The federal rate for corporations is <a href="https://www.law.cornell.edu/uscode/text/26/11" target="_blank" rel="noreferrer">21%</a>. The other rates are examples:</p>
          <PlainTable
            head={["Tax rate", "What the delay costs", "US quote that costs the same", "How much lower offshore must be"]}
            rows={RATE_ROWS}
          />
          <p>If your business makes little or no profit this year, the first-year gap may matter less. A higher tax rate makes it matter more.</p>
        </>
      ),
    },
    {
      heading: "What does it look like on a $15,000 project?",
      body: (
        <>
          <p>You&apos;d deduct $500 in the first year, not $15,000. This example is made up. A US business with a calendar tax year pays an Indian team $15,000 for custom software, all in one year, and its CPA treats the whole amount as foreign software development.</p>
          <PlainTable
            head={["Tax year", "Built in India", "Built in the US"]}
            rows={[
              ["Year 1", "$500", "$15,000"],
              ["Years 2 to 15", "$1,000 a year, $14,000 in total", "$0"],
              ["Year 16", "$500", "$0"],
              ["Total deducted", "$15,000", "$15,000"],
            ]}
          />
          <p>Fifteen years is 180 months, and $15,000 ÷ 180 is $83.33 a month. The first year only counts from July, so it gets six months, or $500. IRS <a href="https://www.irs.gov/pub/irs-drop/n-23-63.pdf" target="_blank" rel="noreferrer">Notice 2023-63</a> defines the midpoint as the first day of the seventh month of the tax year. The last six months fall in year 16.</p>
          <p>Three details catch people out:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Paying in January doesn&apos;t help.</strong> January or December, the clock starts at the same midpoint. If payments fall in two tax years, each year&apos;s amount gets its own 15-year schedule.</li>
            <li><strong>Paying every year takes a long time to even out.</strong> Spend $15,000 abroad every year and you&apos;d deduct $500 in the first, $1,500 in the second, and $2,500 in the third. You&apos;d reach the full $15,000 in year 16.</li>
            <li><strong>Scrapping the software doesn&apos;t speed it up.</strong> If you retire or abandon it, Section 174 says you carry on with the same yearly deductions. You can&apos;t write off the rest early.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "Where do those numbers come from?",
      body: (
        <>
          <p>Here&apos;s the same $15,000 build worked through by hand. Say the business pays tax at 25%, always has enough profit to use the deduction, and could earn 8% a year on spare cash.</p>
          <PlainTable
            head={["", "Built in India", "Built in the US"]}
            rows={[
              ["Tax saved in year 1", "$125", "$3,750"],
              ["Tax saved later", "$250 a year for 14 years, then $125", "$0"],
              ["Total tax saved", "$3,750", "$3,750"],
              ["Worth in today's money at 8%", "About $2,225", "$3,750"],
              ["Real cost of a $15,000 build", "About $12,775", "$11,250"],
            ]}
          />
          <p>The slower deduction costs this business about $1,525 in today&apos;s money, or 10% of the price. To match the $12,775, a US quote would have to be about $17,000, because $12,775 ÷ 0.75 is $17,033. If you had a US quote for $16,500 and an Indian one for $15,000, the US one would be cheaper here.</p>
          <p>Year-one cash is a separate question. This buyer pays $3,625 more tax in the first year with the offshore build.</p>
        </>
      ),
    },
    {
      heading: "Does hiring a US company avoid the 15-year rule?",
      body: (
        <>
          <p>Not by itself. What matters is where the work is done, not where the supplier is registered. <a href="https://www.irs.gov/pub/irs-drop/n-23-63.pdf" target="_blank" rel="noreferrer">Notice 2023-63</a> tells taxpayers to look at where the activities are performed. Foreign means outside the US, Puerto Rico, and US territories and possessions.</p>
          <p>If a US agency passes your project to developers abroad, ask your CPA how to treat that part. Get the agency to tell you in writing where the work will be done and by whom.</p>
          <p>The US <a href="https://www.law.cornell.edu/uscode/text/26/41" target="_blank" rel="noreferrer">research tax credit</a> has the same border. Section 41 leaves out research conducted outside the US, so don&apos;t count on claiming that credit for work we do in India.</p>
        </>
      ),
    },
    {
      heading: "Which costs may not count as software development?",
      body: (
        <>
          <p>Some of the bill may fall outside the rule. <a href="https://www.irs.gov/pub/irs-drop/n-23-63.pdf" target="_blank" rel="noreferrer">Section 5 of Notice 2023-63</a> gives the IRS&apos;s interim view. This table covers software you&apos;ll use in your own business:</p>
          <PlainTable
            head={["What you pay for", "Treated as software development?"]}
            rows={[
              ["Planning, design, writing code, and testing before launch", "Yes"],
              ["New features later, or changes that make it materially faster", "Yes, as upgrades and enhancements"],
              ["Fixing bugs after launch, with nothing new added", "No"],
              ["Training your staff to use it", "No"],
              ["Moving your existing data across", "No, unless someone builds software to do it"],
              ["Installing it and putting it into service", "No"],
              ["Buying ready-made software and setting it up", "No"],
            ]}
          />
          <p>&quot;No&quot; only means it isn&apos;t software development for this rule. It doesn&apos;t mean you can deduct it at once, because other tax rules may apply. The line also sits in a different place if you sell or license the software to others.</p>
          <p>That makes a clear invoice useful. Ask for the build, training, data moving, and support to be listed separately, at what they really cost. Moving part of the build price into &quot;support&quot; to get a faster deduction would be a false record. We wouldn&apos;t do it, and you shouldn&apos;t accept it from anyone.</p>
        </>
      ),
    },
    {
      heading: "Does a fixed-price contract change anything?",
      body: (
        <>
          <p>We don&apos;t know, and you shouldn&apos;t assume it does. We work to fixed prices, so it would suit us to say yes. We couldn&apos;t find IRS guidance that settles it for a small fixed-price software build.</p>
          <p>The question is who carries the risk if the work fails:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>The notice sends buyers to an older regulation.</strong> <a href="https://www.law.cornell.edu/cfr/text/26/1.174-2" target="_blank" rel="noreferrer">Regulation 1.174-2</a> covers research someone else does on your behalf. For depreciable property built by others, it looks at whether the work was done on your order and at your risk. Buying a product under a performance guarantee is treated differently.</li>
            <li><strong>Its examples aren&apos;t software.</strong> They include a milling machine and a chemical plant. How they&apos;d apply to an AI tool with acceptance tests is a judgment for your CPA.</li>
            <li><strong>The IRS example that comes closest isn&apos;t a plain fixed price.</strong> In the notice, the buyer pays a fixed sum plus the contractor&apos;s actual costs, and there&apos;s no performance guarantee. The buyer&apos;s payment counts as a research cost.</li>
          </ul>
          <p>Even if a contract did take your payment outside Section 174, that wouldn&apos;t make it deductible at once. You may have bought an asset, with its own rules. The safe way to budget is to assume the 15-year schedule and treat anything better as a bonus.</p>
        </>
      ),
    },
    {
      heading: "What if you've already deducted it all at once?",
      body: (
        <>
          <p>Tell your CPA before your next return. The IRS treats a move to the 15-year schedule as a change of accounting method. A business generally asks for that on Form 3115, and can&apos;t just start doing it differently.</p>
          <p>There&apos;s an automatic route for foreign software costs paid in tax years beginning after December 31, 2021. It was due to close for tax years beginning in 2026 or later. <a href="https://www.irs.gov/pub/irs-drop/rp-26-32.pdf" target="_blank" rel="noreferrer">Revenue Procedure 2026-32</a>, published in September 2026, removed that limit. Whether it fits your case is for your CPA to say.</p>
        </>
      ),
    },
    {
      heading: "Is any of this about to change?",
      body: (
        <>
          <p>The 15-year rule is in the law itself, but the details could move. Notice 2023-63 is interim guidance written before the 2025 law, and <a href="https://www.irs.gov/pub/irs-drop/n-24-12.pdf" target="_blank" rel="noreferrer">Notice 2024-12</a> has already changed parts of it. It&apos;s still in use: the September 2026 procedure covers businesses that switch in order to rely on it. &quot;Regulations and other guidance&quot; on Sections 174 and 174A are on the Treasury and IRS <a href="https://www.irs.gov/pub/irs-counsel/2026-2027-initial-pgp.pdf" target="_blank" rel="noreferrer">to-do list for October 2026 to September 2027</a>, with no deadline.</p>
          <p>Two bills introduced in 2025 and 2026 would go further. Neither is law. Both cover payments to foreign persons for services that benefit US consumers:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>The <a href="https://www.congress.gov/119/bills/s2976/BILLS-119s2976is.htm" target="_blank" rel="noreferrer">HIRE Act, S. 2976</a></strong> would tax those payments at 25% and stop businesses deducting them. The <a href="https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s2976.xml" target="_blank" rel="noreferrer">official record</a> shows it went to the Senate Finance Committee in October 2025, with nothing since.</li>
            <li><strong><a href="https://www.govinfo.gov/content/pkg/BILLS-119hr7559ih/html/BILLS-119hr7559ih.htm" target="_blank" rel="noreferrer">H.R. 7559</a></strong> would stop the deduction but add no new tax. Its <a href="https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr7559.xml" target="_blank" rel="noreferrer">official record</a> shows it went to the House Ways and Means Committee in February 2026, with nothing since.</li>
          </ul>
          <p>Both belong to the Congress that <a href="https://www.everycrsreport.com/reports/IN11569.html" target="_blank" rel="noreferrer">ends by January 3, 2027</a>, and a bill that isn&apos;t law by then <a href="https://www.everycrsreport.com/reports/R41865.html" target="_blank" rel="noreferrer">has to be introduced again</a>. Check Congress.gov for new versions before you sign a long contract.</p>
        </>
      ),
    },
    {
      heading: "What should you ask your CPA?",
      body: (
        <>
          <p>Send these with the quote and the draft contract, before you sign:</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Is this payment a foreign research cost under Section 174, in full or in part?</li>
            <li>Does this contract put the risk of failure on us or on the supplier, and does that change the treatment?</li>
            <li>How far can we rely on Notice 2023-63 for this tax year?</li>
            <li>Which lines on the quote aren&apos;t software development, and how do we treat those?</li>
            <li>What will we deduct this year and next, in dollars, and how does that change our estimated tax?</li>
            <li>Does our state follow the federal treatment?</li>
            <li>What records should we keep to show where the work was done?</li>
          </ol>
          <p>Then ask the supplier, wherever they&apos;re based:</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>In which country will each part of the work be done? Will any of it be subcontracted?</li>
            <li>Will your invoice list the build, training, data moving, and support separately?</li>
            <li>What happens to our payments if the software fails the agreed tests?</li>
          </ol>
        </>
      ),
    },
    {
      heading: "Should this stop you hiring offshore?",
      body: (
        <>
          <p>It should change the comparison, not always the answer. If an offshore quote is only slightly lower, tax may cancel the saving. If it&apos;s far lower, or you make too little profit to use the deduction this year, it can still be the better buy.</p>
          <p>Pick a team doing the work in the US if a year-one deduction or the research credit is a big part of your budget. You could also skip the build: check whether ready-made software does the job first.</p>
          <p>We&apos;re in Ahmedabad and have no US office. Our custom software typically runs from $8,000 to $45,000 or more, at a fixed price in writing before work starts. Our page on <Link href="/services/ai-development-us">AI development for US businesses</Link> covers working hours and the paperwork to ask for. If you haven&apos;t chosen a type of supplier yet, compare <Link href="/guides/ai-automation-agency-vs-freelancer-vs-in-house">an agency, a freelancer, and an in-house hire</Link>.</p>
          <p>We read the sources on this page on January 1, 2027. We&apos;re developers, not tax advisers, and no CPA has reviewed this page.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Offshore AI development",
    href: "/services/ai-development-us",
    pitch: "What it's like to work with our team in India from the US, what it costs, and when a US company is the better choice.",
  },
  faqs: [
    { q: "Is offshore software development tax deductible in the US?", a: "Yes, but if it counts as foreign software development under Section 174, the deduction is spread evenly over 15 years from the midpoint of the tax year. You can't deduct it all in the year you pay. Ask your CPA how your own contract should be treated." },
    { q: "How much of a $15,000 offshore build can I deduct in the first year?", a: "$500, if your tax year is a full calendar year and the whole amount is foreign software development. You'd then deduct $1,000 a year for 14 years, and the last $500 in year 16." },
    { q: "How much cheaper does offshore development need to be to beat a US quote?", a: "About 12% cheaper, if you pay 25% tax, can use every deduction, and could earn 8% a year on spare cash. A $15,000 offshore quote then costs about the same after tax as a US quote of $17,000. At a 21% tax rate it's about 10%, and at 37% about 19%." },
    { q: "Can I deduct software developed in the US right away?", a: "Generally yes, under Section 174A, for amounts paid or incurred in tax years beginning after December 31, 2024. A business can also choose to spread the cost over at least 60 months." },
    { q: "Does a fixed-price contract avoid Section 174?", a: "Don't assume so. The treatment may depend on who carries the risk if the work fails, and we couldn't find IRS guidance that settles it for a small fixed-price software build. Have your CPA read the contract before you sign." },
    { q: "Can I write off the rest if I stop using the software?", a: "No. Section 174 says that if you dispose of, retire, or abandon it, you keep taking the same yearly deductions until the 15 years are up." },
    { q: "Do monthly support fees fall under the 15-year rule?", a: "It depends on what they pay for. IRS interim guidance says fixing bugs after launch isn't software development if it adds nothing new, for software you use in your own business. New features do count. Ask for the two to be listed separately." },
  ],
  ctaHeading: "Want a quote your CPA can work with?",
  ctaBody: "Book a 30-minute call and tell us what you need built. If the tax treatment makes a US team the better buy, we'd rather you found out now.",
};

export default function Section174OffshoreSoftwarePage() {
  return <GuideArticle data={DATA} />;
}
