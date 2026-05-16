import type { AssetMix, Bucket } from "@/types";

// Annualised expected nominal returns — illustrative, India context.
export const EXPECTED_RETURNS: Record<Bucket, number> = {
  EQUITY: 0.12,
  DEBT: 0.07,
  GOLD: 0.085,
  SILVER: 0.10,
  CASH: 0.04,
};

/** Weighted expected annualised return for a given asset mix (% values, summing ~100). */
export function expectedReturn(mix: AssetMix): number {
  const total = mix.EQUITY + mix.DEBT + mix.GOLD + mix.SILVER + mix.CASH;
  if (total === 0) return 0;
  return (
    (mix.EQUITY * EXPECTED_RETURNS.EQUITY +
      mix.DEBT * EXPECTED_RETURNS.DEBT +
      mix.GOLD * EXPECTED_RETURNS.GOLD +
      mix.SILVER * EXPECTED_RETURNS.SILVER +
      mix.CASH * EXPECTED_RETURNS.CASH) /
    total
  );
}

/** Future value: PV compounded monthly + monthly PMT (ordinary annuity). */
export function futureValue(
  pv: number,
  pmt: number,
  annualRate: number,
  months: number
): number {
  if (months <= 0) return pv;
  const r = annualRate / 12;
  if (r === 0) return pv + pmt * months;
  return pv * Math.pow(1 + r, months) + pmt * ((Math.pow(1 + r, months) - 1) / r);
}

/** Months required to reach a target value. Returns null if not reachable within 50 years. */
export function monthsToReach(
  pv: number,
  pmt: number,
  annualRate: number,
  target: number
): number | null {
  if (pv >= target) return 0;
  if (futureValue(pv, pmt, annualRate, 600) < target) return null;
  let lo = 0,
    hi = 600;
  while (hi - lo > 0.1) {
    const mid = (lo + hi) / 2;
    if (futureValue(pv, pmt, annualRate, mid) >= target) hi = mid;
    else lo = mid;
  }
  return Math.ceil(hi);
}

/** Build a projection series across a horizon (months), returns one row per checkpoint. */
export function buildProjectionSeries(
  pv: number,
  pmt: number,
  rateCurrent: number,
  rateTarget: number,
  horizonMonths: number,
  goalAmount: number
): { month: number; current: number; target: number; goal: number }[] {
  // ~24 checkpoints for a smooth chart
  const steps = Math.max(12, Math.min(60, Math.ceil(horizonMonths / 2)));
  const stride = horizonMonths / steps;
  const out: { month: number; current: number; target: number; goal: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const m = i * stride;
    out.push({
      month: Math.round(m),
      current: Math.round(futureValue(pv, pmt, rateCurrent, m)),
      target: Math.round(futureValue(pv, pmt, rateTarget, m)),
      goal: goalAmount,
    });
  }
  return out;
}
