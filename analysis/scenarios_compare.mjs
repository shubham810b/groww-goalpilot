import fs from 'fs';

function monthlyFactor(annualRate) {
  return Math.pow(1 + annualRate, 1 / 12) - 1;
}

// Compute exact scenario paths for both Hard-Cap ₹3,000/mo and Recommended Plan B ₹3,350/mo
function simulateScenario(scenario, baseContrib = 3000) {
  let total = 40000;
  let eq = total * 0.50, debt = total * 0.40, sav = total * 0.10;
  let bikePrice = 120000;
  let eqAnnual = 0.12, debtAnnual = 0.07, savAnnual = 0.03;
  const rows = [];

  for (let m = 1; m <= 24; m++) {
    let contrib = baseContrib;
    let infAnnual = 0.05;
    let w = { eq: 0.50, debt: 0.40, sav: 0.10 };
    if (m <= 6) w = { eq: 0.50, debt: 0.40, sav: 0.10 };
    else if (m <= 12) w = { eq: 0.35, debt: 0.55, sav: 0.10 };
    else if (m <= 16) w = { eq: 0.20, debt: 0.70, sav: 0.10 };
    else if (m <= 18) w = { eq: 0.10, debt: 0.75, sav: 0.15 };
    else w = { eq: 0.00, debt: 0.80, sav: 0.20 };

    if (scenario === 'market_dip') {
      if (m === 18) eq *= 0.85; // -15% drop in equity at M18
      if (m >= 19) contrib = baseContrib + 300; // Optional ₹300 top-up post-dip
    }
    if (scenario === 'market_rally') {
      if (m === 12) {
        // By M12, equity rose 25% -> adjust equity bucket for +25% YTD performance
        eq *= (1.25 / Math.pow(1 + eqAnnual, 11/12));
      }
      if (m >= 13) {
        // Victory Ratchet triggered at M12: Lock 100% into 80% Debt / 20% Savings!
        w = { eq: 0.00, debt: 0.80, sav: 0.20 };
      }
    }
    if (scenario === 'inflation_shock') {
      if (m <= 12) infAnnual = 0.10; // Yr1 10% instead of 5%
      if (m >= 13) contrib = baseContrib + 550; // Top-up ₹550/mo to absorb +₹6,300 inflation shock
    }
    if (scenario === 'rate_cut') {
      if (m >= 6) { debtAnnual = 0.065; savAnnual = 0.0275; } // -50 bps RBI repo cut
      // HOLD STEADY: no rebalance churn, optional ₹75/mo nudge ignored in base test to show minimal impact
    }
    if (scenario === 'income_raise') {
      if (m >= 12) {
        contrib = baseContrib + 1500; // +20% salary raise (+₹7k) -> allocate ₹1,500/mo
        w = { eq: 0.00, debt: 0.80, sav: 0.20 }; // Immediate de-risking because surplus closes target!
      }
    }
    if (scenario === 'job_loss') {
      if (m === 12 || m === 13) contrib = 0; // 2-month SIP pause
      if (m >= 14) contrib = baseContrib + 600; // Post-recovery catch-up
    }
    if (scenario === 'inr_depreciation') {
      if (m >= 13) infAnnual = 0.075; // +2.5% lagged bike price pass-through from >4% INR fall
      if (m >= 9) contrib = baseContrib + 350; // Early warning top-up before price hike hits
    }

    const preTotal = eq + debt + sav;
    const isDipHold = (scenario === 'market_dip' && (m === 18 || m === 19));
    if (!isDipHold && (m === 1 || m === 7 || m === 13 || m === 17 || m === 19 || (scenario === 'income_raise' && m === 12))) {
      eq = preTotal * w.eq;
      debt = preTotal * w.debt;
      sav = preTotal * w.sav;
    }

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

const existing = JSON.parse(fs.readFileSync('groww-goalpilot-pmx/analysis/simulation_results.json', 'utf8'));
const planBScenarios = {};
const baseCapScenarios = {};
for (const s of ['base', 'market_dip', 'market_rally', 'inflation_shock', 'rate_cut', 'income_raise', 'job_loss', 'inr_depreciation']) {
  baseCapScenarios[s] = simulateScenario(s, 3000);
  planBScenarios[s] = simulateScenario(s, 3350);
}
existing.baseCapScenarios = baseCapScenarios;
existing.planBScenarios = planBScenarios;
fs.writeFileSync('groww-goalpilot-pmx/analysis/simulation_results.json', JSON.stringify(existing, null, 2));

console.log('=== HARD CAP ₹3,000/mo SCENARIOS ===');
for (const [k, r] of Object.entries(baseCapScenarios)) {
  console.log(k.padEnd(18), `M12=${r[11].total}`, `M18=${r[17].total}`, `M24=${r[23].total} vs ${r[23].bikePrice} (Gap=${r[23].total - r[23].bikePrice})`);
}
console.log('\n=== PLAN B ₹3,350/mo (₹12/day top-up) SCENARIOS ===');
for (const [k, r] of Object.entries(planBScenarios)) {
  console.log(k.padEnd(18), `M12=${r[11].total}`, `M18=${r[17].total}`, `M24=${r[23].total} vs ${r[23].bikePrice} (Gap=${r[23].total - r[23].bikePrice})`);
}
