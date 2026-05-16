"use client";

import { useWizard } from "@/context/WizardContext";
import type { StepId } from "@/types";
import clsx from "clsx";
import { motion } from "framer-motion";

const STEPS: { id: StepId; label: string; sub: string }[] = [
  { id: "GOAL",     label: "Goal",      sub: "What you want" },
  { id: "RISK",     label: "Risk",      sub: "How aggressive" },
  { id: "HOLDINGS", label: "Holdings",  sub: "What you have" },
  { id: "VERDICT",  label: "Plan",      sub: "How to get there" },
];

export function Stepper() {
  const { step, goto, holdings, goal } = useWizard();
  const currentIdx = STEPS.findIndex((s) => s.id === step);

  // A step is reachable if all prior steps satisfy a minimum.
  const isReachable = (idx: number): boolean => {
    if (idx === 0) return true;
    if (idx <= currentIdx) return true; // can always go back to a step already visited
    if (idx === 1) return goal.targetAmount > 0;
    if (idx === 2) return true;
    if (idx === 3) return holdings.length > 0;
    return false;
  };

  return (
    <nav className="border-b border-rule-primary bg-bg-inset/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-10 py-5">
        <div className="flex items-center gap-2">
          {STEPS.map((s, i) => {
            const active = i === currentIdx;
            const done = i < currentIdx;
            const reachable = isReachable(i);
            return (
              <div key={s.id} className="flex items-center gap-2 flex-1 min-w-0">
                <button
                  onClick={() => reachable && goto(s.id)}
                  disabled={!reachable}
                  className={clsx(
                    "group flex items-center gap-3 px-3 py-2 transition-colors min-w-0",
                    reachable ? "cursor-pointer" : "cursor-not-allowed opacity-40"
                  )}
                >
                  <div
                    className={clsx(
                      "size-7 flex items-center justify-center font-mono text-[11px] tabular-nums border transition-colors shrink-0",
                      active
                        ? "border-accent-primary bg-accent-primary text-bg-primary"
                        : done
                        ? "border-accent-soft text-accent-glow"
                        : "border-rule-primary text-ink-tertiary"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0 text-left">
                    <div
                      className={clsx(
                        "font-serif font-bold text-sm leading-tight",
                        active ? "text-ink-primary" : "text-ink-secondary group-hover:text-ink-primary"
                      )}
                    >
                      {s.label}
                    </div>
                    <div className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary leading-tight mt-0.5">
                      {s.sub}
                    </div>
                  </div>
                </button>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-px bg-rule-primary relative">
                    {i < currentIdx && (
                      <motion.div
                        layoutId={`progress-${i}`}
                        className="absolute inset-y-0 left-0 bg-accent-primary"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
