import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "Discovery Sprint Cost: 21 Firms' Prices | Spaciva AI";
const DESCRIPTION =
  "What 21 software firms charge for a discovery sprint, how long each one takes, whether the fee comes off the build, and when you can skip it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/discovery-sprint-cost",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/discovery-sprint-cost",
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
  slug: "discovery-sprint-cost",
  headline: "What does a discovery sprint cost?",
  description: DESCRIPTION,
  intro:
    "A discovery sprint is a short, paid piece of work that settles what to build and what it should cost. We read the websites of 21 software firms that publish a price for one, and linked them all so you can check. We sell discovery too, so bear that in mind.",
  published: "2027-01-01",
  sections: [
    {
      heading: "How much does a discovery sprint cost?",
      body: (
        <>
          <p>Most firms that publish a price start between $1,500 and $5,000, or between £1,500 and £4,950 in the UK. That usually buys one to four weeks of work. For a large company with many systems, expect $15,000 or more.</p>
          <PlainTable
            head={["", "15 firms with dollar prices", "6 UK firms"]}
            rows={[
              ["Lowest starting price", "$499", "£1,500"],
              ["Middle starting price", "$2,500", "£3,000"],
              ["Highest starting price", "$15,000", "£4,950"],
              ["Usual length", "1 to 4 weeks", "1 to 4 weeks"],
              ["Full fee comes off the build", "10 say yes", "3 say yes"],
            ]}
          />
          <p>Ours is a fixed $1,200 for one to two weeks, and it comes off the build if you build with us.</p>
          <p>All prices were read on 1 January 2027. This isn&apos;t a survey of the whole market, because many firms only give a price on a call.</p>
          <p>Firms use different names for the same thing. Discovery sprint, discovery phase, product discovery, scoping, and sprint 0 can all mean this work, so compare what you receive and ignore the label.</p>
        </>
      ),
    },
    {
      heading: "What do firms with dollar prices charge?",
      body: (
        <>
          <PlainTable
            head={["Firm", "Price", "Time", "Fee off the build?"]}
            rows={[
              [<Ext key="f" href="https://devsandlogics.com/discovery">Devs &amp; Logics</Ext>, "$499", "1 to 2 weeks", "Yes"],
              [<Ext key="f" href="https://nivalytics.com/services/discovery-sprint">Nivalytics</Ext>, "$600 to $1,200", "1 to 2 weeks", "Yes"],
              [<Ext key="f" href="https://www.codersarts.com/engagements/paid-discovery-sprint">Codersarts</Ext>, "From $1,500. From $3,500 for several systems", "2 to 3 weeks", "Half, within 60 days"],
              [<Ext key="f" href="https://ironforge.co/blog/software-discovery-phase-cost">Iron Forge</Ext>, "$1,995", "2 to 3 weeks", "Not stated"],
              [<Ext key="f" href="https://techmanion.com/insights/what-a-software-discovery-sprint-should-deliver">Techmanion</Ext>, "$2,000", "2 weeks", "Yes"],
              [<Ext key="f" href="https://thefrontkit.com/services/product-studio">thefrontkit</Ext>, "$2,400", "2 weeks", "Yes, within 30 days"],
              [<Ext key="f" href="https://agencycrate.com/services/custom-development">AgencyCrate</Ext>, "$2,500", "Not stated", "Yes"],
              [<Ext key="f" href="https://webuild.software/how-we-engage">We Build Software</Ext>, "From $2,500", "Not stated", "Yes"],
              [<Ext key="f" href="https://www.theeazyware.com/services/ai-strategy/ai-discovery-sprint/">Eazyware</Ext>, "$3,250, for an AI project", "10 working days", "Yes, within 60 days"],
              [<Ext key="f" href="https://dynaris.ai/process">Dynaris</Ext>, "From $3,500", "1 to 2 weeks", "Yes"],
              [<Ext key="f" href="https://kehem.com/discovery-phase">KEHEM</Ext>, "$3,500 to $8,000 for custom software", "2 to 4 weeks", "Yes, within an agreed time"],
              [<Ext key="f" href="https://somniotech.com/pricing">Somnio Tech</Ext>, "$5,000", "Not stated", "Yes, within 30 days"],
              [<Ext key="f" href="https://www.bolderapps.com/offers/discovery-sprint">Bolder Apps</Ext>, "From $5,000", "2 to 4 weeks", "Not stated"],
              [<Ext key="f" href="https://frenchydigital.com/blog/app-development-consulting-los-angeles-discovery-phase-2026">Frenchy Digital</Ext>, "$9,000 to $22,000", "2 to 4 weeks", "Not stated"],
              [<Ext key="f" href="https://7linternational.com/blog/the-discovery-phase-for-enterprise-software">7L International</Ext>, "$15,000 to $60,000, for big systems", "3 to 8 weeks", "Not stated"],
            ]}
          />
          <p>&quot;Not stated&quot; means the page we read doesn&apos;t say. Ask, because the answer may still be yes.</p>
          <p>Not every firm here is in the US. Two of the fifteen, Devs &amp; Logics and Nivalytics, start below our price.</p>
        </>
      ),
    },
    {
      heading: "What do UK firms charge?",
      body: (
        <>
          <PlainTable
            head={["Firm", "Price", "Time", "Fee off the build?"]}
            rows={[
              [<Ext key="f" href="https://codeleap.co.uk/services/product-discovery/">CodeLeap</Ext>, "From £1,500. From £5,000 with a clickable prototype", "1 to 2 weeks", "Yes, within 60 days, on a build of £5,000 or more"],
              [<Ext key="f" href="https://magora-systems.com/discovery-phase/">Magora</Ext>, "From £3,000", "2 to 4 weeks", "Not stated"],
              [<Ext key="f" href="https://customsoftwaredevelopmentfirm.co.uk/pricing/">Custom Software Development Firm</Ext>, "£3,000 to £8,000. £6,000 to £15,000 for an ERP system", "1 to 2 weeks. 2 to 4 for ERP", "Not stated"],
              [<Ext key="f" href="https://pixelfield.co.uk/custom-software/">Pixelfield</Ext>, "£3,000 to £10,000", "1 to 3 weeks", "Not stated"],
              [<Ext key="f" href="https://foresightmobile.com/services/app-gameplan">Foresight Mobile</Ext>, "£3,500, for an app", "4 weeks", "Yes"],
              [<Ext key="f" href="https://rockingtech.co.uk/products/discovery-sprint">Rocking Tech</Ext>, "£4,950 plus VAT", "3 weeks", "Yes, within 60 days"],
            ]}
          />
          <p>Only Rocking Tech says whether VAT is included. Ask the others before you compare.</p>
          <p>In the UAE, we found one firm with a price in dirhams. <Ext href="https://ficaition.com/discovery-sprint">FicAition</Ext> charges AED 999, but for a 90-minute session and a plan within 48 hours. That&apos;s closer to a paid meeting than a sprint, so we left it out of the totals.</p>
        </>
      ),
    },
    {
      heading: "Why do the prices differ so much?",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-3 mb-5">
            <li><strong>How many systems are involved.</strong> Each one has to be opened and checked. Codersarts more than doubles its starting price for several systems, and Custom Software Development Firm nearly doubles its range for ERP.</li>
            <li><strong>Whether you get a prototype.</strong> A clickable prototype takes CodeLeap&apos;s price from £1,500 to £5,000. Pixelfield charges another £3,000 to £10,000 for one, and Rocking Tech another £1,950. Some firms include it.</li>
            <li><strong>How many hours you&apos;re buying.</strong> Frenchy Digital says its price covers about 40 to 145 hours of senior time. Few firms tell you, so ask.</li>
            <li><strong>Where the team is.</strong> thefrontkit, Eazyware, and our own team work from India, and all three charge less than $3,300.</li>
          </ol>
          <p>A low price can also mean the firm expects to earn its money on the build. That&apos;s fine if you can use the documents elsewhere, and a problem if you can&apos;t.</p>
        </>
      ),
    },
    {
      heading: "How much of the build price should discovery be?",
      body: (
        <>
          <p>You&apos;ll often read that discovery costs 5% to 10% of the build. For small projects, published prices don&apos;t support that. We found nine firms with a clear starting price for both, and discovery was 8% to 30% of the smallest build.</p>
          <PlainTable
            head={["Firm", "Sprint from", "Build from", "Share"]}
            rows={[
              ["Iron Forge", "$1,995", "About $25,000", "8%"],
              ["Nivalytics", "$600", "$6,000", "10%"],
              ["Dynaris", "$3,500", "$25,000", "14%"],
              ["Rocking Tech", "£4,950", "£25,000", "20%"],
              ["Pixelfield", "£3,000", "£15,000", "20%"],
              ["thefrontkit", "$2,400", "$9,900", "24%"],
              ["AgencyCrate", "$2,500", "$10,000", "25%"],
              ["Magora", "£3,000", "£10,000", "30%"],
              ["Custom Software Development Firm", "£3,000", "£10,000", "30%"],
            ]}
          />
          <p>Ours works out at 15%, because our custom software typically starts at $8,000. The share falls as the build grows. 7L International, which works on large systems, puts it at 3% to 7%.</p>
          <p>Remember to budget for <Link href="/guides/software-maintenance-cost">yearly maintenance</Link> as well. If your project is small, a separate discovery can be a big part of the bill. That&apos;s a good reason to check whether you need one at all.</p>
        </>
      ),
    },
    {
      heading: "Does the discovery fee come off the build?",
      body: (
        <>
          <p>Usually, if you build with the same firm. Of the 21 firms, 13 take the full fee off, one takes half off, and seven don&apos;t say on the page we read. Six set a deadline of 30 or 60 days, which is short if your board or investors have to approve the build.</p>
          <p>Don&apos;t let it decide who builds. Say you pay $2,500 for discovery, then send the documents to two firms:</p>
          <PlainTable
            head={["", "Same firm", "Another firm"]}
            rows={[
              ["Discovery, already paid", "$2,500", "$2,500"],
              ["Quote for the build", "$30,000", "$26,000"],
              ["Fee taken off", "-$2,500", "$0"],
              ["What you pay in total", "$30,000", "$28,500"],
            ]}
          />
          <p>In this made-up example, the other firm is $1,500 cheaper even though you lose the credit. Of course, price isn&apos;t the only thing to compare. The first firm already knows your project.</p>
        </>
      ),
    },
    {
      heading: "What should you get for the money?",
      body: (
        <>
          <p>At the least, you should get a written scope, a check of the systems involved, a list of risks, and a price for the build. You should also get an honest view on whether to build it.</p>
          <p>Frenchy Digital suggests a good test: another firm should be able to quote from your documents within a week. If it can&apos;t, you paid for a sales proposal.</p>
          <p>Our guide to <Link href="/guides/scope-automation-project">scoping a project</Link> lists what to ask for, shows how to do part of the work yourself, and explains why ownership needs to be in writing.</p>
        </>
      ),
    },
    {
      heading: "When can you skip it?",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>The job is small and clear.</strong> One process and one or two common systems should be enough for a fixed quote.</li>
            <li><strong>You already have a detailed specification.</strong> Ask firms to price that, and to list what&apos;s missing.</li>
            <li><strong>A ready-made tool might do it.</strong> Try one for a month first. It will probably cost less.</li>
            <li><strong>You can&apos;t pay for a build this year.</strong> Prices and systems change, so the documents will go out of date.</li>
          </ul>
          <p>It&apos;s worth paying when several systems have to connect, nobody knows what state the data is in, or the quotes you have are far apart.</p>
          <p>Be careful with one sales argument. You may hear that a mistake costs $1 to fix during planning and $100 after launch. <Ext href="https://arxiv.org/abs/1609.04886">A study of 171 software projects</Ext> looked for that effect and found no evidence of it. Pay for discovery because you need answers to real questions, not because of that number.</p>
        </>
      ),
    },
    {
      heading: "What should you ask before you pay?",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Is the fee fixed, and does it include tax?</li>
            <li>How many hours of work does it cover, and who does them?</li>
            <li>Will you log in to our systems, or only ask us about them?</li>
            <li>Which documents will we get, and can we see an example?</li>
            <li>Can we give them to another firm?</li>
            <li>Does the fee come off the build, and by when do we have to decide?</li>
            <li>What happens if the answer is &quot;don&apos;t build this&quot;?</li>
          </ol>
          <p>Here are our own answers to the main ones. Our <Link href="/services/discovery-sprint">discovery sprint</Link> is a fixed $1,200 and takes one to two weeks. We connect to your systems and check them. You own the specification and can take it to any firm. If you build with us, the fee comes off. We&apos;re a small team in Ahmedabad, India, so if you need someone in the room, hire locally.</p>
        </>
      ),
    },
  ],
  service: {
    label: "A discovery sprint",
    href: "/services/discovery-sprint",
    pitch: "What the sprint covers, what it costs, what you receive, and what it doesn't include.",
  },
  faqs: [
    { q: "How much does a discovery sprint or sprint 0 cost with a software agency?", a: "Most firms that publish a price start between $1,500 and $5,000, or between £1,500 and £4,950 in the UK. We checked 21 firms on 1 January 2027. You should come away with a written scope, a check of your systems, a list of risks, and a price for the build." },
    { q: "How much does product discovery cost for enterprise software?", a: "7L International publishes $15,000 to $60,000 for three to eight weeks. In the UK, Custom Software Development Firm charges £6,000 to £15,000 for an ERP system. The price rises with the number of systems and departments involved." },
    { q: "How long does a discovery sprint take?", a: "Usually one to four weeks. Most of the smaller fixed-price ones take one to three. Large company projects can take up to eight weeks." },
    { q: "Is the discovery fee refundable?", a: "Don't count on it. What firms usually offer is a credit, where the fee comes off the build if you go ahead with them, sometimes only within 30 or 60 days. If you don't build, you keep the documents instead." },
    { q: "Which companies offer paid discovery for startups?", a: "Several firms in our list aim it at founders, including Devs & Logics at $499, thefrontkit at $2,400, and Somnio Tech at $5,000. Our own sprint is $1,200. Check that you can take the documents to another firm before you choose." },
    { q: "Why pay for discovery when other firms scope for free?", a: "A free call is enough for a small, clear job. It can't show what's in your data or whether your systems will connect, so any price based on it is partly a guess. Pay when the price depends on things nobody has checked." },
  ],
  ctaHeading: "Not sure you need a discovery sprint?",
  ctaBody: "Book a free 30-minute call and tell us what you want built. If it's clear enough to quote, we'll quote it. If it isn't, we'll tell you what we'd need to find out first.",
};

export default function DiscoverySprintCostPage() {
  return <GuideArticle data={DATA} />;
}
