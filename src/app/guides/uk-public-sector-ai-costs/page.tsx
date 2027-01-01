import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";
import contracts from "./contracts.json";

const TITLE = "UK Public Sector AI Costs: 140 Contracts | Spaciva AI";
const DESCRIPTION =
  "What UK councils, NHS trusts, and police forces agreed to pay for chatbots and AI note-taking tools, from 140 published contracts. Every one is linked.";
const CSV = "/data/uk-public-sector-ai-contracts.csv";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/uk-public-sector-ai-costs",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/uk-public-sector-ai-costs",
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

// Every figure in the tables is worked out from contracts.json, which holds one row per notice.
type Contract = (typeof contracts)[number];

const CHATBOTS = contracts.filter((c) => c.type === "chat");
const NOTES = contracts.filter((c) => c.type === "note");

const pounds = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

const middle = (values: number[]) => {
  const v = [...values].sort((a, b) => a - b);
  const half = v.length / 2;
  return v.length % 2 ? v[Math.floor(half)] : (v[half - 1] + v[half]) / 2;
};

const BANDS: { label: string; fits: (months: number | null) => boolean }[] = [
  { label: "7 months or less", fits: (m) => m !== null && m <= 7 },
  { label: "8 to 15 months", fits: (m) => m !== null && m >= 8 && m <= 15 },
  { label: "16 to 30 months", fits: (m) => m !== null && m >= 16 && m <= 30 },
  { label: "More than 30 months", fits: (m) => m !== null && m > 30 },
  { label: "Length not given", fits: (m) => m === null },
];

// Maximums that cover several years or several organisations would distort a price by length.
const bandRows = (rows: Contract[]) =>
  BANDS.map(({ label, fits }) => {
    const values = rows.filter((c) => !c.max && fits(c.months)).map((c) => c.value);
    return [label, values.length, pounds(middle(values)), `${pounds(Math.min(...values))} to ${pounds(Math.max(...values))}`];
  });

const length = (c: Contract) => (c.months === null ? "Not given" : c.months === 1 ? "1 month" : `${c.months} months`);

const ContractList = ({ summary, rows }: { summary: string; rows: Contract[] }) => (
  <details className="mb-6 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white">
    <summary className="cursor-pointer px-6 py-5 font-bold text-slate-900">{summary}</summary>
    <div className="[&>div]:mb-0 [&>div]:rounded-none [&>div]:border-x-0 [&>div]:border-b-0">
      <PlainTable
        head={["Buyer", "What for", "Value", "Length", "Supplier"]}
        rows={rows.map((c) => [
          <Ext key="b" href={c.url}>{c.buyer}</Ext>,
          c.note ? `${c.what}. ${c.note}` : c.what,
          pounds(c.value),
          length(c),
          c.supplier,
        ])}
      />
    </div>
  </details>
);

const pick = (idStart: string) => {
  const found = contracts.find((c) => c.id.startsWith(idStart));
  if (!found) throw new Error(`No contract ${idStart}`);
  return found;
};

const exampleRow = (idStart: string, what: string) => {
  const c = pick(idStart);
  return [<Ext key="b" href={c.url}>{c.buyer}</Ext>, what, pounds(c.value), length(c)];
};

const step = (idStart: string) => {
  const c = pick(idStart);
  return <><Ext href={c.url}>{pounds(c.value)}</Ext>{c.months === null ? ", length not given" : `, ${c.months} months`}</>;
};

