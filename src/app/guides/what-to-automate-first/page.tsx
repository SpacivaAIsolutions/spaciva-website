import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "What to Automate First in a Small Business | Spaciva AI";
const DESCRIPTION =
  "Which tasks can be automated, which your software may already do, and how to choose the first one. With six everyday jobs worked through.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/what-to-automate-first",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/what-to-automate-first",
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

// Product pages and the Xero survey were opened on CHECKED. Recheck them when plans or features change.
const CHECKED = "1 January 2027";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

const DATA: GuideData = {
  slug: "what-to-automate-first",
  headline: "What to automate first in a small business",
  description: DESCRIPTION,
  intro:
    "The biggest time-waster usually isn't the best place to start. The best first job is a small, regular one that your software can already do. Here's how to find it, and how to choose what comes next.",
  published: "2027-01-01",
  sections: [
    {
      heading: "What should a small business automate first?",
      body: (
        <>
          <p>Start with a job that happens every week, follows the same steps each time, and does little harm if it goes wrong. For many small businesses that&apos;s reminders for unpaid invoices, booking appointments, or saving website enquiries in one place. You may not need to hire anyone for those three, because common accounting, calendar, and form tools already do them.</p>
          <p>After that, look at the jobs that take the most hours, such as typing in supplier bills or building monthly reports. They save more time, but they take more setting up and someone has to check the results.</p>
        </>
      ),
    },
    {
      heading: "Four questions to ask about each job",
      body: (
        <>
          <p>For one week, write down every job you repeat and how long it takes. Then ask these questions about each one:</p>
          <ol className="list-decimal pl-6 space-y-3 mb-5">
            <li><strong>Does it happen at least once a week?</strong> A yearly job is rarely worth automating, however dull it is.</li>
            <li><strong>Could a new starter do it from written steps?</strong> If you&apos;d have to say &quot;it depends&quot;, write down what it depends on first.</li>
            <li><strong>Would a mistake be easy to spot and put right?</strong> A wrong reminder is awkward. A wrong payment is expensive.</li>
            <li><strong>Can something you already pay for do it?</strong> Check before you buy or build anything.</li>
          </ol>
          <p>Four yeses means do it now. If only the last answer is no, work out whether it&apos;s worth paying for. If question two or three is a no, keep a person in charge and automate only the steps around them.</p>
        </>
      ),
    },
    {
      heading: "What can you switch on this week?",
      body: (
        <>
          <p>These features already exist in common tools. We checked each page on {CHECKED}. Your plan may differ, so look in your own settings first.</p>
          <PlainTable
            head={["Job", "Where it's built in", "What to know"]}
            rows={[
              ["Reminders for unpaid invoices", <><Ext key="q" href="https://quickbooks.intuit.com/learn-support/en-us/help-article/invoicing/send-invoice-reminders-automatically-manually/L84cQjpxo_US_en_US">QuickBooks Online</Ext> and <Ext key="x" href="https://www.xero.com/uk/accounting-software/send-invoices/">Xero</Ext></>, "Sent before or after the due date. Keep your bank records current, or you'll chase people who've paid"],
              ["The same invoice every month", <Ext key="x" href="https://www.xero.com/uk/accounting-software/send-invoices/">Xero</Ext>, "Creates and sends it for you. Stop it when a contract ends"],
              ["Taking bookings", <><Ext key="g" href="https://support.google.com/calendar/answer/10729749?hl=en">Google Calendar</Ext> and <Ext key="s" href="https://squareup.com/gb/en/appointments/pricing">Square</Ext></>, "Square's free plan includes text and email reminders. Some Google features need a paid plan"],
              ["Saving form answers", <Ext key="f" href="https://support.google.com/docs/answer/2917686?hl=en">Google Forms</Ext>, "Every answer goes into a spreadsheet"],
              ["Replying to a new enquiry", <Ext key="h" href="https://knowledge.hubspot.com/forms/form-automations">HubSpot</Ext>, "Its free tools can send one follow-up email per form"],
              ["Sorting email", <><Ext key="g" href="https://support.google.com/mail/answer/6579?hl=en">Gmail filters</Ext> and <Ext key="o" href="https://support.microsoft.com/en-us/office/manage-email-messages-by-using-rules-in-outlook-c24f5dea-9465-4df4-ad17-a50704d66c59">Outlook rules</Ext></>, "Good for known senders and subjects. They can't work out what a message means"],
              ["Online shop tasks", <Ext key="s" href="https://apps.shopify.com/flow">Shopify Flow</Ext>, "Free to install. Covers stock, orders, and customer tags"],
            ]}
          />
          <p>If two of your tools don&apos;t talk to each other, a connector can pass details between them. <Ext href="https://zapier.com/pricing">Zapier</Ext> is free for up to 100 tasks a month, where each action it completes counts as a task. We&apos;ve compared <Link href="/guides/zapier-vs-n8n-vs-custom-code">Zapier, Make, and n8n</Link> for larger volumes.</p>
        </>
      ),
    },
    {
      heading: "A worked example: six jobs, ranked",
      body: (
        <>
          <p>This is a made-up business with six staff, where an hour of someone&apos;s time costs $30. Here&apos;s what its list might look like:</p>
          <PlainTable
            head={["Job", "Time a month", "What to do"]}
            rows={[
              ["Booking appointments", "45 at 8 minutes: 6 hours", "First. Free with a booking page"],
              ["Chasing unpaid invoices", "30 at 6 minutes: 3 hours", "First. Built into the accounting software"],
              ["Copying enquiries into the CRM", "90 at 4 minutes: 6 hours", "Next. 90 tasks fits Zapier's free plan"],
              ["Monthly client reports", "12 at 45 minutes: 9 hours", "Then. Try a reporting tool before a custom build"],
              ["Typing in supplier bills", "150 at 6 minutes: 15 hours", "Then. Do the sums below"],
              ["Replying to complaints", "20 at 15 minutes: 5 hours", "Leave it with a person"],
            ]}
          />
          <p>Supplier bills take the most time, but they aren&apos;t first. The first three jobs take 15 hours a month between them, the same as the bills, and the business can tackle those without hiring anyone.</p>
          <p><strong>Is the bills job worth paying for?</strong> 15 hours costs $450 a month. If 70% of bills need no typing afterwards, that saves $315 a month. A $3,000 build pays for itself in just under 10 months. Add a $249 monthly care plan and only $66 a month is left, so it takes nearly four years. At this size, see whether your accounting software can read bills first, and only build if it can&apos;t cope.</p>
          <p>Try it with your own numbers in our <Link href="/guides/invoice-automation-calculator">invoice automation calculator</Link>, or see <Link href="/guides/ai-automation-cost">what firms charge to automate one process</Link>.</p>
        </>
      ),
    },
    {
      heading: "What tasks can be automated?",
      body: (
        <>
          <p>More than most people expect, but rarely from start to finish. This is what usually works, and what should stay with a person:</p>
          <PlainTable
            head={["Area", "What software can do", "What a person should do"]}
            rows={[
              ["Money in", "Send invoices and reminders, match payments", "Agree payment plans, decide when to stop work"],
              ["Money out", "Read bills, fill in the details, ask for approval", "Approve every payment"],
              ["New enquiries", "Save the details, reply at once, tell the right person", "Have the sales conversation"],
              ["Customer questions", "Answer common ones, look up an order", "Handle complaints and refunds"],
              ["Appointments", "Offer times, confirm, remind, rebook", "Fit in the awkward ones"],
              ["Reports", "Collect the numbers, fill in the charts", "Check the numbers and explain them"],
              ["New clients", "Create folders, send forms, chase missing papers", "Welcome them and agree the work"],
              ["Staff admin", "Collect timesheets and leave requests", "Decide on hiring, pay, and leave"],
            ]}
          />
          <p>We have guides to some of these: <Link href="/guides/keep-crm-up-to-date">keeping a CRM up to date</Link>, <Link href="/guides/automate-client-reporting-agency">automating client reports</Link>, and <Link href="/guides/whatsapp-business-api-cost">what WhatsApp messages cost</Link>.</p>
        </>
      ),
    },
    {
      heading: "Which tasks need AI?",
      body: (
        <>
          <p>Fewer than you&apos;d think. If you can write the rule down, you don&apos;t need AI. &quot;Send a reminder seven days after the due date&quot; is a rule.</p>
          <p>AI helps when the input is messy and a person would have to read it:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>Supplier bills that all look different, which is <Link href="/services/document-invoice-processing">document and invoice processing</Link>.</li>
            <li>Emails that need sorting by what they mean, which is <Link href="/services/email-inbox-automation">email and inbox automation</Link>.</li>
            <li>Turning call notes into a short summary.</li>
            <li>Writing a first draft of a reply for someone to check.</li>
          </ul>
          <p>AI makes mistakes that look right, so have someone check its work, and keep checking a sample once it&apos;s running. Our guide to <Link href="/guides/automation-vs-ai-agent">automation or an AI agent</Link> has a short test for choosing.</p>
        </>
      ),
    },
    {
      heading: "What shouldn't you automate?",
      body: (
        <ul className="list-disc pl-6 space-y-2 mb-5">
          <li><strong>Angry or upset customers.</strong> A quick automatic reply can make things worse.</li>
          <li><strong>Payments going out.</strong> Prepare them automatically, but have a person approve them.</li>
          <li><strong>Decisions about people.</strong> Hiring, pay, and discipline need a person, and the law may require one.</li>
          <li><strong>A process that&apos;s still changing.</strong> Settle it first, or you&apos;ll pay to build it twice.</li>
          <li><strong>A process that&apos;s already a mess.</strong> If three people do it three ways, agree on one way first.</li>
        </ul>
      ),
    },
    {
      heading: "How to automate your first job",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-3 mb-5">
            <li><strong>Write down the steps.</strong> Ask the person who does the job, not their manager. Include what goes wrong.</li>
            <li><strong>Note how long it takes now.</strong> Without this, you can&apos;t tell later whether it helped.</li>
            <li><strong>Set it up and test it on yourself.</strong> Send the first reminder or booking to your own email address.</li>
            <li><strong>Run it on a few real cases.</strong> Check every one for a week or two.</li>
            <li><strong>Name one person who owns it.</strong> They get the error messages, and they know how to switch it off.</li>
            <li><strong>Measure again after a month.</strong> If it saved time, move on to the next job. If not, switch it off.</li>
          </ol>
          <p>Do one job at a time. Automations do stop working, usually because a password, a form, or a supplier&apos;s layout has changed. Here&apos;s <Link href="/guides/automation-maintenance">why they break and what to do</Link>.</p>
        </>
      ),
    },
    {
      heading: "How much time could you save?",
      body: (
        <>
          <p>Be careful with big promises. In a <Ext href="https://www.xero.com/uk/media-releases/spreadsheet-tax/">survey of 1,000 US small business owners</Ext> in November 2026, owners guessed that 27% of a typical week is wasted on admin. Xero paid for that survey, and it sells accounting software. It&apos;s also what owners believe, not what anyone timed.</p>
          <p>Your own week of notes is a better guide. Add up the minutes, then expect to save part of them, not all. Someone still has to check the work and deal with the odd cases.</p>
        </>
      ),
    },
    {
      heading: "When should you pay someone?",
      body: (
        <>
          <p>Do the first few yourself. Think about getting help when:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>the job crosses three or more systems</li>
            <li>it touches payments or private customer details</li>
            <li>it would hurt the business if it stopped for a day</li>
            <li>you&apos;ve tried the built-in tools and can say what they couldn&apos;t do</li>
          </ul>
          <p>Before you ask for a price, <Link href="/guides/scope-automation-project">describe the job on one page</Link>. Then decide between <Link href="/guides/ai-automation-agency-vs-freelancer-vs-in-house">an agency, a freelancer, or someone in-house</Link>.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Workflow Automation",
    href: "/services/workflow-automation",
    pitch: "For the jobs your existing tools can't handle. We connect your systems, keep a person on the decisions that matter, and give you a fixed price in writing before we start.",
  },
  faqs: [
    { q: "What admin tasks can be automated?", a: "Invoice reminders, repeat invoices, appointment booking, saving form answers, sorting email, and collecting timesheets are good early choices, because they follow the same steps each time. Typing in bills and building reports can be automated too, but someone should check the results." },
    { q: "What tasks can be automated by AI?", a: "AI is useful where someone would have to read and understand something first, such as supplier bills with different layouts, emails sorted by meaning, call summaries, and first drafts of replies. If you can write the job as a simple rule, ordinary automation is cheaper and more predictable." },
    { q: "How do I automate my small business for free?", a: "Look in the software you already use. Accounting tools can send invoice reminders, calendar tools can take bookings, and Gmail and Outlook can sort email. To link two tools, Zapier's free plan covers 100 tasks a month, as checked on 1 January 2027." },
    { q: "Which processes should a small agency automate first?", a: "Start with booking calls, invoice reminders, and saving new enquiries in your CRM. Client reporting is often next, because it repeats every month and the same numbers are collected each time. Keep a person checking the numbers and writing the comments." },
    { q: "How many hours should a job take before I pay to automate it?", a: "As a rough guide, don't pay for help with a job that takes less than five hours a month in total. Above that, multiply the hours by what an hour costs you, assume you'll save about two thirds, and compare that with the build price and any monthly fees." },
  ],
  ctaHeading: "Not sure which job should come first?",
  ctaBody: "Bring your list to a 30-minute call. We'll help you rank it, and tell you which ones you can switch on yourself without paying us.",
};

export default function WhatToAutomateFirstPage() {
  return <GuideArticle data={DATA} />;
}
