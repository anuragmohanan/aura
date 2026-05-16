import type {
  AssetMix,
  Bucket,
  GoalState,
  Holding,
  HoldingView,
  RebalanceAction,
  RiskLevel,
  Verdict,
} from "@/types";
import { computeHoldingView } from "./holding-value";
import {
  expectedReturn,
  futureValue,
  monthsToReach,
  buildProjectionSeries,
} from "./projection";
import { formatINR } from "@/lib/formatters";

const BUCKETS: Bucket[] = ["EQUITY", "DEBT", "GOLD", "SILVER", "CASH"];

function targetMixFor(risk: RiskLevel, horizonMonths: number): AssetMix {
  let base: AssetMix;
  if (risk === "CONSERVATIVE") base = { EQUITY: 25, DEBT: 60, GOLD: 10, SILVER: 1, CASH: 4 };
  else if (risk === "BALANCED")  base = { EQUITY: 55, DEBT: 30, GOLD: 10, SILVER: 2, CASH: 3 };
  else                            base = { EQUITY: 75, DEBT: 12, GOLD: 8, SILVER: 2, CASH: 3 };

  if (horizonMonths < 24) {
    const equityCap = horizonMonths < 12 ? 10 : 25;
    if (base.EQUITY > equityCap) {
      const shift = base.EQUITY - equityCap;
      base = { ...base, EQUITY: equityCap, DEBT: base.DEBT + shift };
    }
  } else if (horizonMonths < 36 && base.EQUITY > 50) {
    const shift = base.EQUITY - 50;
    base = { ...base, EQUITY: 50, DEBT: base.DEBT + shift };
  }
  return base;
}

export function getTargetMix(risk: RiskLevel, horizonMonths: number): AssetMix {
  return targetMixFor(risk, horizonMonths);
}

const SELL_TAX_EFFECTIVE: Partial<Record<Bucket, { lt: number; st: number }>> = {
  // Effective rate on the sold amount (rough: assume ~30% of value is gain)
  EQUITY: { lt: 0.125 * 0.3, st: 0.20 * 0.3 },
  DEBT:   { lt: 0.30 * 0.30, st: 0.30 * 0.30 },
  GOLD:   { lt: 0.125 * 0.25, st: 0.30 * 0.25 },
  SILVER: { lt: 0.125 * 0.25, st: 0.30 * 0.25 },
};

const TAX_NOTE: Partial<Record<Bucket, string>> = {
  EQUITY: "Equity sells trigger LTCG/STCG. Gains over ₹1.25L/yr taxed at 12.5%; short-term (<12 mo) at 20%.",
  DEBT:   "Debt MF/FD redemptions taxed at slab. Sequence across financial years if bracket matters.",
  GOLD:   "Gold held >24 mo: 12.5% LTCG. SGB redemption at maturity is tax-free.",
};

const BUY_CANDIDATES: Record<Bucket, string[]> = {
  EQUITY: ["Nifty 50 index fund (passive core)", "Parag Parikh Flexi Cap (active satellite)", "Nifty Next 50 index fund"],
  DEBT:   ["Bank FD ladder (12 / 24 / 36 mo)", "HDFC Corporate Bond Fund - Direct", "Sovereign Gold Bond"],
  GOLD:   ["Sovereign Gold Bond (2.5% coupon)", "Gold ETF", "Digital Gold (MMTC-PAMP)"],
  SILVER: ["Silver ETF", "Digital Silver"],
  CASH:   ["Liquid fund (direct plan)", "Savings sweep-in FD"],
};

function bucketLabel(b: Bucket): string {
  if (b === "DEBT") return "Debt";
  return b.charAt(0) + b.slice(1).toLowerCase();
}

