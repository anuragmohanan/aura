"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { GoalState, Holding, RiskLevel, StepId, Verdict } from "@/types";
import { buildVerdict } from "@/lib/formulas/rebalance";
import { todayISO } from "@/lib/formulas/holding-value";

interface Ctx {
  step: StepId;
  goto: (s: StepId) => void;
  next: () => void;
  back: () => void;

  goal: GoalState;
  setGoal: (patch: Partial<GoalState>) => void;
  risk: RiskLevel;
  setRisk: (r: RiskLevel) => void;
  holdings: Holding[];
  addHolding: (h: Omit<Holding, "id">) => void;
  updateHolding: (id: string, patch: Partial<Holding>) => void;
  removeHolding: (id: string) => void;

  verdict: Verdict;
}

const WizardContext = createContext<Ctx | null>(null);

const STEPS: StepId[] = ["GOAL", "RISK", "HOLDINGS", "VERDICT"];

const DEFAULT_GOAL: GoalState = {
  kind: "CAR",
  label: "New car",
  targetAmount: 1500000,
  timelineMonths: 36,
  monthlyContribution: 15000,
};

let _id = 1;
const makeId = () => `h_${_id++}_${Math.random().toString(36).slice(2, 6)}`;

export function WizardProvider({ children }: { children: React.ReactNode }) {
  const [step, setStep] = useState<StepId>("GOAL");
  const [goal, _setGoal] = useState<GoalState>(DEFAULT_GOAL);
  const [risk, setRisk] = useState<RiskLevel>("BALANCED");
  const [holdings, setHoldings] = useState<Holding[]>([]);

  const goto = useCallback((s: StepId) => setStep(s), []);
  const next = useCallback(() => {
    setStep((cur) => {
      const idx = STEPS.indexOf(cur);
      return STEPS[Math.min(idx + 1, STEPS.length - 1)];
    });
  }, []);
  const back = useCallback(() => {
    setStep((cur) => {
      const idx = STEPS.indexOf(cur);
      return STEPS[Math.max(idx - 1, 0)];
    });
  }, []);

  const setGoal = useCallback((patch: Partial<GoalState>) => {
    _setGoal((prev) => ({ ...prev, ...patch }));
  }, []);

  const addHolding = useCallback((h: Omit<Holding, "id">) => {
    setHoldings((prev) => [...prev, { ...h, id: makeId(), investedOn: h.investedOn || todayISO() }]);
  }, []);

  const updateHolding = useCallback((id: string, patch: Partial<Holding>) => {
    setHoldings((prev) => prev.map((h) => (h.id === id ? { ...h, ...patch } : h)));
  }, []);

  const removeHolding = useCallback((id: string) => {
    setHoldings((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const verdict = useMemo(
    () => buildVerdict(holdings, goal, risk),
    [holdings, goal, risk]
  );

  const value = useMemo<Ctx>(
    () => ({ step, goto, next, back, goal, setGoal, risk, setRisk, holdings, addHolding, updateHolding, removeHolding, verdict }),
    [step, goto, next, back, goal, setGoal, risk, holdings, addHolding, updateHolding, removeHolding, verdict]
  );

  return <WizardContext.Provider value={value}>{children}</WizardContext.Provider>;
}

export function useWizard(): Ctx {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error("useWizard must be used inside WizardProvider");
  return ctx;
}
