import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";

const TITLE = "How to Choose an AI Development Company | Spaciva AI";
const DESCRIPTION =
  "Nine questions to ask any AI development company before you sign, what a good answer sounds like, and how to compare quotes. You can use them on us too.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/choosing-ai-development-company",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/choosing-ai-development-company",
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
  slug: "choosing-ai-development-company",
  headline: "How to choose an AI development company: nine questions to ask",
  description: DESCRIPTION,
  intro:
    "Almost any company can show you an AI demo that works. The hard part is what happens with your messy data, six months later. These questions help you find out before you sign. We sell this work, so ask us the same ones.",
  published: "2026-12-29",
  updated: "2026-12-31",
  sections: [
    {
      heading: "Before you contact anyone",
      body: (
        <>
          <p>Write one page with four things on it. It will do more for your quotes than any list of features. Our guide to <Link href="/guides/scope-automation-project">mapping a process before you ask for a quote</Link> works through an example. If you can&apos;t fill the page in yourself, see <Link href="/guides/discovery-sprint-cost">what a paid discovery sprint costs</Link>. Not sure you need a company at all? Compare <Link href="/guides/ai-automation-agency-vs-freelancer-vs-in-house">an agency, a freelancer, and an in-house hire</Link> first.</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>The job, as it&apos;s done today, step by step.</li>
            <li>How often it happens and how long it takes.</li>
            <li>What a mistake costs, and who catches it now.</li>
            <li>Ten real examples, including two or three awkward ones.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "Questions about whether it will work",
      body: (
        <>
          <p><strong>1. Do we need AI for this?</strong> A good company sometimes says no, or says only one step needs it. Be careful if the answer is yes before they&apos;ve asked how the work is done. <Link href="/guides/automation-vs-ai-agent">This test</Link> helps you check for yourself.</p>
          <p><strong>2. How will you measure if it&apos;s good enough?</strong> Look for a test made from your own cases, with a score agreed before launch. &quot;You&apos;ll see in the demo&quot; isn&apos;t a measurement.</p>
          <p><strong>3. What happens when it&apos;s wrong?</strong> Every AI system makes mistakes. You want to hear which actions need a person&apos;s approval, how unsure cases are passed on, and how you&apos;d undo something.</p>
        </>
      ),
    },
    {
      heading: "Questions about your data",
      body: (
        <>
          <p><strong>4. Where does our data go, and who can see it?</strong> Ask for a list: hosting, the AI model provider, any other tools, and the people with access, including their countries. If you&apos;re in the UK or the UAE, access from abroad can bring legal steps. We cover both on our <Link href="/services/ai-development-uk">UK</Link> and <Link href="/services/ai-development-uae">UAE</Link> pages.</p>
          <p><strong>5. Is it used to train anyone&apos;s model?</strong> The answer should be no, and it should be in the contract, not only in an email. We list <Link href="/services/generative-ai-custom-llms#private-data">four ways to keep confidential data private</Link>, from the simplest to hosting your own model.</p>
        </>
      ),
    },
    {
      heading: "Questions about money and ownership",
      body: (
        <>
          <p><strong>6. What&apos;s in the price, and what isn&apos;t?</strong> Ask about model usage, hosting, fixes after launch, and changes to the scope. Two quotes that look far apart often include different things. To see how widely prices vary, look at <Link href="/guides/uk-public-sector-ai-costs">what UK public bodies agreed to pay</Link> in 140 contracts.</p>
          <p><strong>7. What do we own at the end?</strong> You want the code, the prompts, the test cases, and the documentation, running in accounts you control. Ask when ownership passes to you.</p>
        </>
      ),
    },
    {
      heading: "Questions about the people",
      body: (
        <>
          <p><strong>8. Who will do the work?</strong> Ask to meet them before you sign. Also ask what hours they work, and how you&apos;ll hear about problems.</p>
          <p><strong>9. Can we see something similar, and what went wrong on it?</strong> Someone who has run a system for real can tell you what broke and how they fixed it. If everything went perfectly, ask again.</p>
        </>
      ),
    },
    {
      heading: "If the company is in another country",
      body: (
        <>
          <p>Tax, data, and ownership rules can change what an overseas quote really costs you, and they depend on where you are. Read the guide for your country before you compare prices:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li><strong>United Kingdom:</strong> <Link href="/guides/hire-ai-developers-in-india-from-uk">hiring AI developers in India from the UK</Link>.</li>
            <li><strong>United States:</strong> <Link href="/guides/section-174-offshore-software-development">how Section 174 treats software built abroad</Link>, and <Link href="/services/ai-development-us">what working with us is like from the US</Link>.</li>
            <li><strong>United Arab Emirates:</strong> <Link href="/guides/hire-ai-company-in-india-from-uae">hiring an AI company in India from the UAE</Link>.</li>
          </ul>
        </>
      ),
    },
    {
      heading: "How to compare the quotes",
      body: (
        <>
          <p>Work out the cost of the first year for each one: the build, model usage, hosting, and support. Then compare that with what the job costs you now. If the build doesn&apos;t clearly win, a smaller first step is safer than a cheaper supplier.</p>
          <p>Read reviews on sites such as Clutch for how a company behaves when a project slips. Look at who wrote them and when, not only at the score. Lists of &quot;top AI companies&quot; are weaker evidence, because many are written by a company on the list.</p>
          <p>If two are close, pay both for a small, separate piece of work, such as a specification or a test on 50 of your examples. You&apos;ll learn more than from another meeting.</p>
        </>
      ),
    },
    {
      heading: "Our own answers",
      body: (
        <>
          <p>We&apos;re a small team in India without a UK, US, or UAE office. We work to a fixed price, you own the code on final payment, model providers are used with training switched off, and the first month of monitoring is included. We&apos;re the wrong choice if you need people on site or a very large team.</p>
        </>
      ),
    },
  ],
  service: {
    label: "AI Development",
    href: "/services/ai-development",
    pitch: "What we build, what it costs, how a project runs, and when we're not the right company.",
  },
  faqs: [
    { q: "What should I look for in an AI development company?", a: "Look for a test built from your own cases, clear answers about where your data goes, full ownership of the code, and a price that says what isn't included. A company that sometimes tells you not to use AI is a good sign." },
    { q: "Should I hire a freelancer, an agency, or an in-house developer?", a: "A freelancer can suit one small, well-defined tool. An agency or small team suits work that needs several skills and someone to fix it later. Hire in-house when AI is part of the product you sell and will need daily work." },
    { q: "Is it risky to hire an AI company in another country?", a: "It adds things to check: overlapping hours, which country's law the contract follows, and whether anyone abroad can see personal data. Those can be handled if you settle them before work starts. If you need people on site, choose a local company." },
  ],
  ctaHeading: "Ask us the nine questions",
  ctaBody: "Book a 30-minute call and bring your one-page description. If we're not the right fit, we'll say so.",
};

export default function ChoosingAiCompanyPage() {
  return <GuideArticle data={DATA} />;
}
