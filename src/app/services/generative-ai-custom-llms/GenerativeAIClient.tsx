"use client";

import { useRef, useState } from "react";
import Link from "@/components/SiteLink";
import { motion } from "framer-motion";
import {
  ArrowRight, Info,
  Server, Cpu, Database, Workflow, ShieldCheck, AppWindow,
  Bot, MessageCircle, Sparkles, FileText,
  Lock, TrendingDown, Anchor,
} from "lucide-react";
import Footer from "@/components/Footer";
import { PlainTable } from "@/components/AiDevelopmentPage";
import AnimatedCtaButton from "@/components/AnimatedCtaButton";
import SpecPanel from "@/components/SpecPanel";

function cn(...c: (string | undefined | false)[]) {
  return c.filter(Boolean).join(" ");
}

const LAST_REVIEWED = "1 January 2027";

// Bottom to top, matching how the stack actually runs. "Application" is greyed and links down
// to Section 9 — this page owns everything under it, not the application layer itself.
const STACK_LAYERS = [
  { label: "Infrastructure", desc: "Your cloud, your region, or on-premise", icon: Server, covered: true },
  { label: "Model", desc: "Commercial APIs and open-weight models", icon: Cpu, covered: true },
  { label: "Retrieval & context", desc: "Vector and hybrid search, chunking, reranking", icon: Database, covered: true },
  { label: "Orchestration & tools", desc: "Function calling, multi-step flows, MCP", icon: Workflow, covered: true },
  { label: "Evaluation & guardrails", desc: "Test sets, regression suites, drift monitoring", icon: ShieldCheck, covered: true },
  { label: "Application", desc: "Agents, chatbots, assistants, covered further down", icon: AppWindow, covered: false, href: "#what-we-build-on-top" },
];

const SPEC_ITEMS = [
  { section: "Capability", label: "Model layer", value: "Commercial APIs and open-weight models, self-hosted or managed" },
  { section: "Capability", label: "Retrieval", value: "Vector and hybrid search, chunking, reranking, evaluation" },
  { section: "Capability", label: "Orchestration", value: "Tool use, function calling, Model Context Protocol" },
  { section: "Capability", label: "Evaluation", value: "Test sets, regression suites, drift monitoring" },
  { section: "Delivery", label: "Infrastructure", value: "Your cloud, your region, or on-premise" },
  { section: "Delivery", label: "Engagement", value: "Fixed scope, monthly retainer, or embedded team" },
  { section: "Delivery", label: "Base", value: "Ahmedabad, India · 2–3 hr daily US & UK overlap" },
  { section: "Ownership", label: "You own", value: "Weights, code, prompts, pipelines, documentation" },
  { section: "Ownership", label: "Data", value: "Never used for model training" },
];

// What a build looks like from the client's side, in order.
const PROJECT_STEPS = [
  { title: "Agree the task", desc: "We work out which job the AI should do, and whether it needs building at all. If that isn't clear yet, a discovery sprint settles it for $1,200, taken off the build price." },
  { title: "Fix the scope and price", desc: "You get the scope, the price, and the delivery date in writing before work starts." },
  { title: "Collect real cases", desc: "Your team gives us past examples and agrees what a right answer is. These become the test." },
  { title: "Compare models on those cases", desc: "You see how each one scored, how fast it was, and what it would cost to run." },
  { title: "Build and connect it", desc: "We connect your data and software. You get a written update every Friday, with a short video." },
  { title: "Try it with a few people", desc: "A small group uses it on real work first. Their odd cases go into the test." },
  { title: "Launch, then watch it", desc: "The first month of monitoring is included. The code, prompts, and documents are yours on final payment." },
];

const STACK_TABS = [
  {
    label: "Models",
    icon: Cpu,
    body: [
      "Commercial APIs and open-weight models, chosen per task rather than standardised across a project. Most production systems end up using more than one: a capable model where reasoning matters, a small fast one for classification and routing, and often an embedding model that has nothing to do with either.",
      "We build the model layer behind an abstraction so switching providers is a configuration change, not a rewrite. This field moves fast enough that designing for replaceability is basic engineering hygiene, not future-proofing.",
    ],
    note: "We deliberately don’t name specific model versions on this page, anything we listed would be stale within a quarter. On a call we’ll tell you exactly what we’d use for your task and why.",
  },
  {
    label: "Retrieval",
    icon: Database,
    body: [
      "Chunking strategy, embedding choice, vector and hybrid search, reranking, and metadata filtering so results respect permissions and recency.",
      "Retrieval quality, not model quality, is what determines whether a system built on your own data actually works. A capable model with poor retrieval produces confident answers from the wrong document, which is worse than no answer. Most “the AI is hallucinating” complaints are retrieval problems wearing a model costume.",
    ],
  },
  {
    label: "Orchestration",
    icon: Workflow,
    body: [
      "Function calling, tool definitions, multi-step flows, and error handling for when a tool call fails or returns something unexpected.",
    ],
    highlight: "Increasingly this is built on the Model Context Protocol, which is becoming the standard interface between models and business systems. Where a system supports it, we use it, fewer bespoke connectors to maintain, and far less rework when you change models.",
  },
  {
    label: "Evaluation",
    icon: ShieldCheck,
    body: [
      "Test sets built from your real cases, regression suites that run before anything ships, and monitoring for drift after launch.",
      "Guardrails on both sides: input validation and prompt-injection handling on the way in, output checking, grounding requirements, and refusal behaviour on the way out. A system that can’t say “I don’t know” will confidently make something up, and it only takes one visible instance to lose a rollout.",
    ],
  },
  {
    label: "Infrastructure",
    icon: Server,
    body: [
      "Your cloud account, your chosen region, or on-premise. Containerised, with inference serving, autoscaling, and cost monitoring.",
      "For self-hosted open-weight models: GPU sizing, quantisation trade-offs, batching, and an honest projection of what it costs to run at your volume, which is frequently more than clients expect, and occasionally far less.",
    ],
  },
];

