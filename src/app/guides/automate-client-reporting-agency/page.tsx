import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "How to Automate Marketing Agency Reporting | Spaciva AI";
const DESCRIPTION =
  "What to automate, what a person should still write, when Looker Studio or AgencyAnalytics is enough, and how to check numbers before clients see them.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/automate-client-reporting-agency",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/automate-client-reporting-agency",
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
  slug: "automate-client-reporting-agency",
  headline: "How to automate client reporting for a marketing agency",
  description: DESCRIPTION,
  intro:
    "Most agencies can hand the copying and formatting to software and keep the thinking. Here's where to draw that line, which kind of tool to buy, and how to make sure a wrong number never reaches a client.",
  published: "2026-12-30",
  sections: [
    {
      heading: "The short answer",
      body: (
        <>
          <p>To automate client reporting, let software collect the numbers, fill in the charts, and prepare a draft on a schedule. Keep a person on two jobs: checking the numbers and writing what they mean. Most agencies should start with a ready-made reporting tool, and pay for a custom build only when the tool can&apos;t reach their data or do their calculations.</p>
          <p>Don&apos;t send reports automatically at first. Have every report wait for someone to approve it.</p>
        </>
      ),
    },
    {
      heading: "Which parts of client reporting should you automate?",
      body: (
        <>
          <PlainTable
            head={["Job", "Who does it", "Why"]}
            rows={[
              ["Collecting numbers from each platform", "Software", "Same clicks every month, and easy to mistype"],
              ["Charts, tables, and branding", "Software", "One template can serve every client on the same service"],
              ["Comparing with last month or target", "Software", "Fixed sums, once you've agreed the targets"],
              ["Spotting missing or odd numbers", "Software flags, a person decides", "A big drop may be a tracking fault or a paused campaign"],
              ["Explaining what happened", "A person, with an AI draft if it helps", "Software doesn't know the client ran out of stock"],
              ["Recommending what to do next", "A person", "This is the part the client pays you for"],
              ["Giving bad news", "A person, before the report arrives", "Nobody should learn about a bad month from a PDF"],
            ]}
          />
          <p>If you use AI for the first draft of the commentary, give it finished numbers. Don&apos;t ask it to do the sums, and don&apos;t let its text go out unread.</p>
        </>
      ),
    },
    {
      heading: "Is Looker Studio or AgencyAnalytics enough?",
      body: (
        <>
          <p>Often, yes. These are the three usual routes. Prices and limits come from each vendor&apos;s own pages, checked on 30 December 2026. Google&apos;s pages now call Looker Studio &quot;Data Studio&quot;.</p>
          <PlainTable
            head={["Route", "Good fit", "Cost and limits"]}
            rows={[
              [
                "Looker Studio (Data Studio)",
                "A few clients, with data mostly in Google Ads, Google Analytics, and Search Console",
                <span key="ds">Free, or <a href="https://cloud.google.com/looker-studio" target="_blank" rel="noreferrer">$9 per user per project a month</a> for Pro. The free version allows <a href="https://docs.cloud.google.com/looker/docs/studio/schedule-automatic-report-delivery" target="_blank" rel="noreferrer">one email schedule per report</a>, once a day at most.</span>,
              ],
              [
                "AgencyAnalytics",
                "Several clients on common ad, SEO, and social platforms",
                <span key="aa"><a href="https://agencyanalytics.com/pricing" target="_blank" rel="noreferrer">$20 per client a month</a>, billed annually, with 90+ integrations. Database connectors are listed under volume pricing, for agencies with 25 or more clients.</span>,
              ],
              [
                "Custom build",
                "Data or calculations that the tools can't handle",
                "A one-off build price, then upkeep. You also need someone to fix it when a platform changes.",
              ],
            ]}
          />
          <p>Check your non-Google platforms before you choose Looker Studio. It reaches other platforms through <a href="https://docs.cloud.google.com/looker/docs/studio/available-connectors" target="_blank" rel="noreferrer">connectors made by other companies</a>, and <a href="https://docs.cloud.google.com/looker/docs/studio/about-data-sources" target="_blank" rel="noreferrer">some of those may cost extra</a>.</p>
          <p>We haven&apos;t tested these products against each other, so use the free AgencyAnalytics trial or a free Looker Studio report with one real client before you decide.</p>
        </>
      ),
    },
    {
      heading: "When does a custom build make sense?",
      body: (
        <>
          <p>Consider one if at least one of these is true, and you&apos;ve already tried a ready-made tool:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>Clients want to see sales or profit, and that data sits in their CRM, shop, or accounts.</li>
            <li>Your fees or targets use a calculation the tool can&apos;t do, so someone still finishes the report in a spreadsheet.</li>
            <li>You need a source the tool doesn&apos;t cover, such as a booking system or a client&apos;s own database.</li>
            <li>Clients should see reports, approvals, and files in one place. That&apos;s closer to a <Link href="/services/client-portals">client portal</Link>.</li>
          </ul>
          <p>There&apos;s a cheaper middle route. Keep the reporting tool and automate only the gap, such as loading CRM sales into it each night.</p>
          <p>If you do go custom, ask the supplier who&apos;ll hold the platform approvals. For example, Google reviews access to its Ads data and sets <a href="https://developers.google.com/google-ads/api/docs/api-policy/access-levels" target="_blank" rel="noreferrer">daily limits by access level</a>. Basic access allows 15,000 operations a day. Your agency should own that account, not the developer.</p>
        </>
      ),
    },
    {
      heading: "How much time could it save? A made-up example",
      body: (
        <>
          <p>Picture a 25-person agency with 20 clients, each getting one report a month. These figures are invented, so swap in your own.</p>
          <PlainTable
            head={["Step, per client", "By hand", "Automated"]}
            rows={[
              ["Collect the numbers", "60 min", "0 min"],
              ["Charts and layout", "45 min", "5 min"],
              ["Check the numbers", "15 min", "15 min"],
              ["Write the commentary", "30 min", "30 min"],
              ["Total per client", "2 h 30 min", "50 min"],
              ["Total for 20 clients", "50 h", "16 h 40 min"],
              ["Fixing connections and templates", "0 h", "3 h 20 min"],
              ["Total per month", "50 h", "20 h"],
            ]}
          />
          <p>That saves 30 hours a month. If an hour costs the agency $40, it&apos;s worth $1,200. A tool at $20 per client costs $400, which leaves $800 a month. Setup at two hours per client would take 40 hours, so the time comes back in the second month.</p>
          <p>Now price a custom build the same way. Compare it with the $400 tool, not with doing everything by hand. If the tool already saves the 30 hours, a custom build has to earn its cost from something extra, such as profit figures the tool can&apos;t show.</p>
        </>
      ),
    },
    {
      heading: "How do you check the numbers are right?",
      body: (
        <>
          <p>Before you switch, rebuild last month&apos;s reports for three different clients and compare them with the ones you made by hand. Then keep these checks:</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li><strong>Match the basics.</strong> Same ad account, date range, time zone, and currency.</li>
            <li><strong>Start with ad spend.</strong> It should be very close to what the ad platform shows. If it isn&apos;t, look for a missing account first.</li>
            <li><strong>Name the source of every conversion figure.</strong> Google Ads counts a conversion on the day of the ad, while other tools use the day it happened. <a href="https://support.google.com/google-ads/answer/7457111?hl=en" target="_blank" rel="noreferrer">Google&apos;s help page</a> also says conversions can be reported up to 90 days after the click. So two correct reports can disagree.</li>
            <li><strong>Don&apos;t report too early.</strong> Google Analytics data <a href="https://support.google.com/analytics/answer/11198161?hl=en" target="_blank" rel="noreferrer">can take 24 to 48 hours to process</a>, and some can arrive up to 7 days late. Sending on the 1st can mean sending unfinished numbers.</li>
            <li><strong>Show missing data as missing.</strong> A broken connection should say &quot;no data&quot; and alert someone. It should never show as zero.</li>
            <li><strong>Keep a copy of what you sent.</strong> Live figures move. You&apos;ll want the original when a client asks why March has changed.</li>
          </ol>
          <p>Connections do fail, often because a password or permission changed. Give one named person the alerts. Our guide to <Link href="/guides/automation-maintenance">why automations break</Link> covers what to do in the first hour.</p>
        </>
      ),
    },
    {
      heading: "Where to start",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Ask three clients which parts of the report they read. Drop the rest.</li>
            <li>Time one report, step by step. Our guide to <Link href="/guides/scope-automation-project">scoping an automation project</Link> has a table you can copy.</li>
            <li>Write down what each number means and where it comes from.</li>
            <li>Build one template for your most common service, and run it beside the old report for a month.</li>
            <li>Move the other clients over in small groups, with a person approving each report.</li>
          </ol>
        </>
      ),
    },
    {
      heading: "When to hire us, and when not to",
      body: (
        <>
          <p>Don&apos;t hire us if your clients use common platforms and a ready-made tool covers them. You can set that up yourself for much less than a custom build.</p>
          <p>We&apos;re worth a call when the tool gets you most of the way and someone still finishes the job in a spreadsheet. We build <Link href="/services/custom-dashboards">custom dashboards</Link> and the connections behind them, at a fixed price agreed in writing before work starts. You own the code after final payment. The first month of monitoring is included, then plans start at $249 a month.</p>
          <p>We haven&apos;t published an agency project yet. The nearest is <Link href="/case-studies/unified-accounting">Unified Accounting</Link>, which brings data from 12+ accounting and ERP platforms into one layer and cut manual data entry by 70%. It&apos;s similar plumbing, but it isn&apos;t marketing data. We&apos;re a small team in Ahmedabad, India, with 2 to 3 hours of daily overlap with US and UK hours. Our <Link href="/industries/agencies">page for agencies</Link> lists what else we automate.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Custom dashboards",
    href: "/services/custom-dashboards",
    pitch: "What a custom client dashboard includes, how the data is kept right, and when a ready-made tool is the better buy.",
  },
  faqs: [
    { q: "What is the best way to automate client reporting for a small agency?", a: "Start with a ready-made reporting tool and one template for your most common service. Let it collect the numbers and build the charts, then have the account manager check them and write the commentary. Look at custom work only if the tool can't reach a source you need." },
    { q: "Can AI write our client reports?", a: "It can write a first draft of the commentary from finished numbers. It won't know what the client said on last week's call, and it can state a wrong reason with confidence. Have the account manager edit and approve every report." },
    { q: "Is Looker Studio good enough for client reports?", a: "It can be, if most of your data is in Google products. On 30 December 2026, the free version allowed one email schedule per report, and other platforms needed connectors made by other companies. Google's own pages now call it Data Studio." },
    { q: "Why don't Google Ads and Google Analytics show the same conversions?", a: "They count differently. Google Ads puts a conversion on the day of the ad and, by default, only counts ones that followed a click or other interaction with your ads. Google Analytics uses the day it happened. Choose one source for each number in the report, label it, and explain the choice to the client once." },
    { q: "Should clients get a live dashboard or a monthly report?", a: "Many need both, for different jobs. A dashboard answers \"how are we doing today?\". A monthly report explains what changed and what you'll do next. If you only offer a dashboard, keep a short written note or call each month." },
    { q: "How long does it take to automate agency reporting?", a: "With a ready-made tool, you can test one client's report during a free trial, then move the rest over in groups. If you need custom work, most of our automations go live in 2 to 4 weeks. A full client portal is larger software and takes longer." },
  ],
  ctaHeading: "Show us the report that takes longest",
  ctaBody: "Book a 30-minute call and bring one recent client report. We'll tell you whether a ready-made tool will do, what a custom build would add, and when it isn't worth it.",
};

export default function AutomateClientReportingAgencyPage() {
  return <GuideArticle data={DATA} />;
}
