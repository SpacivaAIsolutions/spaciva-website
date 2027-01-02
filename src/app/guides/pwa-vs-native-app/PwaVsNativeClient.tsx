"use client";

import { useState, type ReactNode } from "react";
import Link from "@/components/SiteLink";
import { motion } from "framer-motion";
import {
  WifiOff, GitMerge, Sun, Gauge, Smartphone, BellRing, Code2,
} from "lucide-react";
import Footer from "@/components/Footer";
import AnimatedCtaButton from "@/components/AnimatedCtaButton";
import { PlainTable } from "@/components/AiDevelopmentPage";

function cn(...c: (string | undefined | false)[]) {
  return c.filter(Boolean).join(" ");
}

function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">{children}</a>;
}

// Platform claims were checked against these pages on 30 December 2026. Browser support,
// the middle options, private app rules, and company results were checked on 1 January 2027.
const SRC = {
  webPush: "https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/",
  safari26: "https://webkit.org/blog/17333/webkit-features-in-safari-26-0/",
  itp: "https://webkit.org/tracking-prevention/",
  addToHome: "https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios",
  euReversal: "https://www.macrumors.com/2024/03/01/apple-walks-back-decision-to-disable-eu-web-apps/",
  appReview: "https://developer.apple.com/distribute/app-review/",
  guidelines: "https://developer.apple.com/app-store/review/guidelines/",
  appleFee: "https://developer.apple.com/programs/",
  googleFee: "https://support.google.com/googleplay/android-developer/answer/6112435?hl=en",
  bluetooth: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API#browser_compatibility",
  nfc: "https://developer.mozilla.org/en-US/docs/Web/API/Web_NFC_API#browser_compatibility",
  push: "https://developer.mozilla.org/en-US/docs/Web/API/PushManager#browser_compatibility",
  sync: "https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API#browser_compatibility",
  offline: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation",
  geolocation: "https://www.w3.org/TR/geolocation/",
  install: "https://web.dev/learn/pwa/installation",
  bubblewrap: "https://developer.chrome.com/docs/android/trusted-web-activity/quick-start",
  reactNative: "https://reactnative.dev/",
  flutter: "https://flutter.dev/multi-platform",
  capacitor: "https://capacitorjs.com/docs/web/progressive-web-apps",
  appleCustom: "https://support.apple.com/guide/deployment/distribute-custom-apps-dep0113f6e18/web",
  googlePrivate: "https://support.google.com/googleplay/work/answer/6145139?hl=en",
  rakuten: "https://web.dev/case-studies/rakuten-24",
  twitter: "https://web.dev/case-studies/twitter",
};

type Bucket = "native" | "pwa";

const QUESTIONS: { id: string; text: string; detail: string; bucket: Bucket }[] = [
  { id: "store", text: "Do you need it in the App Store or Play Store for discovery?", detail: "If customers will search a store to find you, that's the whole point of being there.", bucket: "native" },
  { id: "hardware", text: "Do you need hardware a browser can't reach?", detail: "Bluetooth devices or NFC tags on an iPhone, location tracking while the app is closed, advanced camera control.", bucket: "native" },
  { id: "consumer", text: "Is it a consumer product where install rate is the business model?", detail: "Games, social apps, anything where the store listing is the funnel.", bucket: "native" },
  { id: "crossplatform", text: "Will people use it on both phones and desktops?", detail: "Field staff who also work at a laptop, clients who check on either.", bucket: "pwa" },
  { id: "known", text: "Is the audience known, your staff, your clients, your vendors, rather than the public?", detail: "You can send them a link. You don't need a store.", bucket: "pwa" },
];

const FALLBACK_WHY = [
  { title: "Do you need it in the App Store or Play Store for discovery?", why: "Native" },
  { title: "Do you need hardware a browser can't reach?", why: "Native" },
  { title: "Is it a consumer product where install rate is the business model?", why: "Native" },
  { title: "Will people use it on both phones and desktops?", why: "PWA" },
  { title: "Is the audience known rather than the public?", why: "PWA" },
];

