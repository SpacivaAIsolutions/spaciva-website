import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "AI Automation Maintenance: What It Should Cover | Spaciva AI";
const DESCRIPTION =
  "Why automations break, what to do in the first hour, what a maintenance plan should include, what to ask before you pay, and when you can skip one.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/automation-maintenance",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/automation-maintenance",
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
  slug: "automation-maintenance",
  headline: "Why automations break, and what maintenance should cover",
  description: DESCRIPTION,
  intro:
    "Your booking workflow stopped again, and nobody changed anything. Something it depends on probably did change. Here's what usually causes it, what to do in the first hour, and how to judge a maintenance plan. We sell one, so we've also said when you don't need it.",
  published: "2026-12-30",
  sections: [
    {
      heading: "Why does an automation that worked last month stop?",
      body: (
        <>
          <p>An automation breaks when something it relies on changes: a login expires, a supplier changes its system, someone edits a form, or an account reaches its limit. A good maintenance plan watches for those changes, alerts a named person, fixes the fault, and recovers the records that were missed. When you compare agencies, ask for all four in writing.</p>
          <p>We offer <Link href="/services/ai-monitoring-maintenance">monitoring and maintenance plans</Link> from $249 a month, and you can compare them with <Link href="/guides/software-maintenance-cost">what 19 firms charge for software maintenance</Link>. The rest of this guide works whoever you hire, including nobody.</p>
        </>
      ),
    },
    {
      heading: "Five common causes",
      body: (
        <>
          <p>The vendor examples below come from each company&apos;s own documentation, checked in December 2026.</p>
          <p><strong>1. A login expired.</strong> Your automation signs in to other tools on your behalf, and that permission can end. <a href="https://developers.google.com/identity/protocols/oauth2" target="_blank" rel="noreferrer">Google&apos;s documentation</a> lists several reasons. The access may have gone unused for six months. Someone may have changed their password on an account where the automation can use Gmail. If the Google connection was set up for outside users and left in &quot;testing&quot; mode, access usually ends after seven days.</p>
          <p><strong>2. A supplier changed or closed its connection.</strong> Tools talk to each other through a connection called an API, and vendors replace old versions. Calendly says it <a href="https://developer.calendly.com/how-to-migrate-from-api-v1-to-api-v2" target="_blank" rel="noreferrer">retired version 1 on 27 August 2025</a>, and that version 2 sends data in a different layout. A booking workflow built on the old one needed rework. AI models get retired too. Anthropic <a href="https://platform.claude.com/docs/en/about-claude/model-deprecations" target="_blank" rel="noreferrer">gives at least 60 days&apos; notice</a> for its public models, and after the date, requests to the old model fail.</p>
          <p><strong>3. Someone changed a form or spreadsheet.</strong> This one can come from your own team. Zapier warns that <a href="https://help.zapier.com/hc/en-us/articles/8496276985101-Work-with-Google-Sheets-in-Zaps" target="_blank" rel="noreferrer">renaming, adding, or moving columns</a> in a connected Google Sheet can break the link. A new question on a booking form can cause the same sort of trouble.</p>
          <p><strong>4. An account reached its limit.</strong> Plans cap how much you can run. On Zapier, if paying for extra tasks is switched off, <a href="https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier" target="_blank" rel="noreferrer">new runs are held</a> until the billing cycle resets, unless you upgrade or switch it on. You may then need to replay the held runs. Zapier emails you at 80% and 100% of the limit, so check who gets those emails. If you keep hitting the limit, see <Link href="/guides/zapier-vs-n8n-vs-custom-code">when to move off Zapier</Link>.</p>
          <p><strong>5. It failed quietly.</strong> This is the expensive kind, because everything looks fine. Zapier describes what happens when a spreadsheet column is added, deleted, or moved: the automation can <a href="https://help.zapier.com/hc/en-us/articles/21637256849677-Google-Sheets-values-sent-to-the-incorrect-columns" target="_blank" rel="noreferrer">keep sending data to the old position</a>. The run can look normal while the wrong column fills up.</p>
        </>
      ),
    },
    {
      heading: "What to do in the first hour",
      body: (
        <>
          <p>Protect your customers first, then look for the cause.</p>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li><strong>Stop any harm.</strong> If it&apos;s sending wrong messages or saving wrong data, switch it off. If it has only stopped, leave the settings alone for now.</li>
            <li><strong>Go back to doing it by hand.</strong> Name one person to take bookings or orders, and tell the team.</li>
            <li><strong>Find the last good run.</strong> Look in the tool&apos;s run history and write down the time. Everything after it needs checking.</li>
            <li><strong>Save the error message.</strong> Take a screenshot. If it mentions &quot;401&quot;, &quot;unauthorised&quot;, or &quot;reconnect&quot;, start with the login.</li>
            <li><strong>Ask what changed.</strong> Check for new passwords, people who left, edited forms, renamed columns, and changed plans.</li>
            <li><strong>Check the vendor&apos;s status page.</strong> If the tool itself is down, you may only need to wait.</li>
            <li><strong>Test the fix on one record.</strong> Use a made-up booking and follow it to the end.</li>
            <li><strong>Recover what was missed.</strong> List the affected records before you re-run anything. Running them all again can create double bookings or send emails twice.</li>
          </ol>
          <p>Then check that it&apos;s switched back on. Some tools turn a failing automation off. Make, for example, <a href="https://help.make.com/Overview-of-error-handling" target="_blank" rel="noreferrer">disables a scheduled one after three failures in a row</a> by default. One that starts the moment data arrives is disabled on its first error.</p>
        </>
      ),
    },
    {
      heading: "What a maintenance plan should include",
      body: (
        <>
          <p>&quot;Ongoing support&quot; can mean anything from daily checks to an email address. Compare plans line by line.</p>
          <PlainTable
            head={["Part of the plan", "What good looks like", "Warning sign"]}
            rows={[
              ["Monitoring", "Alerts for failures, and for silence: no bookings by noon when you'd expect ten", "You're expected to report every fault"],
              ["Data checks", "Someone compares a sample of results with the source", "Only checks that it ran"],
              ["Logins and limits", "A list of every account, its owner, and when access or allowances run out", "Logins belong to one person who might leave"],
              ["Vendor changes", "Someone reads the notices and plans the work before the deadline", "Changes are quoted as a new project each time"],
              ["Fixes", "Response times in the contract, for your working hours", "\"As soon as possible\""],
              ["Recovery", "Missed and wrong records are found and corrected", "The job ends when it runs again"],
              ["AI accuracy", "Answers are retested on your real cases, especially after a model change", "No test cases exist"],
              ["Records", "A short monthly note of what broke and what was changed", "You can't see what you paid for"],
            ]}
          />
          <p>The AI row only matters if your automation uses AI. Many don&apos;t need to, and those have one less thing to maintain. Our guide to <Link href="/guides/automation-vs-ai-agent">choosing between automation and an AI agent</Link> explains the difference.</p>
        </>
      ),
    },
    {
      heading: "What to ask before you pay for one",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>How will you find out it has failed before we do?</li>
            <li>How fast will you respond, during which hours, and in which time zone?</li>
            <li>Which fixes are included, and what gets billed on top?</li>
            <li>Will you look after something another company built, and what do you need to check first?</li>
            <li>Whose accounts does it run in, and can we take it elsewhere if we leave?</li>
            <li>Who will do the work, and who covers when they&apos;re away?</li>
          </ul>
          <p>Ask one more question if it keeps breaking: why? If the same step fails every month, paying someone to restart it is poor value. Get a price for rebuilding that step. A sound <Link href="/services/workflow-automation">workflow automation build</Link> should retry failed steps, block duplicates, and tell someone when it gives up.</p>
          <p>If you&apos;re also choosing who builds it, these <Link href="/guides/choosing-ai-development-company">nine questions for an AI development company</Link> cover ownership and data. We also compare <Link href="/guides/ai-automation-agency-vs-freelancer-vs-in-house">who maintains it if you use an agency, a freelancer, or your own hire</Link>.</p>
        </>
      ),
    },
    {
      heading: "When you don't need a plan",
      body: (
        <>
          <p>Compare the yearly price with what a bad week would cost you. At $249 a month, a plan costs $2,988 a year. You can probably skip it if:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>It&apos;s a short automation between two well-known tools, and someone on your team can fix it.</li>
            <li>You&apos;d notice a failure the same day, and doing the job by hand for a week is only annoying.</li>
            <li>Your own staff already watch it, with written instructions and a backup person.</li>
          </ul>
          <p>In those cases, send the failure alerts to a shared inbox, keep a list of the logins, and run one test record each month. Pay for a repair when you need it.</p>
          <p>A plan makes more sense when a quiet failure loses bookings, sends wrong invoices, or touches several systems nobody in-house understands.</p>
        </>
      ),
    },
    {
      heading: "How we do it, and when to choose someone else",
      body: (
        <>
          <p>We&apos;re a small team in Ahmedabad, India. The first month of monitoring is included with what we build, and plans start at $249 a month after that. You own the code on final payment.</p>
          <p>We share two to three hours a day with US Eastern and UK working hours. If you need someone on site, or a person answering the phone through your whole working day, a local company will suit you better.</p>
        </>
      ),
    },
  ],
  service: {
    label: "AI Monitoring and Maintenance",
    href: "/services/ai-monitoring-maintenance",
    pitch: "What each plan covers, how fast we respond, what isn't included, and when you don't need us.",
  },
  faqs: [
    { q: "How much does automation maintenance cost?", a: "Our plans start at $249 a month, after a first month of monitoring that's included with what we build. Other companies price it differently, so compare what's covered: monitoring, fixes, vendor changes, and recovering missed records. Your software subscriptions and AI usage are normally separate, so ask." },
    { q: "Why does my automation keep breaking?", a: "Repeated failures usually point to one weak step, such as a login tied to one person, a spreadsheet people keep editing, or a usage limit you keep reaching. Write down the time and error for each failure. If they match, fix or rebuild that step before you pay for ongoing support." },
    { q: "Can an agency maintain an automation it didn't build?", a: "It can, if it's allowed to inspect the system first. It will need access to the accounts, the run history, and any notes from the original builder. Be careful with anyone who agrees a monthly fee without looking." },
    { q: "How can I tell if an automation has failed without an error?", a: "Count what goes in and what comes out. If 40 booking forms arrived this week, there should be 40 bookings. Set an alert for when nothing has run by a certain time, and check a few finished records by hand each month." },
  ],
  ctaHeading: "Tell us what keeps breaking",
  ctaBody: "Book a 30-minute call and bring the last error message. If you can fix it yourselves without a plan, we'll tell you.",
};

export default function AutomationMaintenancePage() {
  return <GuideArticle data={DATA} />;
}