const DATA: GuideData = {
  slug: "uk-public-sector-ai-costs",
  headline: "What do UK public bodies pay for AI and chatbots?",
  description: DESCRIPTION,
  intro:
    "UK public bodies have to publish contracts above a certain value. We searched three years of them and found 140 for chatbots, phone assistants, and AI note-taking tools. Each one is linked, so you can check it. We build this kind of software ourselves, so bear that in mind.",
  published: "2027-01-01",
  sections: [
    {
      heading: "How much do public bodies pay for AI?",
      body: (
        <>
          <p>Half of the chatbot contracts were worth about £81,000 or less, usually for one to three years. Half of the contracts for AI note-taking tools were worth about £86,000 or less, usually for one year. Short trials of note-taking tools mostly cost £30,000.</p>
          <PlainTable
            head={["Type of contract", "Contracts", "Middle value", "Lowest to highest"]}
            rows={[
              ["Chatbots and phone assistants", CHATBOTS.length, pounds(middle(CHATBOTS.map((c) => c.value))), `${pounds(Math.min(...CHATBOTS.map((c) => c.value)))} to ${pounds(Math.max(...CHATBOTS.map((c) => c.value)))}`],
              ["AI note-taking tools", NOTES.length, pounds(middle(NOTES.map((c) => c.value))), `${pounds(Math.min(...NOTES.map((c) => c.value)))} to ${pounds(Math.max(...NOTES.map((c) => c.value)))}`],
            ]}
          />
          <p>The middle value is the median: half the contracts are below it and half above. We use it because a few very large contracts would pull an average up. These are the values agreed in the contract, and the amount actually spent can be different.</p>
          <p><a href={CSV} download>Download all 140 contracts as a spreadsheet (CSV)</a>. You can reuse it, as long as you credit the source described at the end.</p>
        </>
      ),
    },
    {
      heading: "What does a public sector chatbot cost?",
      body: (
        <>
          <p>It depends heavily on the job. Every parking or housing chatbot we found cost less than £80,000. Assistants that cover a whole council can cost several hundred thousand.</p>
          <PlainTable
            head={["Buyer", "What it does", "Value", "Length"]}
            rows={[
              exampleRow("085430-2025", "WhatsApp chatbot about food waste, as a pilot"),
              exampleRow("009478-2026", "Answers housing questions"),
              exampleRow("111237-2026", "Putting a chatbot live, then looking after it"),
              exampleRow("081114-2026", "Handles parking appeals"),
              exampleRow("d5dbb135", "Handles enquiries to the 101 number"),
              exampleRow("108524-2026", "Answers the council's main phone line, as a pilot"),
              exampleRow("84861886", "WhatsApp assistant for unpaid carers"),
              exampleRow("27024fa8", "An AI agent called Ask Bobbi"),
              exampleRow("b148b160", "Phone assistant for the council"),
            ]}
          />
          <p>Longer contracts aren&apos;t simply a multiple of shorter ones, because the scope changes too:</p>
          <PlainTable head={["Contract length", "Contracts", "Middle value", "Lowest to highest"]} rows={bandRows(CHATBOTS)} />
          <p>Spread over their full length, the 30 chatbot contracts of eight months or more come to a middle value of about £49,000 a year. The £9 million contract is a national voice service for government departments, so it isn&apos;t a useful guide for anyone else.</p>
          <ContractList summary={`See all ${CHATBOTS.length} chatbot contracts`} rows={CHATBOTS} />
        </>
      ),
    },
    {
      heading: "What do AI note-taking tools cost?",
      body: (
        <>
          <p>These tools listen to a meeting or appointment and draft the notes. Social workers and hospital staff are the main users. We found {NOTES.length} contracts for them.</p>
          <PlainTable head={["Contract length", "Contracts", "Middle value", "Lowest to highest"]} rows={bandRows(NOTES)} />
          <p>This table leaves out four contracts whose value is a maximum for several years or several organisations. They&apos;re marked in the full list.</p>
          <p>One supplier dominates. Beam Up, which makes Magic Notes, won 83 of the {NOTES.length}. So these figures mostly show one company&apos;s prices, and they may not tell you what its competitors charge.</p>
          <ContractList summary={`See all ${NOTES.length} note-taking contracts`} rows={NOTES} />
        </>
      ),
    },
    {
      heading: "What happens to the price after a trial?",
      body: (
        <>
          <p>The total goes up, but the price per month often comes down. Seven councils published a note-taking trial of seven months or less and then a later contract:</p>
          <PlainTable
            head={["Council", "Trial", "Next contract", "After that"]}
            rows={[
              ["Devon", step("1c6bf194"), step("4e106408"), "None yet"],
              ["Halton", step("043657-2026"), step("090939-2026"), "None yet"],
              ["Isle of Wight", step("48b34ebb"), step("38dd93e7"), step("62d8d110")],
              ["Luton", step("d73ab076"), step("ab68ca58"), step("114853-2026")],
              ["North Northamptonshire", step("5ca79623"), step("053743-2025"), step("109970-2026")],
              ["Rotherham", step("9088b86a"), step("76a0daca"), "None yet"],
              ["Sunderland", step("b75ad07c"), <>{step("4ce572ca")}, from a different supplier</>, "None yet"],
            ]}
          />
          <p>All seven follow-up contracts were worth more than the trial. In the six where the length is given, each one cost less per month than the trial did. In the three places with a third contract, the monthly price then went up. Later contracts can cover more staff or extra features, so you can&apos;t compare them exactly.</p>
          <p>Trials with no published contract after them aren&apos;t shown, and we can&apos;t tell why.</p>
          <p>Whatever you&apos;re buying, ask for the full price before the trial starts. You&apos;ll have less room to negotiate once your team depends on the tool.</p>
        </>
      ),
    },
    {
      heading: "What does this mean for a small business?",
      body: (
        <>
          <p>Don&apos;t use these figures as your budget. A council may serve hundreds of thousands of people, and it has to meet strict rules on security, accessibility, and records. You probably need something much smaller.</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>For a chatbot or agent that does one job,</strong> UK firms that publish prices mostly start between £3,500 and £6,500. See <Link href="/guides/ai-agent-cost">what nine firms charge for an AI agent</Link>.</li>
            <li><strong>For a simple automation,</strong> UK firms start between £500 and £4,000. See <Link href="/guides/ai-automation-cost">what 14 firms charge</Link>.</li>
            <li><strong>For meeting notes,</strong> try the feature in the meeting software you already pay for before you buy anything else.</li>
          </ul>
          <p>Two habits are worth copying from the public sector. Buy a short trial first, with an end date. And get the running cost in writing along with the build cost, because most of these contracts are for a service you keep paying for.</p>
        </>
      ),
    },
    {
      heading: "How did we find these contracts?",
      body: (
        <>
          <p>We searched the two official websites where UK public bodies publish contracts, <Ext href="https://www.contractsfinder.service.gov.uk/Search">Contracts Finder</Ext> and <Ext href="https://www.find-tender.service.gov.uk/Search">Find a Tender</Ext>. We looked for award notices published from 1 January 2024 to 1 January 2027, and read them on 1 January 2027. An AI assistant helped us search, sort, and check the notices. Open the notice itself before you rely on any single figure.</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Search words:</strong> chatbot, virtual assistant, virtual agent, voice assistant, digital assistant, conversational AI, web chat, AI agent, AI assistant, AI transcription, ambient voice, note taking, and the names of common products.</li>
            <li><strong>Left out:</strong> contracts where the chatbot was a small part of something bigger, such as a whole contact centre. We also left out consultancy, training, research, medical imaging, dictation, and notices with no value or an unclear purpose.</li>
            <li><strong>Counted once:</strong> when two notices described the same contract, we kept one.</li>
            <li><strong>VAT:</strong> Find a Tender values exclude VAT. Where a notice gave only the price with VAT, we took 20% VAT off. Contracts Finder notices don&apos;t always say, so some of those may include it.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "What can't these figures tell you?",
      body: (
        <>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>Small contracts are missing.</strong> Central government has to publish contracts from £12,000 including VAT, and councils and NHS trusts from £30,000, under <Ext href="https://www.gov.uk/government/publications/ppn-019-requirements-to-publish-on-contracts-finder/update-to-legal-requirements-to-publish-procurement-information-on-contracts-finder">the government&apos;s publishing rules</Ext>. Cheaper purchases may never appear, so the true middle values are probably lower.</li>
            <li><strong>Scotland, Wales, and Northern Ireland are thin.</strong> Many of their contracts are published on their own websites, which we didn&apos;t search.</li>
            <li><strong>We&apos;ll have missed some.</strong> A notice that never uses our search words won&apos;t be here.</li>
            <li><strong>A price isn&apos;t a result.</strong> Nothing here shows whether a tool worked well.</li>
          </ul>
          <p>Found a mistake, or a contract we missed? <Link href="/contact">Tell us</Link> and we&apos;ll correct it. We plan to update the list every three months.</p>
          <p>Contains public sector information licensed under the <Ext href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</Ext>. If you use our list, please credit Spaciva AI and link to this page.</p>
        </>
      ),
    },
  ],
  service: {
    label: "AI chatbot development",
    href: "/services/rag-chatbot-development",
    pitch: "Chatbots that answer from your own documents, how we test them, and when you don't need one.",
  },
  faqs: [
    { q: "How much does a council chatbot cost?", a: "In the 37 contracts we found from UK public bodies, half were worth about £81,000 or less. Every parking or housing chatbot cost less than £80,000. The most expensive council contract was £920,000, for a phone assistant." },
    { q: "How much does an AI note-taking tool cost a council or NHS trust?", a: "For contracts of about a year, the middle value was £75,000. Trials of seven months or less mostly cost £30,000. One supplier, Beam Up, won 83 of the 103 contracts, so the figures mostly reflect its prices." },
    { q: "Where are UK public sector AI contracts published?", a: "On Contracts Finder and Find a Tender. Both are free to search without an account. Purchases that began on or after 24 February 2025 follow newer rules, and their notices go on Find a Tender. Scotland, Wales, and Northern Ireland also have their own websites." },
    { q: "Do these prices include VAT?", a: "Find a Tender values in our list exclude VAT. Contracts Finder notices don't always say, so some of those may include it." },
    { q: "Would a small business pay this much for a chatbot?", a: "Usually not. UK firms that publish prices mostly start between £3,500 and £6,500 for an AI agent that does one job. Public bodies usually have more people to serve and stricter rules to meet." },
  ],
  ctaHeading: "Want a price for something smaller?",
  ctaBody: "Book a 30-minute call and tell us the job you have in mind. We'll say whether to buy a ready-made tool or build one, and give you a fixed price in writing if it's worth building.",
};

export default function UkPublicSectorAiCostsPage() {
  return <GuideArticle data={DATA} />;
}
