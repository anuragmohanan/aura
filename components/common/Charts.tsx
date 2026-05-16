"use client";

import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const ACCENT = "#dc2626";
const PALETTE = ["#dc2626", "#f97316", "#eab308", "#22c55e", "#0ea5e9", "#a855f7", "#ec4899", "#737373"];

interface Datum {
  name: string;
  value: number;
}

export function HBarChart({ data }: { data: Datum[] }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="w-full">
      <ul className="space-y-3">
        {data.map((d, i) => (
          <li key={`${d.name}-${i}`} className="grid grid-cols-[1fr_auto] gap-3 items-center">
            <div>
              <div className="flex items-baseline justify-between mb-1">
                <span className="font-sans text-sm text-ink-secondary truncate pr-2">
                  {d.name}
                </span>
                <span className="font-mono text-xs text-ink-tertiary">
                  {d.value.toFixed(1)}%
                </span>
              </div>
              <div className="h-px bg-rule-primary relative">
                <div
                  className="h-px bg-accent-primary absolute left-0 top-0"
                  style={{ width: `${(d.value / max) * 100}%` }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DonutChart({ data }: { data: Datum[] }) {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            outerRadius={90}
            paddingAngle={1}
            stroke="#0a0a0a"
            strokeWidth={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
            ))}
          </Pie>
          <Tooltip
            cursor={false}
            contentStyle={{
              background: "#171717",
              border: "1px solid #262626",
              borderRadius: 0,
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "#fafafa",
            }}
            formatter={(v) => `${Number(v).toFixed(1)}%`}
          />
        </PieChart>
      </ResponsiveContainer>
      <ul className="mt-4 grid grid-cols-2 gap-y-1 gap-x-4 text-xs">
        {data.map((d, i) => (
          <li
            key={`${d.name}-${i}`}
            className="flex items-center gap-2 font-mono text-ink-secondary"
          >
            <span
              className="inline-block size-2"
              style={{ background: PALETTE[i % PALETTE.length] }}
            />
            <span className="truncate flex-1">{d.name}</span>
            <span className="text-ink-tertiary">{d.value.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function VBarChart({ data }: { data: Datum[] }) {
  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={{ stroke: "#262626" }}
            interval={0}
            angle={-25}
            textAnchor="end"
            height={60}
          />
          <YAxis hide />
          <Tooltip
            cursor={{ fill: "#171717" }}
            contentStyle={{
              background: "#171717",
              border: "1px solid #262626",
              borderRadius: 0,
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "#fafafa",
            }}
          />
          <Bar dataKey="value" fill={ACCENT} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