const PWA_ISNT: { title: string; desc: ReactNode }[] = [
  { title: "It isn't in an app store unless you package it", desc: <>A PWA lives at a web address, so by default there&apos;s no listing, no store search, and no store reviews. You can package one for Google Play with <Source href={SRC.bubblewrap}>Google&apos;s Bubblewrap tool</Source>. Apple is stricter: its <Source href={SRC.guidelines}>review guidelines</Source> say an app should offer more than a repackaged website. For internal tools, client portals, and field apps none of this matters, because you send a link. For a consumer product, the store can be how most people find you.</> },
  { title: "Some hardware is out of reach, mostly on iPhone", desc: <>Safari doesn&apos;t support <Source href={SRC.bluetooth}>Web Bluetooth</Source> or <Source href={SRC.nfc}>Web NFC</Source>. Chrome on Android supports both. On either phone, the <Source href={SRC.geolocation}>web location standard</Source> only sends position updates while the page is visible, so a PWA can&apos;t track a driver with the phone locked. The camera works, including for scanning barcodes. If your work depends on a particular device, say so on the first call.</> },
  { title: "iPhone still does less than Android", desc: <>iPhones have supported <Source href={SRC.webPush}>notifications for web apps</Source> since iOS 16.4, but only after the person adds the app to their Home Screen and agrees. Safari also has no <Source href={SRC.sync}>background sync</Source>, so work saved offline is sent when someone next opens the app, not while it&apos;s closed. And if people use the app in a Safari tab without installing it, Safari <Source href={SRC.itp}>deletes the data it stored</Source> after seven days in which they don&apos;t use it. Installed web apps are exempt.</> },
  { title: "Installation needs a nudge", desc: <>On Android, the browser can <Source href={SRC.install}>show an install prompt</Source>. On iPhone, people have to <Source href={SRC.addToHome}>add it themselves from the Share menu</Source>. Since iOS 26, <Source href={SRC.safari26}>any site added this way opens as a web app by default</Source>, which helps, but they still have to find the button. For a known audience, one instruction in a welcome email usually covers it. For the general public it&apos;s real friction.</> },
];

const PWA_RIGHT = [
  { title: "Field and mobile teams", typicalBuyer: "an operations manager who has been quoted for a native app and can't justify it.", desc: "Technicians, installers, inspectors, drivers, and site staff filling in paper forms or phoning things back to the office. Jobs, checklists, photos, signatures, and offline capture that syncs when there's signal again. There's no store approval, so a fix can go out as soon as it's ready." },
  { title: "Internal tools people use on a phone", typicalBuyer: "a team already building an internal tool who assumed mobile meant a second project.", desc: "Approvals, stock lookups, time entry, quick record updates. Your team already has laptop access; they just need the phone version to be easy to use. A separate native app is usually more than this needs.", link: { href: "/services/internal-business-tools", label: "internal tool" } },
  { title: "Client and vendor portals on mobile", typicalBuyer: "a business whose clients won't download an app just to deal with one supplier.", desc: "Your clients aren't going to install an app to check an invoice. They'll open a link. A portal that works well on a phone is easier to say yes to than another download.", link: { href: "/services/client-portals", label: "portal" } },
  { title: "Anything that also needs to work on desktop", typicalBuyer: "a business where the same person uses the system at a desk and in the van.", desc: "One build works everywhere. If people use both phones and laptops, native apps plus a web version means maintaining several things that do the same job." },
];

const HOW_WE_BUILD = [
  { title: "Decide what works offline first", icon: WifiOff, desc: "For each screen, agree what can be read, what can be saved to send later, and what won't work without signal. Adding this afterwards can mean rebuilding much of the app." },
  { title: "Agree what happens when two edits clash", icon: GitMerge, desc: "Two people edit the same record offline, and one reconnects first. Decide in advance which version is kept and who gets told, so nobody's work disappears unnoticed." },
  { title: "Design for one hand, outdoors", icon: Sun, desc: "Field apps get used standing up, in gloves, and in bright sun. Ask for large buttons, strong contrast, and very little typing." },
  { title: "Test on old phones and weak signal", icon: Gauge, desc: "Set the speed target using the oldest phone and the worst connection your team has, then test on them." },
  { title: "Make installation obvious", icon: Smartphone, desc: "Give people separate steps for iPhone and Android, inside the app and in the welcome email." },
  { title: "Plan for missed notifications", icon: BellRing, desc: "iPhone users who haven't installed the app won't get any. Send anything important by email or text as well." },
];

