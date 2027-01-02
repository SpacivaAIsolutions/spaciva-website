import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import GuideArticle, { type GuideData } from "@/components/GuideArticle";
import { PlainTable } from "@/components/AiDevelopmentPage";

const TITLE = "PWA Development Cost: 14 Firms' Prices | Spaciva AI";
const DESCRIPTION =
  "What 14 firms charge to build a progressive web app or add one to your website, what offline use adds, and when an ordinary website will do.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/progressive-web-app-cost",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/progressive-web-app-cost",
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

const SRC = {
  developerLook: "https://developerlook.com/services/progressive-web-app-development",
  hipster: "https://digital-hipster.com/en/services/pwa/",
  ardingate: "https://ardingate.com/apps/progressive-web-apps/",
  iwebcoder: "https://iwebcoder.com/pwa-development",
  miracuves: "https://miracuves.com/service/pwa-app-development/",
  softileo: "https://softileo.com/progressive-web-apps/",
  raftlabs: "https://www.raftlabs.com/services/progressive-web-app-development",
  idealogic: "https://idealogic.io/progressive-web-app-development",
  aam: "https://aamservices.uk/pwa-development",
  tellurium: "https://tellurium.tech/app-development.html",
  jwDigital: "https://jw-digital.co.uk/areas-we-cover/liverpool/app-development-services/pwa-development",
  omnix: "https://www.omnixstudio.co/services/custom-web-app-pwa-development",
  softomate: "https://www.softomatesolutions.com/blog/progressive-web-app-vs-native-app-uk/",
  empyreal: "https://www.empyrealinfotech.com/blogs/top-pwa-development-companies-london",
  tekrevol: "https://www.tekrevol.com/blogs/progressive-web-app-development-cost/",
  safari26: "https://webkit.org/blog/17333/webkit-features-in-safari-26-0/",
  chromeInstall: "https://web.dev/articles/install-criteria",
  superPwa: "https://wordpress.org/plugins/super-progressive-web-apps/",
  appleFee: "https://developer.apple.com/programs/",
  googleFee: "https://support.google.com/googleplay/android-developer/answer/6112435?hl=en",
};

