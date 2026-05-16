"use client";

import { useWizard } from "@/context/WizardContext";
import { PageHeader } from "@/components/wizard/PageHeader";
import { FooterNav } from "@/components/wizard/FooterNav";
import { AllocationDonut } from "@/components/ui/AllocationDonut";
import { getTargetMix } from "@/lib/formulas/rebalance";
import { expectedReturn } from "@/lib/formulas/projection";
import { formatINR, formatPct } from "@/lib/formatters";
import type { RiskLevel } from "@/types";
import clsx from "clsx";
import { ShieldCheck, Scale, Flame } from "lucide-react";

const RISK: { id: RiskLevel; label: string; Icon: React.ComponentType<{ className?: string }>; copy: string }[] = [
  { id: "CONSERVATIVE", label: "Conservative", Icon: ShieldCheck, copy: "Capital preservation first. Lower expected return, smaller drawdowns. Right if losing 20% in a bad year would make you sell." },
  { id: "BALANCED",     label: "Balanced",     Icon: Scale,      copy: "Equity and debt do roughly equal work. The default for most retail investors with a 3–10 year horizon." },
  { id: "AGGRESSIVE",   label: "Aggressive",   Icon: Flame,       copy: "Lean into equity for higher compounding. Expect 30%+ drawdowns periodically. Only works with a long horizon." },
];

export function RiskPage() {
  const { risk, setRisk, goal } = useWizard();
  const selected = RISK.find((r) => r.id === risk)!;
  const selectedMix = getTargetMix(risk, goal.timelineMonths);
  const ret = expectedReturn(selectedMix);

  return (
    <div>
      <PageHeader
        step="02"
        eyebrow="Risk"
        title="How much risk are you OK with?"
        description={`Your timeline is ${goal.timelineMonths} months — that auto-caps how much equity any profile can hold, regardless of your stated risk preference. Short horizons don't tolerate equity volatility.`}
      />

      <div className="grid lg:grid-cols-[1fr_360px] gap-12">
        <div className="space-y-3">
          {RISK.map((r) => {
            const mix = getTargetMix(r.id, goal.timelineMonths);
            const rRet = expectedReturn(mix);
            const active = r.id === risk;
            return (
              <button
                key={r.id}
                onClick={() => setRisk(r.id)}
                className={clsx(
                  "w-full text-left p-6 border transition-all flex gap-6 items-start",
                  active
                    ? "border-accent-primary bg-accent-soft/15"
                    : "border-rule-primary hover:border-ink-tertiary"
                )}
              >
                <r.Icon className={clsx("size-6 shrink-0 mt-0.5", active ? "text-accent-glow" : "text-ink-tertiary")} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif font-bold text-2xl text-ink-primary leading-tight">
                      {r.label}
                    </h3>
                    <span className={clsx("font-mono text-[10px] tracking-mono uppercase tabular-nums", active ? "text-accent-glow" : "text-ink-tertiary")}>
                      E[r] {formatPct(rRet * 100, 1)} / yr
                    </span>
                  </div>
                  <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{r.copy}</p>
                  <div className="mt-4">
                    <MixBar mix={mix} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <aside className="lg:sticky lg:top-32 self-start">
          <div className="border border-rule-primary p-6">
            <div className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary mb-4">
              Target mix · {selected.label}
            </div>
            <AllocationDonut
              mix={selectedMix}
              size={200}
              thickness={20}
              centerLabel={formatPct(ret * 100, 1)}
              centerSub="Expected return / yr"
            />
            <div className="mt-6 pt-4 border-t border-rule-primary">
              <Stat label="Goal" value={`${goal.label} · ${formatINR(goal.targetAmount, { compact: true })}`} />
              <Stat label="Timeline" value={`${goal.timelineMonths} mo`} />
            </div>
          </div>
        </aside>
      </div>

      <FooterNav continueLabel="Continue to holdings" />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1">
      <span className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary">{label}</span>
      <span className="text-xs text-ink-primary tabular-nums">{value}</span>
    </div>
  );
}

function MixBar({ mix }: { mix: { EQUITY: number; DEBT: number; GOLD: number; SILVER: number; CASH: number } }) {
  const colors: Record<string, string> = {
    EQUITY: "bg-accent-primary",
    DEBT: "bg-ink-secondary",
    GOLD: "bg-status-warning",
    SILVER: "bg-ink-tertiary",
    CASH: "bg-ink-muted",
  };
  const buckets = ["EQUITY", "DEBT", "GOLD", "SILVER", "CASH"] as const;
  return (
    <>
      <div className="h-2 flex overflow-hidden">
        {buckets.map((b) => (
          <div key={b} className={colors[b]} style={{ width: `${mix[b]}%` }} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] tabular-nums text-ink-tertiary">
        {buckets.filter((b) => mix[b] > 0).map((b) => (
          <span key={b}>
            <span className={`inline-block size-2 mr-1.5 align-middle ${colors[b]}`} />
            {b} {mix[b]}%
          </span>
        ))}
      </div>
    </>
  );
}