const SELFHOST_REASONS = [
  { title: "Data residency and confidentiality", desc: "Some data legitimately cannot leave your infrastructure, regulated sectors, government work, contractual obligations to your own clients, or a jurisdiction with strict residency rules. This is the strongest reason and the one that decides it most often.", icon: Lock },
  { title: "Cost at sustained volume", desc: "At a high, steady volume, renting the hardware costs less than paying for every request. That point is much higher than most people assume, as the example above shows, and it moves each time providers cut prices.", icon: TrendingDown },
  { title: "Control and stability", desc: "A self-hosted model doesn’t change underneath you. If you need output that’s identical in twelve months, you need a model that’s still there in twelve months.", icon: Anchor },
];

const ACCURACY_BLOCKS = [
  { title: "A test set from your real cases", desc: "Actual questions with agreed correct answers, built with your team, covering the normal cases and the awkward ones. This is the artefact everything else depends on." },
  { title: "Regression testing before every change", desc: "Prompt changes, retrieval changes, and model updates all get run against the test set first. Without this you’re changing a production system on instinct." },
  { title: "Monitoring after launch", desc: "Provider models get updated, your data changes, and your users ask things nobody anticipated. Accuracy drifts. Drift you can see is a maintenance task; drift you can’t see is a slow failure." },
  { title: "Coverage tracked as a list, not ignored", desc: "Every question the system couldn’t answer is logged. Once a month we decide what should have been answerable and close the gap. Coverage goes up over time rather than sitting where it launched." },
];

const COMPLIANCE_BUILD = [
  "Disclosure handled properly in the interface rather than buried in a footer.",
  "Decision logging so a system’s behaviour can be reconstructed after the fact.",
  "Documented data lineage, what the model saw, what it was trained or tuned on, where retrieval sourced from.",
  "Human oversight designed into the flow rather than added afterwards.",
  "Model and prompt versioning so you can say what was running on a given date.",
];

const ENGAGEMENT_MODELS = [
  { label: "Fixed scope", bestFor: "A defined build with clear boundaries", commitment: "Per project", youGet: "Written scope, fixed price, fixed date", typical: "Proof of concept, first production build, migration", from: "Scoped and quoted on a call" },
  { label: "Monthly retainer", bestFor: "Ongoing development on a system in production", commitment: "Rolling monthly", youGet: "A set capacity each month, reprioritised as you need", typical: "Evaluation, tuning, new sources, cost work", from: "Sized to your capacity needs" },
  { label: "Embedded team", bestFor: "Extending your own engineering team", commitment: "Rolling monthly", youGet: "Named engineers working in your process and tooling", typical: "Long-running AI programmes with in-house leadership", from: "Sized to your team" },
];

const SPOKES = [
  { title: "AI agents", desc: "Systems that complete a task end to end without a person in the loop.", href: "/services/ai-agent-development", icon: Bot },
  { title: "RAG chatbots", desc: "Answering from your own documents, with sources cited, for customers or staff.", href: "/services/rag-chatbot-development", icon: MessageCircle },
  { title: "AI assistants", desc: "An assistant that prepares work for your team inside Slack, Teams, or your own tools.", href: "/services/ai-assistants", icon: Sparkles },
  { title: "Document and invoice processing", desc: "Turning files into clean, validated, posted data.", href: "/services/document-invoice-processing", icon: FileText },
];

