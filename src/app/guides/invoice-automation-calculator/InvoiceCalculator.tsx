"use client";

import { useId, useRef, useState } from "react";
import Link from "@/components/SiteLink";
import { calculate, money, verdict } from "@/lib/invoice-calculator";
import { track } from "@/lib/track";

type Field = "volume" | "minutes" | "rate" | "share" | "build";

const FIELDS: { name: Field; label: string; hint?: string; step: number; max?: number }[] = [
  { name: "volume", label: "Invoices you enter each month", step: 1 },
  { name: "minutes", label: "Minutes to enter one invoice", hint: "Open, read, type, check, and file it. Time a few to get your real number.", step: 0.5 },
  { name: "rate", label: "Hourly cost of the person doing it ($)", hint: "Pay plus taxes and benefits.", step: 1 },
  { name: "share", label: "Share that needs no typing afterwards (%)", hint: "The rest still goes to a person to check.", step: 5, max: 100 },
  { name: "build", label: "One-off build price ($), if you have a quote", hint: "Leave it empty to see the most a build should cost you.", step: 100 },
];

// Prices as published on /services/ai-monitoring-maintenance.
const PLANS = [
  { price: 249, label: "Essentials, $249 a month" },
  { price: 599, label: "Standard, $599 a month" },
  { price: 1499, label: "Partner, $1,499 a month" },
  { price: 0, label: "None" },
];

const START: Record<Field, string> = { volume: "400", minutes: "6", rate: "30", share: "70", build: "" };
const CONTROL = "mt-2 w-full rounded-xl border border-slate-400 bg-white px-3 py-2.5 text-base text-slate-900 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]";

const read = (text: string, max = Infinity) => Math.min(max, Math.max(0, Number.parseFloat(text) || 0));
const whole = (n: number) => Math.round(n).toLocaleString("en-US");

export default function InvoiceCalculator() {
  const id = useId();
  const used = useRef(false);
  const [values, setValues] = useState(START);
  const [plan, setPlan] = useState(PLANS[0].price);

  // Counts that the calculator was used, never what was typed.
  const countUse = () => {
    if (used.current) return;
    used.current = true;
    track("calculator_used");
  };

  const input = {
    volume: read(values.volume),
    minutes: read(values.minutes),
    rate: read(values.rate),
    share: read(values.share, 100),
    build: read(values.build),
    plan,
  };
  const result = calculate(input);
  const { title, why } = verdict(input, result);

  const rows = [
    ["Hours spent entering invoices each year", whole(result.hoursNow)],
    ["What that costs each year", money(result.costNow)],
    ["Hours you'd get back each year", whole(result.hoursSaved)],
    ["Saved each month after the care plan", money(result.netMonth)],
    result.firstYear === null
      ? ["Most a build could cost to pay back in a year", money(result.breakEvenBuild)]
      : ["First-year result after the build price", money(result.firstYear)],
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 items-start">
      <div className="rounded-3xl border border-[#E2E8F0] p-5 md:p-6 space-y-5">
        {FIELDS.map((f) => (
          <div key={f.name}>
            <label htmlFor={`${id}-${f.name}`} className="block font-bold text-slate-900">{f.label}</label>
            {f.hint && <span id={`${id}-${f.name}-hint`} className="block text-sm text-slate-600">{f.hint}</span>}
            <input
              id={`${id}-${f.name}`}
              aria-describedby={f.hint ? `${id}-${f.name}-hint` : undefined}
              type="number"
              inputMode="decimal"
              min={0}
              max={f.max}
              step={f.step}
              value={values[f.name]}
              onChange={(e) => {
                const text = e.target.value;
                setValues((v) => ({ ...v, [f.name]: text }));
                countUse();
              }}
              className={CONTROL}
            />
          </div>
        ))}
        <div>
          <label htmlFor={`${id}-plan`} className="block font-bold text-slate-900">Monthly care plan</label>
          <select
            id={`${id}-plan`}
            value={plan}
            onChange={(e) => {
              setPlan(Number(e.target.value));
              countUse();
            }}
            className={CONTROL}
          >
            {PLANS.map((p) => (
              <option key={p.price} value={p.price}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-3xl border border-[#7C3AED]/30 bg-[#F5F3FF] p-5 md:p-6 md:sticky md:top-28">
        <div aria-live="polite">
          <p className="!mb-2 text-xl md:text-2xl font-extrabold tracking-tight !leading-snug !text-slate-900">{title}</p>
          <p className="!mb-0">{why}</p>
        </div>
        <dl className="my-5">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-3 border-t border-[#7C3AED]/20">
              <dt className="text-slate-700">{label}</dt>
              <dd className="font-bold text-slate-900 tabular-nums text-right">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href="/contact">Check these numbers with an engineer</Link>
      </div>
    </div>
  );
}
