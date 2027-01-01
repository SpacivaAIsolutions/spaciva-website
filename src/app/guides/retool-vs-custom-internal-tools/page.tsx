import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "Retool vs Custom Internal Tools: Costs Compared | Spaciva AI";
const DESCRIPTION =
  "Retool is cheaper for most small teams. See what it costs at 10 to 100 people, when a custom build costs less, and what you can take with you if you leave.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/retool-vs-custom-internal-tools",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/retool-vs-custom-internal-tools",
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

// Retool's prices and help pages were read on CHECKED. Recheck them when its plans change.
const CHECKED = "1 January 2027";

// Dollars per person a month, on yearly billing.
const TEAM = { builder: 10, user: 5 };
const BUSINESS = { builder: 50, user: 15 };
const BUILDERS = 2;
const HOSTING = 100;

const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

const retoolMonthly = (plan: typeof TEAM, users: number) => plan.builder * BUILDERS + plan.user * users;

// The first month of a care plan is included in the build.
const customTotal = (build: number, care: number, months: number) => build + care * (months - 1) + HOSTING * months;

// The smallest number of users at which Retool costs as much as the build or more.
const breakEven = (build: number, care: number, months: number) =>
  Math.ceil((customTotal(build, care, months) / months - BUSINESS.builder * BUILDERS) / BUSINESS.user);

const RETOOL_ROWS = [10, 25, 50, 100].map((users) => [
  String(users),
  dollars(retoolMonthly(TEAM, users) * 12),
  dollars(retoolMonthly(BUSINESS, users) * 12),
  dollars(retoolMonthly(BUSINESS, users) * 60),
]);

const BREAK_EVEN_ROWS = [8000, 15000, 25000, 45000].map((build) => [
  dollars(build),
  `${breakEven(build, 249, 36)} people`,
  `${breakEven(build, 249, 60)} people`,
  `${breakEven(build, 599, 60)} people`,
]);

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

