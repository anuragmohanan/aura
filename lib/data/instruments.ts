import type { Instrument } from "@/types";
import { STOCKS } from "@/lib/data/stocks";
import { FUNDS } from "@/lib/data/funds";
import { FDS } from "@/lib/data/fds";
import { RDS } from "@/lib/data/rds";
import { BONDS } from "@/lib/data/bonds";
import { PRECIOUS } from "@/lib/data/precious";

function bucketForFundCategory(category: string): "EQUITY" | "DEBT" {
  const c = category.toLowerCase();
  if (
    c.includes("liquid") ||
    c.includes("duration") ||
    c.includes("bond") ||
    c.includes("debt") ||
    c.includes("banking & psu") ||
    c.includes("gilt")
  )
    return "DEBT";
  return "EQUITY";
}

const stockInstruments: Instrument[] = STOCKS.map((s) => ({
  id: `STK_${s.symbol}`,
  name: s.name,
  symbol: s.symbol,
  assetClass: "EQUITY",
  bucket: "EQUITY",
  unitPrice: s.price,
  sector: s.sector,
  marketCap: s.marketCap,
}));

const fundInstruments: Instrument[] = FUNDS.map((f) => {
  const bucket = bucketForFundCategory(f.category);
  const cl = f.category.toLowerCase();
  const assetClass =
    cl.includes("hybrid") || cl.includes("balanced advantage")
      ? "HYBRID_MF"
      : bucket === "DEBT"
      ? "DEBT_MF"
      : "EQUITY_MF";
  return {
    id: `FND_${f.symbol}`,
    name: f.name,
    assetClass,
    bucket,
    unitPrice: f.nav,
    fundCategory: f.category,
    expenseRatio: f.expenseRatio,
    isRegularPlan: f.isRegularPlan,
    isPassive: f.isPassive,
  };
});

const fdInstruments: Instrument[] = FDS.map((f) => ({
  id: `FD_${f.id}`,
  name: f.name,
  assetClass: "FD",
  bucket: "DEBT",
  unitPrice: 1,
  issuer: f.issuer,
  defaultRatePct: f.yieldPct,
  defaultTenureMonths: f.tenureMonths,
}));

const rdInstruments: Instrument[] = RDS.map((r) => ({
  id: `RD_${r.id}`,
  name: r.name,
  assetClass: "RD",
  bucket: "DEBT",
  unitPrice: 1,
  issuer: r.issuer,
  defaultRatePct: r.yieldPct,
  defaultTenureMonths: r.tenureMonths,
}));

const bondInstruments: Instrument[] = BONDS.map((b) => ({
  id: `BND_${b.id}`,
  name: b.name,
  assetClass: "BOND",
  bucket: "DEBT",
  unitPrice: b.faceValue,
  issuer: b.issuer,
  defaultRatePct: b.yieldPct,
  defaultTenureMonths: b.tenureMonths,
}));

const preciousInstruments: Instrument[] = PRECIOUS.map((p) => ({
  id: `PR_${p.id}`,
  name: p.name,
  assetClass: p.metal,
  bucket: p.metal,
  unitPrice: p.pricePerGram,
  metal: p.metal,
}));

const cashInstrument: Instrument = {
  id: "CASH_SAVINGS",
  name: "Savings / Cash",
  assetClass: "CASH",
  bucket: "CASH",
  unitPrice: 1,
};

export const INSTRUMENTS: Instrument[] = [
  ...stockInstruments,
  ...fundInstruments,
  ...fdInstruments,
  ...rdInstruments,
  ...bondInstruments,
  ...preciousInstruments,
  cashInstrument,
];

const byId = new Map(INSTRUMENTS.map((i) => [i.id, i]));
export function getInstrument(id: string): Instrument | undefined {
  return byId.get(id);
}

export const POPULAR_BY_CLASS: Record<AssetClass, string[]> = {
  EQUITY: ["STK_RELIANCE", "STK_HDFCBANK", "STK_TCS", "STK_INFY", "STK_ICICIBANK", "STK_BAJFINANCE", "STK_HINDUNILVR", "STK_TITAN"],
  EQUITY_MF: ["FND_PPFAS_FLEXI_DIR", "FND_MIRAE_LARGECAP_DIR", "FND_UTI_NIFTY50_DIR", "FND_ICICI_NEXT50_DIR", "FND_AXIS_MIDCAP_REG", "FND_SBI_SMALLCAP_REG", "FND_QUANT_SMALL_DIR", "FND_HDFC_FLEXI_DIR"],
  DEBT_MF: ["FND_HDFC_CORPBOND_REG", "FND_HDFC_LIQUID_REG", "FND_ICICI_SHORT_REG", "FND_SBI_BANKING_PSU_REG", "FND_ICICI_GILT_REG"],
  HYBRID_MF: ["FND_HDFC_BAL_ADV_REG", "FND_ICICI_BAL_ADV_REG", "FND_SBI_EQ_HYBRID_REG", "FND_KOTAK_EQ_HYBRID_REG"],
  FD: ["FD_FD_HDFC_18", "FD_FD_SBI_AMRIT_400", "FD_FD_ICICI_12", "FD_FD_BAJAJ_36", "FD_FD_SHRIRAM_60", "FD_FD_AUSFB_24", "FD_FD_EQUITAS_888"],
  RD: ["RD_RD_HDFC_24", "RD_RD_ICICI_36", "RD_RD_SBI_12", "RD_RD_AUSFB_24", "RD_RD_POST_60"],
  BOND: ["BND_SGB_2024_II", "BND_GILT_10Y", "BND_GILT_5Y", "BND_TF_REC", "BND_CORP_HDFC_5Y", "BND_SDL_MH_10Y"],
  GOLD: ["PR_DIGITAL_GOLD", "PR_GOLDBEES", "PR_SBI_GOLD_ETF", "PR_HDFC_GOLD_ETF"],
  SILVER: ["PR_DIGITAL_SILVER", "PR_SILVERBEES", "PR_ICICI_SILVER_ETF"],
  CASH: ["CASH_SAVINGS"],
};

import type { AssetClass } from "@/types";

export function searchInstruments(q: string, limit = 10): Instrument[] {
  const query = q.trim().toLowerCase();
  if (!query) return [];
  const exact: Instrument[] = [];
  const prefix: Instrument[] = [];
  const contains: Instrument[] = [];
  for (const inst of INSTRUMENTS) {
    const name = inst.name.toLowerCase();
    const sym = inst.symbol?.toLowerCase() || "";
    if (name === query || sym === query) exact.push(inst);
    else if (name.startsWith(query) || sym.startsWith(query)) prefix.push(inst);
    else if (name.includes(query)) contains.push(inst);
  }
  return [...exact, ...prefix, ...contains].slice(0, limit);
}
