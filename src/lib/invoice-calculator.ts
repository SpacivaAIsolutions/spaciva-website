export type CalculatorInput = {
  volume: number; // invoices a month
  minutes: number; // minutes to enter one
  rate: number; // hourly cost, dollars
  share: number; // percent needing no manual typing afterwards
  plan: number; // monthly care plan, dollars
  build: number; // one-off build price, dollars; 0 when the visitor has no quote yet
};

export type CalculatorResult = {
  hoursNow: number;
  costNow: number;
  hoursSaved: number;
  netMonth: number;
  // The most a build could cost and still pay for itself within a year.
  breakEvenBuild: number;
  paybackMonths: number | null;
  firstYear: number | null;
};

export function calculate({ volume, minutes, rate, share, plan, build }: CalculatorInput): CalculatorResult {
  const hoursNow = ((volume * minutes) / 60) * 12;
  const hoursSaved = (hoursNow * share) / 100;
  const netMonth = (hoursSaved * rate) / 12 - plan;
  return {
    hoursNow,
    costNow: hoursNow * rate,
    hoursSaved,
    netMonth,
    breakEvenBuild: Math.max(0, netMonth * 12),
    paybackMonths: build > 0 && netMonth > 0 ? build / netMonth : null,
    firstYear: build > 0 ? netMonth * 12 - build : null,
  };
}

export const money = (n: number) => {
  const rounded = Math.round(Math.abs(n));
  return `${n < 0 && rounded > 0 ? "-" : ""}$${rounded.toLocaleString("en-US")}`;
};

const OFF_THE_SHELF = "An off-the-shelf invoice tool, or a small change to how invoices arrive, will probably cost you less.";

export function verdict(input: CalculatorInput, r: CalculatorResult): { title: string; why: string } {
  if (r.costNow === 0) return { title: "Add your numbers to see a result", why: "Start with how many invoices you enter each month." };
  if (r.netMonth <= 0) return { title: "Not worth a custom build at these numbers", why: OFF_THE_SHELF };

  if (r.paybackMonths !== null) {
    const months = Math.max(1, Math.ceil(r.paybackMonths));
    if (months <= 12) return { title: `Worth a closer look: it pays back in about ${months} month${months === 1 ? "" : "s"}`, why: "Next, check that your invoices are readable enough to reach that share." };
    if (months <= 24) return { title: `Borderline: about ${months} months to pay back`, why: "Try an off-the-shelf invoice tool first. A custom build makes more sense if you also need approvals, matching, or more than one ledger." };
    return { title: "Not worth a custom build at that price", why: OFF_THE_SHELF };
  }

  // Same threshold the document processing page gives; 1,200 is the published discovery sprint price.
  if (input.volume < 100 || r.breakEvenBuild < 1200) return { title: "Probably not worth a custom build", why: OFF_THE_SHELF };
  return {
    title: `Worth it if the build costs less than about ${money(r.breakEvenBuild)}`,
    why: "At that price it pays for itself within a year. If it costs more, payback takes longer.",
  };
}
