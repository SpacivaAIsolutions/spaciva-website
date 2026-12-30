import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import AnimatedCtaButton from "@/components/AnimatedCtaButton";
import CaseStudyCards from "@/components/CaseStudyCards";
import FaqAccordion from "@/components/FaqAccordion";

const URL = "https://www.spaciva.tech/services/software-project-rescue";
const TITLE = "Software Project Rescue & Takeover Services | Spaciva AI";
const DESCRIPTION =
  "Developer gone quiet? See what to secure in the first 48 hours, how to choose rescue or rebuild, and how we take over code we didn't write.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/software-project-rescue",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Spaciva AI",
    images: ["/opengraph-image"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FIRST_48_HOURS = [
  { title: "Email and domain", when: "First few hours", desc: "Check that you can sign in to the company email admin and the account where your domain is registered. Password resets for everything else usually go through these two. Turn on two-step login and note the renewal date." },
  { title: "Hosting and paid services", when: "Day one", desc: "List where the software runs and who pays: hosting, database, payments, email sending, app stores. Look through card statements for names you don't recognise." },
  { title: "Code", when: "Day one", desc: "Find the repository, often on GitHub, GitLab or Bitbucket. Get owner access for a company account and download a full copy. A live website or an installed app isn't the source code." },
  { title: "Backups", when: "Day one", desc: "Export the database and uploaded files, and keep a copy outside the hosting account." },
  { title: "Contracts and messages", when: "Day two", desc: "Collect the contract, invoices, proof of payment, designs and any message about who owns the work." },
  { title: "Old access", when: "Day two, last", desc: "Remove access that's no longer needed, but only after the copies are safe. Live software may be using the same passwords and keys, so have a technical person check before you change them. If you suspect theft or sabotage, get that help the same day." },
];

const CHECKS = [
  { title: "Is this the real code?", desc: "We check that the code you hold matches what's running, and that a clean copy can be built from it." },
  { title: "Is the data safe?", desc: "We look at where the data lives and whether a backup can be restored, not just whether one exists." },
  { title: "What could break next?", desc: "Expiring logins, unpaid services, old components, and passwords stored where they shouldn't be." },
  { title: "Does it do the job?", desc: "We follow the few tasks your business relies on, from start to finish, and note where they fail." },
  { title: "Can someone else work on it?", desc: "Notes, tests, a safe place to try changes, and tools that other developers know." },
];

const DECISIONS = [
  { sign: "The code", rescue: "You have it, and it can be built and run", rebuild: "It's lost, or only the finished app survives" },
  { sign: "Daily use", rescue: "People use it, and most of it works", rebuild: "It never worked, or staff went back to spreadsheets" },
  { sign: "The data", rescue: "Records are sound, even if screens are poor", rebuild: "Records are wrong because of how it was designed" },
  { sign: "Technology", rescue: "Common tools that still get updates", rebuild: "Unsupported tools with no sensible upgrade path" },
  { sign: "Small changes", rescue: "They can be made and tested one at a time", rebuild: "Each fix breaks something unrelated" },
];

const FAQS = [
  { q: "Can you take over a software project from another developer?", a: "Yes. We start with an audit of the code, data, hosting and security. You get a written assessment and a fixed price for fixing or rebuilding it, and you can take the assessment to another developer." },
  { q: "My developer disappeared. What should I do first?", a: "Secure your company email and domain, then hosting, code and backups, in that order. Send one polite written request for access with a clear date. Don't delete accounts or change passwords the live software may use until you have copies and a technical person has checked." },
  { q: "What if we don't have the source code?", a: "Check the repository, the hosting account, old emails and the developer's handover files. Some of it may still be on the server. If only the finished app survives, a rebuild may be the realistic option." },
  { q: "How much does a software rescue cost?", a: "The audit has its own fixed price. The work after it is quoted in writing before it starts. We won't guess at a repair price before seeing the code." },
  { q: "How long does a rescue take?", a: "It depends on access and on what the audit finds. We give you a date with the fixed price, once we've seen the system." },
  { q: "Do we own the code our old developer wrote?", a: "Not always, even if you paid for it. It depends on your contract and the country's law. Ask a lawyer before a new team changes or reuses code you may not own. For code we write, you own it after final payment." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Software Project Rescue",
    serviceType: "Software project rescue and takeover",
    url: URL,
    provider: { "@type": "Organization", name: "Spaciva AI", url: "https://www.spaciva.tech" },
    areaServed: ["US", "GB", "IN", "AE"],
    description: DESCRIPTION,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.spaciva.tech/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://www.spaciva.tech/services" },
      { "@type": "ListItem", position: 3, name: "Software Project Rescue", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  },
];

const H2 = "text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900";
const INLINE_LINK = "font-bold text-[#7C3AED] hover:underline";

export default function SoftwareProjectRescuePage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden selection:bg-[#7C3AED]/20 selection:text-[#7C3AED]">
      <main>
      {SCHEMAS.map((schema) => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-slate-50">
        <div className="absolute top-20 right-0 w-[260px] h-[260px] md:w-[600px] md:h-[600px] bg-[#7C3AED]/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED] text-xs font-bold uppercase tracking-widest mb-6">
              Software Project Rescue
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">
              Software project rescue when your developer is gone
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              A software project rescue means a new team takes over code it didn&apos;t write, makes it safe, and then fixes or
              replaces it. Before you hire anyone, secure your accounts, code, domain, backups and contracts. The checklist below is
              yours to use with any developer.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6">
              <AnimatedCtaButton href="/contact" label="Book a 30-minute call" hoverLabel="Let's Talk" />
              <Link href="#first-48-hours" className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-[#7C3AED] transition-colors">
                Start with the checklist
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <p className="text-sm font-semibold text-slate-500">Audit first · Fixed price in writing · You own the code we write after final payment</p>
          </div>
        </div>
      </section>

      {/* First 48 hours */}
      <section id="first-48-hours" className="py-16 md:py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-6 max-w-3xl`}>My developer disappeared. What do I do in the first 48 hours?</h2>
          <p className="text-slate-600 leading-relaxed mb-10 max-w-3xl">
            Get control of what you already have, and change as little as possible. Work down this list in order. Send the developer a
            short, polite request for access too, with a date to reply by. People do get ill or overloaded.
          </p>
          <ol className="max-w-4xl">
            {FIRST_48_HOURS.map((s, i) => (
              <li key={s.title} className="flex gap-5 md:gap-8 py-6 border-t border-[#E2E8F0]">
                <span aria-hidden="true" className="text-2xl font-light text-[#7C3AED] tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">
                    {s.title} <span className="font-medium text-slate-500 text-sm">({s.when})</span>
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-slate-600 leading-relaxed max-w-3xl">
            If the domain is in the developer&apos;s name, find its registrar and contact them quickly. For a .com, use{" "}
            <a href="https://lookup.icann.org/" target="_blank" rel="noreferrer" className={INLINE_LINK}>lookup.icann.org</a>. For a
            country ending such as .co.uk or .ae, find who runs it in{" "}
            <a href="https://www.iana.org/domains/root/db" target="_blank" rel="noreferrer" className={INLINE_LINK}>IANA&apos;s list</a> and
            ask them. ICANN, which oversees the domain system, says{" "}
            <a href="https://www.icann.org/resources/pages/lost-domain-names-2017-06-22-en" target="_blank" rel="noreferrer" className={INLINE_LINK}>it can&apos;t transfer or return a domain itself</a>.
            Only use accounts you have the right to use.
          </p>
        </div>
      </section>

      {/* What we look at */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-6 max-w-3xl`}>What do we look at first when we inherit a codebase?</h2>
          <p className="text-slate-600 leading-relaxed mb-10 max-w-3xl">
            We start with an audit, not a rewrite. It answers five questions, and you get the findings in writing with a fixed price
            for fixing or rebuilding.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHECKS.map((c) => (
              <div key={c.title} className="rounded-3xl border border-[#E2E8F0] bg-white p-6 md:p-8">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{c.title}</h3>
                <p className="text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-slate-600 max-w-3xl leading-relaxed">
            The report is yours to keep, whoever does the work. See{" "}
            <Link href="/services/ai-monitoring-maintenance#rescue" className={INLINE_LINK}>what the takeover audit covers and its price</Link>.
          </p>
        </div>
      </section>

      {/* Rescue or rebuild */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-6`}>Should you rescue the software or rebuild it?</h2>
          <p className="text-slate-600 leading-relaxed mb-10 max-w-3xl">
            Rescue it if you have the code, people use it, and the data is sound. Rebuild if the code is lost or the design makes the
            data wrong. Messy code alone isn&apos;t a good reason to start again.
          </p>
          <div className="overflow-x-auto rounded-3xl border border-[#E2E8F0] bg-white">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">Look at</th>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">Points to rescue</th>
                  <th scope="col" className="px-2.5 md:px-6 py-4 font-bold">Points to rebuild</th>
                </tr>
              </thead>
              <tbody>
                {DECISIONS.map((d) => (
                  <tr key={d.sign} className="border-t border-[#E2E8F0] align-top">
                    <th scope="row" className="px-2.5 md:px-6 py-4 font-bold text-slate-900">{d.sign}</th>
                    <td className="px-2.5 md:px-6 py-4 text-slate-600">{d.rescue}</td>
                    <td className="px-2.5 md:px-6 py-4 text-slate-600">{d.rebuild}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 rounded-3xl border border-[#E2E8F0] bg-slate-50 p-6 md:p-8 max-w-4xl">
            <h3 className="font-bold text-slate-900 text-lg mb-2">A made-up example</h3>
            <p className="text-slate-600 leading-relaxed">
              A 25-person repair firm has a job-booking system. The freelancer has stopped replying. Bookings work, but invoices
              sometimes come out twice. The firm has the code and a good database. That points to rescue: make a backup, fix the
              invoice fault, write the missing notes, and leave the rest alone. If the code were gone, the better plan might be to
              export the bookings and compare a ready-made product with a rebuild.
            </p>
          </div>
        </div>
      </section>

      {/* Stay */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-6 max-w-3xl`}>When should you stay with your current developer?</h2>
          <div className="max-w-3xl space-y-5 text-slate-600 leading-relaxed">
            <p>
              Stay if they still reply, share the code, and can explain what went wrong. A new team has to be paid to learn what your
              developer already knows.
            </p>
            <p>
              Try a reset first. Agree one small piece of work, a date, and a weekly demo. Ask for owner access to the code and hosting
              now, while things are friendly. If they refuse access or miss the reset too, plan a handover.
            </p>
            <p>
              You may not need us either. If a ready-made product now does the job, moving your data to it may cost less than a rescue.
              If only the servers are the problem, look at <Link href="/services/cloud-devops" className={INLINE_LINK}>cloud and DevOps work</Link>.
              If you need someone on site or available for your whole working day, choose a local team. We&apos;re a small team in
              Ahmedabad, India, with 2 to 3 hours of daily overlap with US and UK hours.
            </p>
          </div>
        </div>
      </section>

      {/* Ownership */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <h2 className={`${H2} mb-6 max-w-3xl`}>Who owns the code your old developer wrote?</h2>
          <div className="max-w-3xl space-y-5 text-slate-600 leading-relaxed">
            <p>
              It depends on your contract with them. Paying the invoices, or holding a copy of the code, doesn&apos;t always make you the
              legal owner. Read the contract for words such as &quot;copyright&quot;, &quot;assign&quot; and &quot;licence&quot;.
            </p>
            <p>
              <strong className="text-slate-900">In the UK</strong>, a freelancer or agency usually owns the copyright in commissioned
              work unless you agreed otherwise in writing. You may only have limited permission to use it, according to{" "}
              <a href="https://www.gov.uk/ownership-of-copyright-works" target="_blank" rel="noreferrer" className={INLINE_LINK}>GOV.UK&apos;s copyright guidance</a>.
            </p>
            <p>
              <strong className="text-slate-900">In the US</strong>, work by someone who isn&apos;t your employee only counts as
              &quot;made for hire&quot; if it fits one of nine listed types and a signed agreement says so, according to the{" "}
              <a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noreferrer" className={INLINE_LINK}>US Copyright Office</a>.
              Otherwise, a transfer of ownership generally has to be{" "}
              <a href="https://www.copyright.gov/title17/92chap2.html" target="_blank" rel="noreferrer" className={INLINE_LINK}>in writing and signed</a>.
            </p>
            <p>
              We checked those pages on 30 December 2026. We aren&apos;t lawyers. If the contract is missing or unclear, money is in
              dispute, or you&apos;re in the UAE or another country, speak to a local lawyer before anyone builds on the code.
            </p>
          </div>
        </div>
      </section>

      <CaseStudyCards
        heading="What we can show you"
        intro="We have no published rescue case study. These are two systems we built, so judge our building work by them, not our rescue record."
      />

      {/* FAQ */}
      <section className="py-16 md:py-24 px-5 lg:px-10 max-w-3xl mx-auto">
        <h2 className={`${H2} mb-12 text-center`}>Common questions</h2>
        <FaqAccordion faqs={FAQS} />
        <p className="mt-8 text-slate-600">
          Looking at a rebuild? See how we work on{" "}
          <Link href="/services/web-applications" className={INLINE_LINK}>web applications</Link> and{" "}
          <Link href="/services/saas-platforms" className={INLINE_LINK}>SaaS platforms</Link>.
        </p>
      </section>

      {/* Closing CTA */}
      <section className="px-5 lg:px-10 max-w-7xl mx-auto pb-16 md:pb-24">
        <div className="bg-[#0F172A] rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#7C3AED]/30 via-[#0F172A]/0 to-[#0F172A]/0 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white">What do you still have access to?</h2>
            <p className="text-lg text-white/70 mb-10 font-medium">
              Tell us on a 30-minute call, even if the answer is &quot;not much&quot;. We&apos;ll say what to secure next and whether an
              audit is worth paying for. Please don&apos;t send passwords through the contact form.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <AnimatedCtaButton href="/contact" label="Book a 30-minute call" hoverLabel="Let's Talk" />
            </div>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
