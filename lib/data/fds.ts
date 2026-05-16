export interface FDMeta {
  id: string;
  name: string;
  issuer: string;
  yieldPct: number;
  tenureMonths: number;
}

// Indicative rates compiled from publicly available bank/NBFC websites.
// Used only for the in-tool dropdown; users can override on the entry form.
export const FDS: FDMeta[] = [
  // ===== HDFC Bank =====
  { id: "FD_HDFC_3", name: "HDFC Bank FD · 3mo", issuer: "HDFC Bank", yieldPct: 4.50, tenureMonths: 3 },
  { id: "FD_HDFC_6", name: "HDFC Bank FD · 6mo", issuer: "HDFC Bank", yieldPct: 5.75, tenureMonths: 6 },
  { id: "FD_HDFC_12", name: "HDFC Bank FD · 1yr", issuer: "HDFC Bank", yieldPct: 6.60, tenureMonths: 12 },
  { id: "FD_HDFC_18", name: "HDFC Bank FD · 18mo", issuer: "HDFC Bank", yieldPct: 7.25, tenureMonths: 18 },
  { id: "FD_HDFC_24", name: "HDFC Bank FD · 2yr", issuer: "HDFC Bank", yieldPct: 7.00, tenureMonths: 24 },
  { id: "FD_HDFC_36", name: "HDFC Bank FD · 3yr", issuer: "HDFC Bank", yieldPct: 7.00, tenureMonths: 36 },
  { id: "FD_HDFC_60", name: "HDFC Bank FD · 5yr", issuer: "HDFC Bank", yieldPct: 7.00, tenureMonths: 60 },

  // ===== SBI =====
  { id: "FD_SBI_6", name: "SBI FD · 6mo", issuer: "SBI", yieldPct: 5.25, tenureMonths: 6 },
  { id: "FD_SBI_12", name: "SBI FD · 1yr", issuer: "SBI", yieldPct: 6.80, tenureMonths: 12 },
  { id: "FD_SBI_24", name: "SBI FD · 2yr", issuer: "SBI", yieldPct: 7.00, tenureMonths: 24 },
  { id: "FD_SBI_36", name: "SBI FD · 3yr", issuer: "SBI", yieldPct: 6.75, tenureMonths: 36 },
  { id: "FD_SBI_60", name: "SBI FD · 5yr", issuer: "SBI", yieldPct: 6.50, tenureMonths: 60 },
  { id: "FD_SBI_AMRIT_400", name: "SBI Amrit Kalash · 400 days", issuer: "SBI", yieldPct: 7.10, tenureMonths: 13 },

  // ===== ICICI Bank =====
  { id: "FD_ICICI_6", name: "ICICI Bank FD · 6mo", issuer: "ICICI Bank", yieldPct: 5.75, tenureMonths: 6 },
  { id: "FD_ICICI_12", name: "ICICI Bank FD · 1yr", issuer: "ICICI Bank", yieldPct: 6.70, tenureMonths: 12 },
  { id: "FD_ICICI_18", name: "ICICI Bank FD · 18mo", issuer: "ICICI Bank", yieldPct: 7.25, tenureMonths: 18 },
  { id: "FD_ICICI_24", name: "ICICI Bank FD · 2yr", issuer: "ICICI Bank", yieldPct: 7.00, tenureMonths: 24 },
  { id: "FD_ICICI_60", name: "ICICI Bank FD · 5yr", issuer: "ICICI Bank", yieldPct: 7.00, tenureMonths: 60 },

  // ===== Axis Bank =====
  { id: "FD_AXIS_12", name: "Axis Bank FD · 1yr", issuer: "Axis Bank", yieldPct: 6.70, tenureMonths: 12 },
  { id: "FD_AXIS_18", name: "Axis Bank FD · 18mo", issuer: "Axis Bank", yieldPct: 7.25, tenureMonths: 18 },
  { id: "FD_AXIS_24", name: "Axis Bank FD · 2yr", issuer: "Axis Bank", yieldPct: 7.10, tenureMonths: 24 },
  { id: "FD_AXIS_60", name: "Axis Bank FD · 5yr", issuer: "Axis Bank", yieldPct: 7.10, tenureMonths: 60 },

  // ===== Kotak Mahindra Bank =====
  { id: "FD_KOTAK_12", name: "Kotak Bank FD · 1yr", issuer: "Kotak Mahindra Bank", yieldPct: 7.10, tenureMonths: 12 },
  { id: "FD_KOTAK_24", name: "Kotak Bank FD · 2yr", issuer: "Kotak Mahindra Bank", yieldPct: 7.10, tenureMonths: 24 },
  { id: "FD_KOTAK_36", name: "Kotak Bank FD · 3yr", issuer: "Kotak Mahindra Bank", yieldPct: 7.00, tenureMonths: 36 },

  // ===== IndusInd Bank =====
  { id: "FD_INDUSIND_12", name: "IndusInd Bank FD · 1yr", issuer: "IndusInd Bank", yieldPct: 7.75, tenureMonths: 12 },
  { id: "FD_INDUSIND_24", name: "IndusInd Bank FD · 2yr", issuer: "IndusInd Bank", yieldPct: 7.75, tenureMonths: 24 },
  { id: "FD_INDUSIND_36", name: "IndusInd Bank FD · 3yr", issuer: "IndusInd Bank", yieldPct: 7.25, tenureMonths: 36 },

  // ===== Yes Bank =====
  { id: "FD_YES_12", name: "Yes Bank FD · 1yr", issuer: "Yes Bank", yieldPct: 7.25, tenureMonths: 12 },
  { id: "FD_YES_24", name: "Yes Bank FD · 2yr", issuer: "Yes Bank", yieldPct: 7.75, tenureMonths: 24 },
  { id: "FD_YES_36", name: "Yes Bank FD · 3yr", issuer: "Yes Bank", yieldPct: 7.50, tenureMonths: 36 },

  // ===== IDFC First Bank =====
  { id: "FD_IDFC_12", name: "IDFC First Bank FD · 1yr", issuer: "IDFC First Bank", yieldPct: 7.50, tenureMonths: 12 },
  { id: "FD_IDFC_24", name: "IDFC First Bank FD · 2yr", issuer: "IDFC First Bank", yieldPct: 7.75, tenureMonths: 24 },

  // ===== Federal Bank =====
  { id: "FD_FEDERAL_12", name: "Federal Bank FD · 1yr", issuer: "Federal Bank", yieldPct: 7.10, tenureMonths: 12 },
  { id: "FD_FEDERAL_24", name: "Federal Bank FD · 2yr", issuer: "Federal Bank", yieldPct: 7.25, tenureMonths: 24 },

  // ===== RBL Bank =====
  { id: "FD_RBL_12", name: "RBL Bank FD · 1yr", issuer: "RBL Bank", yieldPct: 7.50, tenureMonths: 12 },
  { id: "FD_RBL_24", name: "RBL Bank FD · 2yr", issuer: "RBL Bank", yieldPct: 8.00, tenureMonths: 24 },
  { id: "FD_RBL_36", name: "RBL Bank FD · 3yr", issuer: "RBL Bank", yieldPct: 7.50, tenureMonths: 36 },

  // ===== Bank of Baroda =====
  { id: "FD_BOB_12", name: "Bank of Baroda FD · 1yr", issuer: "Bank of Baroda", yieldPct: 6.85, tenureMonths: 12 },
  { id: "FD_BOB_24", name: "Bank of Baroda FD · 2yr", issuer: "Bank of Baroda", yieldPct: 7.15, tenureMonths: 24 },
  { id: "FD_BOB_36", name: "Bank of Baroda FD · 3yr", issuer: "Bank of Baroda", yieldPct: 7.15, tenureMonths: 36 },

  // ===== PNB =====
  { id: "FD_PNB_12", name: "Punjab National Bank FD · 1yr", issuer: "PNB", yieldPct: 6.80, tenureMonths: 12 },
  { id: "FD_PNB_36", name: "Punjab National Bank FD · 3yr", issuer: "PNB", yieldPct: 7.00, tenureMonths: 36 },

  // ===== Canara Bank =====
  { id: "FD_CANARA_12", name: "Canara Bank FD · 1yr", issuer: "Canara Bank", yieldPct: 6.85, tenureMonths: 12 },
  { id: "FD_CANARA_24", name: "Canara Bank FD · 2yr", issuer: "Canara Bank", yieldPct: 6.85, tenureMonths: 24 },

  // ===== Union Bank =====
  { id: "FD_UNION_12", name: "Union Bank FD · 1yr", issuer: "Union Bank", yieldPct: 6.80, tenureMonths: 12 },
  { id: "FD_UNION_36", name: "Union Bank FD · 3yr", issuer: "Union Bank", yieldPct: 6.70, tenureMonths: 36 },

  // ===== Small Finance Banks (higher rates) =====
  { id: "FD_AUSFB_12", name: "AU Small Finance Bank FD · 1yr", issuer: "AU Small Finance Bank", yieldPct: 7.25, tenureMonths: 12 },
  { id: "FD_AUSFB_24", name: "AU Small Finance Bank FD · 2yr", issuer: "AU Small Finance Bank", yieldPct: 8.00, tenureMonths: 24 },
  { id: "FD_AUSFB_36", name: "AU Small Finance Bank FD · 3yr", issuer: "AU Small Finance Bank", yieldPct: 7.75, tenureMonths: 36 },
  { id: "FD_EQUITAS_12", name: "Equitas SFB FD · 1yr", issuer: "Equitas Small Finance Bank", yieldPct: 8.20, tenureMonths: 12 },
  { id: "FD_EQUITAS_888", name: "Equitas SFB FD · 888 days", issuer: "Equitas Small Finance Bank", yieldPct: 8.50, tenureMonths: 29 },
  { id: "FD_UJJIVAN_12", name: "Ujjivan SFB FD · 1yr", issuer: "Ujjivan Small Finance Bank", yieldPct: 8.25, tenureMonths: 12 },
  { id: "FD_UJJIVAN_24", name: "Ujjivan SFB FD · 2yr", issuer: "Ujjivan Small Finance Bank", yieldPct: 8.25, tenureMonths: 24 },
  { id: "FD_SURYODAY_24", name: "Suryoday SFB FD · 2yr", issuer: "Suryoday Small Finance Bank", yieldPct: 8.60, tenureMonths: 24 },
  { id: "FD_JANA_36", name: "Jana SFB FD · 3yr", issuer: "Jana Small Finance Bank", yieldPct: 8.25, tenureMonths: 36 },
  { id: "FD_UTKARSH_36", name: "Utkarsh SFB FD · 3yr", issuer: "Utkarsh Small Finance Bank", yieldPct: 8.50, tenureMonths: 36 },
  { id: "FD_ESAF_24", name: "ESAF SFB FD · 2yr", issuer: "ESAF Small Finance Bank", yieldPct: 8.25, tenureMonths: 24 },

  // ===== NBFCs =====
  { id: "FD_BAJAJ_12", name: "Bajaj Finance FD · 1yr", issuer: "Bajaj Finance", yieldPct: 7.40, tenureMonths: 12 },
  { id: "FD_BAJAJ_24", name: "Bajaj Finance FD · 2yr", issuer: "Bajaj Finance", yieldPct: 7.80, tenureMonths: 24 },
  { id: "FD_BAJAJ_36", name: "Bajaj Finance FD · 3yr", issuer: "Bajaj Finance", yieldPct: 8.10, tenureMonths: 36 },
  { id: "FD_BAJAJ_60", name: "Bajaj Finance FD · 5yr", issuer: "Bajaj Finance", yieldPct: 8.05, tenureMonths: 60 },
  { id: "FD_SHRIRAM_12", name: "Shriram Finance FD · 1yr", issuer: "Shriram Finance", yieldPct: 7.85, tenureMonths: 12 },
  { id: "FD_SHRIRAM_36", name: "Shriram Finance FD · 3yr", issuer: "Shriram Finance", yieldPct: 8.50, tenureMonths: 36 },
  { id: "FD_SHRIRAM_60", name: "Shriram Finance FD · 5yr", issuer: "Shriram Finance", yieldPct: 8.80, tenureMonths: 60 },
  { id: "FD_MAHINDRA_36", name: "Mahindra Finance FD · 3yr", issuer: "Mahindra Finance", yieldPct: 8.05, tenureMonths: 36 },
  { id: "FD_LICHF_36", name: "LIC Housing Finance FD · 3yr", issuer: "LIC Housing Finance", yieldPct: 7.75, tenureMonths: 36 },
  { id: "FD_LICHF_60", name: "LIC Housing Finance FD · 5yr", issuer: "LIC Housing Finance", yieldPct: 7.75, tenureMonths: 60 },
  { id: "FD_PNBHF_36", name: "PNB Housing Finance FD · 3yr", issuer: "PNB Housing Finance", yieldPct: 7.85, tenureMonths: 36 },

  // ===== Post Office =====
  { id: "FD_POST_12", name: "Post Office Time Deposit · 1yr", issuer: "India Post", yieldPct: 6.90, tenureMonths: 12 },
  { id: "FD_POST_24", name: "Post Office Time Deposit · 2yr", issuer: "India Post", yieldPct: 7.00, tenureMonths: 24 },
  { id: "FD_POST_36", name: "Post Office Time Deposit · 3yr", issuer: "India Post", yieldPct: 7.10, tenureMonths: 36 },
  { id: "FD_POST_60", name: "Post Office Time Deposit · 5yr", issuer: "India Post", yieldPct: 7.50, tenureMonths: 60 },
];

const fdById = new Map(FDS.map((f) => [f.id, f]));
const fdByName = new Map(FDS.map((f) => [f.name.toUpperCase(), f]));
export function findFD(query: string): FDMeta | null {
  const q = query.trim();
  return fdById.get(q) || fdByName.get(q.toUpperCase()) || null;
}
