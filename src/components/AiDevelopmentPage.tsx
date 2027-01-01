import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import AnimatedCtaButton from "@/components/AnimatedCtaButton";
import CaseStudyCards from "@/components/CaseStudyCards";
import FaqAccordion from "@/components/FaqAccordion";

const SITE = "https://www.spaciva.tech";

export type AiDevelopmentData = {
  slug: string;
  title: string;
  description: string;
  // Breadcrumb and schema name.
  name: string;
  badge: string;
  headline: string;
  intro: ReactNode;
  areaServed: string[];
  // Set on the US, UK, and UAE pages, which sit under the main AI development page.
  parent?: { name: string; slug: string };
  sections: { heading: string; body: ReactNode }[];
  faqs: { q: string; a: string }[];
  ctaHeading: string;
  ctaBody: string;
};

export function aiDevelopmentMetadata({ slug, title, description }: AiDevelopmentData): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE}/services/${slug}`,
      siteName: "Spaciva AI",
      images: ["/opengraph-image"],
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Header cells come from `head`; the first cell of each row is its row header.
export function PlainTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-[#E2E8F0] bg-white mb-6">
      <table className="w-full text-left text-sm md:text-base">
        <thead className="bg-slate-100 text-slate-900">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-3 md:px-6 py-4 font-bold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-[#E2E8F0] align-top">
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-3 md:px-6 py-4 font-bold text-slate-900">{cell}</th>
                ) : (
                  <td key={j} className="px-3 md:px-6 py-4 text-slate-600">{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Shell for the main AI development page and its UK and UAE versions. Each page brings its own
// sections and questions; only the frame, the case studies, and the schema are shared.
export default function AiDevelopmentPage({ data }: { data: AiDevelopmentData }) {
  const url = `${SITE}/services/${data.slug}`;
  const crumbs = [
    { name: "Home", item: `${SITE}/` },
    { name: "Services", item: `${SITE}/services` },
    ...(data.parent ? [{ name: data.parent.name, item: `${SITE}/services/${data.parent.slug}` }] : []),
    { name: data.name, item: url },
  ];
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: data.name,
      serviceType: "AI development",
      url,
      provider: { "@type": "Organization", name: "Spaciva AI", url: SITE },
      areaServed: data.areaServed,
      description: data.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden selection:bg-[#7C3AED]/20 selection:text-[#7C3AED]">
      <main>
      {schemas.map((schema) => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-slate-50">
        <div className="absolute top-20 right-0 w-[260px] h-[260px] md:w-[600px] md:h-[600px] bg-[#7C3AED]/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-10">
          <div className="max-w-3xl">
            {data.parent && (
              <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-500 mb-6">
                <Link href={`/services/${data.parent.slug}`} className="hover:text-[#7C3AED] transition-colors">{data.parent.name}</Link>
              </nav>
            )}
            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED] text-xs font-bold uppercase tracking-widest mb-6">
              {data.badge}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">{data.headline}</h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">{data.intro}</p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6">
              <AnimatedCtaButton href="/contact" label="Book a 30-minute call" hoverLabel="Let's Talk" />
              <a href="#case-studies" className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-[#7C3AED] transition-colors">
                See what we&apos;ve built
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <p className="text-sm font-semibold text-slate-500">Fixed price · You own the code · First month of monitoring included</p>
          </div>
        </div>
      </section>

      {data.sections.map((s, i) => (
        <section key={s.heading} className={`py-14 md:py-20 ${i % 2 ? "bg-slate-50 border-y border-[#E2E8F0]" : "bg-white"}`}>
          <div className="max-w-5xl mx-auto px-5 lg:px-10 [&_p]:text-slate-600 [&_p]:leading-relaxed [&_p]:mb-5 [&_p]:max-w-3xl [&_li]:text-slate-600 [&_li]:leading-relaxed [&_li]:max-w-3xl [&_a]:font-bold [&_a]:text-[#7C3AED] [&_a:hover]:underline">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-8 max-w-3xl">{s.heading}</h2>
            {s.body}
          </div>
        </section>
      ))}

      <CaseStudyCards intro="Two systems we built, with what changed for the people using them." />

      <section className="py-16 md:py-24 px-5 lg:px-10 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-12 text-center">Common questions</h2>
        <FaqAccordion faqs={data.faqs} />
      </section>

      <section className="px-5 lg:px-10 max-w-7xl mx-auto pb-16 md:pb-24">
        <div className="bg-[#0F172A] rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#7C3AED]/30 via-[#0F172A]/0 to-[#0F172A]/0 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-white">{data.ctaHeading}</h2>
            <p className="text-lg text-white/70 mb-10 font-medium">{data.ctaBody}</p>
            <AnimatedCtaButton href="/contact" label="Book a 30-minute call" hoverLabel="Let's Talk" />
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