const COMPARISON: { label: string; pwa: ReactNode; native: ReactNode; nativeWins: boolean }[] = [
  { label: "Cost to build", pwa: "Lower. One build covers iPhone, Android, and desktop", native: <>Higher. Separate iPhone and Android builds, or one shared build with <Source href={SRC.reactNative}>React Native</Source> or <Source href={SRC.flutter}>Flutter</Source></>, nativeWins: false },
  { label: "Store fees", pwa: "None, unless you list it in a store", native: <>Apple <Source href={SRC.appleFee}>$99 a year</Source>, Google <Source href={SRC.googleFee}>$25 once</Source></>, nativeWins: false },
  { label: "Updates", pwa: "You publish, and people get it the next time they open or reload the app", native: <>Store review first. Apple says it reviews <Source href={SRC.appReview}>at least 50% within 24 hours and 90% within 48</Source></>, nativeWins: false },
  { label: "Works offline", pwa: <>Yes, <Source href={SRC.offline}>if it&apos;s built for it</Source></>, native: "Yes, if it's built for it. Can also sync while closed", nativeWins: true },
  { label: "Notifications", pwa: <>Yes on Android. On iPhone, <Source href={SRC.push}>only once it&apos;s on the Home Screen</Source></>, native: "Yes, on both", nativeWins: true },
  { label: "Device access", pwa: "Camera, photos, and location while it's open", native: "Those plus Bluetooth, NFC, and location in the background", nativeWins: true },
  { label: "App store presence", pwa: "None by default. Google Play is possible with packaging; Apple is hard", native: "Yes, on both stores", nativeWins: true },
  { label: "Found through Google", pwa: "Yes, for any page that doesn't need a login", native: "The store listing can be found, but usually not the screens inside the app", nativeWins: false },
  { label: "iPhone limits", pwa: "Installed by hand; no Bluetooth, NFC, or background sync", native: "Few, but Apple must approve the app", nativeWins: true },
  { label: "Speed", pwa: "Fast enough for forms, lists, and dashboards", native: "Better for games, video editing, and heavy graphics", nativeWins: true },
  { label: "Works on desktop", pwa: "Yes, same build", native: "Usually separate work", nativeWins: false },
  { label: "Installation", pwa: "Open a link, then add to Home Screen", native: "Store download, which everyone knows", nativeWins: true },
];

const FOUR_ROUTES: ReactNode[][] = [
  ["PWA", "A website people can install. No store listing unless you package it for Google Play", "Staff tools, portals, and field forms used on phones and computers"],
  ["Web app in a native wrapper", <>A web app packaged for both stores with a tool such as <Source href={SRC.capacitor}>Capacitor</Source>, which can also run it as a PWA. Apple may turn it down</>, "A web app that needs a store listing or a few extra phone features"],
  ["Cross-platform app", <>One project that makes an iPhone and an Android app, built with <Source href={SRC.reactNative}>React Native</Source> or <Source href={SRC.flutter}>Flutter</Source>. Can go in both stores</>, "A public app that needs the phone's hardware, without paying for two separate builds"],
  ["Fully native app", "Separate iPhone and Android apps. Can go in both stores", "Games, heavy graphics, and products that depend on the newest phone features"],
];

const PROS_CONS: { title: string; pros: string[]; cons: string[] }[] = [
  {
    title: "Progressive web app",
    pros: [
      "One build to pay for and look after",
      "Works on phones, tablets, and desktops",
      "Fixes go out without waiting for a store",
      "People can start from a link, with nothing to download",
    ],
    cons: [
      "No app store listing by default",
      "iPhone users must add it to the Home Screen to get notifications",
      "No Bluetooth or NFC on iPhone",
      "Can't follow someone's location while it's closed",
    ],
  },
  {
    title: "Native app",
    pros: [
      "Can be found in the App Store and Google Play",
      "Wider access to the phone's hardware",
      "Can keep working in the background",
      "Best choice for games and heavy graphics",
    ],
    cons: [
      "Usually costs more to build and maintain",
      "Every release goes through store review",
      "Some people stay on old versions",
      "A desktop version is usually extra work",
    ],
  },
];