const FAQS = [
  {
    q: "What is included in custom LLM development services?",
    a: "Choosing and comparing models, connecting them to your data, writing and testing prompts, fine-tuning where it earns its cost, building the integrations, and hosting the result. We agree which of those you need first, then put the scope, the fixed price, and the delivery date in writing.",
  },
  {
    q: "Is custom generative AI better than ChatGPT or Copilot?",
    a: "Not for everyone. If your team drafts and summarises one item at a time and checks the result, a business subscription is cheaper and usually enough. Custom work is worth it when the task repeats many times a day, needs your own records with access rules, or has to put the result into another system.",
  },
  {
    q: "Can you still fine-tune an OpenAI model?",
    a: "Some of them, but not through OpenAI's own self-serve service, which closed on 15 December 2026. Microsoft Foundry still lists several OpenAI models it can tune, and open-weight models can be tuned too. Models already tuned with OpenAI keep working until their base model is retired. Most business projects need retrieval rather than fine-tuning, so check that first.",
  },
  {
    q: "How long does custom LLM development take?",
    a: "It depends on how many data sources and systems are involved, so we give a delivery date with the fixed price rather than a number here. The usual delays are getting access to data and agreeing what a correct answer is. Having both ready before the start saves the most time.",
  },
  {
    q: "Do you train a new model from scratch?",
    a: "Almost never, and you should be wary of anyone who suggests it for a business application. Starting from an existing model and adapting it to your data and task is faster, cheaper, and easier to keep up to date.",
  },
  {
    q: "Should we fine-tune a model?",
    a: "Probably not yet. Fine-tuning changes how a model behaves, not what it knows. If it needs to know your information, connect it to your documents instead. The best case for fine-tuning is moving a task that already works onto a smaller, cheaper model once the volume is high.",
  },
  {
    q: "Can we run a model on our own infrastructure?",
    a: "Yes, in your cloud, your region, or your own building. It’s the right call when data can’t go to any outside AI service, or when the volume is high and steady enough to beat paying per request. We’ll work out both costs with you, including the upkeep.",
  },
  {
    q: "Can a small firm have a private LLM?",
    a: "Yes, but you may not need to host one. A model used through your own AWS or Azure account keeps your data under a contract you already have, and you pay only for what you use. Hosting one yourself means renting a graphics card, at roughly $800 to $2,100 a month if it runs all the time, and having someone look after it.",
  },
  {
    q: "Is our data used to train models?",
    a: "No. We use API tiers with training disabled, or self-hosted models where the data never leaves your environment.",
  },
  {
    q: "How do you know the system is accurate?",
    a: "A test set built from your real cases, regression tests run before every change, and drift monitoring after launch. If a vendor’s answer to this question is a demo, that’s a warning rather than an answer.",
  },
  {
    q: "Does the EU AI Act apply to us?",
    a: "If you serve EU customers, some of it likely does, the Act’s general application and the Article 50 transparency duties took effect on 2 August 2026. Whether your system is high-risk is a legal question about your use case, and the high-risk obligations were deferred to December 2027 and August 2028. We build the logging, documentation, and disclosure the framework expects, and we’d rather over-document from the start than retrofit.",
  },
  {
    q: "What happens when models get better or cheaper?",
    a: "That’s the normal case, not the exception. We build the model layer behind an abstraction so switching is configuration, not a rewrite, and reviewing it is part of the monthly plan. Anyone building a production system on a single hard-coded provider in 2026 is creating work for themselves.",
  },
  {
    q: "How much does custom LLM development cost?",
    a: "Our custom software, with or without AI in it, typically runs from $8,000 to $45,000 or more, at a fixed price in writing before work starts. Seven other firms publish ranges from $10,000 to more than $150,000 for an AI system that answers from your own documents. Your data, the systems to connect, and how costly a wrong answer is decide where you land.",
  },
  {
    q: "How much does it cost to run?",
    a: "Often less than people expect. In our example of 60 questions every working day, the model costs between about $1 and $84 a month, depending on which one you use. Upkeep usually costs more than that: our monthly plans start at $249 after the first month. We estimate both before you commit.",
  },
  {
    q: "Who owns what you build?",
    a: "You do. Model weights where we’ve tuned them, code, prompts, pipelines, and documentation, transferred on final payment. It runs in your accounts. One limit to know about: if tuning runs through a provider's hosted service, the provider decides whether the tuned model can be moved elsewhere, so we check that before you commit.",
  },
  {
    q: "Do you have a published custom LLM case study?",
    a: "Not yet. Our two published case studies, Unified Accounting and PartsFlow, are data and integration projects, not language model builds. They show how we handle messy data and connected systems, which is a large part of this work. If you need a supplier with a published LLM project in your industry, we're not the right choice today.",
  },
  {
    q: "Can you take over a stalled build?",
    a: "Yes. We’d begin with an assessment of what exists, including telling you honestly if the right move is to rebuild rather than continue.",
  },
  {
    q: "How do you work with clients abroad?",
    a: "We’re in Ahmedabad, India, with 2–3 hours of daily overlap with US Eastern and UK working hours and a same-business-day response commitment on anything urgent. A written update every Friday plus a short Loom walkthrough.",
  },
];

const SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Generative AI & Custom LLM Development",
  provider: {
    "@type": "Organization",
    name: "Spaciva AI",
    url: "https://www.spaciva.tech",
  },
  areaServed: ["US", "GB", "IN", "AE"],
  description:
    "Model selection, retrieval, fine-tuning, evaluation, guardrails, and self-hosted deployment, the engineering layer underneath production AI systems. Fixed scope or retainer.",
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
    { "@type": "ListItem", position: 2, name: "Services", item: "https://www.spaciva.tech/services" },
    { "@type": "ListItem", position: 3, name: "Generative AI & Custom LLMs", item: "https://www.spaciva.tech/services/generative-ai-custom-llms" },
  ],
};

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">{children}</a>
  );
}

function StackTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = e.key === "ArrowRight" ? (active + 1) % STACK_TABS.length : (active - 1 + STACK_TABS.length) % STACK_TABS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="The stack, layer by layer" className="flex flex-wrap gap-2 mb-8" onKeyDown={onKeyDown}>
        {STACK_TABS.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => { tabRefs.current[i] = el; }}
            role="tab"
            id={`stack-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`stack-tabpanel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all border",
              active === i
                ? "bg-[#7C3AED] text-white border-[#7C3AED] shadow-md shadow-[#7C3AED]/20"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#C4B5FD] hover:text-[#7C3AED]"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid">
        {STACK_TABS.map((tab, i) => (
          <div
            key={tab.label}
            role="tabpanel"
            id={`stack-tabpanel-${i}`}
            aria-labelledby={`stack-tab-${i}`}
            aria-hidden={active !== i}
            className={cn(
              "[grid-area:1/1] transition-all duration-300 ease-out",
              active === i ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-1 pointer-events-none"
            )}
          >
            <div className="flex flex-col gap-4">
              {tab.body.map((p, idx) => (
                <p key={idx} className="text-slate-600 leading-relaxed">{p}</p>
              ))}
              {tab.highlight && (
                <p className="text-slate-700 leading-relaxed bg-[#F5F3FF] border border-[#7C3AED]/15 rounded-xl px-4 py-3">
                  {tab.highlight}
                </p>
              )}
              {tab.note && (
                <p className="text-sm text-slate-500 italic leading-relaxed border-t border-slate-100 pt-4">
                  {tab.note}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GenerativeAIClient() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white selection:bg-[#7C3AED]/30 selection:text-white font-sans overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <main>
      {/* Hero — Template C's inverted base: dark page, and the hero element is a layered
          architecture diagram built from plain divs (crisp at every size, no rasterisation),
          not a screenshot. The "Application" layer is greyed and links down to Section 9. */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#7C3AED]/15 via-[#0F172A] to-[#0F172A] -z-10" />

        <div className="max-w-7xl mx-auto px-5 lg:px-10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-rise max-w-[620px]">
              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/30 text-[#C4B5FD] text-xs font-bold uppercase tracking-widest mb-6">
                Generative AI &amp; Custom LLMs
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white">
                Custom generative AI and LLM development services
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-8 leading-relaxed">
                We build the engineering layer under your AI: model selection, retrieval, fine-tuning, evaluation, guardrails, and deployment, including self-hosted, where your data can&apos;t leave your environment. This is the part that decides whether an AI system holds up in production or quietly degrades after launch.
              </p>
              <p className="text-base text-white/60 mb-8 leading-relaxed">
                This page is for teams that already have a product, a dataset, or an AI system that needs engineering underneath it. If you want a specific job done, start with our <Link href="/services/ai-development" className="font-bold text-[#C4B5FD] hover:text-white transition-colors">AI development overview</Link>,{" "}
                <Link href="/services/ai-agent-development" className="font-bold text-[#C4B5FD] hover:text-white transition-colors">AI agents</Link> or{" "}
                <Link href="/services/workflow-automation" className="font-bold text-[#C4B5FD] hover:text-white transition-colors">workflow automation</Link> instead.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6">
                <AnimatedCtaButton href="/contact" label="Book a technical call" hoverLabel="Let's Talk" />
                <a href="#cost" className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#C4B5FD] transition-colors">
                  See what it costs
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <p className="text-sm font-semibold text-white/50">
                Fixed scope or retainer · You own the weights, the code, and the pipeline
              </p>
            </div>

            <div
              className="animate-rise w-full max-w-sm mx-auto lg:max-w-none"
              role="img"
              aria-label="Diagram: a layered technology stack, bottom to top. Infrastructure, then the model layer, then retrieval and context, then orchestration and tools, then evaluation and guardrails. Spaciva builds and owns all five of those layers. The application layer sits on top, agents, chatbots, and assistants, and is covered by the other service pages this page links down to."
            >
              <div className="bg-white/5 border border-white/10 rounded-[2rem] p-4 sm:p-6 backdrop-blur-sm">
                <div className="flex flex-col-reverse gap-2">
                  {STACK_LAYERS.map((layer) => (
                    <div
                      key={layer.label}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-4 py-3 border",
                        layer.covered
                          ? "bg-white/[0.07] border-white/10"
                          : "bg-transparent border-dashed border-white/15"
                      )}
                    >
                      <span className={cn(
                        "w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
                        layer.covered ? "bg-[#7C3AED] text-white" : "bg-white/5 text-white/30"
                      )}>
                        <layer.icon className="w-4.5 h-4.5" />
                      </span>
                      <div className="min-w-0">
                        {layer.href ? (
                          <Link href={layer.href} className="font-bold text-sm text-white/60 hover:text-white/70 transition-colors">
                            {layer.label}
                          </Link>
                        ) : (
                          <p className="font-bold text-sm text-white">{layer.label}</p>
                        )}
                        <p className={cn("text-xs leading-snug", layer.covered ? "text-white/70" : "text-white/60")}>{layer.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content column + sticky spec panel — the panel runs from here through the
          engagement-model section, then stops (per the source spec: "below the hero to the
          pricing section"). Below 1200px it collapses into a plain card placed above the FAQ,
          rather than disappearing. */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16 md:py-20">
        <div className="min-[1200px]:grid min-[1200px]:grid-cols-[1fr_300px] min-[1200px]:gap-14">
          <div className="flex flex-col gap-16 md:gap-24 min-w-0">
            {/* Plain answer to "what is custom generative AI?", the search this page is shown for most */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">What is custom generative AI?</h2>
              <p className="text-slate-600 leading-relaxed mb-4 max-w-[720px]">
                Custom generative AI is a system that writes, answers, or summarises using your own information, rules, and tone, and works inside the software you already use. It rarely means training a new model. Most of the custom work goes into connecting an existing model to your data, testing it on real cases, and controlling what it&apos;s allowed to do.
              </p>
              <h3 className="text-lg font-bold text-slate-900 mb-3">What do custom LLM development services include?</h3>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                An LLM (large language model) is the part that reads and writes text. Custom LLM development services cover choosing one, connecting it to your data and software, testing its answers, and hosting it safely. Here&apos;s what a project can include. Few need every row.
              </p>
              <PlainTable
                head={["Part of the work", "What you get"]}
                rows={[
                  ["Model choice", "Several models compared on your own examples for quality, speed, and running cost"],
                  ["Your data", "Search across your documents and records, with sources shown and access permissions respected"],
                  ["Tone and format", "Prompts, templates, and, where it's worth it, a model fine-tuned for one specific task"],
                  ["Connections", "The AI working inside your product, CRM, help desk, or internal tools"],
                  ["Testing", "A set of real cases with agreed answers, run again before every change"],
                  ["Hosting", "A provider's API with training switched off, or a model running in your own cloud or building"],
                ]}
              />
              <p className="text-slate-600 leading-relaxed max-w-[720px]">
                Comparing companies first? <Link href="/guides/choosing-ai-development-company" className="font-bold text-[#7C3AED] hover:underline">Our guide to choosing an AI development company</Link> lists the questions to ask any of us.
              </p>
            </section>

            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">When is a ready-made AI tool enough?</h2>
              <p className="text-slate-600 leading-relaxed mb-4 max-w-[720px]">
                If each person works on their own text and checks the result themselves, a business subscription to ChatGPT, Claude, Gemini, or Microsoft Copilot is usually enough. Try that first. It costs far less than a build and is easier to stop.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">Custom work starts to make sense when one or more of these is true:</p>
              <ul className="flex flex-col gap-3 mb-8 max-w-[720px]">
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span>The same task comes up many times a day, and copying text in and out has become the slow part.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span>Answers must come from your own records, and different people are allowed to see different things.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span>The result has to land in another system, such as a CRM, a help desk, or your own product.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span>You need the same format every time, and a way to prove how often the answer is right.</span>
                </li>
              </ul>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">A made-up example</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  An insurance broker with 40 staff gets 60 emailed questions a day about policy wording. Staff search through PDFs to answer each one. A custom system searches the approved wordings, drafts a reply inside the help desk with the page it came from, and waits for a person to send it. No model is trained. It needs an existing model, search over the documents, one connection, and about 50 past questions with agreed answers to test against.
                </p>
                <p className="text-slate-700 text-sm leading-relaxed font-semibold border-t border-slate-200 pt-4">
                  If the same broker got five questions a day, a subscription and a well-organised folder would do the job. We&apos;d say so.
                </p>
              </div>
            </section>

            {/* The full comparison of the five approaches lives in the RAG vs fine-tuning guide. This
                page gives the short answer and links out, so the two don't compete in search. */}
            <section id="decision-framework" className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl scroll-mt-24">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Do you need a custom LLM at all?</h2>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                Usually not. Most business needs are met by an existing model with good instructions and search over your own documents, which is called retrieval or RAG. When the answer sits in a live system, such as an order or a booking, the model also needs permission to look it up there.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                Fine-tuning comes after those. It adjusts how a model behaves, so it suits a task that already works, runs often, and could move to a smaller, cheaper model. It&apos;s the wrong tool for facts that change. Training a model from nothing almost never makes sense for a business.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                Start with the simplest option that passes your tests. <Link href="/guides/rag-vs-fine-tuning-vs-prompting" className="font-bold text-[#7C3AED] hover:underline">Our RAG, fine-tuning, and prompting guide</Link> compares all five and ends with a quick way to decide.
              </p>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Fine-tuning options changed in December 2026</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">
                  OpenAI <a href="https://developers.openai.com/api/docs/deprecations" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">closed its self-serve fine-tuning service</a> on 15 December 2026. Models already tuned there keep working until the base model underneath them is retired. Other routes remain: Microsoft still <a href="https://learn.microsoft.com/en-us/azure/foundry/fine-tuning/overview" target="_blank" rel="noreferrer" className="font-bold text-[#7C3AED] hover:underline">lists models you can tune in Foundry</a>, including some of OpenAI&apos;s, and open-weight models can be tuned on hardware you control.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  If a proposal in front of you includes fine-tuning, ask which model, where the tuning runs, and what happens when that model is retired. Checked 1 January 2027.
                </p>
              </div>
            </section>

            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl scroll-mt-24">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">How does a custom LLM project run?</h2>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[720px]">
                The test comes before the build. That way, you judge the system on your own cases, not on a demo.
              </p>
              <ol className="grid sm:grid-cols-2 gap-x-10 gap-y-7">
                {PROJECT_STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span aria-hidden="true" className="w-8 h-8 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] text-sm font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">{step.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Cost. Our range is the one already published on the AI development and cost pages.
                Other firms' ranges and the model and GPU prices were read from the linked pages on
                1 January 2027. Example: 60 questions x 22 days = 1,320 a month, 6,000 tokens in and
                400 out each, so 7.92M in and 0.528M out. GPU: $2.89 x 730 hours. */}
            <section id="cost" className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl scroll-mt-24">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">What does custom generative AI cost?</h2>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                There are two bills: building it, and running it for as long as you use it. Ask every company for both.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                Our custom software, with or without AI in it, typically runs from $8,000 to $45,000 or more. You get a fixed price in writing before work starts. These four things move it most:
              </p>
              <PlainTable
                head={["What decides it", "Keeps cost down", "Pushes cost up"]}
                rows={[
                  ["Your data", "One clean, current source", "Many sources, scans, or conflicting versions"],
                  ["Connections", "One system with a good API", "Several systems, or one with no API"],
                  ["Cost of a wrong answer", "A person checks before it's used", "It acts alone, or the output is regulated"],
                  ["Hosting", "A provider's API", "A model on your own servers"],
                ]}
              />

              <h3 className="text-lg font-bold text-slate-900 mt-10 mb-3">What do other companies charge?</h3>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                These seven firms publish price ranges in their own cost guides. They all sell this work, and these are estimates, not quotes.
              </p>
              <PlainTable
                head={["Company", "AI that answers from your documents", "With fine-tuning"]}
                rows={[
                  [<Ext key="l" href="https://www.raftlabs.com/blog/generative-ai-development-cost">RaftLabs</Ext>, "$10,000 to $20,000 for an internal tool", "Adds $15,000 to $20,000"],
                  [<Ext key="l" href="https://zignuts.com/blog/llm-development-cost">Zignuts</Ext>, "$15,000 to $60,000", "Adds 30% to 60%"],
                  [<Ext key="l" href="https://uvik.net/blog/ai-development-cost/">Uvik</Ext>, "$25,000 to $120,000", "$50 to $20,000 or more for the tuning itself"],
                  [<Ext key="l" href="https://intelliarts.com/blog/custom-large-language-model-development-cost/">Intelliarts</Ext>, "$30,000 to $80,000", "$80,000 to $250,000"],
                  [<Ext key="l" href="https://redwerk.com/blog/how-to-build-private-llm/">Redwerk</Ext>, "$40,000 to $100,000, hosted privately", "Same range"],
                  [<Ext key="l" href="https://sfailabs.com/guides/custom-llm-application-cost">SFAI Labs</Ext>, "About $50,000", "Up to $120,000"],
                  [<Ext key="l" href="https://ideausher.com/blog/generative-ai-development-cost/">Idea Usher</Ext>, "$50,000 to $150,000 or more", "Adds $20,000 to $70,000"],
                ]}
              />
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                If you only need a process automated, rather than a system built, prices are lower. <Link href="/guides/ai-automation-cost" className="font-bold text-[#7C3AED] hover:underline">Our AI automation cost guide</Link> covers those.
              </p>

              <h3 className="text-lg font-bold text-slate-900 mt-10 mb-3">What does it cost to run?</h3>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                Take the insurance broker from the example above. At 60 questions every working day, that&apos;s 1,320 a month. Models charge by the token, a piece of a word. Say each question sends 6,000 tokens, mostly policy pages, and gets 400 back.
              </p>
              <PlainTable
                head={["What runs it", "Price", "Per month"]}
                rows={[
                  ["A small model", "$0.10 in and $0.50 out, per million tokens", "About $1"],
                  ["A mid-priced model", "$2 in and $10 out, per million tokens", "About $21"],
                  ["A top model", "$8 in and $40 out, per million tokens", "About $84"],
                  ["Your own model on one rented graphics card", "$2.89 an hour, running all the time", "About $2,110"],
                ]}
              />
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                <Ext href="https://developers.openai.com/api/docs/pricing">OpenAI</Ext> and <Ext href="https://platform.claude.com/docs/en/about-claude/pricing">Anthropic</Ext> both list models at these three prices. The graphics card is an 80 GB H100 from <Ext href="https://www.runpod.io/pricing">Runpod</Ext>. All checked 1 January 2027. Testing, search, and storage add a little more.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                At the mid price, this broker would need about 100 times as many questions, or 6,000 a day, before the model bill matched the rent on that card. That&apos;s before paying anyone to look after it.
              </p>
              <p className="text-slate-600 leading-relaxed mb-10 max-w-[720px]">
                For most small firms, upkeep costs more than the model does. Our first month of monitoring is included. After that, <Link href="/services/ai-monitoring-maintenance" className="font-bold text-[#7C3AED] hover:underline">monthly plans</Link> start at $249, and a larger system may need a larger plan.
              </p>
              <h3 className="text-lg font-bold text-slate-900 mb-5">Three ways to engage</h3>

              <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0]">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="bg-slate-100 border-b border-[#E2E8F0]">
                      <th scope="col" className="sticky left-0 bg-slate-100 px-5 py-4 text-sm font-bold text-slate-900 whitespace-nowrap"></th>
                      {ENGAGEMENT_MODELS.map((m) => (
                        <th key={m.label} scope="col" className="px-5 py-4 text-sm font-bold text-slate-900 whitespace-nowrap">{m.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#E2E8F0]">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">Best for</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm text-slate-600 align-top">{m.bestFor}</td>)}
                    </tr>
                    <tr className="border-b border-[#E2E8F0]">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">Commitment</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm text-slate-600 align-top">{m.commitment}</td>)}
                    </tr>
                    <tr className="border-b border-[#E2E8F0]">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">You get</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm text-slate-600 align-top">{m.youGet}</td>)}
                    </tr>
                    <tr className="border-b border-[#E2E8F0]">
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">Typical use</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm text-slate-600 align-top">{m.typical}</td>)}
                    </tr>
                    <tr>
                      <th scope="row" className="sticky left-0 bg-white px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 align-top whitespace-nowrap">Pricing</th>
                      {ENGAGEMENT_MODELS.map((m) => <td key={m.label} className="px-5 py-4 text-sm font-bold text-[#7C3AED] align-top">{m.from}</td>)}
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-8 text-slate-600 leading-relaxed max-w-[720px]">
                Model and infrastructure costs are yours and billed by your provider. We estimate them with you before you commit and tell you when a choice would change them a lot.
              </p>
            </section>

            {/* What we work with — tabbed stack breakdown, all panels in the DOM on load */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <div className="mb-10">
                <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-bold uppercase tracking-widest mb-4">
                  The Stack
                </div>
                <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">What goes into a custom LLM system?</h2>
              </div>
              <StackTabs />
            </section>

            {/* Private data. Provider statements read from the linked pages on 1 January 2027. */}
            <section id="private-data" className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl scroll-mt-24">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Can you use AI on confidential client data?</h2>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                Often, yes. First check what your client contracts and your regulator allow. Then pick the simplest option that meets those rules. Each step down this table gives you more control and more work.
              </p>
              <PlainTable
                head={["Option", "Where your data goes", "Suits"]}
                rows={[
                  ["A provider's business API", "To the provider, which may keep logs for a limited time", "Most projects"],
                  ["The same API, with no logs kept", "To the provider, under terms you have to be approved for", "Contracts that forbid storage"],
                  ["A model in your own cloud account", "To AWS or Microsoft, under your contract with them", "Firms already using AWS or Azure"],
                  ["A model you host yourself", "Nowhere outside the servers you control", "Data that no outside AI service may see"],
                ]}
              />
              <h3 className="text-lg font-bold text-slate-900 mt-10 mb-3">Will they train on your data?</h3>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                Not by default on the business services we&apos;d use. OpenAI says <Ext href="https://developers.openai.com/api/docs/guides/your-data">data sent to its API isn&apos;t used for training</Ext> unless you opt in, and it keeps monitoring logs for up to 30 days, or longer if the law requires. Anthropic says the same about training for <Ext href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training">its commercial products</Ext>, and that it <Ext href="https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data">deletes API data within 30 days</Ext>, with some exceptions.
              </p>
              <h3 className="text-lg font-bold text-slate-900 mt-10 mb-3">What changes in your own cloud account?</h3>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                The company that made the model is kept out. AWS says <Ext href="https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html">model makers can&apos;t see prompts or answers on Amazon Bedrock</Ext>. Microsoft says the same for <Ext href="https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy">models sold by Azure</Ext>.
              </p>
              <p className="text-slate-600 leading-relaxed max-w-[720px]">
                Two settings can undo that, so check them. On Azure, a &quot;Global&quot; deployment may process your data in any country where the model runs. On Bedrock, a gateway can be set to pass requests to an outside company. All checked 1 January 2027.
              </p>
            </section>

            {/* Self-hosting — two-column, reasons left, what it takes on right */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl scroll-mt-24">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Should you run your own private LLM?</h2>
              <p className="text-slate-600 leading-relaxed mb-10 max-w-[720px]">
                Only for a clear reason. Running your own model means renting or buying the hardware and keeping it working. There are three good reasons to take that on.
              </p>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="flex flex-col gap-7">
                  {SELFHOST_REASONS.map((item) => (
                    <div key={item.title}>
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-8 h-8 rounded-lg bg-[#7C3AED]/10 flex items-center justify-center shrink-0">
                          <item.icon className="w-4 h-4 text-[#7C3AED]" />
                        </span>
                        <h3 className="font-bold text-slate-900">{item.title}</h3>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-3">What you take on</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    You pay for the hardware whether it&apos;s busy or idle, and you handle every upgrade and outage. The best commercial models are generally still more capable than what you can practically host, so on hard tasks you may give up quality for control. Check the licence too, because some downloadable models limit business use.
                  </p>
                  <p className="text-slate-700 text-sm leading-relaxed font-semibold border-t border-slate-200 pt-5">
                    Often only one kind of data has to stay in-house. Sending that to your own model, and everything else to a provider, usually costs less than hosting it all.
                  </p>
                </div>
              </div>
            </section>

            {/* How you know it works — tight, four short blocks, between two heavy sections */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3 text-slate-900">How do you know the answers are right?</h2>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-[680px]">Ask a vendor how they&apos;ll know the system is working and listen carefully to the answer. If it&apos;s a demo, that isn&apos;t an answer.</p>

              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                {ACCURACY_BLOCKS.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-bold text-slate-900 mb-1.5 text-sm">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mt-8 max-w-[680px]">
                Keep the test set in your own files, not only in a provider&apos;s tool. OpenAI, for example, <Ext href="https://developers.openai.com/api/docs/deprecations">set 30 November 2026 as the closing date</Ext> for its testing dashboard.
              </p>
            </section>

            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">What do you need to have ready?</h2>
              <p className="text-slate-600 leading-relaxed mb-5 max-w-[720px]">
                Less than most people expect. You don&apos;t need a data team or a huge dataset. You need one clear task, real examples of it done well, and a person who can say what a right answer looks like.
              </p>
              <ul className="flex flex-col gap-3 mb-8 max-w-[720px]">
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">One task to start with.</span> &quot;Draft replies to policy questions&quot; can be built and tested. &quot;Use AI in customer service&quot; can&apos;t.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">Real examples.</span> Around 50 past cases with the correct result is a useful start for a test set. Include the awkward ones.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">Access to the source.</span> The documents, database, or software the answers come from, and a note of which version is current.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">A decision maker.</span> Someone on your side who settles disagreements about what counts as correct.</span>
                </li>
                <li className="text-slate-600 leading-relaxed flex gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2.5 shrink-0" />
                  <span><span className="font-bold text-slate-900">Your rules on data.</span> What can&apos;t leave your systems, and any promises you&apos;ve made to your own clients.</span>
                </li>
              </ul>
              <p className="text-slate-600 leading-relaxed max-w-[720px]">
                Missing most of these? A <Link href="/services/discovery-sprint" className="font-bold text-[#7C3AED] hover:underline">discovery sprint</Link> works them out first and leaves you with a written scope you can take to any developer.
              </p>
            </section>

            {/* Compliance — EU AI Act. Verified against multiple independent sources on
                2026-08-24, and dates rechecked on 2027-01-01 against the European Commission's AI
                Act timeline. Visible "last reviewed" stamp per the source spec's build notes. */}
            <section className="bg-white text-[#0F172A] rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-2xl">
              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-widest mb-6">
                <Info className="w-3.5 h-3.5 mr-1.5 -ml-0.5" /> Last reviewed {LAST_REVIEWED} · not legal advice
              </div>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-6 text-slate-900">What the EU AI Act means for what we build</h2>
              <p className="text-sm text-slate-500 italic mb-8 max-w-[720px]">This is a summary of the engineering implications, not legal advice, take your own.</p>

              <div className="text-slate-600 leading-relaxed space-y-5 mb-8 max-w-[720px]">
                <p>If you serve customers in the EU, this is live now rather than upcoming. It can apply to UK and US businesses too, when their system or its output is used in the EU.</p>
                <p><span className="font-bold text-slate-900">Already in force.</span> Prohibited practices have applied since February 2025. Obligations on general-purpose AI model providers have applied since August 2025. The Act&apos;s general application, and the Article 50 transparency duties, took effect on <span className="font-bold text-slate-900">2 August 2026</span>. Article 50 is the one that catches ordinary business systems: it covers disclosure when a person is interacting with an AI, and the marking of AI-made content. Systems already on the market before that date had until <span className="font-bold text-slate-900">2 December 2026</span> to add the marking.</p>
                <p><span className="font-bold text-slate-900">Deferred, not cancelled.</span> The Digital Omnibus on AI, adopted as Regulation (EU) 2026/1744 and in force from 27 July 2026, pushed the high-risk obligations back: stand-alone high-risk systems under Annex III to <span className="font-bold text-slate-900">2 December 2027</span>, and high-risk AI embedded in already-regulated products under Annex I to <span className="font-bold text-slate-900">2 August 2028</span>. These are fixed dates, not conditional ones. The Commission keeps <Ext href="https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act">an official timeline</Ext>.</p>
                <p><span className="font-bold text-slate-900">The trap in that deferral.</span> High-risk documentation describes design decisions being made now. Writing it down as you build is far easier than piecing it together later from a live system. If there&apos;s any prospect your system lands in a high-risk category, the cheap moment to start documenting is the moment you start building.</p>
              </div>

              <h3 className="font-bold text-slate-900 mb-4">What we build to support it</h3>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-8">
                {COMPLIANCE_BUILD.map((item) => (
                  <li key={item} className="text-slate-600 text-sm leading-relaxed flex gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <blockquote className="border-l-4 border-[#7C3AED] bg-[#F5F3FF] rounded-r-2xl px-6 py-6 text-slate-800 leading-relaxed">
                Whether a specific system falls into a high-risk category is a legal question about your use case, not a technical one. We&apos;ll build to whatever standard your counsel sets, and we&apos;d rather build to the stricter interpretation from the start than retrofit.
              </blockquote>
            </section>

            {/* Mobile/tablet spec panel — collapses here (above the FAQ) below 1200px rather
                than disappearing, per the source spec. */}
            <div className="min-[1200px]:hidden">
              <SpecPanel items={SPEC_ITEMS} />
            </div>
          </div>

          <aside className="hidden min-[1200px]:block">
            <div className="sticky top-32">
              <SpecPanel items={SPEC_ITEMS} />
            </div>
          </aside>
        </div>
      </div>

      {/* What we build on top — the hub-to-spoke routing section, structurally the most
          important on the page. Equal-weight cards, real routes (not the source doc's guessed
          /services/ai-chatbots-rag, which isn't the live URL for that page). */}
      <section id="what-we-build-on-top" className="max-w-7xl mx-auto px-5 lg:px-10 py-16 md:py-24 scroll-mt-24">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-white">This is the foundation. Here&apos;s what usually sits on it.</h2>
          <p className="text-lg text-white/60">Most people arriving here have a problem rather than a model requirement. If one of these is yours, the specific page will be more useful than this one.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {SPOKES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
            >
              <Link
                href={item.href}
                className="group flex flex-col h-full bg-white/[0.06] border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#7C3AED]/40 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#7C3AED]/20 flex items-center justify-center mb-5">
                  <item.icon className="w-5 h-5 text-[#C4B5FD]" />
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{item.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 font-bold text-[#C4B5FD] text-sm">
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-white/60 max-w-[680px]">
          If you&apos;re not sure which, that&apos;s a good first call. The layer described on this page is the same underneath all four, so the question is only which application actually solves your problem, and that&apos;s usually clear within twenty minutes.
        </p>
      </section>

      {/* FAQ — plain two-column list directly on the dark base, not an accordion. Template C
          deliberately doesn't reuse Template A's accordion pattern, per the source spec. */}
      <section className="max-w-5xl mx-auto px-5 lg:px-10 py-16 md:py-24 border-t border-white/10">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-12 text-white">Common questions</h2>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
          {FAQS.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-bold text-white mb-2">{faq.q}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-white/60 text-sm max-w-[680px] mx-auto text-center">
          <Link href="/services/ai-monitoring-maintenance" className="font-bold text-[#C4B5FD] hover:underline">See what the monthly plan actually covers</Link> once a model is in production.
        </p>
      </section>

      {/* Closing CTA — Template C's third distinct treatment: a light bordered card on the
          dark base, rather than Template A's full-bleed dark band or Template B's tinted panel. */}
      <section className="max-w-4xl mx-auto px-5 lg:px-10 py-16 md:py-24">
        <div className="bg-white text-[#0F172A] rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-16 text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-6 text-slate-900">
            Bring us the problem, not the architecture.
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto">
            Book a technical call. Tell us what you&apos;re trying to build and we&apos;ll tell you what it needs, roughly what it costs to build and to run, and where the hard parts are. If a ready-made tool would do, we&apos;ll say so.
          </p>
          <div className="flex justify-center">
            <AnimatedCtaButton href="/contact" label="Book a technical call" hoverLabel="Let's Talk" />
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
