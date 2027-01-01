import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "AI Automation Agency vs Freelancer vs In-House | Spaciva AI";
const DESCRIPTION =
  "Who should build your automation? Cost, speed and risk compared, plus how many hours a week you need to lose before each option pays for itself.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/ai-automation-agency-vs-freelancer-vs-in-house",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/ai-automation-agency-vs-freelancer-vs-in-house",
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
  slug: "ai-automation-agency-vs-freelancer-vs-in-house",
  headline: "AI automation agency vs freelancer vs in-house: which should you choose?",
  description: DESCRIPTION,
  intro:
    "We're an automation agency, so weigh what we say with that in mind. To keep it fair, we've used official pay figures, shown the sums, and included an example where the freelancer wins.",
  published: "2026-12-30",
  sections: [
    {
      heading: "Should you hire an agency, a freelancer, or someone in-house?",
      body: (
        <>
          <p>Hire a freelancer for one small, clear job that you can check yourself. Hire an AI automation agency when the work crosses several systems, or when a breakdown would hurt and you need someone on call to fix it. Hire in-house when you have a steady flow of automation work, enough to fill a full-time job for years.</p>
          <p>If the task takes less than about three hours a week, you may not need any of them. Check whether <Link href="/guides/what-to-automate-first">the software you already pay for can do it</Link> first.</p>
        </>
      ),
    },
    {
      heading: "How do the three compare?",
      body: (
        <>
          <PlainTable
            head={["What to compare", "Freelancer", "Agency", "In-house hire"]}
            rows={[
              ["How you pay", "By the hour or per job", "Per project, then often a monthly support fee", "Salary and benefits, busy or not"],
              ["How soon work starts", "Quickly, if the right person is free", "After a scoping call and a written quote", "After you recruit and train them"],
              ["Your own time", "You write the brief, manage the work, and test it", "You explain the process, answer questions, and approve", "You manage a person every week"],
              ["Who maintains it", "Nobody, unless you agree it", "The agency, if support is in the contract", "Your employee"],
              ["Risk if they leave", "High: one person knows how it works", "Lower if others know your system. Ask, because small agencies vary", "High with one hire, lower with two"],
              ["Knows your business", "Learns one task", "Learns the processes it works on", "Best of the three over time"],
              ["Best for", "One clear job across one or two tools", "Several connected systems, or work that touches customers or money", "Constant new work, or automation that's part of what you sell"],
            ]}
          />
          <p>An agency isn&apos;t automatically the safe choice. Some pass the work to a freelancer. Ask who will build yours, and who covers when that person is away.</p>
        </>
      ),
    },
    {
      heading: "What does an in-house hire really cost?",
      body: (
        <>
          <p>In the US, half of software developers earned more than $135,980 a year in May 2025, according to the <a href="https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm" target="_blank" rel="noreferrer">Bureau of Labor Statistics</a>. Pay isn&apos;t the whole cost. Across private employers, wages were 70% of what a worker cost in September 2026, and benefits were the other 30%, in the bureau&apos;s <a href="https://www.bls.gov/news.release/ecec.nr0.htm" target="_blank" rel="noreferrer">employer cost figures</a>. On that average split, our estimate is about $194,000 a year for one developer.</p>
          <p>In the UK, the government&apos;s <a href="https://nationalcareers.service.gov.uk/job-profiles/software-developer" target="_blank" rel="noreferrer">National Careers Service</a> puts software developer pay at £30,000 for a starter and £75,000 with experience (checked December 2026). Employer costs such as National Insurance and pension come on top.</p>
          <p>You may not need a developer. Someone on your team who likes this work and learns a no-code tool can handle simple jobs for far less. Give them set hours for it, or it won&apos;t get done.</p>
          <p>We haven&apos;t given a typical freelancer rate, because we don&apos;t have an official figure for this work. Get two or three quotes for the same written brief.</p>
        </>
      ),
    },
    {
      heading: "How many hours a week make each option worth it?",
      body: (
        <>
          <p>Count the hours your team loses to the task each week. Multiply by 50 working weeks, then by what an hour of their time costs you. US private employers spent an average of $36.95 an hour on office and admin staff in September 2026, benefits included (<a href="https://www.bls.gov/news.release/ecec.t04.htm" target="_blank" rel="noreferrer">BLS, table 4</a>). We&apos;ve rounded that to $37. Use your own number if you have it.</p>
          <PlainTable
            head={["Hours lost a week", "Cost a year at $37", "Where we'd start"]}
            rows={[
              ["Under 3", "Up to about $5,500", "A setting or cheap tool you already have, or leave it alone"],
              ["3 to 10", "About $5,500 to $18,500", "A freelancer, or an agency with a small fixed price"],
              ["10 to 40", "About $18,500 to $74,000", "An agency if several systems are involved, a freelancer if it's one clear job"],
              ["40 to 100", "About $74,000 to $185,000", "An agency, plus one named person on your side who owns the process"],
              ["Over 100, with new work arriving", "$185,000 or more", "An in-house hire, perhaps with an agency for the first build"],
            ]}
          />
          <p>The bands are our rule of thumb, not an official test. The last one comes from the figures above: at $37 an hour, a $194,000 developer has to save about 105 hours a week to cover their own cost. That&apos;s more than two and a half people working 40 hours a week. A cheaper hire needs fewer hours, and one who also does other work needs fewer still.</p>
          <p>Hours aren&apos;t the only reason to act. If mistakes in the task lose orders or delay payments, add that cost too.</p>
        </>
      ),
    },
    {
      heading: "A worked example, where the freelancer wins",
      body: (
        <>
          <p>This example is made up, and the quotes aren&apos;t our prices. For real ones, see <Link href="/guides/ai-automation-cost">what 14 firms charge</Link>. A wholesaler spends 12 hours a week copying orders from email into its stock system. Automation should save 8 of those hours, because someone still checks the odd ones. That&apos;s 8 × 50 × $37, or $14,800 a year.</p>
          <PlainTable
            head={["First-year cost", "Freelancer", "Agency", "In-house hire"]}
            rows={[
              ["Build", "$5,000", "$9,000", "Included in pay"],
              ["Fixes and support", "$1,500 set aside", "$2,750", "Included in pay"],
              ["Your team's time at $37 an hour", "60 hours, $2,220", "30 hours, $1,110", "Not counted"],
              ["Total", "$8,720", "$12,860", "About $194,000"],
              ["Left from $14,800 saved", "$6,080", "$1,940", "A large loss"],
            ]}
          />
          <p>On cost alone, the freelancer wins. The agency costs $4,140 more, and what you get for it is cover: someone watching the automation, and someone else who can step in.</p>
          <p>So ask yourself one question. If this stopped for a week while your freelancer was away, would it cost you more than $4,140? If your team could go back to typing orders for a few days, take the freelancer. If orders would go missing, pay for the cover.</p>
        </>
      ),
    },
    {
      heading: "What happens if they leave?",
      body: (
        <>
          <p>All three can leave. What matters is whether someone else could pick up the work next week. Settle these points before you pay anyone:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Accounts are in your company&apos;s name.</strong> The builder is added as a user, and you can remove them.</li>
            <li><strong>Ownership is in writing.</strong> In the UK, a freelancer or agency usually keeps the copyright in what you commission unless you agree otherwise in writing, says <a href="https://www.gov.uk/guidance/ownership-of-copyright-works" target="_blank" rel="noreferrer">GOV.UK</a>. In the US, an employee&apos;s work normally belongs to the employer. Commissioned work only does in certain listed categories, and software isn&apos;t named among them (<a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noreferrer">US Copyright Office, circular 30</a>). Rules differ elsewhere, including the UAE. Wherever you are, ask for a signed transfer of ownership, and have a local lawyer check it if the system matters.</li>
            <li><strong>There are written notes.</strong> They should cover what it does, which logins it uses, and what to do when it stops.</li>
            <li><strong>Someone is named for fixes.</strong> Agree how fast they respond and what it costs. Our guide to <Link href="/guides/automation-maintenance">what automation maintenance should cover</Link> has a checklist.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "Can you combine them?",
      body: (
        <>
          <p>Yes. For many small firms, a sensible order is to pay a freelancer or agency for one process, keep one person on your side in charge of it, and hire only when the list of new work stops shrinking. By then you&apos;ll know what the job involves, and your new hire will have something working to learn from.</p>
          <p>Whichever you pick, <Link href="/guides/scope-automation-project">map one process first</Link>. The same one-page brief works for a freelancer, an agency, or a job advert. If you&apos;re leaning towards an agency, use <Link href="/guides/choosing-ai-development-company">these nine questions</Link> to compare them.</p>
        </>
      ),
    },
    {
      heading: "Where we fit, and when not to hire us",
      body: (
        <>
          <p>We&apos;re a small agency in Ahmedabad, India, working with clients in the US, UK, UAE, and India. You get a fixed price in writing before work starts, and you own the code after final payment. Most automations go live in 2 to 4 weeks. The first month of monitoring is included, then <Link href="/services/ai-monitoring-maintenance">support plans</Link> start at $249 a month. For an example of connecting systems, see our <Link href="/case-studies/unified-accounting">accounting integration case study</Link>.</p>
          <p>Don&apos;t hire us if:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>It&apos;s one simple link between two common apps. A freelancer or a no-code tool will probably cost less.</li>
            <li>You need someone on site, or available for your whole working day. We overlap with US and UK hours for 2 to 3 hours a day.</li>
            <li>You have full-time automation work for years ahead. Hire someone.</li>
          </ul>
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
    { q: "Should I hire an AI automation agency or build in-house?", a: "Use an agency if you have a few defined processes to automate and no one to maintain them. Build in-house if new automation work arrives every week and would fill a full-time job. On US average figures, a developer needs to save roughly 105 hours of office time a week to cover their own cost." },
    { q: "Is a freelancer cheaper than an AI automation agency?", a: "Usually, for one small job. Before you compare quotes, add the hours you'll spend managing and testing, and the cost of fixes after launch. If a week without the automation would cost you more than the price difference, the agency may be better value." },
    { q: "What happens if my freelancer disappears?", a: "The automation will probably keep running until something it depends on changes. You're in a good position if the accounts are in your name and you have written notes, because another person can take over. If the freelancer owns the logins, get them transferred now, while you're still in touch." },
    { q: "Can someone on my team build automations without a developer?", a: "Yes, for simple internal jobs such as moving form answers into a spreadsheet or sending reminders. Give them set hours and start with something low risk. Bring in help when it touches payments, customer data, or several systems." },
    { q: "Can I start with an agency and hire in-house later?", a: "Yes. Ask for that at the start, so the accounts are in your name, you own the code, and the handover notes are written for someone new. Then your hire can take over without rebuilding it." },
  ],
  ctaHeading: "Not sure which one you need?",
  ctaBody: "Book a 30-minute call and tell us the task and the hours it takes. If a freelancer, a cheaper tool, or a hire makes more sense, we'll say so.",
};

export default function AgencyFreelancerInHousePage() {
  return <GuideArticle data={DATA} />;
}
