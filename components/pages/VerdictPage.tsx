"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useWizard } from "@/context/WizardContext";
import { PageHeader } from "@/components/wizard/PageHeader";
import { FooterNav } from "@/components/wizard/FooterNav";
import { AllocationDonut } from "@/components/ui/AllocationDonut";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatINR, formatPct } from "@/lib/formatters";
import type { Bucket } from "@/types";
import clsx from "clsx";
import { Play, Pause, RotateCcw, ArrowRight } from "lucide-react";

const BUCKET_LABEL: Record<Bucket, string> = {
  EQUITY: "Equity",
  DEBT: "Debt",
  GOLD: "Gold",
  SILVER: "Silver",
  CASH: "Cash",
};

export function VerdictPage() {
  const { goal, verdict, holdings } = useWizard();
  const [showTarget, setShowTarget] = useState(false);

  // Show current first, then morph to target after a short delay
  useEffect(() => {
    setShowTarget(false);
    const t = setTimeout(() => setShowTarget(true), 700);
    return () => clearTimeout(t);
  }, []);

  if (holdings.length === 0) {
    return (
      <div>
        <PageHeader step="04" eyebrow="Plan" title="Add a holding to see the plan." />
        <p className="text-ink-tertiary">Go back to step 03 and add at least one holding.</p>
        <FooterNav />
      </div>
    );
  }

  const monthsLabel = (m: number | null) => {
    if (m === null) return "won't reach";
    if (m === 0) return "already there";
    const yrs = m / 12;
    return yrs >= 2 ? `${yrs.toFixed(1)} yrs` : `${m} mo`;
  };

  const horizonReached = verdict.feasibleAtTimeline;
  const headline = horizonReached
    ? `You reach ${formatINR(goal.targetAmount, { compact: true })} in ${monthsLabel(verdict.monthsToGoalTarget)} after rebalancing — vs ${monthsLabel(verdict.monthsToGoalCurrent)} at your current mix.`
    : `Even rebalanced, you fall ${formatINR(verdict.shortfallAtTimeline, { compact: true })} short by month ${goal.timelineMonths}. Extend timeline, raise contributions, or accept more risk.`;

  return (
    <div>
      <PageHeader step="04" eyebrow="Plan" title="Here's the plan." />

      <p
        className={clsx(
          "font-serif italic leading-snug max-w-4xl",
          horizonReached ? "text-ink-primary" : "text-accent-glow"
        )}
        style={{ fontSize: "clamp(20px, 2.2vw, 30px)" }}
      >
        {headline}
      </p>

      {/* KPI band with count-up */}
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-rule-primary py-6">
        <KPI
          label="Current value"
          value={verdict.currentValue}
          format={(n) => formatINR(n, { compact: true })}
        />
        <KPI
          label="Projected at goal date"
          value={verdict.projectionAtTimeline.target}
          format={(n) => formatINR(n, { compact: true })}
          sub={`vs ${formatINR(verdict.projectionAtTimeline.current, { compact: true })} now`}
          tone={horizonReached ? "good" : "warn"}
        />
        <KPI
          label="Time to goal (rebalanced)"
          value={verdict.monthsToGoalTarget ?? 600}
          format={(n) => {
            if (n >= 600) return "won't reach";
            const yrs = n / 12;
            return yrs >= 2 ? `${yrs.toFixed(1)} yrs` : `${Math.round(n)} mo`;
          }}
          sub={`vs ${monthsLabel(verdict.monthsToGoalCurrent)} now`}
          tone={horizonReached ? "good" : "warn"}
        />
        <KPI
          label="Expected return"
          value={verdict.expectedReturnTarget * 100}
          format={(n) => `${n.toFixed(1)}% / yr`}
          sub={`vs ${formatPct(verdict.expectedReturnCurrent * 100, 1)} now`}
        />
      </div>

      {/* Allocation transition */}
      <Section meta="04.A" title="Allocation — current to target">
        <p className="text-sm text-ink-tertiary max-w-2xl mt-2">
          The donut on the left is what you hold now. After a beat it morphs to the target allocation — that's where the rebalance lands you.
        </p>
        <div className="mt-8 grid sm:grid-cols-[1fr_auto_1fr] items-center gap-10">
          <div>
            <AllocationDonut
              mix={showTarget ? verdict.targetMix : verdict.currentMix}
              size={240}
              thickness={26}
              centerLabel={showTarget ? "Target" : "Now"}
              centerSub={showTarget ? "after rebalance" : "current allocation"}
            />
          </div>
          <ArrowRight className="size-8 text-accent-primary hidden sm:block" />
          <div className="space-y-3">
            {(["EQUITY", "DEBT", "GOLD", "SILVER", "CASH"] as Bucket[]).map((b) => (
              <MixRow key={b} label={BUCKET_LABEL[b]} current={verdict.currentMix[b]} target={verdict.targetMix[b]} />
            ))}
            <button
              onClick={() => setShowTarget((s) => !s)}
              className="mt-3 font-mono text-[10px] tracking-mono uppercase text-ink-tertiary hover:text-ink-primary flex items-center gap-2"
            >
              <RotateCcw className="size-3" />
              Toggle donut
            </button>
          </div>
        </div>
      </Section>

      {/* Wealth projection with Play scrubber */}
      <Section meta="04.B" title="Watch your money grow">
        <p className="text-sm text-ink-tertiary max-w-2xl mt-2">
          Hit Play to compound your portfolio over the goal horizon. The red line is the rebalanced mix, grey is your current mix, and the dashed line is your goal.
        </p>
        <ProjectionPlayer
          series={verdict.projectionSeries}
          goalAmount={goal.targetAmount}
          horizonMonths={goal.timelineMonths}
        />
      </Section>

      {/* Rebalance plan */}
      <Section
        meta="04.C"
        title={
          verdict.rebalanceVolume > 0
            ? `Rebalance ${formatINR(verdict.rebalanceVolume, { compact: true })} to move`
            : "Already on target"
        }
      >
        <div className="mt-6 space-y-3">
          {verdict.rebalanceActions.map((a, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * i }}
              className="border border-rule-primary p-5"
            >
              <header className="flex items-baseline justify-between gap-4 mb-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tabular-nums text-ink-tertiary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={clsx(
                      "font-mono text-[10px] tracking-mono uppercase px-2 py-1",
                      a.kind === "BUY"
                        ? "bg-status-good/10 text-status-good"
                        : a.kind === "SELL"
                        ? "bg-accent-soft/30 text-accent-glow"
                        : "bg-bg-elevated text-ink-tertiary"
                    )}
                  >
                    {a.kind} · {a.bucket}
                  </span>
                </div>
                <span className="font-serif font-bold text-xl text-ink-primary tabular-nums">
                  {a.amount > 0 ? formatINR(a.amount, { compact: true }) : "—"}
                </span>
              </header>
              <p className="text-sm text-ink-secondary leading-relaxed max-w-3xl">{a.rationale}</p>
              {a.candidates.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  {a.candidates.slice(0, 4).map((c) => (
                    <li key={c} className="text-xs text-ink-tertiary">
                      <span className="text-ink-muted font-mono mr-1.5">→</span>
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </Section>

      {verdict.estimatedTaxImpact > 0 && (
        <div className="mt-10 border border-accent-soft/40 bg-accent-soft/5 p-5 flex items-baseline justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-mono text-accent-primary uppercase">
              Estimated tax impact of the rebalance
            </div>
            <p className="text-sm text-ink-secondary mt-2 max-w-2xl">
              Holdings held over 12 months (equity) or 24 months (debt/gold/silver) get long-term rates.
              Sequence sells across financial years to manage the bracket.
            </p>
          </div>
          <span className="font-serif font-bold text-3xl text-accent-glow tabular-nums">
            {formatINR(verdict.estimatedTaxImpact, { compact: true })}
          </span>
        </div>
      )}

      <FooterNav hint="Tweak goal or risk to see the plan recompute." />
    </div>
  );
}

function KPI({
  label,
  value,
  format,
  sub,
  tone = "neutral",
}: {
  label: string;
  value: number;
  format: (n: number) => string;
  sub?: string;
  tone?: "neutral" | "good" | "warn";
}) {
  const toneClass = tone === "good" ? "text-status-good" : tone === "warn" ? "text-accent-glow" : "text-ink-primary";
  return (
    <div>
      <div className="font-mono text-[10px] tracking-mono text-ink-tertiary uppercase">{label}</div>
      <div className={`font-serif font-bold text-2xl tabular-nums mt-1 ${toneClass}`}>
        <AnimatedNumber value={value} format={format} duration={1.0} />
      </div>
      {sub && <div className="text-xs text-ink-tertiary mt-1">{sub}</div>}
    </div>
  );
}

function Section({ meta, title, children }: { meta: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <div className="font-mono text-[10px] tracking-mono text-ink-tertiary uppercase">{meta}</div>
      <h2 className="font-serif font-bold text-2xl text-ink-primary mt-1">{title}</h2>
      {children}
    </section>
  );
}

function MixRow({ label, current, target }: { label: string; current: number; target: number }) {
  const diff = current - target;
  const significant = Math.abs(diff) >= 2;
  return (
    <div className="grid grid-cols-[100px_1fr_120px] items-center gap-4">
      <span className="text-sm text-ink-primary">{label}</span>
      <div className="space-y-1">
        <BarLine pct={current} tone="current" />
        <BarLine pct={target} tone="target" />
      </div>
      <span className="font-mono text-xs text-right tabular-nums">
        <span className="text-ink-tertiary">{current.toFixed(0)}%</span>
        <span className="text-ink-muted mx-1">→</span>
        <span className="text-ink-primary">{target.toFixed(0)}%</span>
        {significant && (
          <span className={clsx("ml-2", diff > 0 ? "text-accent-glow" : "text-status-good")}>
            {diff > 0 ? "+" : ""}{diff.toFixed(0)}pp
          </span>
        )}
      </span>
    </div>
  );
}

function BarLine({ pct, tone }: { pct: number; tone: "current" | "target" }) {
  return (
    <div className="h-1 bg-bg-elevated relative">
      <motion.div
        className={clsx("absolute top-0 left-0 h-full", tone === "current" ? "bg-ink-tertiary" : "bg-accent-primary")}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, pct)}%` }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </div>
  );
}

function ProjectionPlayer({
  series,
  goalAmount,
  horizonMonths,
}: {
  series: { month: number; current: number; target: number; goal: number }[];
  goalAmount: number;
  horizonMonths: number;
}) {
  const [progress, setProgress] = useState(1); // 0..1
  const [playing, setPlaying] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);

  const stop = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setPlaying(false);
  };
  const start = () => {
    if (progress >= 1) setProgress(0);
    setPlaying(true);
    lastRef.current = performance.now();
    const tick = (now: number) => {
      const dt = now - lastRef.current;
      lastRef.current = now;
      setProgress((p) => {
        const next = Math.min(1, p + dt / 4000); // 4s animation
        if (next >= 1) {
          stop();
          return 1;
        }
        rafRef.current = requestAnimationFrame(tick);
        return next;
      });
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  // Reset on mount: start at 0 then play
  useEffect(() => {
    setProgress(0);
    const t = setTimeout(() => start(), 400);
    return () => {
      clearTimeout(t);
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cutoffMonth = horizonMonths * progress;
  const slice = series.filter((p) => p.month <= cutoffMonth);
  const lastPoint = slice[slice.length - 1] ?? series[0];

  return (
    <div className="mt-6">
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => (playing ? stop() : start())}
          className="flex items-center gap-2 px-4 py-2 border border-accent-primary text-accent-glow font-mono text-[11px] tracking-mono uppercase hover:bg-accent-soft/20 transition-colors"
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {playing ? "Pause" : progress >= 1 ? "Replay" : "Play"}
        </button>
        <div className="flex-1 h-1 bg-bg-elevated relative">
          <div
            className="absolute top-0 left-0 h-full bg-accent-primary"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <span className="font-mono text-[11px] tracking-mono uppercase text-ink-tertiary tabular-nums w-24 text-right">
          M {Math.round(cutoffMonth)} / {horizonMonths}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-4 font-mono text-xs">
        <div>
          <div className="text-[10px] tracking-mono uppercase text-ink-tertiary">Current mix</div>
          <div className="font-serif font-bold text-xl text-ink-tertiary tabular-nums mt-1">
            {formatINR(lastPoint.current, { compact: true })}
          </div>
        </div>
        <div>
          <div className="text-[10px] tracking-mono uppercase text-ink-tertiary">Target mix</div>
          <div className="font-serif font-bold text-xl text-accent-glow tabular-nums mt-1">
            {formatINR(lastPoint.target, { compact: true })}
          </div>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={slice} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <XAxis
              dataKey="month"
              type="number"
              domain={[0, horizonMonths]}
              ticks={[0, horizonMonths / 4, horizonMonths / 2, (horizonMonths * 3) / 4, horizonMonths]}
              tickFormatter={(m) => (m === 0 ? "now" : `${(m / 12).toFixed(1)}y`)}
              tickLine={false}
              axisLine={{ stroke: "#262626" }}
            />
            <YAxis
              tickFormatter={(v) => formatINR(v, { compact: true })}
              tickLine={false}
              axisLine={false}
              width={60}
            />
            <ReferenceLine
              y={goalAmount}
              stroke="#dc2626"
              strokeDasharray="4 4"
              label={{ value: "GOAL", fill: "#ef4444", position: "right", fontSize: 10, fontFamily: "var(--font-mono)" }}
            />
            <Tooltip
              contentStyle={{
                background: "#171717",
                border: "1px solid #262626",
                borderRadius: 0,
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "#fafafa",
              }}
              formatter={(v) => formatINR(Number(v), { compact: true })}
              labelFormatter={(m) => `Month ${m}`}
            />
            <Line
              type="monotone"
              dataKey="current"
              stroke="#737373"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
              name="Current"
            />
            <Line
              type="monotone"
              dataKey="target"
              stroke="#dc2626"
              strokeWidth={2.5}
              dot={false}
              isAnimationActive={false}
              name="Target"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
