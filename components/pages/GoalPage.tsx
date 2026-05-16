"use client";

import { useWizard } from "@/context/WizardContext";
import type { GoalKind } from "@/types";
import { PageHeader } from "@/components/wizard/PageHeader";
import { FooterNav } from "@/components/wizard/FooterNav";
import { formatINR } from "@/lib/formatters";
import clsx from "clsx";
import { Plane, Car, Bike, GraduationCap, Home, Sunset, Sparkles } from "lucide-react";

interface Preset {
  kind: GoalKind;
  label: string;
  amount: number;
  months: number;
  monthly: number;
  Icon: React.ComponentType<{ className?: string }>;
  hint: string;
}

const PRESETS: Preset[] = [
  { kind: "VACATION",   label: "Vacation",   amount: 300000,   months: 12,  monthly: 8000,  Icon: Plane,         hint: "Short · low risk" },
  { kind: "BIKE",       label: "Bike",       amount: 250000,   months: 18,  monthly: 6000,  Icon: Bike,          hint: "Short" },
  { kind: "CAR",        label: "Car",        amount: 1500000,  months: 36,  monthly: 15000, Icon: Car,           hint: "Medium" },
  { kind: "DOWNPAYMENT",label: "Home",       amount: 5000000,  months: 60,  monthly: 30000, Icon: Home,          hint: "Long" },
  { kind: "EDUCATION",  label: "Education",  amount: 2500000,  months: 84,  monthly: 12000, Icon: GraduationCap, hint: "Long" },
  { kind: "RETIREMENT", label: "Retirement", amount: 30000000, months: 240, monthly: 25000, Icon: Sunset,        hint: "Multi-decade" },
];

export function GoalPage() {
  const { goal, setGoal } = useWizard();

  const yearsLabel = (goal.timelineMonths / 12).toFixed(goal.timelineMonths % 12 === 0 ? 0 : 1);

  return (
    <div>
      <PageHeader
        step="01"
        eyebrow="Goal"
        title="What are you saving for?"
        description="Pick a goal so the rebalancing has a destination. The rest of the wizard plays out against this single answer — change it anytime and everything downstream recomputes."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {PRESETS.map((p) => {
          const active = goal.kind === p.kind && goal.targetAmount === p.amount;
          return (
            <button
              key={p.kind}
              onClick={() =>
                setGoal({
                  kind: p.kind,
                  label: p.label,
                  targetAmount: p.amount,
                  timelineMonths: p.months,
                  monthlyContribution: p.monthly,
                })
              }
              className={clsx(
                "group p-4 text-left border transition-all",
                active
                  ? "border-accent-primary bg-accent-soft/20 text-ink-primary"
                  : "border-rule-primary text-ink-secondary hover:text-ink-primary hover:border-ink-tertiary"
              )}
            >
              <p.Icon className={clsx("size-5 mb-3", active ? "text-accent-glow" : "text-ink-tertiary group-hover:text-ink-secondary")} />
              <div className="font-serif font-bold text-base text-ink-primary leading-tight">
                {p.label}
              </div>
              <div className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary mt-1.5">
                {p.hint}
              </div>
              <div className="font-mono text-xs text-ink-tertiary tabular-nums mt-2">
                {formatINR(p.amount, { compact: true })} · {p.months}mo
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid sm:grid-cols-3 gap-x-12 gap-y-8">
        <Field
          label="Target amount"
          value={formatINR(goal.targetAmount, { compact: true })}
        >
          <BigInput
            value={goal.targetAmount}
            step={10000}
            onChange={(v) => setGoal({ targetAmount: v })}
          />
        </Field>

        <Field
          label={`Timeline · ${goal.timelineMonths} months (${yearsLabel} yrs)`}
        >
          <div className="pt-3">
            <input
              type="range"
              min={6}
              max={360}
              step={6}
              value={goal.timelineMonths}
              onChange={(e) => setGoal({ timelineMonths: parseInt(e.target.value, 10) })}
              className="w-full accent-accent-primary cursor-pointer"
            />
            <div className="flex justify-between mt-2 font-mono text-[10px] text-ink-tertiary">
              <span>6mo</span>
              <span>30 yrs</span>
            </div>
          </div>
        </Field>

        <Field
          label="Monthly contribution"
          value={formatINR(goal.monthlyContribution, { compact: true }) + " / mo"}
          hint="Optional — leave at 0 if you can't add money periodically."
        >
          <BigInput
            value={goal.monthlyContribution}
            step={1000}
            onChange={(v) => setGoal({ monthlyContribution: v })}
          />
        </Field>
      </div>

      <FooterNav canContinue={goal.targetAmount > 0 && goal.timelineMonths >= 6} hint="Setting a goal..." />
    </div>
  );
}

function Field({ label, value, hint, children }: { label: string; value?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="font-mono text-[10px] tracking-mono text-ink-tertiary uppercase">{label}</span>
        {value && <span className="font-mono text-[11px] tracking-mono uppercase text-accent-glow tabular-nums">{value}</span>}
      </div>
      {children}
      {hint && <p className="mt-2 text-xs text-ink-tertiary">{hint}</p>}
    </div>
  );
}

function BigInput({ value, step, onChange }: { value: number; step: number; onChange: (n: number) => void }) {
  return (
    <input
      type="number"
      min={0}
      step={step}
      value={value}
      onChange={(e) => onChange(Math.max(0, parseInt(e.target.value || "0", 10)))}
      className="w-full bg-transparent border-b border-rule-primary py-2 font-serif font-bold text-2xl text-ink-primary tabular-nums focus:outline-none focus:border-accent-primary transition-colors"
    />
  );
}

// Re-export to avoid TS issue with unused imports
export const _icons = [Plane, Car, Bike, GraduationCap, Home, Sunset, Sparkles];
