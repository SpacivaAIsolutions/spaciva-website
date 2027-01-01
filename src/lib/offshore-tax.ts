// The sums behind /guides/section-174-offshore-software-development.
// Assumes a 12-month tax year and enough profit to use every deduction.

const YEARS = 15; // Section 174(a)(2)(B)

export type OffshoreInput = {
  offshore: number; // price of the work done outside the US, dollars
  us: number; // US quote, dollars; 0 when the visitor has none yet
  rate: number; // tax rate, percent
  growth: number; // yearly return on spare cash, percent
};

export type OffshoreResult = {
  firstYearDeduction: number;
  // Extra tax paid in year one compared with deducting the whole price at once.
  extraTaxYearOne: number;
  // What the slower deduction costs, in today's money.
  delayCost: number;
  offshoreCost: number; // after tax, in today's money
  usCost: number | null;
  // The US price that would cost the same after tax.
  matchingUsPrice: number;
  // How far below the US price the offshore one has to be, percent.
  discountNeeded: number;
};

export function compareOffshore({ offshore, us, rate, growth }: OffshoreInput): OffshoreResult {
  const tax = rate / 100;
  const yearly = offshore / YEARS;
  const firstYearDeduction = yearly / 2; // the midpoint rule gives six months in year one

  let taxSaved = firstYearDeduction * tax;
  for (let year = 1; year <= YEARS; year++) {
    const deduction = year === YEARS ? yearly / 2 : yearly;
    taxSaved += (deduction * tax) / (1 + growth / 100) ** year;
  }

  const offshoreCost = offshore - taxSaved;
  const matchingUsPrice = offshoreCost / (1 - tax);
  return {
    firstYearDeduction,
    extraTaxYearOne: (offshore - firstYearDeduction) * tax,
    delayCost: offshore * tax - taxSaved,
    offshoreCost,
    usCost: us > 0 ? us * (1 - tax) : null,
    matchingUsPrice,
    discountNeeded: matchingUsPrice > 0 ? (1 - offshore / matchingUsPrice) * 100 : 0,
  };
}

export const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

export function offshoreVerdict(input: OffshoreInput, r: OffshoreResult): { title: string; why: string } {
  if (input.offshore === 0) return { title: "Add the offshore quote to see a result", why: "Use only the part your CPA would treat as software development." };
  if (r.usCost === null) {
    return {
      title: `A US quote below about ${dollars(r.matchingUsPrice)} would cost you less`,
      why: "That's after tax, in today's money. Above it, the offshore quote costs less.",
    };
  }

  const gap = r.usCost - r.offshoreCost;
  if (Math.abs(gap) < input.offshore * 0.02) return { title: "They cost about the same after tax", why: "Choose on the work, the working hours, and who you trust to support it." };
  if (gap > 0) return { title: `The offshore quote costs about ${dollars(gap)} less`, why: "That's after tax, in today's money. You'd deduct far less in year one, so check your cash too." };
  return { title: `The US quote costs about ${dollars(-gap)} less`, why: input.us > input.offshore ? "That's after tax, in today's money. The slower deduction cancels the lower offshore price." : "That's after tax, in today's money." };
}
