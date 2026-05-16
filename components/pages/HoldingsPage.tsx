"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWizard } from "@/context/WizardContext";
import { PageHeader } from "@/components/wizard/PageHeader";
import { FooterNav } from "@/components/wizard/FooterNav";
import { AllocationDonut } from "@/components/ui/AllocationDonut";
import { POPULAR_BY_CLASS, getInstrument, searchInstruments } from "@/lib/data/instruments";
import { computeHoldingView, todayISO, formatRelativeDate } from "@/lib/formulas/holding-value";
import { formatINR, formatPct } from "@/lib/formatters";
import type { AssetClass, Holding, Instrument } from "@/types";
import clsx from "clsx";
import { Search, X, Plus, Calendar, TrendingUp, AlertCircle } from "lucide-react";

const ASSET_CLASSES: { id: AssetClass; label: string; sub: string }[] = [
  { id: "EQUITY",    label: "Stocks",         sub: "Direct equity" },
  { id: "EQUITY_MF", label: "Equity MF",      sub: "Large / mid / flexi / small / ELSS" },
  { id: "DEBT_MF",   label: "Debt MF",        sub: "Liquid / short / corp / banking-PSU" },
  { id: "HYBRID_MF", label: "Hybrid MF",      sub: "Balanced / advantage" },
  { id: "FD",        label: "Fixed deposits", sub: "Bank / NBFC FDs" },
  { id: "RD",        label: "Recurring deposits", sub: "Monthly RD plans" },
  { id: "BOND",      label: "Bonds",          sub: "SGB / GoI / corporate" },
  { id: "GOLD",      label: "Gold",           sub: "Digital / ETF" },
  { id: "SILVER",    label: "Silver",         sub: "Digital / ETF" },
  { id: "CASH",      label: "Cash",           sub: "Savings / liquid balance" },
];

