import type { MarketCap } from "@/types";

export interface StockMeta {
  symbol: string;
  name: string;
  sector: string;
  marketCap: MarketCap;
  price: number;
}

// Approximate, illustrative prices. Used only to value sample portfolios
// and parse user-entered holdings where price is unspecified.
export const STOCKS: StockMeta[] = [
  // ===== LARGE CAP — IT =====
  { symbol: "TCS", name: "Tata Consultancy Services", sector: "IT", marketCap: "LARGE", price: 3850 },
  { symbol: "INFY", name: "Infosys", sector: "IT", marketCap: "LARGE", price: 1550 },
  { symbol: "WIPRO", name: "Wipro", sector: "IT", marketCap: "LARGE", price: 480 },
  { symbol: "HCLTECH", name: "HCL Technologies", sector: "IT", marketCap: "LARGE", price: 1620 },
  { symbol: "TECHM", name: "Tech Mahindra", sector: "IT", marketCap: "LARGE", price: 1480 },
  { symbol: "LTIM", name: "LTIMindtree", sector: "IT", marketCap: "LARGE", price: 5800 },

  // ===== LARGE CAP — Private Banks =====
  { symbol: "HDFCBANK", name: "HDFC Bank", sector: "Private Banks", marketCap: "LARGE", price: 1680 },
  { symbol: "ICICIBANK", name: "ICICI Bank", sector: "Private Banks", marketCap: "LARGE", price: 1240 },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", sector: "Private Banks", marketCap: "LARGE", price: 1720 },
  { symbol: "AXISBANK", name: "Axis Bank", sector: "Private Banks", marketCap: "LARGE", price: 1140 },
  { symbol: "INDUSINDBK", name: "IndusInd Bank", sector: "Private Banks", marketCap: "LARGE", price: 970 },

  // ===== LARGE CAP — PSU Banks =====
  { symbol: "SBIN", name: "State Bank of India", sector: "PSU Banks", marketCap: "LARGE", price: 820 },
  { symbol: "BANKBARODA", name: "Bank of Baroda", sector: "PSU Banks", marketCap: "MID", price: 245 },
  { symbol: "PNB", name: "Punjab National Bank", sector: "PSU Banks", marketCap: "MID", price: 108 },
  { symbol: "CANBK", name: "Canara Bank", sector: "PSU Banks", marketCap: "MID", price: 105 },
  { symbol: "UNIONBANK", name: "Union Bank of India", sector: "PSU Banks", marketCap: "MID", price: 125 },
  { symbol: "INDIANB", name: "Indian Bank", sector: "PSU Banks", marketCap: "MID", price: 540 },

  // ===== LARGE CAP — NBFC =====
  { symbol: "BAJFINANCE", name: "Bajaj Finance", sector: "NBFC", marketCap: "LARGE", price: 7100 },
  { symbol: "BAJAJFINSV", name: "Bajaj Finserv", sector: "NBFC", marketCap: "LARGE", price: 1640 },
  { symbol: "CHOLAFIN", name: "Cholamandalam Investment", sector: "NBFC", marketCap: "LARGE", price: 1450 },
  { symbol: "SHRIRAMFIN", name: "Shriram Finance", sector: "NBFC", marketCap: "LARGE", price: 2950 },

  // ===== LARGE CAP — FMCG =====
  { symbol: "HINDUNILVR", name: "Hindustan Unilever", sector: "FMCG", marketCap: "LARGE", price: 2440 },
  { symbol: "ITC", name: "ITC", sector: "FMCG", marketCap: "LARGE", price: 445 },
  { symbol: "NESTLEIND", name: "Nestle India", sector: "FMCG", marketCap: "LARGE", price: 2280 },
  { symbol: "BRITANNIA", name: "Britannia Industries", sector: "FMCG", marketCap: "LARGE", price: 4920 },
  { symbol: "DABUR", name: "Dabur India", sector: "FMCG", marketCap: "LARGE", price: 545 },
  { symbol: "GODREJCP", name: "Godrej Consumer Products", sector: "FMCG", marketCap: "LARGE", price: 1190 },
  { symbol: "MARICO", name: "Marico", sector: "FMCG", marketCap: "LARGE", price: 660 },
  { symbol: "TATACONSUM", name: "Tata Consumer Products", sector: "FMCG", marketCap: "LARGE", price: 985 },

  // ===== LARGE CAP — Auto =====
  { symbol: "MARUTI", name: "Maruti Suzuki India", sector: "Auto", marketCap: "LARGE", price: 12100 },
  { symbol: "M&M", name: "Mahindra & Mahindra", sector: "Auto", marketCap: "LARGE", price: 2950 },
  { symbol: "TATAMOTORS", name: "Tata Motors", sector: "Auto", marketCap: "LARGE", price: 745 },
  { symbol: "BAJAJ-AUTO", name: "Bajaj Auto", sector: "Auto", marketCap: "LARGE", price: 9300 },
  { symbol: "EICHERMOT", name: "Eicher Motors", sector: "Auto", marketCap: "LARGE", price: 5050 },
  { symbol: "HEROMOTOCO", name: "Hero MotoCorp", sector: "Auto", marketCap: "LARGE", price: 4700 },
  { symbol: "TVSMOTOR", name: "TVS Motor Company", sector: "Auto", marketCap: "LARGE", price: 2680 },

  // ===== LARGE CAP — Pharma =====
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical Industries", sector: "Pharma", marketCap: "LARGE", price: 1820 },
  { symbol: "DRREDDY", name: "Dr Reddy's Laboratories", sector: "Pharma", marketCap: "LARGE", price: 1290 },
  { symbol: "CIPLA", name: "Cipla", sector: "Pharma", marketCap: "LARGE", price: 1530 },
  { symbol: "DIVISLAB", name: "Divi's Laboratories", sector: "Pharma", marketCap: "LARGE", price: 5780 },
  { symbol: "APOLLOHOSP", name: "Apollo Hospitals", sector: "Pharma", marketCap: "LARGE", price: 6850 },
  { symbol: "LUPIN", name: "Lupin", sector: "Pharma", marketCap: "MID", price: 2080 },

  // ===== LARGE CAP — Energy =====
  { symbol: "RELIANCE", name: "Reliance Industries", sector: "Energy", marketCap: "LARGE", price: 2920 },
  { symbol: "ONGC", name: "Oil & Natural Gas Corporation", sector: "Energy", marketCap: "LARGE", price: 280 },
  { symbol: "IOC", name: "Indian Oil Corporation", sector: "Energy", marketCap: "LARGE", price: 165 },
  { symbol: "BPCL", name: "Bharat Petroleum Corporation", sector: "Energy", marketCap: "LARGE", price: 315 },
  { symbol: "GAIL", name: "GAIL (India)", sector: "Energy", marketCap: "LARGE", price: 215 },

  // ===== LARGE CAP — Metals =====
  { symbol: "TATASTEEL", name: "Tata Steel", sector: "Metals", marketCap: "LARGE", price: 155 },
  { symbol: "JSWSTEEL", name: "JSW Steel", sector: "Metals", marketCap: "LARGE", price: 950 },
  { symbol: "HINDALCO", name: "Hindalco Industries", sector: "Metals", marketCap: "LARGE", price: 680 },
  { symbol: "VEDL", name: "Vedanta", sector: "Metals", marketCap: "LARGE", price: 445 },
  { symbol: "COALINDIA", name: "Coal India", sector: "Metals", marketCap: "LARGE", price: 415 },
  { symbol: "HINDZINC", name: "Hindustan Zinc", sector: "Metals", marketCap: "LARGE", price: 510 },

  // ===== LARGE CAP — Cement =====
  { symbol: "ULTRACEMCO", name: "UltraTech Cement", sector: "Cement", marketCap: "LARGE", price: 11400 },
  { symbol: "GRASIM", name: "Grasim Industries", sector: "Cement", marketCap: "LARGE", price: 2580 },
  { symbol: "AMBUJACEM", name: "Ambuja Cements", sector: "Cement", marketCap: "LARGE", price: 580 },
  { symbol: "SHREECEM", name: "Shree Cement", sector: "Cement", marketCap: "LARGE", price: 27600 },

  // ===== LARGE CAP — Capital Goods / Engineering =====
  { symbol: "LT", name: "Larsen & Toubro", sector: "Capital Goods", marketCap: "LARGE", price: 3650 },
  { symbol: "SIEMENS", name: "Siemens", sector: "Capital Goods", marketCap: "LARGE", price: 7100 },
  { symbol: "ABB", name: "ABB India", sector: "Capital Goods", marketCap: "LARGE", price: 7250 },
  { symbol: "BHEL", name: "Bharat Heavy Electricals", sector: "Capital Goods", marketCap: "MID", price: 295 },
  { symbol: "CUMMINSIND", name: "Cummins India", sector: "Capital Goods", marketCap: "LARGE", price: 3450 },

  // ===== Consumer Durables =====
  { symbol: "ASIANPAINT", name: "Asian Paints", sector: "Consumer Durables", marketCap: "LARGE", price: 2870 },
  { symbol: "BERGEPAINT", name: "Berger Paints India", sector: "Consumer Durables", marketCap: "LARGE", price: 580 },
  { symbol: "TITAN", name: "Titan Company", sector: "Consumer Durables", marketCap: "LARGE", price: 3380 },
  { symbol: "HAVELLS", name: "Havells India", sector: "Consumer Durables", marketCap: "LARGE", price: 1720 },
  { symbol: "VOLTAS", name: "Voltas", sector: "Consumer Durables", marketCap: "MID", price: 1580 },

  // ===== Telecom =====
  { symbol: "BHARTIARTL", name: "Bharti Airtel", sector: "Telecom", marketCap: "LARGE", price: 1490 },
  { symbol: "IDEA", name: "Vodafone Idea", sector: "Telecom", marketCap: "MID", price: 14 },

  // ===== Real Estate =====
  { symbol: "DLF", name: "DLF", sector: "Real Estate", marketCap: "LARGE", price: 820 },
  { symbol: "GODREJPROP", name: "Godrej Properties", sector: "Real Estate", marketCap: "LARGE", price: 2750 },
  { symbol: "OBEROIRLTY", name: "Oberoi Realty", sector: "Real Estate", marketCap: "MID", price: 1820 },
  { symbol: "PRESTIGE", name: "Prestige Estates Projects", sector: "Real Estate", marketCap: "MID", price: 1490 },

  // ===== Chemicals =====
  { symbol: "PIDILITIND", name: "Pidilite Industries", sector: "Chemicals", marketCap: "LARGE", price: 3050 },
  { symbol: "SRF", name: "SRF", sector: "Chemicals", marketCap: "LARGE", price: 2380 },
  { symbol: "UPL", name: "UPL", sector: "Chemicals", marketCap: "LARGE", price: 620 },
  { symbol: "PIIND", name: "PI Industries", sector: "Chemicals", marketCap: "LARGE", price: 4180 },

  // ===== Media =====
  { symbol: "ZEEL", name: "Zee Entertainment Enterprises", sector: "Media", marketCap: "MID", price: 145 },
  { symbol: "PVRINOX", name: "PVR Inox", sector: "Media", marketCap: "MID", price: 1480 },

  // ===== Power =====
  { symbol: "NTPC", name: "NTPC", sector: "Power", marketCap: "LARGE", price: 360 },
  { symbol: "POWERGRID", name: "Power Grid Corporation", sector: "Power", marketCap: "LARGE", price: 320 },
  { symbol: "TATAPOWER", name: "Tata Power", sector: "Power", marketCap: "LARGE", price: 420 },
  { symbol: "ADANIPOWER", name: "Adani Power", sector: "Power", marketCap: "LARGE", price: 610 },
  { symbol: "JSWENERGY", name: "JSW Energy", sector: "Power", marketCap: "LARGE", price: 620 },

  // ===== Infra =====
  { symbol: "ADANIENT", name: "Adani Enterprises", sector: "Infra", marketCap: "LARGE", price: 2920 },
  { symbol: "ADANIPORTS", name: "Adani Ports & SEZ", sector: "Infra", marketCap: "LARGE", price: 1420 },
  { symbol: "GMRINFRA", name: "GMR Airports Infrastructure", sector: "Infra", marketCap: "MID", price: 88 },
  { symbol: "IRB", name: "IRB Infrastructure Developers", sector: "Infra", marketCap: "MID", price: 62 },

  // ===== Defence =====
  { symbol: "HAL", name: "Hindustan Aeronautics", sector: "Defence", marketCap: "LARGE", price: 4880 },
  { symbol: "BEL", name: "Bharat Electronics", sector: "Defence", marketCap: "LARGE", price: 295 },
  { symbol: "BDL", name: "Bharat Dynamics", sector: "Defence", marketCap: "MID", price: 1280 },
  { symbol: "MAZDOCK", name: "Mazagon Dock Shipbuilders", sector: "Defence", marketCap: "MID", price: 4520 },
  { symbol: "COCHINSHIP", name: "Cochin Shipyard", sector: "Defence", marketCap: "MID", price: 1820 },

  // ===== Railways =====
  { symbol: "IRCTC", name: "Indian Railway Catering & Tourism", sector: "Railways", marketCap: "LARGE", price: 820 },
  { symbol: "IRFC", name: "Indian Railway Finance Corp", sector: "Railways", marketCap: "LARGE", price: 158 },
  { symbol: "RVNL", name: "Rail Vikas Nigam", sector: "Railways", marketCap: "LARGE", price: 410 },
  { symbol: "IRCON", name: "IRCON International", sector: "Railways", marketCap: "MID", price: 220 },
  { symbol: "RAILTEL", name: "RailTel Corporation", sector: "Railways", marketCap: "MID", price: 415 },
  { symbol: "TITAGARH", name: "Titagarh Rail Systems", sector: "Railways", marketCap: "MID", price: 1080 },

  // ===== PSU (general) =====
  { symbol: "REC", name: "REC", sector: "PSU", marketCap: "LARGE", price: 495 },
  { symbol: "PFC", name: "Power Finance Corporation", sector: "PSU", marketCap: "LARGE", price: 470 },
  { symbol: "NHPC", name: "NHPC", sector: "PSU", marketCap: "LARGE", price: 88 },
  { symbol: "SJVN", name: "SJVN", sector: "PSU", marketCap: "MID", price: 115 },

  // ===== Insurance =====
  { symbol: "SBILIFE", name: "SBI Life Insurance", sector: "Insurance", marketCap: "LARGE", price: 1640 },
  { symbol: "HDFCLIFE", name: "HDFC Life Insurance", sector: "Insurance", marketCap: "LARGE", price: 690 },
  { symbol: "ICICIGI", name: "ICICI Lombard General Insurance", sector: "Insurance", marketCap: "LARGE", price: 1820 },
  { symbol: "LICI", name: "Life Insurance Corporation", sector: "Insurance", marketCap: "LARGE", price: 940 },
];

