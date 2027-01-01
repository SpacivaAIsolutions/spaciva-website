"use client";

import { useId, useRef, useState } from "react";
import { compareOffshore, dollars, offshoreVerdict } from "@/lib/offshore-tax";
import { track } from "@/lib/track";

type Field = "offshore" | "us" | "rate" | "growth";

const FIELDS: { name: Field; label: string; hint?: string; step: number; max: number }[] = [
  { name: "offshore", label: "Offshore quote ($)", hint: "Only the part that counts as building software abroad.", step: 500, max: 1e9 },
  { name: "us", label: "US quote for the same work ($)", hint: "Leave it empty to see the US price that would match.", step: 500, max: 1e9 },
  { name: "rate", label: "Your tax rate (%)", hint: "The rate on your next dollar of profit. Ask your CPA.", step: 1, max: 60 },
  { name: "growth", label: "What spare cash earns you each year (%)", hint: "The interest rate on your business loan works too.", step: 0.5, max: 50 },
];

const START: Record<Field, string> = { offshore: "15000", us: "", rate: "25", growth: "8" };
const CONTROL = "mt-2 w-full rounded-xl border border-slate-400 bg-white px-3 py-2.5 text-base text-slate-900 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]";

const read = (text: string, max: number) => Math.min(max, Math.max(0, Number.parseFloat(text) || 0));

export default function OffshoreCalculator() {
  const id = useId();
  const used = useRef(false);
  const [values, setValues] = useState(START);

  // Counts that the calculator was used, never what was typed.
  const countUse = () => {
    if (used.current) return;
    used.current = true;
    track("calculator_used");
  };

  const input = {
    offshore: read(values.offshore, 1e9),
    us: read(values.us, 1e9),
    rate: read(values.rate, 60),
    growth: read(values.growth, 50),
  };
  const result = compareOffshore(input);
  const { title, why } = offshoreVerdict(input, result);

  const rows = [
    ["Deducted in year one, offshore", dollars(result.firstYearDeduction)],
    ["Extra tax in year one, offshore", dollars(result.extraTaxYearOne)],
    ["What the delay costs you", dollars(result.delayCost)],
    ["Offshore cost after tax", dollars(result.offshoreCost)],
    result.usCost === null
      ? ["US price that costs the same", dollars(result.matchingUsPrice)]
      : ["US cost after tax", dollars(result.usCost)],
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 items-start mb-5">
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
      </div>

      <div className="rounded-3xl border border-[#7C3AED]/30 bg-[#F5F3FF] p-5 md:p-6 md:sticky md:top-28">
        <div aria-live="polite">
          <p className="!mb-2 text-xl md:text-2xl font-extrabold tracking-tight !leading-snug !text-slate-900">{title}</p>
          <p className="!mb-0">{why}</p>
        </div>
        <dl className="mt-5">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-3 border-t border-[#7C3AED]/20">
              <dt className="text-slate-700">{label}</dt>
              <dd className="font-bold text-slate-900 tabular-nums text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