export function HoldingsPage() {
  const { holdings, addHolding, updateHolding, removeHolding, verdict } = useWizard();
  const [activeClass, setActiveClass] = useState<AssetClass>("EQUITY");
  const [query, setQuery] = useState("");
  const [draftInstrument, setDraftInstrument] = useState<Instrument | null>(null);

  const popular = useMemo(() => {
    const ids = POPULAR_BY_CLASS[activeClass] || [];
    return ids.map((id) => getInstrument(id)).filter(Boolean) as Instrument[];
  }, [activeClass]);

  const searchResults = useMemo(
    () =>
      searchInstruments(query, 10).filter(
        (inst) => activeClass === "EQUITY" ? inst.assetClass === "EQUITY" : inst.assetClass === activeClass
      ),
    [query, activeClass]
  );

  const sortedHoldings = useMemo(() => {
    return [...holdings].sort((a, b) => {
      const va = computeHoldingView(a)?.currentValue ?? 0;
      const vb = computeHoldingView(b)?.currentValue ?? 0;
      return vb - va;
    });
  }, [holdings]);

  return (
    <div>
      <PageHeader
        step="03"
        eyebrow="Holdings"
        title="What do you hold today?"
        description="Pick an asset class, then add the instruments you own with how much and when you invested. Dates matter — they drive tax treatment and the maturity schedule for FDs/RDs/bonds."
      />

      <div className="grid lg:grid-cols-[260px_1fr_340px] gap-8">
        {/* LEFT: asset class nav */}
        <aside>
          <div className="font-mono text-[10px] tracking-mono text-ink-tertiary uppercase mb-3">
            Asset class
          </div>
          <ul className="space-y-1">
            {ASSET_CLASSES.map((c) => {
              const count = holdings.filter(
                (h) => getInstrument(h.instrumentId)?.assetClass === c.id
              ).length;
              return (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      setActiveClass(c.id);
                      setDraftInstrument(null);
                      setQuery("");
                    }}
                    className={clsx(
                      "w-full text-left px-3 py-2 flex items-baseline justify-between gap-2 border-l-2 transition-colors",
                      activeClass === c.id
                        ? "border-accent-primary bg-bg-elevated text-ink-primary"
                        : "border-transparent text-ink-secondary hover:text-ink-primary hover:border-rule-primary"
                    )}
                  >
                    <span>
                      <div className="text-sm">{c.label}</div>
                      <div className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary mt-0.5">
                        {c.sub}
                      </div>
                    </span>
                    {count > 0 && (
                      <span className="font-mono text-[10px] tabular-nums text-accent-glow">
                        {count}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* MIDDLE: picker + form */}
        <div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-ink-tertiary pointer-events-none" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${ASSET_CLASSES.find((c) => c.id === activeClass)?.label.toLowerCase()}…`}
              className="w-full bg-bg-inset border border-rule-primary py-3 pl-10 pr-4 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-accent-primary"
            />
            {query && searchResults.length > 0 && (
              <ul className="absolute z-20 left-0 right-0 mt-1 max-h-72 overflow-y-auto bg-bg-elevated border border-rule-primary">
                {searchResults.map((inst) => (
                  <li key={inst.id}>
                    <button
                      onClick={() => { setDraftInstrument(inst); setQuery(""); }}
                      className="w-full text-left px-4 py-2.5 hover:bg-bg-inset border-b border-rule-secondary last:border-0 text-sm text-ink-primary"
                    >
                      {inst.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {!draftInstrument && (
            <div className="mt-6">
              <div className="font-mono text-[10px] tracking-mono text-ink-tertiary uppercase mb-3">
                Popular {ASSET_CLASSES.find((c) => c.id === activeClass)?.label.toLowerCase()}
              </div>
              <div className="flex flex-wrap gap-2">
                {popular.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setDraftInstrument(p)}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-rule-primary text-sm text-ink-secondary hover:text-ink-primary hover:border-accent-primary transition-colors"
                  >
                    <Plus className="size-3" />
                    {shortName(p.name)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {draftInstrument && (
            <DraftForm
              instrument={draftInstrument}
              onCancel={() => setDraftInstrument(null)}
              onAdd={(draft) => {
                addHolding(draft);
                setDraftInstrument(null);
              }}
            />
          )}

          {/* Holdings list */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between mb-3">
              <h3 className="font-serif font-bold text-xl text-ink-primary">Your portfolio</h3>
              <span className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary tabular-nums">
                {holdings.length} {holdings.length === 1 ? "entry" : "entries"} ·{" "}
                {formatINR(verdict.currentValue, { compact: true })}
              </span>
            </div>

            {holdings.length === 0 ? (
              <div className="border border-dashed border-rule-primary p-8 text-center text-sm text-ink-tertiary">
                Add at least one holding to continue. Pick a popular instrument or search above.
              </div>
            ) : (
              <ul className="border-t border-rule-primary">
                <AnimatePresence initial={false}>
                  {sortedHoldings.map((h) => (
                    <motion.li
                      key={h.id}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ duration: 0.25 }}
                      className="border-b border-rule-secondary"
                    >
                      <HoldingRow holding={h} onRemove={() => removeHolding(h.id)} onUpdate={(patch) => updateHolding(h.id, patch)} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>

        {/* RIGHT: live donut + summary */}
        <aside className="lg:sticky lg:top-32 self-start">
          <div className="border border-rule-primary p-6">
            <div className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary mb-4">
              Live allocation
            </div>
            <AllocationDonut
              mix={verdict.currentMix}
              size={200}
              thickness={20}
              centerLabel={formatINR(verdict.currentValue, { compact: true })}
              centerSub="Total value"
            />
            {verdict.currentValue > 0 && (
              <div className="mt-6 pt-4 border-t border-rule-primary space-y-1.5">
                <Stat label="Invested" value={formatINR(verdict.totalInvested, { compact: true })} />
                <Stat
                  label="Gain / loss"
                  value={`${verdict.totalGain >= 0 ? "+" : ""}${formatINR(verdict.totalGain, { compact: true })}`}
                  tone={verdict.totalGain >= 0 ? "good" : "warn"}
                />
                <Stat
                  label="Expected return"
                  value={`${formatPct(verdict.expectedReturnCurrent * 100, 1)} / yr`}
                />
              </div>
            )}
          </div>
        </aside>
      </div>

      <FooterNav
        canContinue={holdings.length > 0}
        continueLabel="See the plan"
        hint={holdings.length === 0 ? "Add a holding to continue" : undefined}
      />
    </div>
  );
}

function Stat({ label, value, tone = "neutral" }: { label: string; value: string; tone?: "neutral" | "good" | "warn" }) {
  const toneClass = tone === "good" ? "text-status-good" : tone === "warn" ? "text-accent-glow" : "text-ink-primary";
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary">{label}</span>
      <span className={`text-xs tabular-nums ${toneClass}`}>{value}</span>
    </div>
  );
}

function HoldingRow({ holding, onRemove, onUpdate }: { holding: Holding; onRemove: () => void; onUpdate: (patch: Partial<Holding>) => void }) {
  const view = computeHoldingView(holding);
  if (!view) return null;
  const { instrument, currentValue, maturesOn, monthsHeld, isLongTerm, totalInvested } = view;
  const gain = currentValue - totalInvested;
  const gainPct = totalInvested > 0 ? (gain / totalInvested) * 100 : 0;

  return (
    <div className="py-4 grid grid-cols-[1fr_auto] gap-4 items-start">
      <div className="min-w-0">
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="font-medium text-sm text-ink-primary">{instrument.name}</span>
          <span className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary">
            {instrument.assetClass.replace("_", " ")}
            {instrument.fundCategory ? ` · ${instrument.fundCategory}` : ""}
            {instrument.sector ? ` · ${instrument.sector}` : ""}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] text-ink-tertiary tabular-nums">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3" />
            Invested {formatRelativeDate(holding.investedOn)} · {monthsHeld.toFixed(0)}mo held
          </span>
          {maturesOn && (
            <span className="text-accent-glow">Matures {formatRelativeDate(maturesOn)}</span>
          )}
          {holding.ratePct !== undefined && (
            <span className="flex items-center gap-1.5">
              <TrendingUp className="size-3" />
              {holding.ratePct.toFixed(2)}% p.a.
            </span>
          )}
          {!isLongTerm && instrument.bucket !== "CASH" && monthsHeld < 12 && (
            <span className="text-status-warning flex items-center gap-1">
              <AlertCircle className="size-3" />
              STCG
            </span>
          )}
        </div>
      </div>
      <div className="text-right">
        <div className="font-serif font-bold text-lg text-ink-primary tabular-nums">
          {formatINR(currentValue, { compact: true })}
        </div>
        {totalInvested > 0 && instrument.assetClass !== "CASH" && (
          <div className={clsx("font-mono text-[10px] tracking-mono uppercase tabular-nums mt-0.5", gain >= 0 ? "text-status-good" : "text-accent-glow")}>
            {gain >= 0 ? "+" : ""}{formatINR(gain, { compact: true })} · {gainPct.toFixed(1)}%
          </div>
        )}
        <div className="flex justify-end gap-3 mt-2">
          <button
            onClick={() => {
              const v = prompt("New principal amount", String(holding.principal));
              if (v) onUpdate({ principal: parseFloat(v) });
            }}
            className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary hover:text-ink-primary"
          >
            Edit
          </button>
          <button onClick={onRemove} className="text-ink-tertiary hover:text-accent-glow" aria-label="Remove">
            <X className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function DraftForm({ instrument, onCancel, onAdd }: { instrument: Instrument; onCancel: () => void; onAdd: (h: Omit<Holding, "id">) => void }) {
  const today = todayISO();
  const [principal, setPrincipal] = useState<number>(50000);
  const [investedOn, setInvestedOn] = useState<string>(today);
  const [tenureMonths, setTenureMonths] = useState<number>(instrument.defaultTenureMonths ?? 12);
  const [ratePct, setRatePct] = useState<number>(instrument.defaultRatePct ?? 7);
  const [monthlyAmount, setMonthlyAmount] = useState<number>(5000);

  const requiresTenureRate = instrument.assetClass === "FD" || instrument.assetClass === "BOND";
  const isRD = instrument.assetClass === "RD";
  const isCash = instrument.assetClass === "CASH";

  const commit = () => {
    const base: Omit<Holding, "id"> = {
      instrumentId: instrument.id,
      principal: isRD ? monthlyAmount : principal,
      investedOn,
    };
    if (requiresTenureRate || isRD) {
      base.tenureMonths = tenureMonths;
      base.ratePct = ratePct;
    }
    if (isRD) {
      base.monthlyAmount = monthlyAmount;
      base.principal = 0; // accumulated from monthly
    }
    if (!isCash && (instrument.assetClass === "EQUITY" || instrument.assetClass.includes("MF") || instrument.assetClass === "GOLD" || instrument.assetClass === "SILVER")) {
      base.units = principal / instrument.unitPrice;
    }
    onAdd(base);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6 border border-accent-primary bg-accent-soft/10 p-5"
    >
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <h4 className="font-serif font-bold text-lg text-ink-primary leading-tight">{instrument.name}</h4>
          <div className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary mt-1">
            {instrument.assetClass.replace("_", " ")}
            {instrument.fundCategory ? ` · ${instrument.fundCategory}` : ""}
            {instrument.sector ? ` · ${instrument.sector}` : ""}
          </div>
        </div>
        <button onClick={onCancel} className="text-ink-tertiary hover:text-ink-primary">
          <X className="size-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {isRD ? (
          <FormField label="Monthly contribution">
            <NumInput value={monthlyAmount} onChange={setMonthlyAmount} step={500} />
          </FormField>
        ) : (
          <FormField label={isCash ? "Amount" : requiresTenureRate ? "Principal invested" : "Amount invested"}>
            <NumInput value={principal} onChange={setPrincipal} step={1000} />
          </FormField>
        )}

        {!isCash && (
          <FormField label="Started on">
            <input
              type="date"
              value={investedOn}
              max={today}
              onChange={(e) => setInvestedOn(e.target.value)}
              className="w-full bg-transparent border-b border-rule-primary py-1.5 font-mono text-sm text-ink-primary focus:outline-none focus:border-accent-primary"
            />
          </FormField>
        )}

        {(requiresTenureRate || isRD) && (
          <>
            <FormField label="Tenure (months)">
              <NumInput value={tenureMonths} onChange={setTenureMonths} step={1} />
            </FormField>
            <FormField label="Interest rate (% p.a.)">
              <NumInput value={ratePct} onChange={setRatePct} step={0.1} decimal />
            </FormField>
          </>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary">
          {isCash
            ? "Cash balance is not compounded"
            : requiresTenureRate || isRD
            ? "Current value compounds monthly at the rate above"
            : "Current value tracks the market price"}
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="px-3 py-2 font-mono text-[10px] tracking-mono uppercase text-ink-tertiary hover:text-ink-primary">
            Cancel
          </button>
          <button onClick={commit} className="px-5 py-2 bg-accent-primary text-bg-primary font-mono text-[10px] tracking-mono uppercase hover:bg-accent-glow transition-colors">
            Add holding
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-mono uppercase text-ink-tertiary mb-1.5">{label}</div>
      {children}
    </div>
  );
}

function NumInput({ value, onChange, step = 1, decimal = false }: { value: number; onChange: (n: number) => void; step?: number; decimal?: boolean }) {
  return (
    <input
      type="number"
      value={value}
      step={step}
      onChange={(e) => onChange(decimal ? parseFloat(e.target.value || "0") : parseInt(e.target.value || "0", 10))}
      className="w-full bg-transparent border-b border-rule-primary py-1.5 font-serif font-bold text-lg text-ink-primary tabular-nums focus:outline-none focus:border-accent-primary"
    />
  );
}

function shortName(name: string): string {
  return name
    .replace(/\s*-\s*(Direct|Regular)$/, "")
    .replace(/\bIndustries$/, "")
    .replace(/\bLimited$/, "")
    .replace(/\bCorporation$/, "Corp")
    .trim();
}