function generateActions(
  currentMix: AssetMix,
  targetMix: AssetMix,
  totalValue: number,
  views: HoldingView[]
): { actions: RebalanceAction[]; volume: number; tax: number } {
  const actions: RebalanceAction[] = [];
  let volume = 0;
  let tax = 0;
  if (totalValue === 0) return { actions, volume, tax };

  const deltas: { bucket: Bucket; pct: number; amount: number }[] = BUCKETS.map((b) => ({
    bucket: b,
    pct: currentMix[b] - targetMix[b],
    amount: ((currentMix[b] - targetMix[b]) / 100) * totalValue,
  }));

  const significant = deltas.filter((d) => Math.abs(d.pct) >= 2);
  significant.sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct));

  for (const d of significant) {
    const isOver = d.pct > 0;
    const amount = Math.abs(d.amount);
    volume += amount;
    if (isOver) {
      // Per-holding-aware tax: use LT or ST rate by holding period
      const inBucket = views.filter((v) => v.instrument.bucket === d.bucket);
      const totalInBucket = inBucket.reduce((s, v) => s + v.currentValue, 0) || 1;
      const ltShare = inBucket
        .filter((v) => v.isLongTerm)
        .reduce((s, v) => s + v.currentValue, 0) / totalInBucket;
      const stShare = 1 - ltShare;
      const rates = SELL_TAX_EFFECTIVE[d.bucket];
      if (rates) tax += amount * (ltShare * rates.lt + stShare * rates.st);

      const trim = inBucket
        .sort((a, b) => b.currentValue - a.currentValue)
        .slice(0, 3)
        .map((v) => v.instrument.name);
      actions.push({
        bucket: d.bucket,
        kind: "SELL",
        amount,
        rationale: `${bucketLabel(d.bucket)} is overweight at ${currentMix[d.bucket].toFixed(1)}% vs target ${targetMix[d.bucket].toFixed(0)}%. Trim ${formatINR(amount, { compact: true })} to align. ${TAX_NOTE[d.bucket] || ""}`,
        candidates: trim,
      });
    } else {
      actions.push({
        bucket: d.bucket,
        kind: "BUY",
        amount,
        rationale: `${bucketLabel(d.bucket)} is underweight at ${currentMix[d.bucket].toFixed(1)}% vs target ${targetMix[d.bucket].toFixed(0)}%. Deploy ${formatINR(amount, { compact: true })} to close the gap.`,
        candidates: BUY_CANDIDATES[d.bucket],
      });
    }
  }

  if (actions.length === 0) {
    actions.push({
      bucket: "EQUITY",
      kind: "HOLD",
      amount: 0,
      rationale:
        "Allocation is within 2 percentage points of target across every bucket. Nothing to do; review next quarter.",
      candidates: [],
    });
  }
  return { actions, volume: volume / 2, tax };
}

export function buildVerdict(
  holdings: Holding[],
  goal: GoalState,
  risk: RiskLevel
): Verdict {
  const views: HoldingView[] = holdings
    .map(computeHoldingView)
    .filter(Boolean) as HoldingView[];

  const bucketValues: Record<Bucket, number> = { EQUITY: 0, DEBT: 0, GOLD: 0, SILVER: 0, CASH: 0 };
  let totalValue = 0;
  let totalInvested = 0;
  for (const v of views) {
    bucketValues[v.instrument.bucket] += v.currentValue;
    totalValue += v.currentValue;
    totalInvested += v.totalInvested;
  }
  const currentMix: AssetMix = { EQUITY: 0, DEBT: 0, GOLD: 0, SILVER: 0, CASH: 0 };
  if (totalValue > 0) {
    for (const b of BUCKETS) currentMix[b] = (bucketValues[b] / totalValue) * 100;
  }

  const targetMix = targetMixFor(risk, goal.timelineMonths);
  const rCurrent = expectedReturn(currentMix);
  const rTarget = expectedReturn(targetMix);

  const projCur = futureValue(totalValue, goal.monthlyContribution, rCurrent, goal.timelineMonths);
  const projTar = futureValue(totalValue, goal.monthlyContribution, rTarget, goal.timelineMonths);

  const monthsToGoalCurrent = monthsToReach(totalValue, goal.monthlyContribution, rCurrent, goal.targetAmount);
  const monthsToGoalTarget = monthsToReach(totalValue, goal.monthlyContribution, rTarget, goal.targetAmount);

  const feasibleAtTimeline = projTar >= goal.targetAmount;
  const shortfallAtTimeline = Math.max(0, goal.targetAmount - projTar);

  const { actions, volume, tax } = generateActions(currentMix, targetMix, totalValue, views);
  const projectionSeries = buildProjectionSeries(
    totalValue, goal.monthlyContribution, rCurrent, rTarget, goal.timelineMonths, goal.targetAmount
  );

  return {
    currentValue: totalValue,
    currentMix,
    targetMix,
    expectedReturnCurrent: rCurrent,
    expectedReturnTarget: rTarget,
    projectionAtTimeline: { current: projCur, target: projTar },
    monthsToGoalCurrent,
    monthsToGoalTarget,
    feasibleAtTimeline,
    shortfallAtTimeline,
    rebalanceActions: actions,
    estimatedTaxImpact: tax,
    rebalanceVolume: volume,
    projectionSeries,
    totalInvested,
    totalGain: totalValue - totalInvested,
  };
}