const FAQS: { q: string; a: string; link?: { href: string; label: string }; linkSuffix?: string }[] = [
  { q: "What is the difference between a PWA and a native app?", a: "A PWA is a website that can be installed and behaves like an app. It runs through the browser, so one build works on iPhone, Android, and desktop. A native app is made for a phone's own system and downloaded from an app store. It costs more, but it can use more of the phone." },
  { q: "Why choose a PWA over a native app?", a: "Choose a PWA when you know who your users are and can send them a link, when they work on both phones and computers, or when you want to release changes without store review. It also means one build to pay for and maintain. Staff tools, field forms, and client portals are good examples." },
  { q: "What are the disadvantages of a PWA?", a: "It has no app store listing by default, and iPhone users have to add it to the Home Screen themselves before they can get notifications. It can't use Bluetooth or NFC on an iPhone, and it can't track location while it's closed. If your product depends on any of those, build a native app." },
  { q: "Is a PWA just a mobile website?", a: "No, though the line is blurry. A responsive website adapts its layout to a phone. A PWA additionally installs to the home screen, opens without the browser's address bar, can work offline, and can send notifications. The difference is whether it behaves like software your team opens daily or like a page they visit." },
  { q: "Will it work on iPhone?", a: "Yes. An iPhone can install a web app from the Share menu, run it full-screen, store data for offline use, and show notifications if it's on iOS 16.4 or later. It can't use Bluetooth or NFC, or sync while the app is closed. This includes people in the EU: Apple said in early 2024 that it would remove Home Screen web apps there, then reversed the decision on 1 March 2024, before iOS 17.4 was released." },
  { q: "Can it work with no internet?", a: "Yes, when it's designed for it from the start. Data is cached for reading and changes queue locally until there's signal. Decide what works offline screen by screen at the start, because adding it later can mean rebuilding much of the app." },
  { q: "Can it use the camera and scan barcodes?", a: "Yes. A PWA can scan barcodes and QR codes with the phone's camera on both iPhone and Android. A separate Bluetooth scanner is different: Safari doesn't support Web Bluetooth, so if your team uses one with iPhones, say so early." },
  { q: "Can we get a PWA into the App Store or Google Play?", a: "Google Play, yes: Google has a tool called Bubblewrap that packages a PWA as an Android app. Apple's App Store is harder. Its guidelines say an app should offer more than a repackaged website, so a thin wrapper can be rejected. If being in Apple's store matters to your business, plan for a native app." },
  { q: "Does a staff app have to be in a public app store?", a: "No. A PWA only needs a link and a login. A native app can also be private: Apple and Google both let a company share an app with its own staff without a public listing. Apple still reviews each version of a private app, and says that usually takes one to two days." },
  { q: "How much cheaper is it than a native app?", a: "It depends on the app, so be wary of a fixed percentage. The saving comes from having one build instead of two, no store releases to manage, and one version to maintain. Native apps can also share code between iPhone and Android with tools such as React Native or Flutter, which narrows the gap. Ask for both quotes on the same written scope.", link: { href: "/guides/progressive-web-app-cost", label: "What a PWA costs" }, linkSuffix: " lists three firms that publish a price for both." },
  { q: "What if we need a native app later?", a: "Building the PWA first can be a cheap way to find out whether you do. You'll see which features people use, and a native app can often reuse the same server and data. The screens themselves will need building again. If you already know you need Bluetooth on iPhone or tracking in the background, skip this step and go native." },
  { q: "Do you build native apps?", a: "No. We build progressive web apps and web applications, and we'll tell you if you need native so you can find a specialist." },
  { q: "How long does one take?", a: "About as long as any web application of the same size. Offline use is the main thing that adds time, because it changes how the whole app stores its data.", link: { href: "/services/web-applications", label: "Web applications" }, linkSuffix: " explains how we scope and price a build." },
  { q: "Who owns the code?", a: "You do, once the final payment is made. Get that in writing before work starts, whoever you hire." },
];

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "PWA vs native app: you probably don't need native. Sometimes you do.",
  description: "Progressive web apps and native apps compared: cost, offline use, notifications, device access, app stores, and iPhone limits, with the pros and cons of each.",
  author: { "@type": "Organization", name: "Spaciva AI", url: "https://www.spaciva.tech" },
  publisher: { "@type": "Organization", name: "Spaciva AI", url: "https://www.spaciva.tech" },
  datePublished: "2026-08-25",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://www.spaciva.tech/guides/pwa-vs-native-app",
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.spaciva.tech/" },
    { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.spaciva.tech/guides" },
    { "@type": "ListItem", position: 3, name: "PWA vs Native App", item: "https://www.spaciva.tech/guides/pwa-vs-native-app" },
  ],
};

