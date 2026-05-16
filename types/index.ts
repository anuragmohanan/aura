export type AssetClass =
  | "EQUITY"      // direct stock
  | "EQUITY_MF"
  | "DEBT_MF"
  | "HYBRID_MF"
  | "BOND"
  | "FD"
  | "RD"
  | "GOLD"
  | "SILVER"
  | "CASH";

export type MarketCap = "LARGE" | "MID" | "SMALL" | "MICRO";

export type Bucket = "EQUITY" | "DEBT" | "GOLD" | "SILVER" | "CASH";

export interface Instrument {
  id: string;
  name: string;
  assetClass: AssetClass;
  bucket: Bucket;
  unitPrice: number;
  // optional metadata
  symbol?: string;
  sector?: string;
  marketCap?: MarketCap;
  fundCategory?: string;       // "Large Cap" / "Mid Cap" / etc — used on entry
  expenseRatio?: number;
  isRegularPlan?: boolean;
  issuer?: string;
  defaultRatePct?: number;     // for FD/RD/Bond — prefill
  defaultTenureMonths?: number;
  metal?: "GOLD" | "SILVER";
  isPassive?: boolean;
}

/**
 * One holding entry. Captures the investment, not just the current value, so
 * we can derive holding period (for tax) + maturity (for FD/RD/Bond).
 */
export interface Holding {
  id: string;
  instrumentId: string;
  // Common fields — investedOn is required; principal is the original outlay (excluding future RD contributions)
  principal: number;
  investedOn: string;          // ISO date "YYYY-MM-DD"
  units?: number;              // for stocks, MFs, bonds, gold, silver
  // Periodic-deposit fields (FD, RD, Bond)
  tenureMonths?: number;
  ratePct?: number;            // annualized
  // RD only
  monthlyAmount?: number;
}

/** Computed view of a holding for display & calculations. */
export interface HoldingView {
  holding: Holding;
  instrument: Instrument;
  currentValue: number;
  totalInvested: number;        // includes future monthly amounts for RD up to today
  maturesOn?: string;
  monthsHeld: number;
  isLongTerm: boolean;          // > 24 months for debt/gold; > 12 for equity
}

export type GoalKind =
  | "VACATION"
  | "CAR"
  | "BIKE"
  | "EDUCATION"
  | "DOWNPAYMENT"
  | "RETIREMENT"
  | "CUSTOM";

export interface GoalState {
  kind: GoalKind;
  label: string;
  targetAmount: number;
  timelineMonths: number;
  monthlyContribution: number;
}

export type RiskLevel = "CONSERVATIVE" | "BALANCED" | "AGGRESSIVE";

export interface AssetMix {
  EQUITY: number; DEBT: number; GOLD: number; SILVER: number; CASH: number;
}

export type ActionKind = "BUY" | "SELL" | "HOLD";

export interface RebalanceAction {
  bucket: Bucket;
  kind: ActionKind;
  amount: number;
  rationale: string;
  candidates: string[];
}

export interface ProjectionPoint {
  month: number;
  current: number;
  target: number;
  goal: number;
}

export interface Verdict {
  currentValue: number;
  currentMix: AssetMix;
  targetMix: AssetMix;
  expectedReturnCurrent: number;
  expectedReturnTarget: number;
  projectionAtTimeline: { current: number; target: number };
  monthsToGoalCurrent: number | null;
  monthsToGoalTarget: number | null;
  feasibleAtTimeline: boolean;
  shortfallAtTimeline: number;
  rebalanceActions: RebalanceAction[];
  estimatedTaxImpact: number;
  rebalanceVolume: number;
  projectionSeries: ProjectionPoint[];
  totalInvested: number;
  totalGain: number;
}

export type StepId = "GOAL" | "RISK" | "HOLDINGS" | "VERDICT";
