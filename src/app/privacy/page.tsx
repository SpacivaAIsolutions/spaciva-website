import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import { AnalyticsChoiceReset } from "@/components/ConsentAnalytics";

const TITLE = "Privacy Policy | Spaciva AI";
const DESCRIPTION =
  "What Spaciva AI collects when you contact us, book a call or hear from us by email, why we use it, how long we keep it, and how to have it deleted.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/privacy",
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

// Change this whenever the wording below changes.
const LAST_UPDATED = "28 December 2026";
const EMAIL = "connect@spaciva.tech";

const EmailLink = () => (
  <a href={`mailto:${EMAIL}`} className="font-bold text-[#7C3AED] hover:underline">{EMAIL}</a>
);

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32 space-y-4">
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <section className="pt-28 pb-12 md:pt-40 md:pb-16 bg-slate-50 border-b border-[#E2E8F0]">
        <div className="max-w-[820px] mx-auto px-5 lg:px-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">
            Privacy policy
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
            What we collect, why, and how to have it deleted.
          </p>
          <p className="mt-4 text-sm text-slate-500">Last updated {LAST_UPDATED}</p>
        </div>
      </section>

      <main className="max-w-[820px] mx-auto px-5 lg:px-10 py-12 md:py-16 space-y-12 text-[#334155] leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2">
        <Section id="who-we-are" title="Who we are">
          <p>
            Spaciva AI is an automation and software engineering team in Ahmedabad, Gujarat, India. We decide how the
            details described here are used. For any question or request about them, email <EmailLink />.
          </p>
          <p>
            Our postal address is Office No. 511, Satyamev Eminence, Sola, Ahmedabad, Gujarat 380060, India.
          </p>
        </Section>

        <Section id="what-we-collect" title="What we collect">
          <ul>
            <li>
              <strong>Contact form:</strong> your name, email address, company, the topic you choose and your message. We
              also receive the first page you visited, the last page you viewed before the form, and the site that
              linked you to us, if there was one.
            </li>
            <li>
              <strong>Booking a call:</strong> Calendly collects your name, email address, time zone and anything you
              write in its form, and shares them with us. Calendly also has{" "}
              <a href="https://calendly.com/legal/privacy-notice" target="_blank" rel="noopener" className="font-bold text-[#7C3AED] hover:underline">its own privacy notice</a>.
            </li>
            <li>
              <strong>Emails and calls:</strong> what you send us and what we need to note to help you.
            </li>
            <li>
              <strong>Visiting the site:</strong> our hosting provider processes technical details such as your IP
              address and browser type to deliver pages and keep the site secure.
            </li>
          </ul>
        </Section>

        <Section id="if-we-contacted-you" title="If we contacted you first">
          <p>
            We sometimes email businesses we think we can help. For that we use a name, job title, work email address
            and facts about the business. We get these from company websites, job adverts, public registers and business
            contact lookup services, which we use to find or check work email addresses. Ask us and we will tell you
            where we got yours.
          </p>
          <p>
            Reply &ldquo;no&rdquo; to any of these emails, or write to <EmailLink />, and we will stop. We then keep only
            your email address on a do-not-contact list, so that we don&apos;t email you again.
          </p>
        </Section>

        <Section id="why" title="Why we use it">
          <ul>
            <li>To reply to you, prepare for a call and send a quote.</li>
            <li>To do the work, if you become a client.</li>
            <li>To see which pages and campaigns lead to enquiries.</li>
            <li>To tell businesses about services that are relevant to them.</li>
          </ul>
          <p>
            Where UK or EU law applies, we rely on our legitimate interest in answering enquiries and promoting our
            services to businesses, on our contract with you if you are a client, and on your consent for analytics
            cookies. We do not sell your details.
          </p>
        </Section>

        <Section id="cookies" title="Cookies and similar storage">
          <ul>
            <li>
              <strong>Your visit:</strong> your browser remembers the first and last pages you viewed until you close
              the tab. We only receive them if you send the contact form.
            </li>
            <li>
              <strong>Analytics:</strong> we use Google Analytics only if a banner asks you and you accept. It uses
              cookies to record the pages you visit, your approximate location and your device type. If you decline,
              it isn&apos;t loaded.
            </li>
            <li>
              <strong>Calendly:</strong> our contact page loads Calendly&apos;s booking tool, which may set its own
              cookies when you open it.
            </li>
          </ul>
          <AnalyticsChoiceReset gaId={process.env.NEXT_PUBLIC_GA_ID} />
        </Section>

        <Section id="who-else" title="Who else handles it">
          <p>We share details only with the services we need to run the business:</p>
          <ul>
            <li>Vercel, which hosts this website.</li>
            <li>Resend, which delivers contact form messages to us.</li>
            <li>Calendly, which handles bookings.</li>
            <li>
              Google, for analytics if you accept it. One of our case study pages also loads small company logos from
              Google, which means Google receives your IP address on that page.
            </li>
            <li>The email and video call providers we use to talk to you.</li>
            <li>Business contact lookup services, when we look for or check a work email address.</li>
          </ul>
          <p>We may also share details if the law requires it.</p>
          <p>
            We work from India, and these services may store data in other countries, including the United States. If you
            are in the UK or EU and want to know how your details are protected when they are transferred, email{" "}
            <EmailLink />.
          </p>
        </Section>

        <Section id="how-long" title="How long we keep it">
          <p>
            We keep enquiries for up to 24 months after our last contact with you. If you become a client, we keep
            project and billing records for as long as the law requires. We keep do-not-contact entries for as long as
            we send business emails.
          </p>
        </Section>

        <Section id="your-rights" title="Your choices and rights">
          <p>
            Email <EmailLink /> to see, correct or delete your details, or to object to how we use them. You can always
            tell us to stop sending you business emails. Depending on where you live, you may have other rights too.
          </p>
          <p>
            If you are in the UK and unhappy with our answer, you can complain to the{" "}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener" className="font-bold text-[#7C3AED] hover:underline">Information Commissioner&apos;s Office</a>.
            In the EU, contact your national data protection authority.
          </p>
        </Section>

        <Section id="changes" title="Changes to this page">
          <p>
            When we change how we use personal details, we update this page and the date at the top. If something here is
            unclear, <Link href="/contact" className="font-bold text-[#7C3AED] hover:underline">ask us</Link>.
          </p>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
