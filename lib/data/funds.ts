type TaxClass = "EQUITY" | "DEBT" | "HYBRID" | "COMMODITY";

export interface FundMeta {
  symbol: string;
  name: string;
  amc: string;
  category: string;
  expenseRatio: number;
  expenseRatioDirect: number;
  isRegularPlan: boolean;
  taxClass: TaxClass;
  nav: number;
  isPassive?: boolean;
}

// Hand-curated list of well-known Indian mutual funds. NAV / ER values are
// indicative; this is a UX demo, not an investment platform.
export const FUNDS: FundMeta[] = [
  // ============================================================
  // LARGE CAP
  // ============================================================
  { symbol: "AXIS_BLUECHIP_REG",  name: "Axis Bluechip Fund - Regular",          amc: "Axis",            category: "Large Cap", expenseRatio: 1.62, expenseRatioDirect: 0.52, isRegularPlan: true,  taxClass: "EQUITY", nav: 65 },
  { symbol: "AXIS_BLUECHIP_DIR",  name: "Axis Bluechip Fund - Direct",           amc: "Axis",            category: "Large Cap", expenseRatio: 0.52, expenseRatioDirect: 0.52, isRegularPlan: false, taxClass: "EQUITY", nav: 70 },
  { symbol: "ICICI_BLUECHIP_REG", name: "ICICI Prudential Bluechip Fund - Regular", amc: "ICICI Prudential", category: "Large Cap", expenseRatio: 1.55, expenseRatioDirect: 0.95, isRegularPlan: true,  taxClass: "EQUITY", nav: 95 },
  { symbol: "ICICI_BLUECHIP_DIR", name: "ICICI Prudential Bluechip Fund - Direct",  amc: "ICICI Prudential", category: "Large Cap", expenseRatio: 0.95, expenseRatioDirect: 0.95, isRegularPlan: false, taxClass: "EQUITY", nav: 102 },
  { symbol: "SBI_BLUECHIP_REG",   name: "SBI Bluechip Fund - Regular",           amc: "SBI",             category: "Large Cap", expenseRatio: 1.58, expenseRatioDirect: 0.81, isRegularPlan: true,  taxClass: "EQUITY", nav: 80 },
  { symbol: "HDFC_TOP100_REG",    name: "HDFC Top 100 Fund - Regular",           amc: "HDFC",            category: "Large Cap", expenseRatio: 1.69, expenseRatioDirect: 1.05, isRegularPlan: true,  taxClass: "EQUITY", nav: 1080 },
  { symbol: "MIRAE_LARGECAP_DIR", name: "Mirae Asset Large Cap Fund - Direct",   amc: "Mirae Asset",     category: "Large Cap", expenseRatio: 1.46, expenseRatioDirect: 0.54, isRegularPlan: false, taxClass: "EQUITY", nav: 110 },
  { symbol: "MIRAE_LARGECAP_REG", name: "Mirae Asset Large Cap Fund - Regular",  amc: "Mirae Asset",     category: "Large Cap", expenseRatio: 1.46, expenseRatioDirect: 0.54, isRegularPlan: true,  taxClass: "EQUITY", nav: 108 },
  { symbol: "NIPPON_LARGECAP_REG",name: "Nippon India Large Cap Fund - Regular", amc: "Nippon India",    category: "Large Cap", expenseRatio: 1.66, expenseRatioDirect: 0.74, isRegularPlan: true,  taxClass: "EQUITY", nav: 85 },
  { symbol: "KOTAK_BLUECHIP_REG", name: "Kotak Bluechip Fund - Regular",         amc: "Kotak",           category: "Large Cap", expenseRatio: 1.65, expenseRatioDirect: 0.60, isRegularPlan: true,  taxClass: "EQUITY", nav: 555 },
  { symbol: "UTI_LARGECAP_REG",   name: "UTI Large Cap Fund - Regular",          amc: "UTI",             category: "Large Cap", expenseRatio: 1.71, expenseRatioDirect: 1.10, isRegularPlan: true,  taxClass: "EQUITY", nav: 250 },
  { symbol: "CANARA_LARGECAP_REG",name: "Canara Robeco Bluechip Equity - Regular",amc:"Canara Robeco",   category: "Large Cap", expenseRatio: 1.81, expenseRatioDirect: 0.40, isRegularPlan: true,  taxClass: "EQUITY", nav: 52 },

  // ============================================================
  // FLEXI CAP / MULTI CAP
  // ============================================================
  { symbol: "PPFAS_FLEXI_DIR",    name: "Parag Parikh Flexi Cap Fund - Direct",  amc: "PPFAS",           category: "Flexi Cap", expenseRatio: 0.62, expenseRatioDirect: 0.62, isRegularPlan: false, taxClass: "EQUITY", nav: 82 },
  { symbol: "PPFAS_FLEXI_REG",    name: "Parag Parikh Flexi Cap Fund - Regular", amc: "PPFAS",           category: "Flexi Cap", expenseRatio: 1.32, expenseRatioDirect: 0.62, isRegularPlan: true,  taxClass: "EQUITY", nav: 78 },
  { symbol: "HDFC_FLEXI_REG",     name: "HDFC Flexi Cap Fund - Regular",         amc: "HDFC",            category: "Flexi Cap", expenseRatio: 1.51, expenseRatioDirect: 0.96, isRegularPlan: true,  taxClass: "EQUITY", nav: 1820 },
  { symbol: "HDFC_FLEXI_DIR",     name: "HDFC Flexi Cap Fund - Direct",          amc: "HDFC",            category: "Flexi Cap", expenseRatio: 0.96, expenseRatioDirect: 0.96, isRegularPlan: false, taxClass: "EQUITY", nav: 1900 },
  { symbol: "KOTAK_FLEXI_REG",    name: "Kotak Flexicap Fund - Regular",         amc: "Kotak",           category: "Flexi Cap", expenseRatio: 1.59, expenseRatioDirect: 0.62, isRegularPlan: true,  taxClass: "EQUITY", nav: 78 },
  { symbol: "AXIS_FLEXI_REG",     name: "Axis Flexi Cap Fund - Regular",         amc: "Axis",            category: "Flexi Cap", expenseRatio: 1.78, expenseRatioDirect: 0.62, isRegularPlan: true,  taxClass: "EQUITY", nav: 22 },
  { symbol: "QUANT_FLEXI_DIR",    name: "Quant Flexi Cap Fund - Direct",         amc: "Quant",           category: "Flexi Cap", expenseRatio: 0.62, expenseRatioDirect: 0.62, isRegularPlan: false, taxClass: "EQUITY", nav: 88 },
  { symbol: "ABSL_FLEXI_REG",     name: "Aditya Birla SL Flexi Cap - Regular",   amc: "Aditya Birla SL", category: "Flexi Cap", expenseRatio: 1.65, expenseRatioDirect: 1.00, isRegularPlan: true,  taxClass: "EQUITY", nav: 1450 },
  { symbol: "FRANKLIN_FLEXI_REG", name: "Franklin India Flexi Cap Fund - Regular", amc: "Franklin Templeton", category: "Flexi Cap", expenseRatio: 1.78, expenseRatioDirect: 0.96, isRegularPlan: true, taxClass: "EQUITY", nav: 1395 },
  { symbol: "QUANT_ACTIVE_DIR",   name: "Quant Active Fund - Direct",            amc: "Quant",           category: "Multi Cap", expenseRatio: 0.58, expenseRatioDirect: 0.58, isRegularPlan: false, taxClass: "EQUITY", nav: 660 },
  { symbol: "NIPPON_MULTICAP_REG",name: "Nippon India Multi Cap Fund - Regular", amc: "Nippon India",    category: "Multi Cap", expenseRatio: 1.65, expenseRatioDirect: 0.80, isRegularPlan: true,  taxClass: "EQUITY", nav: 265 },
  { symbol: "MAHINDRA_MULTI_REG", name: "Mahindra Manulife Multi Cap - Regular", amc: "Mahindra Manulife", category: "Multi Cap", expenseRatio: 1.88, expenseRatioDirect: 0.45, isRegularPlan: true, taxClass: "EQUITY", nav: 35 },

  // ============================================================
  // MID CAP
  // ============================================================
  { symbol: "AXIS_MIDCAP_REG",     name: "Axis Midcap Fund - Regular",            amc: "Axis",            category: "Mid Cap", expenseRatio: 1.70, expenseRatioDirect: 0.55, isRegularPlan: true,  taxClass: "EQUITY", nav: 95 },
  { symbol: "AXIS_MIDCAP_DIR",     name: "Axis Midcap Fund - Direct",             amc: "Axis",            category: "Mid Cap", expenseRatio: 0.55, expenseRatioDirect: 0.55, isRegularPlan: false, taxClass: "EQUITY", nav: 105 },
  { symbol: "KOTAK_EMERGING_REG",  name: "Kotak Emerging Equity Fund - Regular", amc: "Kotak",           category: "Mid Cap", expenseRatio: 1.62, expenseRatioDirect: 0.40, isRegularPlan: true,  taxClass: "EQUITY", nav: 110 },
  { symbol: "HDFC_MIDCAP_DIR",     name: "HDFC Mid-Cap Opportunities Fund - Direct", amc: "HDFC",        category: "Mid Cap", expenseRatio: 0.79, expenseRatioDirect: 0.79, isRegularPlan: false, taxClass: "EQUITY", nav: 170 },
  { symbol: "HDFC_MIDCAP_REG",     name: "HDFC Mid-Cap Opportunities Fund - Regular", amc: "HDFC",       category: "Mid Cap", expenseRatio: 1.49, expenseRatioDirect: 0.79, isRegularPlan: true,  taxClass: "EQUITY", nav: 165 },
  { symbol: "MOTILAL_MIDCAP_REG",  name: "Motilal Oswal Midcap Fund - Regular",  amc: "Motilal Oswal",   category: "Mid Cap", expenseRatio: 1.71, expenseRatioDirect: 0.65, isRegularPlan: true,  taxClass: "EQUITY", nav: 92 },
  { symbol: "NIPPON_GROWTH_REG",   name: "Nippon India Growth Fund - Regular",   amc: "Nippon India",    category: "Mid Cap", expenseRatio: 1.66, expenseRatioDirect: 0.84, isRegularPlan: true,  taxClass: "EQUITY", nav: 3700 },
  { symbol: "DSP_MIDCAP_REG",      name: "DSP Midcap Fund - Regular",            amc: "DSP",             category: "Mid Cap", expenseRatio: 1.83, expenseRatioDirect: 0.93, isRegularPlan: true,  taxClass: "EQUITY", nav: 125 },
  { symbol: "SBI_MIDCAP_REG",      name: "SBI Magnum Midcap Fund - Regular",     amc: "SBI",             category: "Mid Cap", expenseRatio: 1.78, expenseRatioDirect: 0.93, isRegularPlan: true,  taxClass: "EQUITY", nav: 200 },
  { symbol: "ICICI_MIDCAP_REG",    name: "ICICI Prudential Midcap Fund - Regular",amc: "ICICI Prudential",category:"Mid Cap", expenseRatio: 1.95, expenseRatioDirect: 1.08, isRegularPlan: true,  taxClass: "EQUITY", nav: 240 },

  // ============================================================
  // SMALL CAP
  // ============================================================
  { symbol: "SBI_SMALLCAP_REG",    name: "SBI Small Cap Fund - Regular",          amc: "SBI",             category: "Small Cap", expenseRatio: 1.66, expenseRatioDirect: 0.74, isRegularPlan: true,  taxClass: "EQUITY", nav: 165 },
  { symbol: "AXIS_SMALLCAP_REG",   name: "Axis Small Cap Fund - Regular",         amc: "Axis",            category: "Small Cap", expenseRatio: 1.74, expenseRatioDirect: 0.55, isRegularPlan: true,  taxClass: "EQUITY", nav: 92 },
  { symbol: "NIPPON_SMALL_DIR",    name: "Nippon India Small Cap Fund - Direct",  amc: "Nippon India",    category: "Small Cap", expenseRatio: 0.79, expenseRatioDirect: 0.79, isRegularPlan: false, taxClass: "EQUITY", nav: 175 },
  { symbol: "NIPPON_SMALL_REG",    name: "Nippon India Small Cap Fund - Regular", amc: "Nippon India",    category: "Small Cap", expenseRatio: 1.45, expenseRatioDirect: 0.79, isRegularPlan: true,  taxClass: "EQUITY", nav: 168 },
  { symbol: "QUANT_SMALL_DIR",     name: "Quant Small Cap Fund - Direct",         amc: "Quant",           category: "Small Cap", expenseRatio: 0.62, expenseRatioDirect: 0.62, isRegularPlan: false, taxClass: "EQUITY", nav: 250 },
  { symbol: "HDFC_SMALL_REG",      name: "HDFC Small Cap Fund - Regular",         amc: "HDFC",            category: "Small Cap", expenseRatio: 1.65, expenseRatioDirect: 0.65, isRegularPlan: true,  taxClass: "EQUITY", nav: 130 },
  { symbol: "KOTAK_SMALL_REG",     name: "Kotak Small Cap Fund - Regular",        amc: "Kotak",           category: "Small Cap", expenseRatio: 1.70, expenseRatioDirect: 0.42, isRegularPlan: true,  taxClass: "EQUITY", nav: 235 },
  { symbol: "DSP_SMALL_REG",       name: "DSP Small Cap Fund - Regular",          amc: "DSP",             category: "Small Cap", expenseRatio: 1.74, expenseRatioDirect: 0.92, isRegularPlan: true,  taxClass: "EQUITY", nav: 180 },

  // ============================================================
  // ELSS
  // ============================================================
  { symbol: "MIRAE_ELSS_REG",      name: "Mirae Asset ELSS Tax Saver Fund - Regular",   amc: "Mirae Asset", category: "ELSS", expenseRatio: 1.62, expenseRatioDirect: 0.55, isRegularPlan: true, taxClass: "EQUITY", nav: 45 },
  { symbol: "AXIS_ELSS_REG",       name: "Axis ELSS Tax Saver Fund - Regular",          amc: "Axis",        category: "ELSS", expenseRatio: 1.66, expenseRatioDirect: 0.84, isRegularPlan: true, taxClass: "EQUITY", nav: 92 },
  { symbol: "DSP_TAXSAVER_REG",    name: "DSP Tax Saver Fund - Regular",                amc: "DSP",         category: "ELSS", expenseRatio: 1.65, expenseRatioDirect: 0.78, isRegularPlan: true, taxClass: "EQUITY", nav: 110 },
  { symbol: "QUANT_ELSS_REG",      name: "Quant ELSS Tax Saver Fund - Regular",         amc: "Quant",       category: "ELSS", expenseRatio: 1.75, expenseRatioDirect: 0.76, isRegularPlan: true, taxClass: "EQUITY", nav: 340 },
  { symbol: "CANARA_ELSS_REG",     name: "Canara Robeco ELSS Tax Saver - Regular",      amc: "Canara Robeco", category: "ELSS", expenseRatio: 1.74, expenseRatioDirect: 0.55, isRegularPlan: true, taxClass: "EQUITY", nav: 140 },
  { symbol: "BANDHAN_ELSS_REG",    name: "Bandhan ELSS Tax Saver Fund - Regular",       amc: "Bandhan",     category: "ELSS", expenseRatio: 1.80, expenseRatioDirect: 0.60, isRegularPlan: true, taxClass: "EQUITY", nav: 140 },
  { symbol: "ICICI_LT_EQUITY_REG", name: "ICICI Prudential LT Equity (Tax Saver) - Regular", amc: "ICICI Prudential", category: "ELSS", expenseRatio: 1.83, expenseRatioDirect: 1.04, isRegularPlan: true, taxClass: "EQUITY", nav: 800 },

  // ============================================================
  // INDEX / ETF (passive)
  // ============================================================
  { symbol: "UTI_NIFTY50_DIR",     name: "UTI Nifty 50 Index Fund - Direct",            amc: "UTI",         category: "Index", expenseRatio: 0.21, expenseRatioDirect: 0.21, isRegularPlan: false, taxClass: "EQUITY", nav: 152, isPassive: true },
  { symbol: "HDFC_NIFTY50_DIR",    name: "HDFC Index Fund Nifty 50 Plan - Direct",     amc: "HDFC",        category: "Index", expenseRatio: 0.20, expenseRatioDirect: 0.20, isRegularPlan: false, taxClass: "EQUITY", nav: 215, isPassive: true },
  { symbol: "SBI_NIFTY50_DIR",     name: "SBI Nifty 50 Index Fund - Direct",            amc: "SBI",         category: "Index", expenseRatio: 0.18, expenseRatioDirect: 0.18, isRegularPlan: false, taxClass: "EQUITY", nav: 200, isPassive: true },
  { symbol: "ICICI_NIFTY50_DIR",   name: "ICICI Prudential Nifty 50 Index Fund - Direct", amc: "ICICI Prudential", category: "Index", expenseRatio: 0.17, expenseRatioDirect: 0.17, isRegularPlan: false, taxClass: "EQUITY", nav: 235, isPassive: true },
  { symbol: "AXIS_NIFTY50_DIR",    name: "Axis Nifty 50 Index Fund - Direct",           amc: "Axis",        category: "Index", expenseRatio: 0.15, expenseRatioDirect: 0.15, isRegularPlan: false, taxClass: "EQUITY", nav: 18, isPassive: true },
  { symbol: "ICICI_NEXT50_DIR",    name: "ICICI Prudential Nifty Next 50 Index Fund - Direct", amc: "ICICI Prudential", category: "Index", expenseRatio: 0.31, expenseRatioDirect: 0.31, isRegularPlan: false, taxClass: "EQUITY", nav: 52, isPassive: true },
  { symbol: "MOTILAL_NIFTY500_DIR",name: "Motilal Oswal Nifty 500 Index Fund - Direct", amc: "Motilal Oswal", category: "Index", expenseRatio: 0.36, expenseRatioDirect: 0.36, isRegularPlan: false, taxClass: "EQUITY", nav: 22, isPassive: true },
  { symbol: "NIPPON_NIFTYBEES",    name: "Nippon India ETF Nifty BeES",                 amc: "Nippon India", category: "ETF", expenseRatio: 0.05, expenseRatioDirect: 0.05, isRegularPlan: false, taxClass: "EQUITY", nav: 295, isPassive: true },
  { symbol: "NIPPON_BANKBEES",     name: "Nippon India ETF Bank BeES",                  amc: "Nippon India", category: "ETF", expenseRatio: 0.19, expenseRatioDirect: 0.19, isRegularPlan: false, taxClass: "EQUITY", nav: 510, isPassive: true },
  { symbol: "AXIS_NIFTYBANK_DIR",  name: "Axis Nifty Bank Index Fund - Direct",         amc: "Axis",         category: "Index", expenseRatio: 0.20, expenseRatioDirect: 0.20, isRegularPlan: false, taxClass: "EQUITY", nav: 15, isPassive: true },
  { symbol: "MOTILAL_NIFTYMID_DIR",name: "Motilal Oswal Nifty Midcap 150 Index - Direct", amc: "Motilal Oswal", category: "Index", expenseRatio: 0.30, expenseRatioDirect: 0.30, isRegularPlan: false, taxClass: "EQUITY", nav: 28, isPassive: true },
  { symbol: "NIPPON_GOLDBEES",     name: "Nippon India ETF Gold BeES",                  amc: "Nippon India", category: "Gold ETF", expenseRatio: 0.79, expenseRatioDirect: 0.79, isRegularPlan: false, taxClass: "COMMODITY", nav: 62, isPassive: true },

  // ============================================================
  // HYBRID
  // ============================================================
  { symbol: "HDFC_BAL_ADV_REG",    name: "HDFC Balanced Advantage Fund - Regular",      amc: "HDFC",       category: "Balanced Advantage", expenseRatio: 1.41, expenseRatioDirect: 0.81, isRegularPlan: true, taxClass: "HYBRID", nav: 480 },
  { symbol: "ICICI_BAL_ADV_REG",   name: "ICICI Prudential Balanced Advantage - Regular", amc: "ICICI Prudential", category: "Balanced Advantage", expenseRatio: 1.47, expenseRatioDirect: 0.84, isRegularPlan: true, taxClass: "HYBRID", nav: 62 },
  { symbol: "EDELWEISS_BAL_ADV_REG",name: "Edelweiss Balanced Advantage - Regular",     amc: "Edelweiss",   category: "Balanced Advantage", expenseRatio: 1.71, expenseRatioDirect: 0.51, isRegularPlan: true, taxClass: "HYBRID", nav: 45 },
  { symbol: "SBI_EQ_HYBRID_REG",   name: "SBI Equity Hybrid Fund - Regular",            amc: "SBI",         category: "Aggressive Hybrid", expenseRatio: 1.51, expenseRatioDirect: 0.79, isRegularPlan: true, taxClass: "EQUITY", nav: 250 },
  { symbol: "KOTAK_EQ_HYBRID_REG", name: "Kotak Equity Hybrid Fund - Regular",          amc: "Kotak",       category: "Aggressive Hybrid", expenseRatio: 1.95, expenseRatioDirect: 0.50, isRegularPlan: true, taxClass: "EQUITY", nav: 55 },
  { symbol: "DSP_AGG_HYBRID_REG",  name: "DSP Aggressive Hybrid Fund - Regular",        amc: "DSP",         category: "Aggressive Hybrid", expenseRatio: 1.78, expenseRatioDirect: 0.81, isRegularPlan: true, taxClass: "EQUITY", nav: 290 },

  // ============================================================
  // DEBT — Liquid
  // ============================================================
  { symbol: "HDFC_LIQUID_REG",     name: "HDFC Liquid Fund - Regular",                  amc: "HDFC",        category: "Liquid", expenseRatio: 0.30, expenseRatioDirect: 0.20, isRegularPlan: true, taxClass: "DEBT", nav: 4720 },
  { symbol: "ICICI_LIQUID_REG",    name: "ICICI Prudential Liquid Fund - Regular",      amc: "ICICI Prudential", category: "Liquid", expenseRatio: 0.32, expenseRatioDirect: 0.20, isRegularPlan: true, taxClass: "DEBT", nav: 355 },
  { symbol: "SBI_LIQUID_REG",      name: "SBI Liquid Fund - Regular",                   amc: "SBI",         category: "Liquid", expenseRatio: 0.32, expenseRatioDirect: 0.22, isRegularPlan: true, taxClass: "DEBT", nav: 3650 },
  { symbol: "ABSL_LIQUID_REG",     name: "Aditya Birla SL Liquid Fund - Regular",       amc: "Aditya Birla SL", category: "Liquid", expenseRatio: 0.34, expenseRatioDirect: 0.21, isRegularPlan: true, taxClass: "DEBT", nav: 380 },

  // ============================================================
  // DEBT — Short / Corporate / Banking-PSU / Dynamic / Credit / Gilt
  // ============================================================
  { symbol: "ICICI_SHORT_REG",      name: "ICICI Prudential Short Term Fund - Regular", amc: "ICICI Prudential", category: "Short Duration", expenseRatio: 1.10, expenseRatioDirect: 0.45, isRegularPlan: true, taxClass: "DEBT", nav: 56 },
  { symbol: "HDFC_SHORT_REG",       name: "HDFC Short Term Debt Fund - Regular",       amc: "HDFC",            category: "Short Duration", expenseRatio: 0.74, expenseRatioDirect: 0.39, isRegularPlan: true, taxClass: "DEBT", nav: 30 },
  { symbol: "ABSL_SHORT_REG",       name: "Aditya Birla SL Short Term - Regular",      amc: "Aditya Birla SL", category: "Short Duration", expenseRatio: 1.08, expenseRatioDirect: 0.40, isRegularPlan: true, taxClass: "DEBT", nav: 42 },
  { symbol: "HDFC_CORPBOND_REG",    name: "HDFC Corporate Bond Fund - Regular",        amc: "HDFC",            category: "Corporate Bond", expenseRatio: 0.60, expenseRatioDirect: 0.36, isRegularPlan: true, taxClass: "DEBT", nav: 30 },
  { symbol: "ICICI_CORPBOND_REG",   name: "ICICI Prudential Corporate Bond - Regular", amc: "ICICI Prudential",category: "Corporate Bond", expenseRatio: 0.56, expenseRatioDirect: 0.30, isRegularPlan: true, taxClass: "DEBT", nav: 28 },
  { symbol: "ABSL_CORPBOND_REG",    name: "Aditya Birla SL Corporate Bond - Regular",  amc: "Aditya Birla SL", category: "Corporate Bond", expenseRatio: 0.51, expenseRatioDirect: 0.30, isRegularPlan: true, taxClass: "DEBT", nav: 103 },
  { symbol: "SBI_BANKING_PSU_REG",  name: "SBI Banking & PSU Fund - Regular",          amc: "SBI",             category: "Banking & PSU",  expenseRatio: 0.79, expenseRatioDirect: 0.34, isRegularPlan: true, taxClass: "DEBT", nav: 30 },
  { symbol: "ABSL_BANKING_PSU_REG", name: "Aditya Birla SL Banking PSU Debt - Regular",amc: "Aditya Birla SL", category: "Banking & PSU",  expenseRatio: 0.70, expenseRatioDirect: 0.35, isRegularPlan: true, taxClass: "DEBT", nav: 320 },
  { symbol: "ICICI_BANKING_PSU_REG",name: "ICICI Prudential Banking & PSU - Regular",  amc: "ICICI Prudential",category: "Banking & PSU",  expenseRatio: 0.78, expenseRatioDirect: 0.40, isRegularPlan: true, taxClass: "DEBT", nav: 30 },
  { symbol: "ICICI_DYNAMIC_REG",    name: "ICICI Prudential Dynamic Bond - Regular",   amc: "ICICI Prudential",category: "Dynamic Bond",   expenseRatio: 1.32, expenseRatioDirect: 0.66, isRegularPlan: true, taxClass: "DEBT", nav: 33 },
  { symbol: "ICICI_CREDIT_REG",     name: "ICICI Prudential Credit Risk - Regular",    amc: "ICICI Prudential",category: "Credit Risk",    expenseRatio: 1.55, expenseRatioDirect: 0.78, isRegularPlan: true, taxClass: "DEBT", nav: 30 },
  { symbol: "ICICI_GILT_REG",       name: "ICICI Prudential Gilt Fund - Regular",      amc: "ICICI Prudential",category: "Gilt",           expenseRatio: 1.07, expenseRatioDirect: 0.55, isRegularPlan: true, taxClass: "DEBT", nav: 93 },
  { symbol: "ABSL_MMM_DIR",         name: "Aditya Birla SL Money Manager - Direct",    amc: "Aditya Birla SL", category: "Money Market",   expenseRatio: 0.21, expenseRatioDirect: 0.21, isRegularPlan: false, taxClass: "DEBT", nav: 350 },

  // ============================================================
  // SECTORAL / THEMATIC
  // ============================================================
  { symbol: "ICICI_TECH_REG",       name: "ICICI Prudential Technology Fund - Regular",      amc: "ICICI Prudential", category: "Sectoral - IT",        expenseRatio: 1.86, expenseRatioDirect: 0.96, isRegularPlan: true, taxClass: "EQUITY", nav: 195 },
  { symbol: "SBI_INFRA_REG",        name: "SBI Infrastructure Fund - Regular",                amc: "SBI",            category: "Sectoral - Infra",    expenseRatio: 2.00, expenseRatioDirect: 1.21, isRegularPlan: true, taxClass: "EQUITY", nav: 48 },
  { symbol: "ICICI_PSU_EQ_REG",     name: "ICICI Prudential PSU Equity Fund - Regular",       amc: "ICICI Prudential", category: "Thematic - PSU",      expenseRatio: 2.21, expenseRatioDirect: 1.05, isRegularPlan: true, taxClass: "EQUITY", nav: 22 },
  { symbol: "DSP_HEALTHCARE_REG",   name: "DSP Healthcare Fund - Regular",                    amc: "DSP",            category: "Sectoral - Pharma",   expenseRatio: 2.10, expenseRatioDirect: 0.83, isRegularPlan: true, taxClass: "EQUITY", nav: 35 },
  { symbol: "ICICI_PHARMA_REG",     name: "ICICI Prudential Pharma Healthcare - Regular",     amc: "ICICI Prudential", category: "Sectoral - Pharma",   expenseRatio: 2.04, expenseRatioDirect: 1.21, isRegularPlan: true, taxClass: "EQUITY", nav: 28 },
  { symbol: "NIPPON_BANK_REG",      name: "Nippon India Banking & Financial Services - Regular", amc: "Nippon India", category: "Sectoral - Banking", expenseRatio: 1.93, expenseRatioDirect: 1.13, isRegularPlan: true, taxClass: "EQUITY", nav: 535 },
  { symbol: "HDFC_BANK_FS_REG",     name: "HDFC Banking & Financial Services - Regular",      amc: "HDFC",           category: "Sectoral - Banking",  expenseRatio: 1.93, expenseRatioDirect: 0.94, isRegularPlan: true, taxClass: "EQUITY", nav: 18 },
  { symbol: "ICICI_CONS_REG",       name: "ICICI Prudential Consumption Fund - Regular",      amc: "ICICI Prudential", category: "Thematic - Consumption", expenseRatio: 2.12, expenseRatioDirect: 1.04, isRegularPlan: true, taxClass: "EQUITY", nav: 95 },
  { symbol: "SBI_MAGNUM_COMMA_REG", name: "SBI Magnum COMMA Fund - Regular",                  amc: "SBI",            category: "Thematic - Commodities", expenseRatio: 2.20, expenseRatioDirect: 1.30, isRegularPlan: true, taxClass: "EQUITY", nav: 95 },
  { symbol: "TATA_DIGITAL_REG",     name: "Tata Digital India Fund - Regular",                amc: "Tata",           category: "Sectoral - IT",       expenseRatio: 1.78, expenseRatioDirect: 0.32, isRegularPlan: true, taxClass: "EQUITY", nav: 45 },

  // ============================================================
  // INTERNATIONAL
  // ============================================================
  { symbol: "MOTILAL_NASDAQ_DIR",   name: "Motilal Oswal Nasdaq 100 FOF - Direct",            amc: "Motilal Oswal",  category: "International", expenseRatio: 0.25, expenseRatioDirect: 0.25, isRegularPlan: false, taxClass: "DEBT", nav: 35, isPassive: true },
  { symbol: "ICICI_US_BLUE_REG",    name: "ICICI Prudential US Bluechip Equity - Regular",    amc: "ICICI Prudential", category: "International", expenseRatio: 2.06, expenseRatioDirect: 1.20, isRegularPlan: true, taxClass: "DEBT", nav: 65 },
  { symbol: "DSP_WORLD_MINING_REG", name: "DSP World Mining Fund of Fund - Regular",          amc: "DSP",            category: "International", expenseRatio: 2.13, expenseRatioDirect: 1.59, isRegularPlan: true, taxClass: "DEBT", nav: 17 },
  { symbol: "EDELWEISS_US_TECH_REG",name: "Edelweiss US Technology Equity FOF - Regular",     amc: "Edelweiss",      category: "International", expenseRatio: 1.65, expenseRatioDirect: 0.65, isRegularPlan: true, taxClass: "DEBT", nav: 38 },
];

const fundsByName = new Map<string, FundMeta>();
for (const f of FUNDS) fundsByName.set(f.name.toUpperCase(), f);

function normalize(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9& ]/g, " ").replace(/\s+/g, " ").trim();
}

export function findFund(query: string): FundMeta | null {
  if (!query) return null;
  const q = normalize(query);
  const direct = fundsByName.get(q);
  if (direct) return direct;
  const tokens = q.split(" ").filter((t) => t.length > 2);
  let best: FundMeta | null = null;
  let bestScore = 0;
  for (const f of FUNDS) {
    const n = normalize(f.name);
    let score = 0;
    for (const t of tokens) if (n.includes(t)) score++;
    if (score > bestScore && score >= Math.min(3, tokens.length)) {
      bestScore = score;
      best = f;
    }
  }
  return best;
}