function DecisionTool() {
  const [answers, setAnswers] = useState<Record<string, boolean | undefined>>({});

  const allAnswered = QUESTIONS.every((q) => answers[q.id] !== undefined);
  const nativeYes = QUESTIONS.filter((q) => q.bucket === "native" && answers[q.id] === true).length;
  const pwaYes = QUESTIONS.filter((q) => q.bucket === "pwa" && answers[q.id] === true).length;

  let verdict: "native" | "pwa" | "both" | null = null;
  if (allAnswered) {
    if (nativeYes > 0 && pwaYes > 0) verdict = "both";
    else if (nativeYes > 0) verdict = "native";
    else verdict = "pwa";
  }

  const verdictCopy: Record<string, { label: string; body: string }> = {
    native: { label: "You likely need native", body: "We'll say so, and we don't build it. We'll tell you what to look for in a firm that does." },
    pwa: { label: "A PWA does the job", body: "One build covers iPhone, Android, and desktop, with no store review to wait for." },
    both: { label: "Build the PWA first", body: "It usually costs less, and it shows you whether the native app is worth funding. If a hardware need can't wait, go straight to native." },
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[1.5rem] shadow-lg p-6 sm:p-8 text-left">
      <div className="flex flex-col gap-6">
        {QUESTIONS.map((q, idx) => (
          <fieldset key={q.id} className="border-t border-slate-100 pt-6 first:border-t-0 first:pt-0">
            <legend className="w-full mb-3">
              <span className="text-xs font-bold text-slate-500 tabular-nums">{String(idx + 1).padStart(2, "0")}</span>{" "}
              <span className="font-bold text-slate-900">{q.text}</span>
              <p className="text-sm text-slate-500 mt-1 font-normal">{q.detail}</p>
            </legend>
            <div className="flex gap-3">
              {(["yes", "no"] as const).map((opt) => {
                const value = opt === "yes";
                const checked = answers[q.id] === value;
                return (
                  <label
                    key={opt}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-bold cursor-pointer transition-all",
                      checked
                        ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#C4B5FD]"
                    )}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={opt}
                      checked={checked}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: value }))}
                      className="sr-only"
                    />
                    {opt === "yes" ? "Yes" : "No"}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div aria-live="polite" className="mt-8">
        {verdict ? (
          <div className="rounded-2xl bg-[#F5F3FF] border-2 border-[#7C3AED]/30 p-6 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] mb-2">Your verdict</p>
            <p className="text-xl font-extrabold text-slate-900 mb-1">{verdictCopy[verdict].label}</p>
            <p className="text-slate-600 text-sm">{verdictCopy[verdict].body}</p>
          </div>
        ) : (
          <p className="text-center text-sm text-slate-500">Answer all five to see your verdict.</p>
        )}
      </div>

      <noscript>
        <div className="mt-6 border-t border-slate-100 pt-6">
          <p className="font-bold text-slate-900 mb-3 text-sm">Verdict logic</p>
          <ul className="text-sm text-slate-600 space-y-1.5">
            {FALLBACK_WHY.map((f) => (
              <li key={f.title}>{f.title} → <strong>{f.why}</strong></li>
            ))}
          </ul>
          <p className="text-sm text-slate-600 mt-3">Any yes in the first three: you likely need native. Yes only in the last two: a PWA does the job. Yes on both halves: build the PWA first.</p>
        </div>
      </noscript>
    </div>
  );
}

function FAQItem({ faq }: { faq: typeof FAQS[0] }) {
  return (
    <div>
      <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">
        {faq.a}
        {faq.link && (
          <>
            {" "}
            <Link href={faq.link.href} className="font-bold text-[#7C3AED] hover:underline">{faq.link.label}</Link>
            {faq.linkSuffix}
          </>
        )}
      </p>
    </div>
  );
}

export default function PwaVsNativeClient() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-clip selection:bg-[#7C3AED]/20 selection:text-[#7C3AED]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <main>
      {/* Hero + decision tool — Template D's defining element, above everything else */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/40 via-slate-50 to-slate-50 -z-10" />

        <div className="max-w-[820px] mx-auto px-5 lg:px-10 text-center relative">
          <div className="animate-rise">
            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED] text-xs font-bold uppercase tracking-widest mb-6">
              PWA vs Native
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">
              PWA vs native app: you probably don&apos;t need native. Sometimes you do.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-[680px] mx-auto">
              Choose a progressive web app (PWA) if you know who your users are and can send them a link. It&apos;s one build for iPhone, Android, and desktop, and it usually costs less. Choose a native app if people need to find you in an app store, or if you need Bluetooth on iPhone, location tracking in the background, or heavy graphics. Not sure? Answer these five questions.
            </p>
          </div>

          <div className="animate-rise">
            <DecisionTool />
          </div>

          <p className="mt-6 text-sm text-slate-500 max-w-[600px] mx-auto">
            We build progressive web apps. We don&apos;t build native apps. That&apos;s why the first three questions send you elsewhere. We&apos;d rather you knew now.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            By the Spaciva AI team · Published <time dateTime="2026-08-25">25 August 2026</time> · Last reviewed <time dateTime="2027-01-01">1 January 2027</time>
          </p>
        </div>
      </section>

      {/* Side by side — native must win visibly on several rows or the page loses credibility */}
      <section className="py-16 md:py-24 border-t border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">PWA vs native app: the main differences</h2>
            <p className="text-lg text-slate-600">Bold marks the rows where native is better. Platform details were last checked on 1 January 2027 and can change with each phone update.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0]">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-slate-100 border-b border-[#E2E8F0]">
                  <th scope="col" className="sticky left-0 bg-slate-100 px-5 py-4 text-sm font-bold text-slate-900 whitespace-nowrap"><span className="sr-only">What you&apos;re comparing</span></th>
                  <th scope="col" className="px-5 py-4 text-sm font-bold text-slate-900 whitespace-nowrap">Progressive web app</th>
                  <th scope="col" className="px-5 py-4 text-sm font-bold text-slate-900 whitespace-nowrap">Native app</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.label} className="border-b border-[#E2E8F0] last:border-0">
                    <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-sm font-bold text-slate-900 align-top whitespace-nowrap">{row.label}</th>
                    <td className="px-5 py-4 text-sm text-slate-600 align-top">{row.pwa}</td>
                    <td className={cn("px-5 py-4 text-sm align-top", row.nativeWins ? "font-bold text-slate-900" : "text-slate-600")}>{row.native}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-8 text-slate-600 leading-relaxed max-w-[720px]">
            <span className="font-bold text-slate-900">In short:</span> for internal tools, field apps, portals, and B2B software with a known audience, a PWA usually does the job for less. For consumer products that depend on store search, and for anything that needs deep access to the phone, native is the right answer and we&apos;ll tell you so.
          </p>
        </div>
      </section>

      {/* Pros and cons — both options get the same weight */}
      <section className="py-16 md:py-20 border-t border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-10 text-slate-900">Pros and cons of each</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {PROS_CONS.map((option) => (
              <div key={option.title} className="p-6 md:p-7 rounded-3xl border border-slate-200 bg-white">
                <h3 className="font-bold text-slate-900 text-xl mb-5">{option.title}</h3>
                <h4 className="font-bold text-slate-900 text-sm mb-2">Pros</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-sm leading-relaxed mb-5">
                  {option.pros.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <h4 className="font-bold text-slate-900 text-sm mb-2">Cons</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-sm leading-relaxed">
                  {option.cons.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What a PWA actually is — short, prose, three paragraphs */}
      <section className="py-16 md:py-20 border-t border-[#E2E8F0]">
        <div className="max-w-[720px] mx-auto px-5 lg:px-10 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 text-slate-900">What is a PWA?</h2>
          <div className="text-slate-600 text-lg leading-relaxed text-left space-y-5">
            <p>A progressive web app is a website built so it behaves like an app. Your team opens a link once, taps &quot;add to home screen,&quot; and from then on it has an icon, opens full-screen without the browser&apos;s address bar, can work when there&apos;s no signal, and can send notifications.</p>
            <p>There&apos;s no store approval and no separate build for iPhone and Android. When you publish a change, people get it the next time they open or reload the app, so you don&apos;t have old versions to support for months.</p>
            <p>It isn&apos;t an easy way into Apple&apos;s App Store, and it can&apos;t reach every part of the phone. Those two limits are where the five questions above come from.</p>
          </div>
        </div>
      </section>

      {/* The middle options — most ranking guides cover these, and some readers need one */}
      <section className="py-16 md:py-20 bg-slate-50 border-t border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Is there something between a PWA and a native app?</h2>
            <p className="text-lg text-slate-600">Yes, two things. If someone quotes you for a &quot;hybrid&quot; or &quot;cross-platform&quot; app, it&apos;s one of the middle rows here.</p>
          </div>
          <PlainTable head={["Option", "What it is", "Good for"]} rows={FOUR_ROUTES} />
          <div className="text-slate-600 leading-relaxed max-w-[720px] space-y-4">
            <p>A wrapper won&apos;t rescue a weak website. Apple&apos;s <Source href={SRC.guidelines}>review guidelines</Source> say an app should be more than a repackaged website, so it needs to do something useful that the site doesn&apos;t.</p>
            <p>You can also use two of these together. Start with a PWA, see what people use, and add a store app later if they ask for one. We build the first row only. For the other three, hire a mobile specialist.</p>
          </div>
        </div>
      </section>

      {/* Private apps and real companies — answers the staff-app search directly */}
      <section className="py-16 md:py-20 border-t border-[#E2E8F0]">
        <div className="max-w-[720px] mx-auto px-5 lg:px-10 text-slate-600 text-lg leading-relaxed space-y-5">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 text-slate-900">Do you need a native app for your own staff?</h2>
          <p>Usually not. If the job is filling in forms, checking stock, approving requests, or looking up a customer, a PWA covers it, and all you have to send people is a link.</p>
          <p>Choose native for staff if they need location tracking with the phone locked, or if iPhone users have to connect Bluetooth equipment or read NFC tags. You won&apos;t have to put it in the public store. Apple lets companies <Source href={SRC.appleCustom}>share custom apps privately</Source> through Apple Business, and Google offers <Source href={SRC.googlePrivate}>private apps</Source> for organisations. Apple still reviews every version, so updates aren&apos;t instant.</p>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight pt-10 mb-8 text-slate-900">Which companies have used a PWA?</h2>
          <p><span className="font-bold text-slate-900">Rakuten 24</span>, an online store, couldn&apos;t justify the time and cost of separate iPhone and Android apps, so it made its website installable. Customers who installed it <Source href={SRC.rakuten}>bought 150% more each</Source> than those who didn&apos;t. Keen customers are also more likely to install an app, so the PWA can&apos;t take all the credit.</p>
          <p><span className="font-bold text-slate-900">Twitter</span>, now X, made its PWA the standard mobile website in 2017 and kept its native apps. The PWA was a <Source href={SRC.twitter}>600KB download, against 23.5MB</Source> for the Android app. That&apos;s using both: a light version for everyone, and a full app for people who want one.</p>
          <p>Both stories come from Google, which promotes PWAs. Both are also much larger than most businesses reading this, so use them as proof that it works and not as a forecast.</p>
        </div>
      </section>

      {/* Where PWAs fall short — the credibility engine, comes before the benefits deliberately */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-5 lg:px-10">
          <div className="mb-14">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">Four limits of a PWA</h2>
            <p className="text-lg text-slate-600">Check these before you ask anyone for a quote. Any one of them can change the answer.</p>
          </div>

          <div className="flex flex-col">
            {PWA_ISNT.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={cn("py-8", idx > 0 && "border-t border-slate-200")}
              >
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed max-w-[720px]">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <blockquote className="mt-4 border-l-4 border-[#7C3AED] bg-white rounded-r-2xl px-6 py-6 text-slate-900 font-bold leading-snug">
            If any of these is a dealbreaker, you need a native app and a mobile specialist. Don&apos;t hire us for it.
          </blockquote>
        </div>
      </section>

      {/* Where PWAs are the right call — balanced weight against the section above */}
      <section className="py-16 md:py-24 border-t border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-5 lg:px-10">
          <div className="mb-14">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">Four cases where a PWA is the right answer</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {PWA_RIGHT.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="flex flex-col p-6 md:p-7 rounded-3xl border border-slate-200 bg-white"
              >
                <h3 className="font-bold text-slate-900 text-lg mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  {item.desc}
                  {item.link && (
                    <>
                      {" "}See <Link href={item.link.href} className="font-bold text-[#7C3AED] hover:underline">{item.link.label === "internal tool" ? "internal business tools" : "client portals"}</Link>.
                    </>
                  )}
                </p>
                <p className="mt-auto pt-4 border-t border-slate-100 text-xs font-semibold text-slate-500">Typical buyer: {item.typicalBuyer}</p>
              </motion.div>
            ))}
          </div>

          <p className="mt-10 text-slate-600 max-w-[720px]">
            Worth checking before any of this: if the goal is that people are <em>told</em> something rather than <em>look something up</em>, you may not need an app at all. A well-built notification from{" "}
            <Link href="/services/workflow-automation" className="font-bold text-[#7C3AED] hover:underline">workflow automation</Link>{" "}
            is usually cheaper than every option on this page.
          </p>
        </div>
      </section>

      {/* How we build them — deliberately compact, depth lives on the pillar */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-5 lg:px-10">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Six things to settle before a PWA is built</h2>
            <p className="text-lg text-slate-600">Ask any supplier about these, including us. For more on making work software easy to use, read our guide to{" "}
              <Link href="/guides/ux-for-internal-software" className="font-bold text-[#7C3AED] hover:underline">designing internal software people will use</Link>.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOW_WE_BUILD.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#7C3AED]/10 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#7C3AED]" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1.5">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <p className="mt-10 text-slate-600 max-w-[680px]">
            A PWA is a type of web application. For our process, how we price, and what you receive at handover, see{" "}
            <Link href="/services/web-applications" className="font-bold text-[#7C3AED] hover:underline">web applications</Link>.
          </p>
        </div>
      </section>

      {/* FAQ — plain two-column list, matching Template B's treatment */}
      <section className="py-16 md:py-24 border-t border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-5 lg:px-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-12 text-slate-900">Common questions</h2>
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA — light bordered panel. Primary button goes to the pillar, not the
          calendar. Secondary text link to /contact for readers who are already decided. */}
      <section className="px-5 lg:px-10 max-w-4xl mx-auto py-16 md:py-24">
        <div className="relative rounded-[2rem] border-2 border-[#E2E8F0] bg-gradient-to-b from-slate-50 to-white p-8 sm:p-12 md:p-16 text-center shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-[#7C3AED]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#7C3AED]/25">
            <Code2 className="w-7 h-7 text-white" />
          </div>
          <h2 className="relative text-3xl sm:text-4xl font-extrabold tracking-tight mb-6 text-slate-900">
            Sounds like the right fit?
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto">
            If the decision tool pointed you toward a PWA, the next thing to read is how we build web applications: the process, the pricing, and what you receive at handover.
          </p>
          <div className="flex flex-col items-center gap-4">
            <AnimatedCtaButton href="/services/web-applications" label="See how we build web applications" hoverLabel="Let's Talk" />
            <Link href="/contact" className="text-sm font-semibold text-slate-500 hover:text-[#7C3AED] transition-colors">
              Already decided and want to talk it through? Book a 30-minute call.
            </Link>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
