import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "Software Maintenance Cost per Year: 19 Firms | Spaciva AI";
const DESCRIPTION =
  "What 19 firms charge to look after custom software, why the 15% to 25% rule can mislead you, and a full year's bill worked out line by line.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/software-maintenance-cost",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/software-maintenance-cost",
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
  slug: "software-maintenance-cost",
  headline: "What does software maintenance cost a year?",
  description: DESCRIPTION,
  intro:
    "Software you've had built needs looking after: someone has to watch it, update it, and fix it. We read the websites of 19 firms that publish a price for that, and linked them all so you can check. We sell maintenance plans too, so bear that in mind.",
  published: "2027-01-01",
  sections: [
    {
      heading: "How much does software maintenance cost per year?",
      body: (
        <>
          <p>For a small or mid-sized custom system, a basic maintenance plan usually costs $3,000 to $12,000 a year, or £1,800 to £12,000 in the UK. Hosting, bigger changes, and major upgrades often cost extra.</p>
          <PlainTable
            head={["Cheapest plan", "12 firms with dollar prices", "7 UK firms"]}
            rows={[
              ["Lowest, per month", "$249", "£150"],
              ["Middle, per month", "About $400", "£400"],
              ["Highest, per month", "$2,000", "£1,000"],
              ["Middle, per year", "About $4,800", "£4,800"],
            ]}
          />
          <p>Our own plans are $249, $599, and $1,499 a month, so $2,988 to $17,988 a year. Hosting isn&apos;t included.</p>
          <p>All prices were read on 1 January 2027. This isn&apos;t a survey of the whole market, because many firms only quote after seeing your system.</p>
        </>
      ),
    },
    {
      heading: "What do firms with dollar prices charge?",
      body: (
        <>
          <p>These are each firm&apos;s cheapest plan for custom software or web apps. The last column is the time included for changes or fixes.</p>
          <PlainTable
            head={["Firm", "Per month", "Per year", "Hours a month"]}
            rows={[
              [<Ext key="f" href="https://olmemtech.com/custom-applications/support-and-maintenance">Olmem Tech</Ext>, "$249", "$2,988", "Not stated"],
              [<Ext key="f" href="https://minhthe.net/care-plans">Minh The Software</Ext>, "$250", "$3,000", "2"],
              [<Ext key="f" href="https://careyenterprises.com/software-support">Carey Enterprises</Ext>, "$297", "$3,564", "1"],
              [<Ext key="f" href="https://nivalytics.com/services/laravel-maintenance">Nivalytics</Ext>, "$300", "$3,600", "Not stated"],
              [<Ext key="f" href="https://flowtechnicalsolutions.com/software-maintenance-cost">Flow Technical Solutions</Ext>, "$350", "$4,200", "2"],
              [<Ext key="f" href="https://lumina.nyc/support-and-hosting/custom-software-support-and-maintenance">Lumina</Ext>, "$399", "$4,788", "Up to 3"],
              [<Ext key="f" href="https://quickdrawsw.com/pricing">Quick Draw</Ext>, "$400", "$4,800", "2"],
              [<Ext key="f" href="https://thefrontkit.com/services/product-studio">thefrontkit</Ext>, "$490", "$5,880", "Up to 5"],
              [<Ext key="f" href="https://swyftdev.com/care-plans">SwyftDev</Ext>, "From $750", "$9,000", "Up to 2"],
              [<Ext key="f" href="https://programmingagency.com/maintenance">Programming<wbr />Agency</Ext>, "$990", "$11,880", "10"],
              [<Ext key="f" href="https://squadload.com/en/services/care-plans">Squadload</Ext>, "From $1,300", "$15,600", "Not stated"],
              [<Ext key="f" href="https://sociilabs.com/care-plan">SociiLabs</Ext>, "$2,000", "$24,000", "Up to 30"],
            ]}
          />
          <p>Larger plans buy more hours and faster replies. ProgrammingAgency, for example, charges $4,990 a month for 65 hours.</p>
        </>
      ),
    },
    {
      heading: "What do UK firms charge?",
      body: (
        <>
          <PlainTable
            head={["Firm", "Per month", "Per year", "Hours a month"]}
            rows={[
              [<Ext key="f" href="https://varsuite.co.uk/bespoke-systems">Varsuite</Ext>, "From £150", "£1,800", "Within fair use"],
              [<Ext key="f" href="https://streamlinedanalytics.co.uk/articles/bespoke-software-cost/">Streamlined Analytics</Ext>, "£250", "£3,000", "2"],
              [<Ext key="f" href="https://jincoder.com/support">Jincoder</Ext>, "£350", "£4,200", "2"],
              [<Ext key="f" href="https://codeleap.co.uk/services/product-discovery/">CodeLeap</Ext>, "From £400", "£4,800", "Not stated"],
              [<Ext key="f" href="https://customsoftwaredevelopmentfirm.co.uk/pricing/">Custom Software Development Firm</Ext>, "From £800", "£9,600", "Not stated"],
              [<Ext key="f" href="https://magora-systems.com/uk-software-development-pricing/">Magora</Ext>, "From £1,000", "£12,000", "Not stated"],
              [<Ext key="f" href="https://pixelfield.co.uk/custom-software/">Pixelfield</Ext>, "From £1,000", "£12,000", "Not stated"],
            ]}
          />
          <p>The first three prices don&apos;t include VAT, and the others don&apos;t say. Varsuite and Streamlined Analytics include hosting in the price. Jincoder charges for it separately.</p>
        </>
      ),
    },
    {
      heading: "Is the 15% to 25% rule right?",
      body: (
        <>
          <p>You&apos;ll often read that maintenance costs 15% to 25% of the build price every year. It&apos;s a rough habit more than a fact. We couldn&apos;t find a study behind it, and <Ext href="https://eltexsoft.com/blog/software-maintenance-cost">EltexSoft</Ext>, which went looking for one, couldn&apos;t either.</p>
          <p>Two firms have published figures from their own projects:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><Ext href="https://www.blueacornici.com/blog/how-many-hours-will-you-spend-maintaining-your-site">Blue Acorn iCi</Ext> looked at five websites. Yearly maintenance took 6%, 12%, about 15% to 20%, 23%, and 40% of the original work. It called the average &quot;a terrible way to estimate cost&quot;.</li>
            <li><Ext href="https://wavect.io/blog/software-maintenance-cost-benchmark-dach-saas/">Wavect</Ext> looked at 24 online products. The middle one cost 21% to 26% of its build price a year, but that includes work on improving the product, and Wavect hasn&apos;t published the records behind it.</li>
          </ul>
          <p>There&apos;s another problem. Basic plans have a fixed price, and the percentage ignores that. Here&apos;s what a $400 plan means for three different systems:</p>
          <PlainTable
            head={["Build price", "15% to 25% a year", "A $400 plan", "Plan as a share"]}
            rows={[
              ["$10,000", "$1,500 to $2,500", "$4,800", "48%"],
              ["$30,000", "$4,500 to $7,500", "$4,800", "16%"],
              ["$100,000", "$15,000 to $25,000", "$4,800", "5%"],
            ]}
          />
          <p>So for a small system, the rule can leave you short. For a large one, a basic plan probably won&apos;t cover all the work. Use the percentage as a first guess, then list the real costs.</p>
        </>
      ),
    },
    {
      heading: "What does a full year cost?",
      body: (
        <>
          <p>Say you have an internal tool that cost $30,000 to build and connects to two other systems. This is an example, not a quote:</p>
          <PlainTable
            head={["Cost", "Quiet year", "Busy year"]}
            rows={[
              ["Hosting and database, $45 a month", "$540", "$540"],
              ["Error alerts and email sending, $49 a month", "$588", "$588"],
              ["A basic care plan, $249 a month", "$2,988", "$2,988"],
              ["20 hours of changes, $125 an hour", "$0", "$2,500"],
              ["12 hours towards a major upgrade, $125 an hour", "$0", "$1,500"],
              ["Total", "$4,116", "$8,116"],
              ["Share of the build price", "14%", "27%"],
            ]}
          />
          <p>The first two lines use list prices from <Ext href="https://vercel.com/pricing">Vercel</Ext>, <Ext href="https://supabase.com/pricing">Supabase</Ext>, <Ext href="https://sentry.io/pricing/">Sentry</Ext>, and <Ext href="https://resend.com/pricing">Resend</Ext>. The plan is our cheapest. The hourly rate is what Carey Enterprises charges for extra time. The hours are our guesses, so change them to fit. Some plans already cover part of that work.</p>
          <p>The bill nearly doubles because of changes you ask for and upgrades you can see coming. That&apos;s good news, because you can plan for both.</p>
        </>
      ),
    },
    {
      heading: "What are you paying for?",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-3 mb-5">
            <li><strong>Someone watching it.</strong> They find out it&apos;s down, or that a backup failed, before you do.</li>
            <li><strong>Security updates.</strong> Your software is built from other people&apos;s parts, and those parts get fixes all year.</li>
            <li><strong>Keeping up with connected systems.</strong> When your CRM or payment provider changes, your software may have to change too. We cover this in <Link href="/guides/automation-maintenance">why automations break</Link>.</li>
            <li><strong>Small changes.</strong> A new field, a new report, a new rule.</li>
            <li><strong>Major upgrades.</strong> The platform underneath reaches an end date and stops getting security fixes.</li>
          </ol>
          <p>That last one is easy to forget, and the dates are public:</p>
          <PlainTable
            head={["Platform", "Security fixes end"]}
            rows={[
              [<Ext key="f" href="https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core">.NET 8 and .NET 9</Ext>, "Ended 10 November 2026"],
              [<Ext key="f" href="https://github.com/nodejs/release">Node.js 22</Ext>, "30 April 2027"],
              [<Ext key="f" href="https://www.php.net/supported-versions.php">PHP 8.3</Ext>, "31 December 2027"],
              [<Ext key="f" href="https://github.com/nodejs/release">Node.js 24</Ext>, "30 April 2028"],
              [<Ext key="f" href="https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core">.NET 10</Ext>, "14 November 2028"],
            ]}
          />
          <p>Ask your developer which one you&apos;re on, and whether the upgrade is part of your plan or a separate job.</p>
        </>
      ),
    },
    {
      heading: "Is it cheaper to pay by the hour?",
      body: (
        <>
          <p>It can be, if your software rarely changes. SwyftDev charges $175 an hour without a plan. At that rate, a year of our cheapest plan would buy about 17 hours of work.</p>
          <p>But nobody is watching the system in between. SwyftDev says its hourly option comes with no monitoring or security updates, and no promised reply time. So it suits software you could live without for a few days.</p>
          <p>If one person in your company already looks after it properly, you may not need a plan at all. Make sure someone else can cover for them.</p>
        </>
      ),
    },
    {
      heading: "How can you keep the cost down?",
      body: (
        <ul className="list-disc pl-6 space-y-2 mb-5">
          <li><strong>Remove what nobody uses.</strong> Every feature and connection needs looking after, including the forgotten ones.</li>
          <li><strong>Save up small changes.</strong> One batch a month costs less than ten separate requests.</li>
          <li><strong>Update little and often.</strong> Skipping two years usually turns several small jobs into one big one.</li>
          <li><strong>Keep the accounts in your name.</strong> Then you pay list price for hosting, and you can change firms.</li>
          <li><strong>Don&apos;t pay for speed you don&apos;t need.</strong> A one-hour reply costs more. If next day is fine, buy that.</li>
          <li><strong>Move down a plan when things are quiet.</strong> Check whether unused hours carry over. At some firms they don&apos;t.</li>
        </ul>
      ),
    },
    {
      heading: "What should you ask before you sign?",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>What did the build price already include? Some firms give free support for the first 30 or 60 days.</li>
            <li>Is hosting in the price, and whose name is the account in?</li>
            <li>How many hours do we get, and what does an extra hour cost?</li>
            <li>Are major upgrades included?</li>
            <li>How fast will you reply when it&apos;s down, and during which hours?</li>
            <li>How much notice do we give to leave, and what do we take with us?</li>
          </ol>
          <p>Here are our own answers to the main ones. The first month of monitoring is included with anything we build. Hosting stays in your name, and you pay the provider directly. If your system is down, we respond within 4 hours. You can cancel with 30 days&apos; notice and keep the code and documents. We&apos;re in Ahmedabad, India, and share two to three hours a day with US Eastern and UK working hours. If you need people on call all day in your time zone, choose a local firm.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Monitoring and maintenance",
    href: "/services/ai-monitoring-maintenance",
    pitch: "What each plan covers, how fast we respond, what isn't included, and when you don't need us.",
  },
  faqs: [
    { q: "How much does software maintenance cost per month?", a: "The cheapest plans from the firms we checked run from $249 to $2,000 a month, and about $400 is in the middle. In the UK they run from £150 to £1,000, with £400 in the middle. We read all 19 prices on 1 January 2027." },
    { q: "What percentage of the build cost should I budget for maintenance?", a: "15% to 25% a year is a common first guess, but we found no study behind it. One firm that measured five of its own websites got anything from 6% to 40%. For a small system, a fixed monthly plan can cost more than the rule suggests." },
    { q: "What does a software maintenance plan include?", a: "Usually monitoring, security updates, bug fixes, and a few hours of small changes. Hosting, major upgrades, and new features are often separate. Ask for the list in writing, because plans with the same price can cover very different things." },
    { q: "Can another company maintain software it didn't build?", a: "Yes, if you own the code and can give them access. Expect a paid review first, so they know what they're taking on. We do this as a fixed-price two-week audit, and you keep the written assessment." },
    { q: "What happens if you don't maintain custom software?", a: "It may run for a long time without trouble. The risk builds up quietly: security fixes stop, connected systems change, and the people who understand it move on. When something does break, the repair is likely to take longer and cost more." },
  ],
  ctaHeading: "Want to know what yours should cost?",
  ctaBody: "Book a 30-minute call and tell us what the software does and what it connects to. We'll tell you which plan fits, or if you don't need one.",
};

export default function SoftwareMaintenanceCostPage() {
  return <GuideArticle data={DATA} />;
}
