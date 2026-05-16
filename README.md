# AURA

**Portfolio reallocation engine** for Indian retail investors.

AURA is a goal-driven portfolio rebalancing tool. You tell it what you're saving for, your tolerance for risk, and what you currently hold across stocks, mutual funds, FDs, RDs, bonds, gold, silver and cash. It returns:

- the **rebalance trades** to get from your current mix to a target mix
- the **estimated tax impact** of executing those trades (per-holding-aware: LTCG vs STCG by holding period)
- the **projected wealth** over your goal horizon, animated — and how many months it'll take to actually hit the goal at your current allocation vs the rebalanced one

Built as a portfolio piece. All analysis runs client-side; no data leaves the browser.

## The flow

1. **Goal** — vacation / car / home / education / retirement / custom, with amount, timeline and optional monthly contribution.
2. **Risk** — Conservative / Balanced / Aggressive. Short horizons automatically cap equity exposure regardless of stated risk.
3. **Holdings** — searchable universe of ~330 instruments (real Indian stocks, mutual funds, FDs from banks/SFBs/NBFCs, RDs, bonds incl. SGB tranches, digital gold/silver). Per-asset-class entry forms capture principal, investment date, tenure and rate where relevant.
4. **Plan** — the verdict. Animated donut transitioning from current allocation to target, count-up KPIs, a Play-button line chart that compounds your portfolio over the goal horizon, the ordered rebalance actions with buy/sell candidates and tax notes.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind v4 (CSS-based `@theme` tokens)
- Recharts for the projection line chart
- Framer Motion for the donut, KPI count-ups and page transitions
- Lucide icons
- Client-side only — no backend, no API calls

## Local dev

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Methodology notes

- **Expected returns** are illustrative defaults: Equity 12% / Debt 7% / Gold 8.5% / Silver 10% / Cash 4% — compounded monthly. Tune in `lib/formulas/projection.ts`.
- **Target allocations** by risk profile are textbook (Conservative 25/60/10/1/4, Balanced 55/30/10/2/3, Aggressive 75/12/8/2/3). Horizons under 24 months auto-cap equity. Tune in `lib/formulas/rebalance.ts`.
- **Tax model** is rough but per-holding-aware: equity sells with holding period >12 mo get LTCG treatment, debt/gold/silver gets LTCG over 24 mo. Sells are assumed to be ~30% gain on the sold amount. Sequence trades across financial years to actually manage the bracket.
- **Instrument NAVs / FD rates** are indicative snapshots, not live. This is a UX demo, not an investment platform.

Not investment advice.
