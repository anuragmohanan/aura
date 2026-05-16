"use client";

import { motion } from "framer-motion";
import { WizardProvider, useWizard } from "@/context/WizardContext";
import { Stepper } from "@/components/wizard/Stepper";
import { GoalPage } from "@/components/pages/GoalPage";
import { RiskPage } from "@/components/pages/RiskPage";
import { HoldingsPage } from "@/components/pages/HoldingsPage";
import { VerdictPage } from "@/components/pages/VerdictPage";

function Pages() {
  const { step } = useWizard();
  return (
    <div className="max-w-6xl mx-auto px-10 py-12">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {step === "GOAL" && <GoalPage />}
        {step === "RISK" && <RiskPage />}
        {step === "HOLDINGS" && <HoldingsPage />}
        {step === "VERDICT" && <VerdictPage />}
      </motion.div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="border-b border-rule-primary">
      <div className="max-w-6xl mx-auto px-10 py-6 flex items-baseline justify-between">
        <div className="flex items-baseline gap-4">
          <div className="font-serif font-black text-ink-primary tracking-tight"
               style={{ fontSize: "clamp(28px, 3vw, 36px)", letterSpacing: "0.04em" }}>
            AURA<span className="text-accent-primary">.</span>
          </div>
          <div className="hidden sm:block font-mono text-[10px] tracking-mono uppercase text-ink-tertiary border-l border-rule-primary pl-4">
            Portfolio reallocation engine
          </div>
        </div>
        <div className="font-mono text-[10px] tracking-mono text-ink-muted uppercase hidden sm:block">
          v0.4 · client-side only
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <WizardProvider>
      <main>
        <TopBar />
        <Stepper />
        <Pages />
      </main>
    </WizardProvider>
  );
}