// Index for fast lookup
const stocksBySymbol = new Map<string, StockMeta>();
const stocksByName = new Map<string, StockMeta>();
for (const s of STOCKS) {
  stocksBySymbol.set(s.symbol.toUpperCase(), s);
  stocksByName.set(s.name.toUpperCase(), s);
}

function normalize(input: string): string {
  return input
    .toUpperCase()
    .replace(/\s+LTD\.?$/i, "")
    .replace(/\s+LIMITED$/i, "")
    .replace(/\s+&\s+/g, " & ")
    .replace(/[^A-Z0-9& ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function findStock(query: string): StockMeta | null {
  if (!query) return null;
  const q = normalize(query);
  if (q.length < 2) return null;

  // Exact symbol or full name match only — short symbols like REC, HAL must not
  // partial-match into longer fund/bond names.
  const bySym = stocksBySymbol.get(q.replace(/\s/g, ""));
  if (bySym) return bySym;
  const byName = stocksByName.get(q);
  if (byName) return byName;

  // For longer queries (likely company-name style), allow a single-direction
  // prefix match against the canonical name.
  if (q.length >= 5) {
    for (const s of STOCKS) {
      const n = normalize(s.name);
      if (n.startsWith(q) || q === n) return s;
    }
  }
  return null;
}
