"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { AssetMix, Bucket } from "@/types";

const BUCKETS: Bucket[] = ["EQUITY", "DEBT", "GOLD", "SILVER", "CASH"];
const COLORS: Record<Bucket, string> = {
  EQUITY: "#dc2626",
  DEBT:   "#a3a3a3",
  GOLD:   "#eab308",
  SILVER: "#737373",
  CASH:   "#525252",
};
const LABELS: Record<Bucket, string> = {
  EQUITY: "Equity",
  DEBT:   "Debt",
  GOLD:   "Gold",
  SILVER: "Silver",
  CASH:   "Cash",
};

interface Props {
  mix: AssetMix;
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerSub?: string;
  showLegend?: boolean;
  legendLayout?: "grid" | "row";
}

export function AllocationDonut({
  mix,
  size = 220,
  thickness = 22,
  centerLabel,
  centerSub,
  showLegend = true,
  legendLayout = "grid",
}: Props) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = BUCKETS.reduce((s, b) => s + Math.max(0, mix[b]), 0);

  let offsetCum = 0;
  const segments = BUCKETS
    .map((b) => {
      const pct = total > 0 ? Math.max(0, mix[b]) / total : 0;
      const segment = {
        bucket: b,
        pct,
        dashLen: pct * circumference,
        dashGap: (1 - pct) * circumference,
        offset: -offsetCum * circumference,
      };
      offsetCum += pct;
      return segment;
    })
    .filter((s) => s.dashLen > 0.01);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#171717"
            strokeWidth={thickness}
          />
          <AnimatePresence>
            {segments.map((seg) => (
              <motion.circle
                key={seg.bucket}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={COLORS[seg.bucket]}
                strokeWidth={thickness}
                strokeLinecap="butt"
                initial={false}
                animate={{
                  strokeDasharray: `${seg.dashLen} ${seg.dashGap}`,
                  strokeDashoffset: seg.offset,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              />
            ))}
          </AnimatePresence>
        </svg>
        {(centerLabel || centerSub) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            {centerLabel && (
              <div className="font-serif font-bold text-ink-primary leading-none"
                   style={{ fontSize: size * 0.16 }}>
                {centerLabel}
              </div>
            )}
            {centerSub && (
              <div className="font-mono text-[10px] tracking-mono text-ink-tertiary uppercase mt-2">
                {centerSub}
              </div>
            )}
          </div>
        )}
      </div>
      {showLegend && (
        <ul
          className={
            legendLayout === "grid"
              ? "mt-6 grid grid-cols-2 gap-x-6 gap-y-1.5"
              : "mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1.5"
          }
        >
          {BUCKETS.filter((b) => mix[b] > 0.01).map((b) => (
            <li key={b} className="flex items-center gap-2 font-mono text-xs text-ink-secondary tabular-nums">
              <span className="inline-block size-2.5" style={{ background: COLORS[b] }} />
              <span className="text-ink-secondary">{LABELS[b]}</span>
              <span className="text-ink-tertiary ml-auto">{mix[b].toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
