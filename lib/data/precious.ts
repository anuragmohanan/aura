export interface PreciousMeta {
  id: string;
  name: string;
  metal: "GOLD" | "SILVER";
  pricePerGram: number;
}

export const PRECIOUS: PreciousMeta[] = [
  // Gold
  { id: "DIGITAL_GOLD",    name: "Digital Gold (MMTC-PAMP)",        metal: "GOLD",   pricePerGram: 7350 },
  { id: "AUGMONT_GOLD",    name: "Digital Gold (Augmont)",          metal: "GOLD",   pricePerGram: 7340 },
  { id: "SAFEGOLD",        name: "Digital Gold (SafeGold)",         metal: "GOLD",   pricePerGram: 7335 },
  { id: "GOLDBEES",        name: "Nippon India Gold BeES (ETF)",    metal: "GOLD",   pricePerGram: 7280 },
  { id: "SBI_GOLD_ETF",    name: "SBI Gold ETF",                    metal: "GOLD",   pricePerGram: 7275 },
  { id: "KOTAK_GOLD_ETF",  name: "Kotak Gold ETF",                  metal: "GOLD",   pricePerGram: 7270 },
  { id: "HDFC_GOLD_ETF",   name: "HDFC Gold ETF",                   metal: "GOLD",   pricePerGram: 7268 },
  { id: "AXIS_GOLD_ETF",   name: "Axis Gold ETF",                   metal: "GOLD",   pricePerGram: 7265 },
  { id: "ABSL_GOLD_FOF",   name: "Aditya Birla SL Gold Fund (FOF)", metal: "GOLD",   pricePerGram: 22 }, // NAV-style

  // Silver
  { id: "DIGITAL_SILVER",   name: "Digital Silver (MMTC-PAMP)",     metal: "SILVER", pricePerGram: 92 },
  { id: "AUGMONT_SILVER",   name: "Digital Silver (Augmont)",       metal: "SILVER", pricePerGram: 91 },
  { id: "SILVERBEES",       name: "Nippon India Silver BeES (ETF)", metal: "SILVER", pricePerGram: 88 },
  { id: "ICICI_SILVER_ETF", name: "ICICI Prudential Silver ETF",    metal: "SILVER", pricePerGram: 87 },
  { id: "AXIS_SILVER_ETF",  name: "Axis Silver ETF",                metal: "SILVER", pricePerGram: 87 },
];

const byId = new Map(PRECIOUS.map((p) => [p.id, p]));
const byName = new Map(PRECIOUS.map((p) => [p.name.toUpperCase(), p]));
export function findPrecious(query: string): PreciousMeta | null {
  return byId.get(query.trim()) || byName.get(query.trim().toUpperCase()) || null;
}
