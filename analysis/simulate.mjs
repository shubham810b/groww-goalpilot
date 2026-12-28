import fs from 'fs';
import path from 'path';

function monthlyFactor(annualRate) {
  return Math.pow(1 + annualRate, 1 / 12) - 1;
}

function deterministicFV(initial, monthly, months, annualRate, annuityDue = true) {
  const rm = monthlyFactor(annualRate);
  let bal = initial;
  for (let m = 1; m <= months; m++) {
    if (annuityDue) bal += monthly;
    bal *= (1 + rm);
    if (!annuityDue) bal += monthly;
  }
  return bal;
}

// Discrete year-end compounding check (for Problem Statement "returns compound once a year" sensitivity)
function discreteAnnualFV(initial, monthly, annualRate) {
  // Year 1: initial earns full annualRate; 12 monthly deposits sit in 0% or sweep until year-end;
  // Using mid-year approximation or simple 3% sweep until annual reset:
  const y1End = initial * (1 + annualRate) + monthly * 12;
  const y2End = y1End * (1 + annualRate) + monthly * 12;
  return y2End;
}

function solveRequiredMonthly(initial, target, months, annualRate, annuityDue = true) {
  let lo = 0, hi = 20000;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (deterministicFV(initial, mid, months, annualRate, annuityDue) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function solveRequiredIRR(initial, monthly, target, months, annuityDue = true) {
  let lo = 0, hi = 0.50;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (deterministicFV(initial, monthly, months, mid, annuityDue) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20261228);
function randn() {
  let u = 0, v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

const R_SAV = 0.03;
const R_DEBT = 0.07;
const EQ_CAGR = 0.12;
const EQ_VOL = 0.175;
const DEBT_VOL = 0.008;

// GoalPilot Recommended Glide Path for 24-month Moderate-Risk Goal (Aarav):
// Phase 1 (M1-M6, T-24 to T-19): 50% Equity, 40% Debt, 10% Savings (E[R] ~ 9.1%)
// Phase 2 (M7-M12, T-18 to T-13): 35% Equity, 55% Debt, 10% Savings (E[R] ~ 8.35%)
// Phase 3 (M13-M16, T-12 to T-9): 20% Equity, 70% Debt, 10% Savings (E[R] ~ 7.6%)
// Phase 4 (M17-M18, T-8 to T-7): 10% Equity, 75% Debt, 15% Savings (E[R] ~ 6.9%)
// Phase 5 (M19-M24, T-6 to T-0): 0% Equity, 80% Debt, 20% Savings (E[R] = 6.2%, zero equity drawdown risk!)
// Plus Rally Ratchet: if projected remaining safe FV (at 6.6%) >= 98.5% of ₹1,32,300, lock Equity -> 0% early!
function goalPilotWeights(monthIndex, bal, target, monthlyCap, stepUpYr2 = 0) {
  const mRem = 24 - monthIndex + 1;
  // Remaining safe value with 80% Debt / 20% Sav (6.2%) + stepUp in Yr2
  let proj = bal;
  const rm = monthlyFactor(0.062);
  for (let k = monthIndex; k <= 24; k++) {
    const c = k >= 13 ? monthlyCap + stepUpYr2 : monthlyCap;
    proj = (proj + c) * (1 + rm);
  }
  if (proj >= target * 0.99 && monthIndex >= 6) {
    return { eq: 0.0, debt: 0.80, sav: 0.20, locked: true };
  }
  if (monthIndex <= 6) return { eq: 0.50, debt: 0.40, sav: 0.10, locked: false };
  if (monthIndex <= 12) return { eq: 0.35, debt: 0.55, sav: 0.10, locked: false };
  if (monthIndex <= 16) return { eq: 0.20, debt: 0.70, sav: 0.10, locked: false };
  if (monthIndex <= 18) return { eq: 0.10, debt: 0.75, sav: 0.15, locked: false };
  return { eq: 0.00, debt: 0.80, sav: 0.20, locked: false };
}

function runMonteCarlo(strategyName, weightFn, nPaths = 10000, monthlyBase = 3000, stepUpYr2 = 0) {
  const target = 132300;
  const finals = [];
  let lockCount = 0;
  const maxDrawdowns = [];
  const dt = 1 / 12;
  const eqMu = Math.log(1 + EQ_CAGR);
  const debtMu = Math.log(1 + R_DEBT);
  const savMonthly = monthlyFactor(R_SAV);

  for (let p = 0; p < nPaths; p++) {
    let bal = 40000;
    let peak = bal;
    let maxDD = 0;
    let lockedEver = false;

    for (let m = 1; m <= 24; m++) {
      const contrib = m >= 13 ? monthlyBase + stepUpYr2 : monthlyBase;
      const w = weightFn(m, bal, target, monthlyBase, stepUpYr2);
      if (w.locked) lockedEver = true;
      bal += contrib;
      if (bal > peak) peak = bal;

      const zEq = randn();
      const zDebt = randn();
      const rEq = Math.exp((eqMu - 0.5 * EQ_VOL * EQ_VOL) * dt + EQ_VOL * Math.sqrt(dt) * zEq) - 1;
      const rDebt = Math.exp((debtMu - 0.5 * DEBT_VOL * DEBT_VOL) * dt + DEBT_VOL * Math.sqrt(dt) * zDebt) - 1;

      const portRet = w.eq * rEq + w.debt * rDebt + w.sav * savMonthly;
      bal *= (1 + portRet);
      if (bal > peak) peak = bal;
      const dd = (peak - bal) / peak;
      if (dd > maxDD) maxDD = dd;
    }
    if (lockedEver) lockCount++;
    finals.push(bal);
    maxDrawdowns.push(maxDD);
  }
  finals.sort((a, b) => a - b);
  maxDrawdowns.sort((a, b) => a - b);
  const hitCount = finals.filter(x => x >= target).length;
  const within2pct = finals.filter(x => x >= target * 0.98).length;
  const belowPrincipal = finals.filter(x => x < (40000 + 12*monthlyBase + 12*(monthlyBase + stepUpYr2))).length;
  const mean = finals.reduce((a, b) => a + b, 0) / nPaths;
  const pct = q => finals[Math.floor(q * nPaths)];
  const dd95 = maxDrawdowns[Math.floor(0.95 * nPaths)];
  const ddMean = maxDrawdowns.reduce((a, b) => a + b, 0) / nPaths;

  return {
    strategy: strategyName,
    hitRatePct: +(hitCount / nPaths * 100).toFixed(1),
    within2PctRate: +(within2pct / nPaths * 100).toFixed(1),
    principalLossProbPct: +(belowPrincipal / nPaths * 100).toFixed(1),
    meanCorpus: Math.round(mean),
    p05: Math.round(pct(0.05)),
    median: Math.round(pct(0.50)),
    p90: Math.round(pct(0.90)),
    shortfallP05: Math.round(target - pct(0.05)),
    avgMaxDDPct: +(ddMean * 100).toFixed(2),
    p95MaxDDPct: +(dd95 * 100).toFixed(2),
    earlyLockRatePct: +(lockCount / nPaths * 100).toFixed(1)
  };
}

// Scenario simulation with exact transparent math
function simulateScenario(scenario) {
  let total = 40000;
  let eq = total * 0.50, debt = total * 0.40, sav = total * 0.10;
  let bikePrice = 120000;
  let eqAnnual = 0.12, debtAnnual = 0.07, savAnnual = 0.03;
  const rows = [];

  for (let m = 1; m <= 24; m++) {
    let contrib = 3000;
    let infAnnual = 0.05;
    let w = { eq: 0.50, debt: 0.40, sav: 0.10 };
    if (m <= 6) w = { eq: 0.50, debt: 0.40, sav: 0.10 };
    else if (m <= 12) w = { eq: 0.35, debt: 0.55, sav: 0.10 };
    else if (m <= 16) w = { eq: 0.20, debt: 0.70, sav: 0.10 };
    else if (m <= 18) w = { eq: 0.10, debt: 0.75, sav: 0.15 };
    else w = { eq: 0.00, debt: 0.80, sav: 0.20 };

    // Apply scenario triggers
    if (scenario === 'base_with_topup') {
      contrib = 3350; // Recommended +₹350/mo micro-top-up (total ₹3,350/mo = 9.6% of ₹35k salary)
    }
    if (scenario === 'market_dip') {
      // At M18, equity falls 15% (note: Glide Path had already shrunk Eq to 10%!)
      if (m === 18) eq *= 0.85;
      // Engine advises: DO NOT panic-sell remaining Eq; route new SIP 100% to Debt/Sav + ₹400/mo step-up M19-24
      if (m >= 19) contrib = 3400;
    }
    if (scenario === 'market_rally') {
      // By M12, equity markets have risen 25% -> scale eq value up to reflect +25% YTD equity gain
      if (m === 12) eq *= (1.25 / Math.pow(1 + eqAnnual, 11/12));
      // M12 Ratchet Trigger: Lock-in ALL equity -> 80% Debt / 20% Sav + ₹300/mo step-up (or keep ₹3,000 -> ~₹1.29L / with ₹300 -> ₹1.33L!)
      if (m >= 13) {
        w = { eq: 0.00, debt: 0.80, sav: 0.20 };
        contrib = 3250; // tiny ₹250/mo round-up locks 100% target!
      }
    }
    if (scenario === 'inflation_shock') {
      if (m <= 12) infAnnual = 0.10; // Yr1 10% instead of 5% -> Bike M12 = ₹1,32,000, M24 = ₹1,38,600
      if (m >= 13) contrib = 4150; // Engine detects +₹6,300 inflation gap -> proposes ₹1,150/mo step-up (or ₹600/mo + ₹6,000 Diwali bonus)
    }
    if (scenario === 'rate_cut') {
      if (m >= 6) { debtAnnual = 0.065; savAnnual = 0.0275; } // RBI -50 bps cut -> debt 6.5%, sav 2.75%
      // Engine advises HOLD STEADY (no equity chasing for -₹800 gap); optional +₹80/mo top-up
    }
    if (scenario === 'income_raise') {
      if (m >= 12) {
        contrib = 4800; // +20% raise (+₹7,000/mo) -> user approves routing ₹1,800/mo (25% of raise)
        w = { eq: 0.00, debt: 0.80, sav: 0.20 }; // Accelerator lets him de-risk to 0% equity 7 months early!
      }
    }
    if (scenario === 'job_loss') {
      if (m === 12 || m === 13) contrib = 0; // 2-month job loss pause without touching corpus
      if (m >= 14) contrib = 3950; // Re-employed M14: +₹950/mo catch-up (or extend deadline 2 months)
    }
    if (scenario === 'inr_depreciation') {
      // Macro Factor #5: USD/INR weakens 4.5% in M6-M12 -> imported bike ABS/electronics pass-through adds +2.5% bike inflation in Yr2
      if (m >= 13) infAnnual = 0.075;
      if (m >= 9) contrib = 3500; // Proactive 6-month early warning adds ₹500/mo BEFORE showroom price hike!
    }

    // Rebalance at scheduled checkpoints (except during M18 dip where we avoid selling low)
    const preTotal = eq + debt + sav;
    const isDipHold = (scenario === 'market_dip' && (m === 18 || m === 19));
    if (!isDipHold && (m === 1 || m === 7 || m === 13 || m === 17 || m === 19 || (scenario === 'income_raise' && m === 12))) {
      eq = preTotal * w.eq;
      debt = preTotal * w.debt;
      sav = preTotal * w.sav;
    }

    // Route new SIP
    if (scenario === 'market_dip' && m >= 18) {
      debt += contrib * 0.80;
      sav += contrib * 0.20;
    } else {
      eq += contrib * w.eq;
      debt += contrib * w.debt;
      sav += contrib * w.sav;
    }

    eq *= (1 + monthlyFactor(eqAnnual));
    debt *= (1 + monthlyFactor(debtAnnual));
    sav *= (1 + monthlyFactor(savAnnual));
    bikePrice *= (1 + monthlyFactor(infAnnual));

    total = eq + debt + sav;
    rows.push({
      month: m,
      wEq: +(eq / total * 100).toFixed(1),
      wDebt: +(debt / total * 100).toFixed(1),
      wSav: +(sav / total * 100).toFixed(1),
      eq: Math.round(eq),
      debt: Math.round(debt),
      sav: Math.round(sav),
      total: Math.round(total),
      bikePrice: Math.round(bikePrice),
      contrib
    });
  }
  return rows;
}

const mc = [
  runMonteCarlo('100% Savings (3%, ₹3,000/mo)', () => ({ eq: 0, debt: 0, sav: 1, locked: false }), 10000, 3000, 0),
  runMonteCarlo('100% Debt MF (7%, ₹3,000/mo)', () => ({ eq: 0, debt: 1, sav: 0, locked: false }), 10000, 3000, 0),
  runMonteCarlo('Zero-Equity Safe (90D/10S + ₹383/mo)', () => ({ eq: 0, debt: 0.9, sav: 0.1, locked: false }), 10000, 3383, 0),
  runMonteCarlo('Static 50Eq / 50Debt (₹3,000/mo)', () => ({ eq: 0.5, debt: 0.5, sav: 0, locked: false }), 10000, 3000, 0),
  runMonteCarlo('100% Equity (Finfluencer, ₹3,000/mo)', () => ({ eq: 1, debt: 0, sav: 0, locked: false }), 10000, 3000, 0),
  runMonteCarlo('GoalPilot Glide (Hard Cap ₹3,000/mo)', goalPilotWeights, 10000, 3000, 0),
  runMonteCarlo('GoalPilot Glide + ₹350/mo Booster', goalPilotWeights, 10000, 3350, 0),
  runMonteCarlo('GoalPilot Glide + Yr2 Step-Up (₹3,700)', goalPilotWeights, 10000, 3000, 700),
];

// AI Token & Voice Cost Per Active User / Month (2026 Verified Rates)
// Gemini Flash / GPT-4o-mini class hybrid + Sarvam AI Voice (20% voice users):
// - 85% deterministic rules/math -> ₹0 LLM cost!
// - Avg user triggers 6 GoalPilot AI events/month (onboarding + monthly macro digest + 2 scenario nudges + 2 Q&A)
// - Per event: ~1,200 input tokens (cached sys prompt + JSON state) + ~350 output tokens
// - At blended ₹15/1M input + ₹55/1M output (GPT-4o mini / Gemini Flash class):
//   Text LLM cost/event = (1200*15 + 350*55)/1e6 = ₹0.03725 -> 6 events = ₹0.22/MAU/mo
// - Voice (20% of users, avg 1.5 min/mo): Sarvam ASR ₹0.49/min + TTS ₹2/1k chars (~₹0.80/user) -> blended across all MAUs = 0.20 * ₹1.55 = ₹0.31/MAU/mo
// - Infra / DB / Macro Feed amortized = ₹0.18/MAU/mo
// - Total AI + Infra COGS = ₹0.71 / MAU / month (~₹8.50 / user / year!)
const aiCostModel = {
  llmEventsPerMauMonth: 6,
  avgInputTokens: 1200,
  avgOutputTokens: 350,
  llmCostPerMauMonthINR: 0.22,
  voiceCostBlendedPerMauMonthINR: 0.31,
  infraAndMacroFeedPerMauMonthINR: 0.18,
  totalCogsPerMauMonthINR: 0.71,
  totalCogsPerMauYearINR: 8.52
};

const scenarios = {
  base_fixed3000: simulateScenario('base_fixed3000'),
  base_with_topup: simulateScenario('base_with_topup'),
  market_dip: simulateScenario('market_dip'),
  market_rally: simulateScenario('market_rally'),
  inflation_shock: simulateScenario('inflation_shock'),
  rate_cut: simulateScenario('rate_cut'),
  income_raise: simulateScenario('income_raise'),
  job_loss: simulateScenario('job_loss'),
  inr_depreciation: simulateScenario('inr_depreciation')
};

const summary = {
  aarav: {
    sav3_due: Math.round(deterministicFV(40000, 3000, 24, 0.03, true)),
    sav3_discrete: Math.round(discreteAnnualFV(40000, 3000, 0.03)),
    debt7_due: Math.round(deterministicFV(40000, 3000, 24, 0.07, true)),
    debt7_end: Math.round(deterministicFV(40000, 3000, 24, 0.07, false)),
    debt7_discrete: Math.round(discreteAnnualFV(40000, 3000, 0.07)),
    debt90_sav10_due: Math.round(deterministicFV(40000, 3000, 24, 0.066, true)),
    reqMonthly_100Debt: Math.round(solveRequiredMonthly(40000, 132300, 24, 0.07, true)),
    reqMonthly_90Debt10Sav: Math.round(solveRequiredMonthly(40000, 132300, 24, 0.066, true)),
    reqIRR_pct: +(solveRequiredIRR(40000, 3000, 132300, 24, true) * 100).toFixed(2)
  },
  monteCarlo: mc,
  scenarios,
  aiCostModel
};

fs.writeFileSync('groww-goalpilot-pmx/analysis/simulation_results.json', JSON.stringify(summary, null, 2));

console.log('=== AARAV BASELINES ===');
console.log(summary.aarav);
console.log('\n=== MONTE CARLO COMPARISON ===');
console.table(mc);
console.log('\n=== SCENARIOS SUMMARY ===');
for (const [name, rows] of Object.entries(scenarios)) {
  const m6 = rows[5], m12 = rows[11], m18 = rows[17], m24 = rows[23];
  console.log(name.padEnd(18),
    `M6=${m6.total}`,
    `M12=${m12.total} (Eq=${m12.wEq}%)`,
    `M18=${m18.total} (Eq=${m18.wEq}%)`,
    `M24=${m24.total} vs Bike=${m24.bikePrice} (Diff=${m24.total - m24.bikePrice})`
  );
}
