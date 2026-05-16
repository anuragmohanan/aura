import type { Holding, HoldingView, Instrument } from "@/types";
import { getInstrument } from "@/lib/data/instruments";

const MS_PER_MONTH = 1000 * 60 * 60 * 24 * 30.4375;

function monthsBetween(from: string, to: Date = new Date()): number {
  const fromDate = new Date(from + "T00:00:00");
  const diff = (to.getTime() - fromDate.getTime()) / MS_PER_MONTH;
  return Math.max(0, diff);
}

export function computeHoldingView(holding: Holding): HoldingView | null {
  const instrument = getInstrument(holding.instrumentId);
  if (!instrument) return null;
  const months = monthsBetween(holding.investedOn);
  const isLongTerm =
    instrument.bucket === "EQUITY" ? months >= 12 : months >= 24;

  let currentValue = 0;
  let totalInvested = holding.principal;
  let maturesOn: string | undefined;

  switch (instrument.assetClass) {
    case "EQUITY":
    case "EQUITY_MF":
    case "DEBT_MF":
    case "HYBRID_MF":
    case "BOND":
    case "GOLD":
    case "SILVER": {
      // Unit-based: current value = units × current unit price
      const units = holding.units ?? holding.principal / instrument.unitPrice;
      currentValue = units * instrument.unitPrice;
      totalInvested = holding.principal;
      if (instrument.assetClass === "BOND" && holding.tenureMonths) {
        maturesOn = addMonthsISO(holding.investedOn, holding.tenureMonths);
      }
      break;
    }
    case "FD": {
      // Compound monthly using rate
      const rate = (holding.ratePct ?? instrument.defaultRatePct ?? 7) / 100;
      const tenureCapMonths = holding.tenureMonths ?? instrument.defaultTenureMonths ?? 12;
      const elapsed = Math.min(months, tenureCapMonths);
      currentValue = holding.principal * Math.pow(1 + rate / 12, elapsed);
      totalInvested = holding.principal;
      maturesOn = addMonthsISO(holding.investedOn, tenureCapMonths);
      break;
    }
    case "RD": {
      // Monthly deposit, each compounded for the months since deposit
      const rate = (holding.ratePct ?? instrument.defaultRatePct ?? 7) / 100;
      const monthly = holding.monthlyAmount ?? holding.principal;
      const tenureCapMonths = holding.tenureMonths ?? instrument.defaultTenureMonths ?? 12;
      const elapsed = Math.min(Math.floor(months), tenureCapMonths);
      // Sum of FV of each monthly deposit
      let sum = 0;
      const r = rate / 12;
      for (let i = 0; i < elapsed; i++) {
        sum += monthly * Math.pow(1 + r, elapsed - i);
      }
      currentValue = sum;
      totalInvested = monthly * elapsed;
      maturesOn = addMonthsISO(holding.investedOn, tenureCapMonths);
      break;
    }
    case "CASH": {
      currentValue = holding.principal;
      totalInvested = holding.principal;
      break;
    }
  }

  return {
    holding,
    instrument,
    currentValue,
    totalInvested,
    maturesOn,
    monthsHeld: Math.round(months * 10) / 10,
    isLongTerm,
  };
}

function addMonthsISO(start: string, months: number): string {
  const d = new Date(start + "T00:00:00");
  const total = d.getMonth() + months;
  d.setMonth(total);
  return d.toISOString().slice(0, 10);
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatRelativeDate(iso: string): string {
  const target = new Date(iso + "T00:00:00");
  const now = new Date();
  const months = (target.getTime() - now.getTime()) / MS_PER_MONTH;
  if (Math.abs(months) < 1) return "this month";
  const past = months < 0;
  const abs = Math.abs(months);
  if (abs < 12) return `${past ? "" : "in "}${Math.round(abs)} mo${past ? " ago" : ""}`;
  const years = abs / 12;
  return `${past ? "" : "in "}${years.toFixed(1)} yr${past ? " ago" : ""}`;
}
