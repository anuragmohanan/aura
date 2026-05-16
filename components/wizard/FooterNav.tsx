"use client";

import { useWizard } from "@/context/WizardContext";
import { ArrowLeft, ArrowRight } from "lucide-react";
import clsx from "clsx";

interface Props {
  canContinue?: boolean;
  continueLabel?: string;
  onContinue?: () => void;
  hint?: string;
}

export function FooterNav({ canContinue = true, continueLabel = "Continue", onContinue, hint }: Props) {
  const { step, back, next } = useWizard();
  const isFirst = step === "GOAL";
  const isLast = step === "VERDICT";

  const handleContinue = () => {
    if (!canContinue) return;
    onContinue?.();
    next();
  };

  return (
    <footer className="mt-16 pt-6 border-t border-rule-primary flex items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        {!isFirst && (
          <button
            onClick={back}
            className="flex items-center gap-2 px-4 py-2.5 border border-rule-primary text-ink-secondary hover:text-ink-primary hover:border-ink-secondary font-mono text-[11px] tracking-mono uppercase transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back
          </button>
        )}
        {hint && <span className="font-mono text-[11px] tracking-mono text-ink-tertiary uppercase">{hint}</span>}
      </div>

      {!isLast && (
        <button
          onClick={handleContinue}
          disabled={!canContinue}
          className={clsx(
            "flex items-center gap-2 px-6 py-3 font-mono text-[11px] tracking-mono uppercase transition-all",
            canContinue
              ? "bg-accent-primary text-bg-primary hover:bg-accent-glow"
              : "bg-rule-primary text-ink-muted cursor-not-allowed"
          )}
        >
          {continueLabel}
          <ArrowRight className="size-3.5" />
        </button>
      )}
    </footer>
  );
}
