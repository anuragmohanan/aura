export interface RDMeta {
  id: string;
  name: string;
  issuer: string;
  yieldPct: number;
  tenureMonths: number;
}

export const RDS: RDMeta[] = [
  // ===== SBI =====
  { id: "RD_SBI_12", name: "SBI RD · 1yr", issuer: "SBI", yieldPct: 6.80, tenureMonths: 12 },
  { id: "RD_SBI_24", name: "SBI RD · 2yr", issuer: "SBI", yieldPct: 7.00, tenureMonths: 24 },
  { id: "RD_SBI_36", name: "SBI RD · 3yr", issuer: "SBI", yieldPct: 6.75, tenureMonths: 36 },
  { id: "RD_SBI_60", name: "SBI RD · 5yr", issuer: "SBI", yieldPct: 6.50, tenureMonths: 60 },
  { id: "RD_SBI_120", name: "SBI RD · 10yr", issuer: "SBI", yieldPct: 6.50, tenureMonths: 120 },

  // ===== HDFC Bank =====
  { id: "RD_HDFC_12", name: "HDFC Bank RD · 1yr", issuer: "HDFC Bank", yieldPct: 6.60, tenureMonths: 12 },
  { id: "RD_HDFC_24", name: "HDFC Bank RD · 2yr", issuer: "HDFC Bank", yieldPct: 7.00, tenureMonths: 24 },
  { id: "RD_HDFC_36", name: "HDFC Bank RD · 3yr", issuer: "HDFC Bank", yieldPct: 7.00, tenureMonths: 36 },
  { id: "RD_HDFC_60", name: "HDFC Bank RD · 5yr", issuer: "HDFC Bank", yieldPct: 7.00, tenureMonths: 60 },

  // ===== ICICI Bank =====
  { id: "RD_ICICI_12", name: "ICICI Bank RD · 1yr", issuer: "ICICI Bank", yieldPct: 6.70, tenureMonths: 12 },
  { id: "RD_ICICI_24", name: "ICICI Bank RD · 2yr", issuer: "ICICI Bank", yieldPct: 7.00, tenureMonths: 24 },
  { id: "RD_ICICI_36", name: "ICICI Bank RD · 3yr", issuer: "ICICI Bank", yieldPct: 7.10, tenureMonths: 36 },
  { id: "RD_ICICI_60", name: "ICICI Bank RD · 5yr", issuer: "ICICI Bank", yieldPct: 7.00, tenureMonths: 60 },

  // ===== Axis Bank =====
  { id: "RD_AXIS_12", name: "Axis Bank RD · 1yr", issuer: "Axis Bank", yieldPct: 6.70, tenureMonths: 12 },
  { id: "RD_AXIS_24", name: "Axis Bank RD · 2yr", issuer: "Axis Bank", yieldPct: 7.10, tenureMonths: 24 },
  { id: "RD_AXIS_36", name: "Axis Bank RD · 3yr", issuer: "Axis Bank", yieldPct: 7.10, tenureMonths: 36 },

  // ===== Kotak =====
  { id: "RD_KOTAK_12", name: "Kotak Bank RD · 1yr", issuer: "Kotak Mahindra Bank", yieldPct: 7.10, tenureMonths: 12 },
  { id: "RD_KOTAK_24", name: "Kotak Bank RD · 2yr", issuer: "Kotak Mahindra Bank", yieldPct: 7.10, tenureMonths: 24 },

  // ===== Bank of Baroda =====
  { id: "RD_BOB_12", name: "Bank of Baroda RD · 1yr", issuer: "Bank of Baroda", yieldPct: 6.85, tenureMonths: 12 },
  { id: "RD_BOB_36", name: "Bank of Baroda RD · 3yr", issuer: "Bank of Baroda", yieldPct: 7.15, tenureMonths: 36 },

  // ===== Small Finance Banks =====
  { id: "RD_AUSFB_24", name: "AU SFB RD · 2yr", issuer: "AU Small Finance Bank", yieldPct: 8.00, tenureMonths: 24 },
  { id: "RD_EQUITAS_24", name: "Equitas SFB RD · 2yr", issuer: "Equitas Small Finance Bank", yieldPct: 8.20, tenureMonths: 24 },
  { id: "RD_UJJIVAN_24", name: "Ujjivan SFB RD · 2yr", issuer: "Ujjivan Small Finance Bank", yieldPct: 8.25, tenureMonths: 24 },

  // ===== Post Office =====
  { id: "RD_POST_60", name: "Post Office RD · 5yr", issuer: "India Post", yieldPct: 6.70, tenureMonths: 60 },
];