const DATA: GuideData = {
  slug: "retool-vs-custom-internal-tools",
  headline: "Retool or custom internal tools: which should you choose?",
  description: DESCRIPTION,
  intro:
    "Choose Retool if fewer than about 25 people will use the tool, or if you're still working out what it should do. A custom build starts to cost less somewhere between about 25 and 100 people, depending on its price and how long you keep it. We build custom tools, so check our sums. They're all below.",
  published: "2027-01-01",
  sections: [
    {
      heading: "Which one fits your team?",
      body: (
        <>
          <p><strong>Retool</strong> is a service for building company software, such as an order screen or a refund approval page. You describe the screen or write code, connect it to your data, and pay for each person every month. <strong>A custom build</strong> is software written for you. You pay once to have it made, then a smaller amount to keep it running.</p>
          <PlainTable
            head={["Your situation", "Better choice"]}
            rows={[
              ["Up to 5 people, and you want to try an idea", "Retool's free plan"],
              ["Fewer than about 25 people, with someone who can look after it", "Retool"],
              ["The steps still change every month", "Retool"],
              ["More than about 50 people, and the steps are settled", "Get a price for a custom build"],
              ["Hundreds of customers or suppliers need to log in", "Compare both carefully"],
              ["Nobody on your team can look after either one", "Ready-made software first"],
            ]}
          />
          <p>Before either, check whether ordinary software for your trade already does the job. It&apos;s often cheaper than both.</p>
        </>
      ),
    },
    {
      heading: "How much does Retool cost?",
      body: (
        <>
          <p>Retool has two kinds of staff seat. <strong>Builders</strong> make and publish apps. <strong>Internal users</strong> only use them, and cost much less. Some comparisons charge everyone at the builder price, which makes Retool look far dearer than it is.</p>
          <PlainTable
            head={["Plan", "Builder, per month", "Internal user, per month"]}
            rows={[
              ["Free, up to 5 people", "$0", "$0"],
              ["Team", "$10", "$5"],
              ["Business", "$50", "$15"],
              ["Enterprise", "Ask Retool", "Ask Retool"],
            ]}
          />
          <p>Those are the yearly-billing prices on <Ext href="https://retool.com/pricing">Retool&apos;s pricing page</Ext>, checked on {CHECKED}. Paying monthly costs more: $12 and $7 on Team, $65 and $18 on Business.</p>
          <p>Here&apos;s the total with two builders:</p>
          <PlainTable
            head={["Internal users", "Team, per year", "Business, per year", "Business, five years"]}
            rows={RETOOL_ROWS}
          />
          <p>These leave out tax, extra AI credits, and the time someone spends building.</p>
        </>
      ),
    },
    {
      heading: "When will you need the Business plan?",
      body: (
        <>
          <p>This decides your bill more than anything else. For 25 users, Business costs more than three times as much as Team. You&apos;ll probably need it if:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Some staff shouldn&apos;t see or change everything.</strong> On Free and Team, everyone you invite gets <Ext href="https://docs.retool.com/permissions/guides/free-and-team/">edit access to every app</Ext>, and you can&apos;t create your own groups. They still need a builder seat to publish.</li>
            <li><strong>You need a record of who did what.</strong> Audit logs start on Business.</li>
            <li><strong>Customers or suppliers will log in.</strong> That starts on Business too.</li>
          </ul>
          <p>Two needs push you to Enterprise, where you have to ask for a price: running Retool on your own servers, and single sign-on, where staff use their company login.</p>
        </>
      ),
    },
    {
      heading: "What does a custom internal tool cost?",
      body: (
        <>
          <p>Our custom software typically runs from $8,000 to $45,000 or more. We set a fixed price only after looking at how your team works. Other firms publish these figures, which we read on {CHECKED}:</p>
          <PlainTable
            head={["Firm", "Published price for an internal tool"]}
            rows={[
              [<Ext key="r" href="https://www.rapidevelopers.com/cost/software-development-cost">RapidDev</Ext>, "$13,000 to $25,000, fixed"],
              [<Ext key="s" href="https://silentcoresoftware.com/guides/custom-software-development-cost/">SilentCore</Ext>, "$10,000 to $25,000 from an overseas firm, $50,000 to $100,000 from a US agency"],
              [<Ext key="e" href="https://eltherion.com/blog/custom-software-development-cost">Eltherion</Ext>, "$24,000 to $60,000 for a first version"],
            ]}
          />
          <p>SilentCore&apos;s and Eltherion&apos;s figures are their estimates, not quotes. All three sell this work, and so do we.</p>
          <p>The build isn&apos;t the last bill. You&apos;ll also pay for hosting, and for someone to fix and update it. Our <Link href="/services/ai-monitoring-maintenance">care plans</Link> start at $249 a month after the first month, or $599 with regular small changes included. See <Link href="/guides/software-maintenance-cost">what a full year of maintenance costs</Link>.</p>
        </>
      ),
    },
    {
      heading: "At what size does a custom build cost less?",
      body: (
        <>
          <p>This table shows how many internal users you&apos;d need before Retool&apos;s Business plan, with two builders, costs as much as a custom build. The build prices are examples, not quotes. Each includes $100 a month for hosting, which is our assumption.</p>
          <PlainTable
            head={["Build price", "Over three years, $249 care plan", "Over five years, $249 care plan", "Over five years, $599 care plan"]}
            rows={BREAK_EVEN_ROWS}
          />
          <p>Take the $15,000 build over five years. With the $249 plan it comes to {dollars(customTotal(15000, 249, 60))}. Retool Business for 25 users comes to {dollars(retoolMonthly(BUSINESS, 25) * 60)}, so Retool wins. For 50 users it&apos;s {dollars(retoolMonthly(BUSINESS, 50) * 60)}, so the custom build wins.</p>
          <p>Three things can change the answer:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>If the Team plan is enough, stay with it.</strong> Even the $8,000 build would need {Math.ceil((customTotal(8000, 249, 60) / 60 - TEAM.builder * BUILDERS) / TEAM.user)} users over five years to cost less.</li>
            <li><strong>One Retool subscription can run many apps.</strong> A second custom tool is a second build. If you need five small tools, Retool looks much better.</li>
            <li><strong>Building in Retool takes time too.</strong> We haven&apos;t added your builder&apos;s hours, because only you know them.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "What if customers or suppliers need to log in?",
      body: (
        <>
          <p>On Business, the first 50 outside users are free. The next 200 cost $8 each a month, then the price per person falls. With 200 outside users you&apos;d pay for 150, which is $1,200 a month or $14,400 a year, on top of your staff seats.</p>
          <p>A custom <Link href="/services/web-applications">web app</Link> has no charge per login, so this is where building can pay back soonest. If you only have 40 customers, Retool&apos;s free allowance covers them.</p>
        </>
      ),
    },
    {
      heading: "Can you take your Retool app with you?",
      body: (
        <>
          <p>Partly. Your data is the easy part if it lives in your own database, because Retool connects to it there. The app itself depends on which builder made it:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Newer apps</strong> are made of <Ext href="https://docs.retool.com/build/apps/concepts/classic-app-comparison">React code</Ext>, a common way to build web screens. Retool&apos;s <Ext href="https://docs.retool.com/build/apps/reference/cli">command-line tool</Ext> can download an app to your computer. The parts that fetch and save data run on Retool&apos;s servers, so a developer would have to replace those.</li>
            <li><strong>Classic apps</strong> <Ext href="https://docs.retool.com/classic-apps/guides/app-management/import-export">export in Retool&apos;s own format</Ext>. That&apos;s useful for moving between Retool accounts, but to leave Retool you&apos;d rebuild the app.</li>
          </ul>
          <p>This comes from Retool&apos;s help pages. We haven&apos;t moved an app out ourselves. With a custom build, ask for the code, the database, and the instructions in your own accounts. Ours are yours after final payment.</p>
        </>
      ),
    },
    {
      heading: "Can you start with Retool and build later?",
      body: (
        <>
          <p>Yes, and it&apos;s often the cheapest way to find out what you need:</p>
          <ol className="list-decimal pl-6 space-y-3 mb-5">
            <li>Keep your data in a database you control, not only inside Retool.</li>
            <li>Build the first version in Retool and let the team use it for about three months.</li>
            <li>Write down what people ask for, and what Retool couldn&apos;t do.</li>
            <li>Work out the yearly bill for the number of people you expect in two years.</li>
            <li>If that bill is the problem, rebuild only the busiest tool and leave the rest where it is.</li>
          </ol>
          <p>By then you&apos;ll have a tested description of the tool, so any quote will be more accurate. Our guide to <Link href="/guides/ux-for-internal-software">designing internal software</Link> covers how to make it something people want to use.</p>
        </>
      ),
    },
    {
      heading: "Is there anything in between?",
      body: (
        <>
          <p>Yes. Two similar tools are worth pricing if Retool nearly fits:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><Ext href="https://www.appsmith.com/pricing">Appsmith</Ext> has one price for everyone: $15 a person a month on its Business plan, for up to 99 people. That includes audit logs and your own access rules. If you have many builders, it can cost less than Retool.</li>
            <li><Ext href="https://budibase.com/pricing/">Budibase</Ext> has a free version with unlimited users that you run on your own server. You&apos;ll need someone who can keep a server running and up to date.</li>
          </ul>
          <p>We checked both pages on {CHECKED}. We haven&apos;t tested either product for this guide.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Internal Business Tools",
    href: "/services/internal-business-tools",
    pitch: "For teams that have outgrown a spreadsheet or a per-person subscription. We look at how the work is done first, tell you if Retool would do, and give you a fixed price in writing if it won't.",
  },
  faqs: [
    { q: "Is Retool cheaper than building a custom tool?", a: "For most teams under about 25 people, yes. With two builders and 25 internal users, Retool's Business plan costs $5,700 a year on yearly billing, as checked on 1 January 2027. A $15,000 custom build with care and hosting comes to about $35,700 over five years, against $28,500 for Retool." },
    { q: "Is Retool free?", a: "There's a free plan for up to 5 people, as checked on 1 January 2027. It includes 500 workflow runs and 250 AI credits a month. Everyone on it can edit every app, so it suits trying an idea more than running something sensitive." },
    { q: "Can I export my Retool app and host it myself?", a: "Not as a finished app. Newer Retool apps are React code you can download, but the parts that reach your data run on Retool's servers and would need replacing. Classic apps export in Retool's own format. To run Retool itself on your own servers, you need the Enterprise plan." },
    { q: "Do I need a developer to use Retool?", a: "Not for a simple screen, because you can describe what you want and Retool's AI builds it. You'll want someone technical to connect your database safely, check what the app changes, and fix it when something breaks." },
    { q: "How long does a custom internal tool take to build?", a: "RapidDev publishes 6 to 10 weeks for its internal tools. The time depends on how many systems it connects to, how many kinds of user it has, and how messy your current data is. Ask any firm for a date in writing with the price." },
  ],
  ctaHeading: "Want a second opinion on your numbers?",
  ctaBody: "Bring your user count and your list of tools to a 30-minute call. We'll work out both totals with you, and if Retool is cheaper, we'll say so.",
};

export default function RetoolVsCustomInternalToolsPage() {
  return <GuideArticle data={DATA} />;
}
