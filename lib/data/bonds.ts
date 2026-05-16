export interface BondMeta {
  id: string;
  name: string;
  issuer: string;
  yieldPct: number;
  tenureMonths: number;
  faceValue: number;
}

export const BONDS: BondMeta[] = [
  // ===== Sovereign Gold Bonds (recent tranches) =====
  { id: "SGB_2023_I",   name: "Sovereign Gold Bond 2023-24 Series I",  issuer: "RBI", yieldPct: 2.50, tenureMonths: 96, faceValue: 5926 },
  { id: "SGB_2023_II",  name: "Sovereign Gold Bond 2023-24 Series II", issuer: "RBI", yieldPct: 2.50, tenureMonths: 96, faceValue: 5923 },
  { id: "SGB_2023_III", name: "Sovereign Gold Bond 2023-24 Series III",issuer: "RBI", yieldPct: 2.50, tenureMonths: 96, faceValue: 6199 },
  { id: "SGB_2023_IV",  name: "Sovereign Gold Bond 2023-24 Series IV", issuer: "RBI", yieldPct: 2.50, tenureMonths: 96, faceValue: 6263 },
  { id: "SGB_2024_I",   name: "Sovereign Gold Bond 2024-25 Series I",  issuer: "RBI", yieldPct: 2.50, tenureMonths: 96, faceValue: 6263 },
  { id: "SGB_2024_II",  name: "Sovereign Gold Bond 2024-25 Series II", issuer: "RBI", yieldPct: 2.50, tenureMonths: 96, faceValue: 6938 },
  { id: "SGB_2031",     name: "Sovereign Gold Bond 2031 (legacy)",     issuer: "RBI", yieldPct: 2.50, tenureMonths: 96, faceValue: 6200 },

  // ===== GoI Securities =====
  { id: "GILT_91D",  name: "GoI 91-day T-bill",          issuer: "Government of India", yieldPct: 6.85, tenureMonths: 3,   faceValue: 100 },
  { id: "GILT_182D", name: "GoI 182-day T-bill",         issuer: "Government of India", yieldPct: 6.95, tenureMonths: 6,   faceValue: 100 },
  { id: "GILT_364D", name: "GoI 364-day T-bill",         issuer: "Government of India", yieldPct: 7.00, tenureMonths: 12,  faceValue: 100 },
  { id: "GILT_5Y",   name: "GoI 5Y Bond",                issuer: "Government of India", yieldPct: 6.85, tenureMonths: 60,  faceValue: 1000 },
  { id: "GILT_7Y",   name: "GoI 7Y Bond",                issuer: "Government of India", yieldPct: 6.95, tenureMonths: 84,  faceValue: 1000 },
  { id: "GILT_10Y",  name: "GoI 10Y Bond",               issuer: "Government of India", yieldPct: 7.05, tenureMonths: 120, faceValue: 1000 },
  { id: "GILT_15Y",  name: "GoI 15Y Bond",               issuer: "Government of India", yieldPct: 7.15, tenureMonths: 180, faceValue: 1000 },
  { id: "GILT_30Y",  name: "GoI 30Y Bond",               issuer: "Government of India", yieldPct: 7.20, tenureMonths: 360, faceValue: 1000 },

  // ===== State Development Loans =====
  { id: "SDL_MH_10Y", name: "Maharashtra SDL 10Y",       issuer: "Government of Maharashtra", yieldPct: 7.35, tenureMonths: 120, faceValue: 1000 },
  { id: "SDL_TN_10Y", name: "Tamil Nadu SDL 10Y",        issuer: "Government of Tamil Nadu",  yieldPct: 7.30, tenureMonths: 120, faceValue: 1000 },
  { id: "SDL_KA_10Y", name: "Karnataka SDL 10Y",         issuer: "Government of Karnataka",   yieldPct: 7.30, tenureMonths: 120, faceValue: 1000 },
  { id: "SDL_GJ_10Y", name: "Gujarat SDL 10Y",           issuer: "Government of Gujarat",     yieldPct: 7.30, tenureMonths: 120, faceValue: 1000 },

  // ===== Tax-free Bonds (legacy issues, listed) =====
  { id: "TF_REC",     name: "REC Tax-Free Bond",                 issuer: "REC",   yieldPct: 5.75, tenureMonths: 120, faceValue: 1000 },
  { id: "TF_NHAI",    name: "NHAI Tax-Free Bond",                issuer: "NHAI",  yieldPct: 5.65, tenureMonths: 120, faceValue: 1000 },
  { id: "TF_PFC",     name: "PFC Tax-Free Bond",                 issuer: "PFC",   yieldPct: 5.70, tenureMonths: 120, faceValue: 1000 },
  { id: "TF_IRFC",    name: "IRFC Tax-Free Bond",                issuer: "IRFC",  yieldPct: 5.60, tenureMonths: 120, faceValue: 1000 },
  { id: "TF_HUDCO",   name: "HUDCO Tax-Free Bond",               issuer: "HUDCO", yieldPct: 5.80, tenureMonths: 120, faceValue: 1000 },
  { id: "TF_IIFCL",   name: "IIFCL Tax-Free Bond",               issuer: "IIFCL", yieldPct: 5.70, tenureMonths: 120, faceValue: 1000 },

  // ===== Corporate AAA Bonds =====
  { id: "CORP_HDFC_5Y",     name: "HDFC AAA Corporate Bond 5Y",        issuer: "HDFC",            yieldPct: 7.85, tenureMonths: 60,  faceValue: 1000 },
  { id: "CORP_ICICI_5Y",    name: "ICICI Bank AAA 5Y",                 issuer: "ICICI Bank",      yieldPct: 7.80, tenureMonths: 60,  faceValue: 1000 },
  { id: "CORP_LT_5Y",       name: "L&T Finance AAA 5Y",                issuer: "L&T Finance",     yieldPct: 8.10, tenureMonths: 60,  faceValue: 1000 },
  { id: "CORP_TATA_3Y",     name: "Tata Capital AAA 3Y",               issuer: "Tata Capital",    yieldPct: 7.95, tenureMonths: 36,  faceValue: 1000 },
  { id: "CORP_REC_3Y",      name: "REC AAA 3Y",                        issuer: "REC",             yieldPct: 7.75, tenureMonths: 36,  faceValue: 1000 },
  { id: "CORP_PFC_3Y",      name: "PFC AAA 3Y",                        issuer: "PFC",             yieldPct: 7.75, tenureMonths: 36,  faceValue: 1000 },
  { id: "CORP_NTPC_5Y",     name: "NTPC AAA 5Y",                       issuer: "NTPC",            yieldPct: 7.65, tenureMonths: 60,  faceValue: 1000 },
  { id: "CORP_IRFC_10Y",    name: "IRFC AAA 10Y",                      issuer: "IRFC",            yieldPct: 7.50, tenureMonths: 120, faceValue: 1000 },

  // ===== Corporate AA / High-yield =====
  { id: "CORP_INDIABULLS_3Y", name: "Indiabulls Housing AA 3Y",        issuer: "Indiabulls Housing Finance", yieldPct: 9.50, tenureMonths: 36, faceValue: 1000 },
  { id: "CORP_ABCL_3Y",       name: "Aditya Birla Capital AA 3Y",      issuer: "Aditya Birla Capital",       yieldPct: 8.50, tenureMonths: 36, faceValue: 1000 },
  { id: "CORP_MUTHOOT_3Y",    name: "Muthoot Finance AA+ 3Y",          issuer: "Muthoot Finance",            yieldPct: 9.00, tenureMonths: 36, faceValue: 1000 },
];

const byId = new Map(BONDS.map((b) => [b.id, b]));
const byName = new Map(BONDS.map((b) => [b.name.toUpperCase(), b]));
export function findBond(query: string): BondMeta | null {
  return byId.get(query.trim()) || byName.get(query.trim().toUpperCase()) || null;
}