const DATA: GuideData = {
  slug: "progressive-web-app-cost",
  headline: "What does a progressive web app cost?",
  description: DESCRIPTION,
  intro:
    "A progressive web app (PWA) is a website people can install on their phone and, if it's built for it, use without signal. We read the websites of 14 firms that publish a price for one, and linked them all so you can check. We build PWAs too, so bear that in mind.",
  published: "2027-01-02",
  sections: [
    {
      heading: "How much does a PWA cost?",
      body: (
        <>
          <p>It depends most on what you already have. Turning a working website or web app into a PWA starts at $1,900 to $4,900. Building a new one starts at $8,000 to $30,000, or about £2,000 to £12,000 in the UK.</p>
          <PlainTable
            head={["What you need", "Starting prices", "Firms"]}
            rows={[
              ["Your existing site or web app made installable", "$1,900 to $4,900", "4"],
              ["The same, with forms that work offline", "$3,800 to $7,400", "4"],
              ["A new PWA, dollar prices", "$8,000 to $30,000", "6"],
              ["A new PWA, UK prices", "£1,995 to £12,000", "6"],
            ]}
          />
          <p>These are mostly &quot;from&quot; prices, so treat them as the least you&apos;d pay. We read them all on 2 January 2027. Many firms only quote after seeing your project, so this isn&apos;t a survey of the whole market.</p>
        </>
      ),
    },
    {
      heading: "What does it cost to turn a website into a PWA?",
      body: (
        <>
          <p>This is the cheaper route. Your pages, logins, and data stay as they are, and the firm adds the parts that make it behave like an app.</p>
          <PlainTable
            head={["Firm", "Installable", "With offline forms"]}
            rows={[
              [<Ext key="f" href={SRC.developerLook}>DeveloperLook</Ext>, "From $1,900, 2 to 3 weeks", "From $4,950, 5 to 8 weeks"],
              [<Ext key="f" href={SRC.hipster}>Digital Hipster</Ext>, "From $3,800, 2 to 4 weeks", "Offline use is included"],
              [<Ext key="f" href={SRC.ardingate}>Ardingate</Ext>, "$4,000 to $8,000", "$3,000 to $6,000 more"],
              [<Ext key="f" href={SRC.iwebcoder}>iWebCoder</Ext>, "From $4,900, 3 weeks", "From $7,400, 5 weeks"],
            ]}
          />
          <p>Check how much offline use you get. DeveloperLook&apos;s $4,950 covers up to five screens, for example.</p>
          <p>You&apos;ll also find much higher figures in cost guides. <Ext href={SRC.tekrevol}>TekRevol</Ext> says a conversion starts at $20,000. That may be right for a large online shop. It&apos;s five times what some of the firms above ask for a small one, so get a quote for your own site before you rule it out.</p>
        </>
      ),
    },
    {
      heading: "What does a new PWA cost?",
      body: (
        <>
          <p>Here you&apos;re paying for the whole system: screens, logins, a database, and the app features on top. Six firms give a dollar price:</p>
          <PlainTable
            head={["Firm", "Price", "Time"]}
            rows={[
              [<Ext key="f" href={SRC.miracuves}>Miracuves</Ext>, "$8,000 to $25,000", "2 to 8 weeks"],
              [<Ext key="f" href={SRC.iwebcoder}>iWebCoder</Ext>, "From $9,900", "6 to 10 weeks"],
              [<Ext key="f" href={SRC.softileo}>Softileo</Ext>, "From $10,000", "6 to 10 weeks"],
              [<Ext key="f" href={SRC.developerLook}>DeveloperLook</Ext>, "From $12,100", "10 to 16 weeks"],
              [<Ext key="f" href={SRC.raftlabs}>RaftLabs</Ext>, "From $15,000", "8 to 14 weeks"],
              [<Ext key="f" href={SRC.idealogic}>Idealogic</Ext>, "From $30,000", "8 to 14 weeks"],
            ]}
          />
          <p>And six give a UK price:</p>
          <PlainTable
            head={["Firm", "Price", "Time"]}
            rows={[
              [<Ext key="f" href={SRC.aam}>AAM Services</Ext>, "From £1,995", "4 to 8 weeks"],
              [<Ext key="f" href={SRC.tellurium}>Tellurium</Ext>, "£6,500 fixed", "6 to 8 weeks"],
              [<Ext key="f" href={SRC.jwDigital}>JW Digital</Ext>, "From £10,000", "Not stated"],
              [<Ext key="f" href={SRC.omnix}>Omnix Studio</Ext>, "From £10,000", "8 to 20 weeks"],
              [<Ext key="f" href={SRC.softomate}>Softomate</Ext>, "£10,000 to £30,000 (simple)", "3 to 8 weeks"],
              [<Ext key="f" href={SRC.empyreal}>Empyreal Infotech</Ext>, "£12,000 to £35,000 (standard)", "Not stated"],
            ]}
          />
          <p>The cheapest price is for the smallest job. AAM&apos;s £1,995 covers one page. Its estimator adds £675 for 10 pages, £295 for user accounts, and £395 for each connection to another system. Softomate&apos;s and Empyreal&apos;s figures are their view of the UK market, not a price list. Softomate&apos;s pages say its prices exclude VAT. We found no mention of VAT on the other five, so ask.</p>
        </>
      ),
    },
    {
      heading: "What makes the price go up?",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-3 mb-5">
            <li><strong>Working offline.</strong> Showing a saved page is easy. Letting people fill in forms with no signal, then sending them later, adds about $2,500 to $6,000 at the three firms that price it separately.</li>
            <li><strong>Two people editing the same record.</strong> If both were offline, someone has to decide whose version wins. Agree that rule before the build starts.</li>
            <li><strong>Logins and roles.</strong> A manager, a driver, and a customer each need to see different things.</li>
            <li><strong>Connections.</strong> Your accounts, CRM, or stock system each need linking and testing.</li>
            <li><strong>Notifications.</strong> Ardingate charges $1,000 to $2,000 for these. On iPhone they only work once the person has added the app to their Home Screen.</li>
            <li><strong>A slow or old website.</strong> Some page builders don&apos;t let you add what a PWA needs, so part of the site may have to be rebuilt first.</li>
          </ol>
          <p>If your quote looks high, start with offline use. Ask for a price with only the two or three screens people need when there&apos;s no signal.</p>
        </>
      ),
    },
    {
      heading: "Is a PWA cheaper than an app store app?",
      body: (
        <>
          <p>Usually, yes. Three firms publish a price for both, which is fairer than comparing two different companies:</p>
          <PlainTable
            head={["Firm", "PWA", "App for both stores"]}
            rows={[
              [<Ext key="f" href={SRC.ardingate}>Ardingate</Ext>, "$4,000 to $8,000", "$20,000 to $30,000"],
              [<Ext key="f" href={SRC.tellurium}>Tellurium</Ext>, "£6,500", "£14,500"],
              [<Ext key="f" href={SRC.softomate}>Softomate (simple app)</Ext>, "£10,000 to £30,000", "£15,000 to £40,000"],
            ]}
          />
          <p>Ardingate&apos;s gap is the widest because both of its prices assume you already have a web system. Softomate&apos;s ranges overlap, so a well-planned store app can cost less than a complicated PWA.</p>
          <p>Price shouldn&apos;t settle it alone. If you need Bluetooth on iPhone, tracking while the app is closed, or people searching the App Store, a PWA won&apos;t do the job at any price. Our guide to <Link href="/guides/pwa-vs-native-app">PWAs and native apps</Link> has five questions that help you choose.</p>
        </>
      ),
    },
    {
      heading: "What would the first year cost?",
      body: (
        <>
          <p>Say you have 12 engineers and a web-based job system. They need it on their phones, and they often work in basements with no signal. This is an example, not a quote:</p>
          <PlainTable
            head={["Cost", "PWA", "Store app"]}
            rows={[
              ["Build, on top of your system", "$4,000", "$20,000"],
              ["Working offline", "$3,000", "$3,000"],
              ["Store fees", "$0", "$124"],
              ["A basic care plan, $249 a month", "$2,988", "$2,988"],
              ["First year", "$9,988", "$26,112"],
            ]}
          />
          <p>The first two lines are Ardingate&apos;s lowest prices, and we&apos;ve assumed its offline price is the same for both. Store fees are <Ext href={SRC.appleFee}>$99 a year to Apple</Ext> and <Ext href={SRC.googleFee}>$25 once to Google</Ext>. The care plan is our cheapest. A store app may need a bigger one, because every update goes through the stores.</p>
          <p>We&apos;ve left out hosting, since you&apos;re already paying for it. At the top of Ardingate&apos;s ranges, the PWA would be $16,988 and the store app $39,112.</p>
          <p>If you don&apos;t have a web system yet, budget for a new build instead. That&apos;s where most of the money goes, and you&apos;d need it for a store app too.</p>
        </>
      ),
    },
    {
      heading: "What does a PWA cost to run?",
      body: (
        <>
          <p>About the same as the website underneath it. There&apos;s no charge per user and no store fee, unless you choose to list it on Google Play.</p>
          <p>Someone still has to keep an eye on it, because phone and browser updates can change how web apps behave. Plans at the firms above start at £49 a month at AAM and $190 at iWebCoder. Tellurium&apos;s is £495. Ours start at $249. We compared 19 firms in <Link href="/guides/software-maintenance-cost">what software maintenance costs a year</Link>.</p>
        </>
      ),
    },
    {
      heading: "When will an ordinary website do?",
      body: (
        <>
          <p>More often than you might think. An icon on the home screen no longer needs a PWA. Since iOS 26, <Ext href={SRC.safari26}>any website added to an iPhone&apos;s Home Screen</Ext> opens like an app by default. Chrome also lets people <Ext href={SRC.chromeInstall}>install sites that don&apos;t meet its PWA rules</Ext>.</p>
          <p>So try this first: open your website on a phone, add it to the home screen, and use it for a day. Don&apos;t pay for a PWA if:</p>
          <ul className="list-disc pl-6 space-y-2 mb-5">
            <li>people visit once or twice a year</li>
            <li>they always have signal when they use it</li>
            <li>an email or text would do instead of a notification</li>
            <li>your site is slow on a phone, because that&apos;s the thing to fix first</li>
          </ul>
          <p>If you have a WordPress site and only want simple offline pages, try a free plugin such as <Ext href={SRC.superPwa}>SuperPWA</Ext> before you hire anyone. Test it on a copy of your site.</p>
          <p>A PWA earns its price when the same people use it every week, and when losing signal stops their work.</p>
        </>
      ),
    },
    {
      heading: "What should you ask before you sign?",
      body: (
        <>
          <ol className="list-decimal pl-6 space-y-2 mb-5">
            <li>Which screens will work with no signal, and can I save work on them?</li>
            <li>What happens if two people change the same record offline?</li>
            <li>Which phones will you test on? Ask for at least one older Android and one iPhone.</li>
            <li>Are notifications included, and how will iPhone users be shown how to install it?</li>
            <li>Does the price include the server, logins, and connections, or only the app part?</li>
            <li>Who owns the code, and what does it cost to look after?</li>
          </ol>
          <p>We&apos;re not in the tables because we don&apos;t publish a price for a PWA. We quote a fixed price once we know what has to work offline. If you&apos;re not sure yet, our <Link href="/services/discovery-sprint">discovery sprint</Link> is $1,200 and comes off the price if you build with us. We don&apos;t build app store apps, so for those you&apos;d need another firm.</p>
        </>
      ),
    },
  ],
  service: {
    label: "Web applications",
    href: "/services/web-applications",
    pitch: "What we build, how we scope and price it, and when we'd tell you to buy something instead.",
  },
  faqs: [
    { q: "How much does it cost to convert a website into a PWA?", a: "At the four firms we checked, prices start at $1,900 to $4,900 to make an existing site installable. With forms that work offline, they start at $3,800 to $7,400. We read the prices on 2 January 2027." },
    { q: "How much does a PWA cost in the UK?", a: "The six UK prices we found start at £1,995 for a single page and go up to £12,000 for a standard build. £10,000 is in the middle. Ask whether VAT is included, because most of the pages don't say." },
    { q: "How long does it take to build a PWA?", a: "Converting an existing site usually takes two to five weeks, or up to eight with more offline use. The firms we checked quote anything from two to 20 weeks for a new one, depending on its size." },
    { q: "Can I make a PWA for free?", a: "For a simple WordPress site, a free plugin may be enough. People can also add almost any website to their home screen without one. You pay when you need forms that save offline, logins, or links to your other systems." },
    { q: "Do I have to pay Apple or Google for a PWA?", a: "No, not if people install it from your website. Google charges $25 once if you also want it listed on Google Play. Apple charges $99 a year for a developer account, and its App Store may turn down an app that's only a repackaged website." },
  ],
  ctaHeading: "Not sure if you need a PWA?",
  ctaBody: "Book a 30-minute call and tell us who'll use it and where they lose signal. We'll tell you if a PWA is worth it, or if your website will do.",
};

export default function ProgressiveWebAppCostPage() {
  return <GuideArticle data={DATA} />;
}
