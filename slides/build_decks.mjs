import fs from 'fs';

const sim = JSON.parse(fs.readFileSync('groww-goalpilot-pmx/analysis/simulation_results.json', 'utf8'));

// Executive Consulting / Institutional Wealth Design System
// Restraint: White canvas (#FFFFFF), Deep Ink (#0F172A / #334155), Single Brand Emerald (#009E73),
// Muted Steel Blue (#1D4ED8) for charts, Surgical Crimson (#B91C1C) for losses. Zero pastel card grids, zero emojis.
const CSS = `
  @page {
    size: 1280px 720px;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    font-family: "Segoe UI", "Inter", -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    background: #ffffff;
    color: #1e293b;
    font-size: 11.6px;
    line-height: 1.42;
  }
  .slide {
    width: 1280px;
    height: 720px;
    padding: 28px 44px 36px 44px;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    background: #ffffff;
    display: flex;
    flex-direction: column;
  }
  .slide.cover {
    background: #0b1320;
    color: #ffffff;
    padding: 46px 56px 42px 56px;
  }

  /* Header: Clean Consulting Action Title + Thin Bottom Rule */
  .hdr {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 9px;
    margin-bottom: 14px;
    flex-shrink: 0;
  }
  .hdr.appx-hdr {
    border-bottom-color: #009e73;
  }
  .kicker {
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 1.1px;
    text-transform: uppercase;
    color: #008a64;
    margin-bottom: 3px;
  }
  .title {
    font-size: 20.5px;
    font-weight: 700;
    color: #0f172a;
    letter-spacing: -0.35px;
    line-height: 1.15;
  }
  .hdr-meta {
    font-size: 10px;
    font-weight: 600;
    color: #475569;
    text-align: right;
    white-space: nowrap;
    padding-left: 16px;
  }

  /* Grid & Layout */
  .body { flex: 1; display: flex; flex-direction: column; gap: 13px; min-height: 0; }
  .grid { display: grid; gap: 16px; }
  .g-2 { grid-template-columns: 1fr 1fr; }
  .g-2w { grid-template-columns: 1.15fr 0.85fr; }
  .g-2r { grid-template-columns: 0.86fr 1.14fr; }
  .g-3 { grid-template-columns: repeat(3, 1fr); }
  .g-4 { grid-template-columns: repeat(4, 1fr); }

  /* Editorial Blocks (No pastel rounded clutter!) */
  .sec-head {
    font-size: 11.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #0f172a;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 4px;
    margin-bottom: 8px;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .sec-sub { font-size: 10px; font-weight: 500; text-transform: none; letter-spacing: 0; color: #64748b; }

  .panel-flat {
    border: 1px solid #e2e8f0;
    border-radius: 3px;
    padding: 11px 14px;
    background: #ffffff;
  }
  .panel-tint {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 3px;
    padding: 11px 14px;
  }
  .callout-left {
    background: #f3faf7;
    border-left: 3px solid #009e73;
    padding: 9px 13px;
    font-size: 11.2px;
    color: #1e293b;
  }
  .callout-warn {
    background: #fef9ef;
    border-left: 3px solid #d97706;
    padding: 9px 13px;
    font-size: 11px;
    color: #334155;
  }
  .callout-dark {
    background: #0f172a;
    color: #e2e8f0;
    border-left: 3px solid #00b386;
    padding: 10px 14px;
    border-radius: 2px;
  }

  /* KPI Strip */
  .kpi-strip {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid #cbd5e1;
    border-bottom: 1px solid #cbd5e1;
    background: #fafbfc;
  }
  .kpi-cell {
    padding: 10px 14px;
    border-right: 1px solid #e2e8f0;
  }
  .kpi-cell:last-child { border-right: 0; }
  .kpi-lbl { font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; color: #64748b; }
  .kpi-val { font-size: 19px; font-weight: 700; color: #0f172a; margin: 2px 0; font-variant-numeric: tabular-nums; }
  .kpi-val.green { color: #008a64; }
  .kpi-val.red { color: #b91c1c; }
  .kpi-val.blue { color: #1d4ed8; }
  .kpi-note { font-size: 10.3px; color: #475569; }

  /* Lists */
  ul.pts { list-style: none; display: flex; flex-direction: column; gap: 5.5px; }
  ul.pts li { position: relative; padding-left: 12px; font-size: 11.2px; color: #334155; }
  ul.pts li::before {
    content: ""; position: absolute; left: 0; top: 6px; width: 4px; height: 4px;
    background: #009e73; border-radius: 50%;
  }

  /* Institutional Tables */
  table.t { width: 100%; border-collapse: collapse; font-size: 10.8px; }
  table.t th, table.t td {
    padding: 6px 8px;
    text-align: left;
    border-bottom: 1px solid #e2e8f0;
    vertical-align: top;
  }
  table.t thead th {
    background: #0f172a;
    color: #ffffff;
    font-size: 9.6px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.35px;
    border-bottom: 0;
  }
  table.t tbody tr:nth-child(even) { background: #f8fafc; }
  table.t tr.row-hi { background: #eefaf5 !important; font-weight: 600; }
  table.t tr.row-hi td { border-top: 1px solid #99e2cb; border-bottom: 1px solid #99e2cb; }
  table.t tr.row-risk { background: #fef2f2 !important; }
  table.t th.n, table.t td.n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }

  .tag-txt { font-weight: 700; font-size: 10.3px; }
  .t-green { color: #008a64; }
  .t-red { color: #b91c1c; }
  .t-amber { color: #b45309; }
  .t-blue { color: #1d4ed8; }
  code {
    font-family: ui-monospace, Consolas, monospace;
    font-size: 10px;
    background: #f1f5f9;
    padding: 1px 4px;
    border-radius: 2px;
    color: #0f172a;
  }

  /* Clean Phone Wireframes (Slide 12) */
  .dev {
    border: 1.5px solid #1e293b;
    border-radius: 14px;
    background: #ffffff;
    padding: 10px 11px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    height: 100%;
    position: relative;
  }
  .dev.focus {
    border: 2px solid #009e73;
    box-shadow: 0 4px 14px rgba(0, 158, 115, 0.12);
  }
  .dev-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #e2e8f0;
    padding-bottom: 5px;
    font-size: 10px;
    font-weight: 700;
    color: #0f172a;
  }
  .dev-step { font-size: 9px; font-weight: 700; color: #008a64; text-transform: uppercase; letter-spacing: 0.4px; }
  .dev-box {
    border: 1px solid #e2e8f0;
    background: #f8fafc;
    border-radius: 4px;
    padding: 6px 8px;
    font-size: 9.8px;
    color: #334155;
  }
  .dev-box.mint { background: #f3faf7; border-color: #a7f3d0; }
  .dev-box.warn { background: #fef9ef; border-color: #fde68a; }
  .dev-box.danger { background: #fef2f2; border-color: #fecaca; }
  .dev-cta {
    margin-top: auto;
    background: #0f172a;
    color: #ffffff;
    text-align: center;
    padding: 6px;
    border-radius: 4px;
    font-size: 9.8px;
    font-weight: 700;
  }
  .dev-cta.primary { background: #009e73; color: #ffffff; }
  .dev-cta.ghost { margin-top: 0; background: #ffffff; color: #334155; border: 1px solid #cbd5e1; }
  .bar-seg { height: 7px; border-radius: 2px; overflow: hidden; display: flex; background: #e2e8f0; margin: 4px 0; }

  /* Footer */
  .ftr {
    position: absolute;
    left: 44px; right: 44px; bottom: 12px;
    display: flex; justify-content: space-between; align-items: center;
    font-size: 9px; color: #64748b;
    border-top: 1px solid #e2e8f0;
    padding-top: 5px;
  }
  .cover .ftr {
    left: 56px; right: 56px; bottom: 16px;
    color: #94a3b8; border-top-color: rgba(255,255,255,0.14);
  }
`;

function ftr(num, total, src, isApp = false) {
  const lbl = isApp ? `Appendix A${num} of A${total}` : `Slide ${num} of ${total}`;
  return `
    <div class="ftr">
      <span>Groww GoalPilot · UDGAM ’27 PMx Round 1</span>
      <span style="max-width:780px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${src}</span>
      <span style="font-weight:700; color:#334155;">${lbl}</span>
    </div>`;
}

// Slide 2: Clean Economist-style Horizontal Bar Chart
function svgAssetReality() {
  const rows = [
    { label: 'Bank Savings (SBI / HDFC)', val: 2.5, text: '2.50% nominal (−3.67% real)', col: '#94a3b8' },
    { label: 'Target Bike Inflation', val: 5.0, text: '5.0% baseline (10% shock)', col: '#b91c1c' },
    { label: 'Debt Mutual Fund (Short)', val: 7.0, text: '7.00% (0% 1-yr loss prob.)', col: '#009e73' },
    { label: 'Nifty 50 Equity (1-Yr Roll)', val: 12.0, text: '12.0% E[R] (22% 1-yr loss prob.)', col: '#1d4ed8' }
  ];
  const x0 = 152, scale = 148 / 13.0;
  const cpiX = x0 + 6.17 * scale;
  return `
  <svg viewBox="0 0 475 150" style="width:100%; height:142px;">
    <text x="0" y="13" font-size="9.5" font-weight="700" fill="#0f172a">Short-Horizon Asset Return vs. Nov ’26 CPI Inflation (6.17%)</text>
    <line x1="${cpiX.toFixed(1)}" y1="22" x2="${cpiX.toFixed(1)}" y2="128" stroke="#b91c1c" stroke-width="1.2" stroke-dasharray="3,2"/>
    ${rows.map((r, i) => {
      const y = 30 + i * 24;
      const bw = r.val * scale;
      const tx = Math.max(x0 + bw + 7, r.val < 6.17 ? cpiX + 7 : x0 + bw + 7);
      return `
        <text x="0" y="${y+10}" font-size="9" font-weight="600" fill="#334155">${r.label}</text>
        <rect x="${x0}" y="${y+1}" width="${bw.toFixed(1)}" height="11" fill="${r.col}"/>
        <text x="${tx.toFixed(1)}" y="${y+10}" font-size="8.7" font-weight="700" fill="#0f172a">${r.text}</text>
      `;
    }).join('')}
    <text x="${cpiX.toFixed(1)}" y="141" text-anchor="middle" font-size="8.3" font-weight="700" fill="#b91c1c">CPI 6.17% (MoSPI Nov ’26)</text>
  </svg>`;
}

// Slide 4: Clean Horizontal Bar / Funnel Chart (Institutional style)
function svgTamFunnel() {
  const tiers = [
    { lbl: 'India Youth (21–28)', val: 215.0, str: '215.0M', sub: '14.5% of 1.48B (UN/Census ’26)', col: '#cbd5e1', tc: '#0f172a' },
    { lbl: 'Employed Salaried / Gig', val: 52.0, str: '52.0M', sub: '24.2% regular/formal (PLFS ’26)', col: '#94a3b8', tc: '#ffffff' },
    { lbl: 'TAM (Digital Goal Youth)', val: 38.0, str: '38.0M', sub: '73% UPI-active w/ 6–36m goals', col: '#1d4ed8', tc: '#ffffff' },
    { lbl: 'SAM (KYC & MF-Ready)', val: 16.5, str: '16.5M', sub: '≥₹15k/mo + Autopay (Tier 1–3)', col: '#0f172a', tc: '#ffffff' },
    { lbl: 'SOM Yr 2 (Scale Mandate)', val: 10.5, str: '10.5M', sub: '63% SAM via UPI Pots & Voice', col: '#009e73', tc: '#ffffff' },
    { lbl: 'SOM Yr 1 (Launch Base)', val: 2.1, str: '2.1M', sub: '12.4% of Groww 17M active', col: '#006e50', tc: '#ffffff' }
  ];
  const x0 = 152, maxW = 225;
  return `
  <svg viewBox="0 0 495 196" style="width:100%; height:186px;">
    <text x="0" y="13" font-size="9.5" font-weight="700" fill="#0f172a">Bottom-Up Addressable Funnel (Millions of Users)</text>
    ${tiers.map((t, i) => {
      const y = 24 + i * 28;
      // Log-scaled width so 2.1M and 215M both stay cleanly legible
      const w = Math.max(36, (Math.log10(t.val + 1) / Math.log10(216)) * maxW);
      return `
        <text x="0" y="${y+13}" font-size="9" font-weight="600" fill="#1e293b">${t.lbl}</text>
        <rect x="${x0}" y="${y+2}" width="${w.toFixed(1)}" height="16" rx="1.5" fill="${t.col}"/>
        <text x="${(x0 + w + 7).toFixed(1)}" y="${y+13}" font-size="9" font-weight="700" fill="#0f172a">${t.str} <tspan font-weight="400" fill="#64748b">· ${t.sub}</tspan></text>
      `;
    }).join('')}
  </svg>`;
}

// Slide 6: Glide Path Chart
function svgGlide() {
  const rows = sim.planBScenarios.base;
  const pts = [1, 3, 6, 9, 12, 15, 18, 21, 24];
  const bars = pts.map((m, idx) => {
    const r = rows[m - 1];
    const x = 40 + idx * 45;
    const w = 24, h = 104;
    const hSav = (r.wSav / 100) * h;
    const hDebt = (r.wDebt / 100) * h;
    const hEq = (r.wEq / 100) * h;
    const ySav = 144 - hSav;
    const yDebt = ySav - hDebt;
    const yEq = yDebt - hEq;
    return `
      <rect x="${x}" y="${ySav}" width="${w}" height="${hSav}" fill="#cbd5e1"/>
      <rect x="${x}" y="${yDebt}" width="${w}" height="${hDebt}" fill="#009e73"/>
      <rect x="${x}" y="${yEq}" width="${w}" height="${hEq}" fill="#1d4ed8"/>
      <text x="${x+12}" y="157" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">M${m}</text>
      <text x="${x+12}" y="${(yEq - 4).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="700" fill="#1d4ed8">${Math.round(r.wEq)}%</text>
    `;
  }).join('');
  return `
  <svg viewBox="0 0 460 166" style="width:100%; height:152px;">
    <text x="0" y="12" font-size="9.5" font-weight="700" fill="#0f172a">24-Month Glide Schedule (Equity % labeled above bar)</text>
    <rect x="295" y="4" width="8" height="8" fill="#1d4ed8"/><text x="306" y="11" font-size="8.2" font-weight="600" fill="#334155">Equity</text>
    <rect x="346" y="4" width="8" height="8" fill="#009e73"/><text x="357" y="11" font-size="8.2" font-weight="600" fill="#334155">Debt (7%)</text>
    <rect x="406" y="4" width="8" height="8" fill="#cbd5e1"/><text x="417" y="11" font-size="8.2" font-weight="600" fill="#334155">Sav (3%)</text>
    <line x1="30" y1="40" x2="450" y2="40" stroke="#e2e8f0" stroke-dasharray="2,2"/>
    <line x1="30" y1="92" x2="450" y2="92" stroke="#e2e8f0" stroke-dasharray="2,2"/>
    <line x1="30" y1="144" x2="450" y2="144" stroke="#94a3b8"/>
    <text x="25" y="43" text-anchor="end" font-size="8" fill="#64748b">100%</text>
    <text x="25" y="95" text-anchor="end" font-size="8" fill="#64748b">50%</text>
    <text x="25" y="147" text-anchor="end" font-size="8" fill="#64748b">0%</text>
    ${bars}
  </svg>`;
}

// Slide 6: Monte Carlo Range Chart (Dot-Whisker P05 to Median)
function svgMonteCarloRange() {
  const data = [
    { name: 'Savings 3% (₹3k/mo)', p05: 116698, med: 116698, note: '0% loss | 0% hit', col: '#94a3b8' },
    { name: 'Debt MF 7% (₹3k/mo)', p05: 121441, med: 123108, note: '0% loss | 0% hit', col: '#64748b' },
    { name: '100% Equity (₹3k/mo)', p05: 95326, med: 128682, note: '22.1% loss | 44% hit', col: '#b91c1c' },
    { name: 'GoalPilot +₹350/mo', p05: 124292, med: 132256, note: '0.8% loss | 82%*', col: '#009e73' },
    { name: 'Zero-Eq +₹383/mo', p05: 130700, med: 132271, note: '0% loss | 100%*', col: '#1d4ed8' }
  ];
  const xM = v => 118 + ((v - 88000) / 52000) * 212;
  return `
  <svg viewBox="0 0 470 158" style="width:100%; height:146px;">
    <text x="0" y="12" font-size="9.5" font-weight="700" fill="#0f172a">10,000-Path Monte Carlo: 5th-Percentile Floor vs. Median Corpus</text>
    <line x1="${xM(112000).toFixed(1)}" y1="22" x2="${xM(112000).toFixed(1)}" y2="140" stroke="#94a3b8" stroke-dasharray="2,2"/>
    <text x="${xM(112000).toFixed(1)}" y="152" text-anchor="middle" font-size="7.8" fill="#64748b">₹1.12L Principal</text>
    <line x1="${xM(132300).toFixed(1)}" y1="22" x2="${xM(132300).toFixed(1)}" y2="140" stroke="#008a64" stroke-width="1.3" stroke-dasharray="3,2"/>
    <text x="${xM(132300).toFixed(1)}" y="152" text-anchor="middle" font-size="7.8" font-weight="700" fill="#008a64">₹1.323L Goal</text>
    ${data.map((d, i) => {
      const y = 32 + i * 22;
      const x1 = xM(d.p05), x2 = xM(d.med);
      return `
        <text x="0" y="${y+7}" font-size="8.6" font-weight="600" fill="#1e293b">${d.name}</text>
        <line x1="${x1.toFixed(1)}" y1="${y+4}" x2="${Math.max(x1+2, x2).toFixed(1)}" y2="${y+4}" stroke="${d.col}" stroke-width="3.2"/>
        <circle cx="${x1.toFixed(1)}" cy="${y+4}" r="3" fill="#b91c1c"/>
        <circle cx="${x2.toFixed(1)}" cy="${y+4}" r="3.4" fill="${d.col}"/>
        <text x="342" y="${y+7}" font-size="8.2" font-weight="600" fill="#334155">${d.note}</text>
      `;
    }).join('')}
  </svg>`;
}

// Slide 7: Scenario Outcome Chart
function svgScenarioOutcomes() {
  const items = [
    { name: 'Base Glide (+₹350/mo)', val: 132899, tgt: 132300 },
    { name: 'Market Dip (M18, -15%)', val: 133397, tgt: 132300 },
    { name: 'Market Rally (M12, +25%)', val: 136275, tgt: 132300 },
    { name: 'Inflation Shock (Yr1 10%)', val: 139729, tgt: 138600 },
    { name: 'RBI Rate Cut (M6, -50bps)', val: 132321, tgt: 132300 },
    { name: '2-Mo Job Loss (GoalPause)', val: 132531, tgt: 132300 },
    { name: 'Macro #5: INR (-4.5%)', val: 138765, tgt: 135450 }
  ];
  const x0 = 148, sc = 220 / 155000;
  return `
  <svg viewBox="0 0 495 178" style="width:100%; height:166px;">
    <text x="0" y="12" font-size="9.5" font-weight="700" fill="#0f172a">Plan B (₹3,350/mo) Month-24 Corpus vs. Shock-Adjusted Target (Vertical Mark)</text>
    ${items.map((it, i) => {
      const y = 24 + i * 21.5;
      const wV = it.val * sc, wT = it.tgt * sc;
      return `
        <text x="0" y="${y+10}" font-size="8.6" font-weight="600" fill="#334155">${it.name}</text>
        <rect x="${x0}" y="${y+2}" width="${wV.toFixed(1)}" height="10" fill="#009e73"/>
        <line x1="${(x0+wT).toFixed(1)}" y1="${y}" x2="${(x0+wT).toFixed(1)}" y2="${y+14}" stroke="#0f172a" stroke-width="1.8"/>
        <text x="${(x0+wV+7).toFixed(1)}" y="${y+10}" font-size="8.4" font-weight="700" fill="#0f172a">₹${(it.val/1000).toFixed(1)}k <tspan fill="#008a64">(+₹${((it.val-it.tgt)/1000).toFixed(1)}k)</tspan></text>
      `;
    }).join('')}
  </svg>`;
}

const MAIN_SLIDES = [
  // SLIDE 1: EXECUTIVE COVER
  `
  <div class="slide cover">
    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.14); padding-bottom:14px;">
      <div style="font-size:11px; font-weight:700; letter-spacing:1.5px; color:#00d09c; text-transform:uppercase;">
        UDGAM ’27 · Product Management Expedition (PMx) · Round 1
      </div>
      <div style="font-size:11px; color:#cbd5e1; font-weight:600;">
        Team: <strong style="color:#ffffff;">bindshubham810</strong> &nbsp;·&nbsp; Member: <strong style="color:#ffffff;">Shubham Bind</strong> &nbsp;|&nbsp; Case Partner: Groww
      </div>
    </div>

    <div style="margin:auto 0;">
      <div style="font-size:12px; font-weight:700; color:#94a3b8; text-transform:uppercase; letter-spacing:1.2px; margin-bottom:10px;">
        Goal-First Investing with AI: From First Salary to First Big Goal
      </div>
      <h1 style="font-size:52px; font-weight:800; letter-spacing:-1.2px; line-height:1.05; margin-bottom:14px;">
        Groww <span style="color:#00d09c;">GoalPilot</span>
      </h1>
      <p style="font-size:17.5px; color:#cbd5e1; max-width:940px; line-height:1.45; font-weight:400; margin-bottom:22px;">
        An AI-orchestrated, deterministic glidepath engine built for India’s 21–28 first-time earners pursuing concrete <strong style="color:#ffffff;">6–36 month life goals</strong>—protecting purchase deadlines across market crashes, rallies, inflation shocks, and income volatility.
      </p>

      <div style="border-left:3px solid #00d09c; padding:10px 18px; background:rgba(255,255,255,0.04); max-width:980px; margin-bottom:18px;">
        <div style="font-size:10px; font-weight:700; letter-spacing:1px; color:#00d09c; text-transform:uppercase; margin-bottom:4px;">Core Thesis</div>
        <div style="font-size:13.2px; color:#f1f5f9; line-height:1.45;">
          Young Indians don’t wake up wanting a “short-duration debt fund.” They want a bike, a camera, or a rental deposit on an exact date. GoalPilot turns Groww from a product shelf into an explainable co-pilot—combining deterministic math, GR-1’s 20+ language voice layer, 0%-commission Direct plans, and 1-tap consent.
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; background:rgba(0,208,156,0.10); border:1px solid rgba(0,208,156,0.35); border-radius:4px; padding:9px 16px; margin-bottom:22px;">
        <div style="font-size:12px; color:#e2e8f0;">
          <strong style="color:#00d09c;">Team Name:</strong> bindshubham810 &nbsp;&nbsp;|&nbsp;&nbsp;
          <strong style="color:#00d09c;">Team Member:</strong> Shubham Bind &nbsp;&nbsp;|&nbsp;&nbsp;
          <strong style="color:#00d09c;">Scope:</strong> Direct EOP / SEBI-Aligned
        </div>
        <a href="https://shubham810b.github.io/groww-goalpilot/" style="background:#00d09c; color:#052e23; padding:5px 12px; border-radius:3px; font-weight:800; font-size:11px; text-decoration:none; white-space:nowrap;">
          Live Prototype (No Login): https://shubham810b.github.io/groww-goalpilot/
        </a>
      </div>

      <div style="display:grid; grid-template-columns:repeat(5,1fr); border-top:1px solid rgba(255,255,255,0.16); border-bottom:1px solid rgba(255,255,255,0.16);">
        <div style="padding:14px 16px 14px 0; border-right:1px solid rgba(255,255,255,0.12);">
          <div style="font-size:9.5px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.6px;">Addressable Market</div>
          <div style="font-size:24px; font-weight:700; color:#ffffff; margin:4px 0;">38.0M <span style="font-size:12px; color:#94a3b8;">TAM</span></div>
          <div style="font-size:10.5px; color:#94a3b8;">16.5M KYC-ready SAM</div>
        </div>
        <div style="padding:14px 16px; border-right:1px solid rgba(255,255,255,0.12);">
          <div style="font-size:9.5px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.6px;">Scale Trajectory</div>
          <div style="font-size:24px; font-weight:700; color:#00d09c; margin:4px 0;">2.1M → 10.5M</div>
          <div style="font-size:10.5px; color:#94a3b8;">Yr 1 → Yr 2 Active Users</div>
        </div>
        <div style="padding:14px 16px; border-right:1px solid rgba(255,255,255,0.12);">
          <div style="font-size:9.5px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.6px;">Principal Loss Risk</div>
          <div style="font-size:24px; font-weight:700; color:#ffffff; margin:4px 0;">0.8% <span style="font-size:12px; color:#94a3b8;">vs 22.1%</span></div>
          <div style="font-size:10.5px; color:#94a3b8;">28× safer than 100% Eq</div>
        </div>
        <div style="padding:14px 16px; border-right:1px solid rgba(255,255,255,0.12);">
          <div style="font-size:9.5px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.6px;">AI + Voice COGS</div>
          <div style="font-size:24px; font-weight:700; color:#ffffff; margin:4px 0;">₹0.71 <span style="font-size:12px; color:#94a3b8;">/ mo</span></div>
          <div style="font-size:10.5px; color:#94a3b8;">₹8.52/yr · ~4.9× Yr-1 ROI</div>
        </div>
        <div style="padding:14px 0 14px 16px;">
          <div style="font-size:9.5px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.6px;">On-Time Target Hit</div>
          <div style="font-size:24px; font-weight:700; color:#00d09c; margin:4px 0;">82% → 99%</div>
          <div style="font-size:10.5px; color:#94a3b8;">Monte Carlo (±2% / Safe)</div>
        </div>
      </div>
    </div>
    ${ftr(1, 12, 'Sources: Groww FY26 Annual Report & Q1 FY27, SEBI, AMFI, RBI, MoSPI CPI, PLFS 2025–26, NPCI FY26 | Hypothetical exercise disclaimer on Slide 12.')}
  </div>
  `,

  // SLIDE 2: COHORT & USER PROBLEMS
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">01 · Target Cohort &amp; User Problems</div>
        <div class="title">India’s 21–28 First-Time Earners Lose Short-Term Goals to Inflation, Blind Risk &amp; Churn</div>
      </div>
      <div class="hdr-meta">Cohort: Tier-2/3 Early Earners<br/>Age 21–28 · ₹18k–₹45k/mo</div>
    </div>
    <div class="body">
      <div class="grid g-2w">
        <div class="panel-flat">
          <div class="sec-head">Target Cohort Profile <span class="sec-sub">84% of Groww base is outside top-6 cities</span></div>
          <ul class="pts">
            <li><strong>Income &amp; Demographics:</strong> Aged 21–28 (0–3 yrs work), ₹18,000–₹45,000/mo regular/semi-formal pay (PLFS national avg ₹24.2k men / ₹18.4k women); 64.7% of Groww women are first-time investors.</li>
            <li><strong>Near-Term Goals (6–36m):</strong> Bike (₹1.2L), side-biz camera (₹80k), laptop/course (₹65k–₹95k), wedding share, rental deposit—missing the deadline forces high-cost credit or abandonment.</li>
            <li><strong>Digital &amp; Language Habits:</strong> UPI-native (554.9M users), low jargon fluency; ~15% of Groww GR-1 queries are regional and ~20% are voice-driven.</li>
          </ul>
        </div>
        <div class="panel-tint" style="padding:10px 14px;">
          ${svgAssetReality()}
        </div>
      </div>

      <div class="kpi-strip">
        <div class="kpi-cell">
          <div class="kpi-lbl">1. Inflation Erosion</div>
          <div class="kpi-val red">−3.67% Real</div>
          <div class="kpi-note">SBI/HDFC savings pay 2.50% vs. Nov ’26 CPI 6.17% (food &gt;9%).</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-lbl">2. Horizon–Risk Mismatch</div>
          <div class="kpi-val red">20–25% Loss</div>
          <div class="kpi-note">Nifty 1Y rolling negative odds ~22%; 88–91% F&amp;O traders lose.</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-lbl">3. Shame-Driven Churn</div>
          <div class="kpi-val">116.7% Stop</div>
          <div class="kpi-note">AMFI SIP stoppage (Oct ’26); missing 1 month triggers full cancel.</div>
        </div>
        <div class="kpi-cell">
          <div class="kpi-lbl">4. Guidance Vacuum</div>
          <div class="kpi-val green">43% New SIPs</div>
          <div class="kpi-note">Groww leads India SIPs, yet journeys ask “Which fund?” not “When?”</div>
        </div>
      </div>

      <div>
        <div class="sec-head">Journey Breakdown &amp; Current Workarounds <span class="sec-sub">Why informal habits fail 6–36 month timelines</span></div>
        <table class="t">
          <thead><tr><th>Journey Stage</th><th>Current Workaround</th><th>Structural Failure Mode</th><th class="n">Quantified Impact (Aarav 24M)</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Set Target</strong></td><td>Mental math, Notes app, WhatsApp chat</td><td>Ignores 5–10%/yr category inflation on bikes/electronics</td><td class="n">Underfunded by 10–21% at deadline</td></tr>
            <tr><td><strong>2. Pick Asset</strong></td><td>Bank savings (2.5–3%), FDs, chit funds, tip-SIPs</td><td>Savings lose real value; 100% equity exposes 24m capital to crash</td><td class="n"><span class="t-red">−₹15,602 gap (Sav)</span> · <span class="t-red">22.1% loss risk (Eq)</span></td></tr>
            <tr><td><strong>3. Stay on Course</strong></td><td>Finfluencer reels; panic sell or F&amp;O catch-up</td><td>No de-risking glide; rigid NACH debits cause bounce &amp; shame-churn</td><td class="n">AMFI stoppage 102.5%–116.7%</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    ${ftr(2, 12, 'Sources: PLFS 2025–26, SBI/HDFC Savings Rates (2.50%), MoSPI CPI Nov 2026 (6.17%), AMFI Oct–Nov 2026, SEBI F&O Study, Groww FY26 Annual Report.')}
  </div>
  `,

  // SLIDE 3: USE-CASES, MOMENTS THAT MATTER & COMPETITORS
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">02 · Use-Cases &amp; Competitive Gaps</div>
        <div class="title">Plans Break at High-Anxiety “Moments That Matter” Where Current Platforms Stay Silent</div>
      </div>
      <div class="hdr-meta">3 Core Shock Scenarios<br/>6 Benchmark Platforms Audited</div>
    </div>
    <div class="body">
      <div class="grid g-3">
        <div class="panel-flat" style="border-top:2.5px solid #b91c1c;">
          <div class="sec-head" style="border:0; padding:0; margin-bottom:5px;">1. Crash Close to Deadline <span class="t-red" style="font-size:10px;">Pain 9/10</span></div>
          <p style="font-size:10.8px; color:#334155;"><strong>Scenario:</strong> Equity falls −15% at Month 18 (180 days left).<br/><strong>Status Quo:</strong> Finfluencers scream “sell” or “double down.” User panics, crystallizes loss + exit load, and misses purchase date.</p>
        </div>
        <div class="panel-flat" style="border-top:2.5px solid #d97706;">
          <div class="sec-head" style="border:0; padding:0; margin-bottom:5px;">2. Early Target Hit in Rally <span class="t-amber" style="font-size:10px;">Pain 7/10</span></div>
          <p style="font-size:10.8px; color:#334155;"><strong>Scenario:</strong> By Month 12, +25% rally puts target within reach.<br/><strong>Status Quo:</strong> Apps celebrate green XIRR; friends urge <em>“stay for more upside.”</em> Next correction erases gains before delivery.</p>
        </div>
        <div class="panel-flat" style="border-top:2.5px solid #1d4ed8;">
          <div class="sec-head" style="border:0; padding:0; margin-bottom:5px;">3. Price Jump or Cash Crunch <span class="t-blue" style="font-size:10px;">Pain 8/10</span></div>
          <p style="font-size:10.8px; color:#334155;"><strong>Scenario:</strong> Bike jumps +10% or user faces 2-mo job gap.<br/><strong>Status Quo:</strong> Showroom sticker shock or NACH bounce triggers shame-driven SIP cancellation or desperate F&amp;O bets.</p>
        </div>
      </div>

      <div style="flex:1; display:flex; flex-direction:column;">
        <div class="sec-head">Competitive &amp; Internal Ecosystem Differentiation <span class="sec-sub">Why GR-1, MF Prime, INDmoney, ET Money, Jar &amp; Bank Pots leave the gap open</span></div>
        <table class="t">
          <thead>
            <tr>
              <th>Platform / Feature</th>
              <th>Core Paradigm</th>
              <th>6–36m Glide?</th>
              <th>Shock &amp; Inflation Logic</th>
              <th>Language / Trust</th>
              <th>Critical Structural Gap vs. GoalPilot</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Groww GR-1</strong> (Oct ’26)</td><td>Reactive AI Q&amp;A</td><td>No</td><td>News/stock explanation only</td><td>20+ langs / voice</td><td>Answers queries but does not govern multi-asset goal state</td></tr>
            <tr><td><strong>Groww MF Prime</strong> (Jul ’26)</td><td>Fund buy/hold/exit</td><td>Fund-level</td><td>Research-desk rebalancing</td><td>App-guided</td><td><strong>Switches future SIPs to Regular plans</strong> (~0.8% fee drag on short debt)</td></tr>
            <tr><td><strong>ET Money (Genius)</strong></td><td>Algo MF baskets</td><td>Paid tier</td><td>Valuation-based Ultimate SIP</td><td>English / Paid</td><td>Subscription fee &amp; complexity deter ₹3k/mo Tier-2/3 first earners</td></tr>
            <tr><td><strong>INDmoney</strong></td><td>Net-worth tracker</td><td>Static gap</td><td>Tracks shortfall % passively</td><td>English-first</td><td>Built for multi-asset HNIs/US equity; no proactive de-risk lock-in</td></tr>
            <tr><td><strong>Jar / Bank Pots</strong></td><td>Round-ups / RD</td><td>Single asset</td><td>100% Gold or 2.5–6% Bank Pot</td><td>Simple UI</td><td>Gold spread/volatility or real negative return after inflation</td></tr>
            <tr class="row-hi"><td><strong>Groww GoalPilot</strong></td><td><strong>Outcome Co-Pilot</strong></td><td><span class="t-green">Dynamic DRGP</span></td><td><strong>CPI, Repo, Dip/Rally, INR, Pause</strong></td><td><span class="t-green">GR-1 Voice + 1-Tap</span></td><td><strong>0% Commission Direct Plans + Truth-First Shortfall Math + Withdraw Anytime</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout-left">
        <strong>Ecosystem Synergy:</strong> GoalPilot avoids competing with <strong>MF Prime</strong>—it owns 6–36 month goals on 0%-commission Direct plans to earn Tier-2/3 trust first, then graduates goal winners into long-term Wealth / opt-in MF Prime.
      </div>
    </div>
    ${ftr(3, 12, 'Sources: Groww GR-1 & MF Prime disclosures (2026), ET Money Genius, INDmoney Goal Tracker, Jar SafeGold model, AMFI SIP Stoppage Data.')}
  </div>
  `,

  // SLIDE 4: MARKET POTENTIAL
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">03 · Market Potential (TAM · SAM · SOM)</div>
        <div class="title">38M TAM &amp; Clear Path from 2.1M Users (Year 1) to 10.5M+ Users (Year 2)</div>
      </div>
      <div class="hdr-meta">Scale Mandate: 10M+ Users in 1–2 Years<br/>Bottom-Up Reconciliation</div>
    </div>
    <div class="body">
      <div class="grid g-2r" style="flex:1;">
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div class="panel-tint" style="padding:12px 14px;">
            ${svgTamFunnel()}
          </div>
          <div class="panel-flat">
            <div class="sec-head" style="margin-bottom:5px;">Macro Sanity Cross-Check <span class="sec-sub">SEBI &amp; Groww benchmarks</span></div>
            <ul class="pts">
              <li><strong>India Demat Scale:</strong> 25.7 Cr demat accounts (Jun ’26, Anand Rathi/SEBI); ~25% (~6.4 Cr accounts, allowing multi-broker overlap) sit in age 21–28.</li>
              <li><strong>Groww Organic Reach:</strong> 2.2 Cr transacting / 1.7 Cr active users across 97% of PIN codes &amp; 43% of all new Indian SIPs (FY26).</li>
              <li><strong>Low Launch Friction:</strong> Hitting 2.1M in Year 1 requires just <strong>12.4% activation</strong> of Groww’s existing active user base.</li>
            </ul>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
          <div>
            <div class="sec-head">Explicit Bottom-Up Sizing Model &amp; Assumptions</div>
            <table class="t">
              <thead><tr><th>Tier</th><th>Derivation Formula &amp; Stated Assumptions</th><th class="n">Users</th></tr></thead>
              <tbody>
                <tr><td><strong>Base Cohort</strong></td><td>1.48B India pop × 14.5% aged 21–28 (UN/Census ’26 est.)</td><td class="n">215.0M</td></tr>
                <tr><td><strong>Salaried / Gig</strong></td><td>24.2% regular salaried &amp; formal gig youth (PLFS ’25–26: 23.6% regular wage)</td><td class="n">52.0M</td></tr>
                <tr class="row-hi"><td><strong>TAM</strong></td><td>52.0M × 73% digitally active UPI/smartphone youth with 6–36m goals</td><td class="n"><strong>38.0M</strong></td></tr>
                <tr><td><strong>SAM</strong></td><td>TAM × 43.4% earning ≥₹15k/mo with KYC &amp; UPI Autopay readiness</td><td class="n"><strong>16.5M</strong></td></tr>
                <tr class="row-hi"><td><strong>SOM (Year 1)</strong></td><td>12% of Groww 17M active (2.04M) + 60k new via Groww Next daily SIP</td><td class="n"><strong>2.1M</strong></td></tr>
                <tr><td><strong>SOM (Year 2)</strong></td><td>35% of Groww active base (~6.5M) + 4.0M new Tier-2/3 UPI savers (63% SAM)</td><td class="n"><strong>10.5M</strong></td></tr>
              </tbody>
            </table>
          </div>

          <div class="kpi-strip" style="grid-template-columns:1fr 1fr;">
            <div class="kpi-cell">
              <div class="kpi-lbl">Year-1 Sticky Goal Inflow</div>
              <div class="kpi-val green">₹7,560 Cr</div>
              <div class="kpi-note">2.1M users × ₹3,000/mo × 12m (+16% to Groww’s ₹46,600 Cr FY26 SIPs).</div>
            </div>
            <div class="kpi-cell" style="border-right:0;">
              <div class="kpi-lbl">Year-2 Platform AUM Potential</div>
              <div class="kpi-val blue">₹38,000+ Cr</div>
              <div class="kpi-note">10.5M users compounding 18–24m goals (backed by 5.3× FY22–26 AUM expansion).</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${ftr(4, 12, 'Sources: UN/Census 2026 (1.48B), PLFS 2025–26, NPCI FY26 (554.9M UPI), IAMAI (958M AIU), SEBI (25.7Cr Demat), Groww FY26 Annual Report.')}
  </div>
  `,

  // SLIDE 5: PROPOSED SOLUTION & AI VS RULES SPLIT
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">04 · Proposed Solution: Groww GoalPilot</div>
        <div class="title">An Outcome-First Co-Pilot Combining Deterministic Glide Math with GR-1 Vernacular Reasoning</div>
      </div>
      <div class="hdr-meta">Direct EOP (0% Commission)<br/>Withdraw Anytime · Explicit Consent</div>
    </div>
    <div class="body">
      <div class="grid g-4">
        <div class="panel-flat" style="border-top:2.5px solid #009e73;">
          <div class="kpi-lbl">Pillar 01 · Day-0 Truth Check</div>
          <div style="font-size:13px; font-weight:700; margin:3px 0;">Vernacular Goal Parser</div>
          <p style="font-size:10.6px; color:#475569;">Ingests Hinglish/20+ language voice, applies category CPI, and proves upfront whether 0%-equity debt can meet the target.</p>
        </div>
        <div class="panel-flat" style="border-top:2.5px solid #1d4ed8;">
          <div class="kpi-lbl">Pillar 02 · Glide Engine</div>
          <div style="font-size:13px; font-weight:700; margin:3px 0;">Dynamic Risk Budget</div>
          <p style="font-size:10.6px; color:#475569;">Blends Equity, Debt &amp; Savings and steps Equity down to <strong>0%</strong> 6 months before deadline to shield purchase cash.</p>
        </div>
        <div class="panel-flat" style="border-top:2.5px solid #0f172a;">
          <div class="kpi-lbl">Pillar 03 · Shock Radar</div>
          <div style="font-size:13px; font-weight:700; margin:3px 0;">Moments That Matter</div>
          <p style="font-size:10.6px; color:#475569;">Tracks Nifty regime, RBI Repo, MoSPI CPI &amp; USD/INR; triggers Victory Lock-In on rallies, Dip Hold, or Hold Steady.</p>
        </div>
        <div class="panel-flat" style="border-top:2.5px solid #64748b;">
          <div class="kpi-lbl">Pillar 04 · Trust &amp; Liquidity</div>
          <div style="font-size:13px; font-weight:700; margin:3px 0;">GoalPause &amp; 1-Tap Consent</div>
          <p style="font-size:10.6px; color:#475569;">Zero lock-in (“Withdraw anytime”), penalty-free 60-day GoalPause to kill shame-churn, and biometric/OTP approval.</p>
        </div>
      </div>

      <div>
        <div class="sec-head">Where AI Truly Changes the Answer vs. Deterministic Rules &amp; Good UX <span class="sec-sub">Clear architectural separation</span></div>
        <table class="t">
          <thead><tr><th>Journey Step</th><th>Where AI (LLM / NLP) Adds Real Value</th><th>Better Solved by Fixed Rules &amp; UX</th><th>Engineering &amp; Compliance Payoff</th></tr></thead>
          <tbody>
            <tr><td><strong>Goal Setup</strong></td><td>Parses unstructured voice/Hinglish (<em>“2 saal mein bike leni hai”</em>) into goal type, flexibility &amp; CPI basket.</td><td>Inflation compounding <code>P(1+i)^T</code>, Debt FV &amp; shortfall math.</td><td>Zero arithmetic hallucination; inclusive for Tier-2/3 earners.</td></tr>
            <tr><td><strong>Allocation</strong></td><td>Summarizes macro/sector cues (RBI tone, auto/tech import trends) into bounded <code>±5%</code> early alerts.</td><td>DRGP glide schedule, 6M 0%-Equity Capital Lock, Monte Carlo VaR bounds.</td><td>100% auditable under SEBI scrutiny; deterministic risk cap.</td></tr>
            <tr><td><strong>Decision Moments</strong></td><td>Detects panic/FOMO intent in user queries and translates trade-offs into empathetic 2-line vernacular audio/text.</td><td>Ratchet Lock trigger (<code>SafeProj ≥ 99%</code>), F&amp;O blocklist, OTP/biometric gate.</td><td>Stops panic exits &amp; finfluencer FOMO at the exact decision second.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout-dark" style="display:grid; grid-template-columns:repeat(3,1fr); gap:16px;">
        <div><strong style="color:#00d09c;">M18 Market Dip Solved:</strong> Glide already reduced Equity to 10% → crash hits −1.5% only. AI calms user (“Mat becho”) &amp; routes new SIPs to Debt.</div>
        <div><strong style="color:#00d09c;">M12 Rally Solved:</strong> Victory Ratchet triggers when safe Debt FV meets target; 1-Tap Consent locks 100% gains before reversal.</div>
        <div><strong style="color:#00d09c;">Inflation / Job Gap Solved:</strong> Blocks risky catch-up equity; reframes +₹6.3k gap into ₹18/day top-up or triggers 60-day GoalPause.</div>
      </div>
    </div>
    ${ftr(5, 12, 'Designed to plug directly into Groww EOP Direct Mutual Fund rails, Groww Next daily/weekly SIPs, and GR-1 multilingual stack.')}
  </div>
  `,

  // SLIDE 6: ALLOCATION ENGINE PART 1 (AARAV START)
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">05 · Allocation Engine (Core — Part 1)</div>
        <div class="title">Dynamic Risk-Budgeted Glide Path (DRGP) &amp; Aarav’s 24-Month Starting Plan</div>
      </div>
      <div class="hdr-meta">Mandatory Sample User: Aarav, 23, Indore<br/>Bike ₹1.20L → ₹1.323L in 24 Months</div>
    </div>
    <div class="body">
      <div class="grid g-2">
        <div style="display:flex; flex-direction:column; gap:9px;">
          <div class="panel-flat">
            <div class="sec-head" style="margin-bottom:5px;">Engine Inputs &amp; Macro Signals</div>
            <ul class="pts">
              <li><strong>User Inputs:</strong> Target ₹1,32,300 (5% bike CPI), T = 24m, Saved C₀ = ₹40,000, Budget M = ₹3,000/mo (8.6% of ₹35k pay), Separate Emergency Fund = Yes → Risk Capacity 62/100.</li>
              <li><strong>4 Live Macro Signals:</strong> (1) Nifty 50 P/E Regime, (2) RBI Repo &amp; 1Y G-Sec Yield, (3) MoSPI Category CPI, (4) <strong>USD/INR Import Pass-Through</strong>.</li>
              <li><strong>Funding Math:</strong> Principal ₹1,12,000 → Target ₹1,32,300 requires <strong>12.55% p.a. IRR</strong>.</li>
            </ul>
          </div>
          <div class="callout-warn">
            <strong>Q1 Verdict — Can Aarav hit ₹1,32,300 WITHOUT equity risk? NO.</strong><br/>
            • <strong>100% Savings (3%):</strong> ₹1,16,698 (<strong>−₹15,602 shortfall</strong>)<br/>
            • <strong>100% Debt MF (7%):</strong> ₹1,23,112 (<strong>−₹9,188 shortfall</strong>)<br/>
            • <strong>Zero-Equity Certainty Requirement:</strong> Needs <strong>₹3,356/mo</strong> (100% Debt) or <strong>₹3,383/mo</strong> (90% Debt / 10% Savings).
          </div>
        </div>

        <div class="panel-tint" style="padding:10px 14px;">
          ${svgGlide()}
          <p style="font-size:10.4px; color:#334155; margin-top:4px;">
            <strong>Initial Split (M1–M6): 50% Equity / 40% Debt / 10% Savings</strong> (E[R] ≈ 9.1%). Equity steps down deterministically (50% → 35% → 20% → 10% → 0% by M19), isolating the final 6 months from market crashes.
          </p>
        </div>
      </div>

      <div class="grid g-2">
        <div class="panel-tint" style="padding:10px 14px;">
          ${svgMonteCarloRange()}
        </div>
        <div>
          <div class="sec-head" style="margin-bottom:5px;">Day-0 Transparent Choices Presented to Aarav <span class="sec-sub">10,000 simulated paths</span></div>
          <table class="t">
            <thead><tr><th>Strategy Shown on Onboarding</th><th class="n">M24 Median</th><th class="n">P05 Floor</th><th class="n">Loss &lt;Prin.</th></tr></thead>
            <tbody>
              <tr class="row-risk"><td><em>Finfluencer Trap:</em> 100% Equity (₹3,000/mo)</td><td class="n">₹1,28,682</td><td class="n t-red">₹95,326</td><td class="n t-red">22.1%</td></tr>
              <tr><td><strong>Hard Cap ₹3,000/mo:</strong> Glide (flags −₹8.4k gap / +2.5m)</td><td class="n">₹1,23,613</td><td class="n">₹1,15,181</td><td class="n">1.0%</td></tr>
              <tr class="row-hi"><td><strong>Plan B (Recommended):</strong> Glide + ₹350/mo (₹12/day)</td><td class="n"><strong>₹1,32,256</strong></td><td class="n"><strong>₹1,24,292</strong></td><td class="n t-green"><strong>0.8%</strong></td></tr>
              <tr><td><strong>Zero-Eq Safe:</strong> 90% Debt / 10% Sav + ₹383/mo</td><td class="n">₹1,32,271</td><td class="n">₹1,30,700</td><td class="n t-green">0.0%</td></tr>
            </tbody>
          </table>
          <p style="font-size:10.3px; color:#334155; margin-top:5px;">
            <strong>*Certainty Proof:</strong> Plan B reaches ≥98% of ₹1,32,300 in <strong>81.7% of paths</strong> (81.6% lock into Debt early) while cutting principal-loss risk <strong>28×</strong> vs. 100% Equity.
          </p>
        </div>
      </div>
    </div>
    ${ftr(6, 12, 'Assumptions: Annual compounding (r_m = (1+R)^(1/12)−1), annuity-due SIP, Equity 12% CAGR / 17.5% vol, Debt 7%, Savings 3%; taxes/exit loads excluded (App. A1).')}
  </div>
  `,

  // SLIDE 7: ALLOCATION ENGINE PART 2 (SCENARIOS & EXPLAINABILITY)
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">05 · Allocation Engine (Core — Part 2)</div>
        <div class="title">All 5 Mandatory Scenarios + USD/INR Macro Factor Keep Aarav On Target</div>
      </div>
      <div class="hdr-meta">Plan B (₹3,350/mo) &amp; Cap (₹3,000/mo)<br/>Rebalance vs. Top-Up vs. Hold Rules</div>
    </div>
    <div class="body">
      <div>
        <table class="t">
          <thead>
            <tr>
              <th>Scenario Shock</th>
              <th>Deterministic Trigger &amp; Engine Rule</th>
              <th>Plain-Language Rationale &amp; Consent Action</th>
              <th class="n">Plan B M24 (vs. Target)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Market Dip</strong><br/><span class="t-red" style="font-size:9.8px;">M18: Equity −15%</span></td>
              <td>Glide already cut Eq to 10% → corpus drops only <strong>−1.5% (−₹1,600)</strong>. <strong>HOLD Eq</strong> (no panic sell); route new SIPs to Debt + ₹300/mo.</td>
              <td><em>“Crash ka asar sirf ₹1,600 pada kyunki 90% safe tha. Purana equity hold karein, naye SIP Debt mein daalein.”</em> [Approve +₹300/mo]</td>
              <td class="n"><strong>₹1,33,397</strong><br/><span class="t-green">+₹1,097</span></td>
            </tr>
            <tr class="row-hi">
              <td><strong>2. Market Rally</strong><br/><span class="t-green" style="font-size:9.8px;">M12: Equity +25%</span></td>
              <td><strong>Victory Ratchet:</strong> M12 corpus hits ₹89,214; safe Debt FV now clears ₹1.323L. <strong>REBALANCE 100% Eq → 80% Debt / 20% Sav</strong>.</td>
              <td><em>“Bike goal pakka ho gaya! Extra lalach mein crash risk kyun lein? Munafa Debt mein lock karein?”</em> [1-Tap Consent: Lock Gains]</td>
              <td class="n"><strong>₹1,36,275</strong><br/><span class="t-green">+₹3,975</span></td>
            </tr>
            <tr>
              <td><strong>3. Inflation Shock</strong><br/><span class="t-amber" style="font-size:9.8px;">Yr 1 Bike +10%</span></td>
              <td>M24 bike rises to <strong>₹1,38,600 (+₹6,300)</strong>. <strong>Anti-Gamble Guard:</strong> blocks equity hike; requests <strong>+₹550/mo</strong> (₹18/day) or +2m date.</td>
              <td><em>“Bike ₹6,300 mehangi hui hai. 12m mein risky stocks mat lo—₹550/mo badhao ya 2 mahine ruk jaao.”</em> [Approve Top-Up]</td>
              <td class="n"><strong>₹1,39,729</strong><br/><span class="t-green">+₹1,129</span></td>
            </tr>
            <tr>
              <td><strong>4. RBI Rate Cut</strong><br/><span class="t-blue" style="font-size:9.8px;">M6: −50 bps Repo</span></td>
              <td>Debt 7%→6.5%, Sav 3%→2.75%. 18-mo net impact is only <strong>−₹578</strong>. <strong>HOLD STEADY (Do Nothing)</strong>—zero switch friction.</td>
              <td><em>“RBI rate cut se sirf ₹578 ka farq padega; aap fir bhi target par hain. Koi change zaroori nahi.”</em> [Acknowledge / No Churn]</td>
              <td class="n"><strong>₹1,32,321</strong><br/><span class="t-green">+₹21</span></td>
            </tr>
            <tr>
              <td><strong>5. Income Shift</strong><br/><span style="font-size:9.8px;">M12: +20% / 2m Loss</span></td>
              <td><strong>+20% Raise:</strong> +₹1.5k/mo exits Eq 7m early. <strong>2m Job Loss:</strong> Penalty-free <strong>GoalPause</strong> (₹0 SIP M12–13; corpus intact) + ₹600/mo catch-up.</td>
              <td><em>Raise: “Risk 0% kar dein?”</em> | <em>Job Gap: “Bina penalty 60 din SIP pause, jama paisa badhta rahega.”</em> [Approve Mode]</td>
              <td class="n"><strong>₹1,52,395 / ₹1,32,531</strong></td>
            </tr>
            <tr>
              <td><strong>6. Macro #5: INR</strong><br/><span class="t-amber" style="font-size:9.8px;">−4.5% USD/INR</span></td>
              <td>Flags +2.5% imported bike ABS/electronics inflation (₹1,35,450). <strong>Proactive Top-Up:</strong> +₹350/mo from M9 before showroom hike.</td>
              <td><em>“Rupee girne se bike parts mehenge ho sakte hain. Showroom rate badhne se pehle ₹350/mo buffer jodein?”</em> [Approve Buffer]</td>
              <td class="n"><strong>₹1,38,765</strong><br/><span class="t-green">+₹3,315</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="grid g-2r" style="align-items:stretch;">
        <div class="panel-tint" style="padding:10px 14px;">
          ${svgScenarioOutcomes()}
        </div>
        <div class="callout-dark" style="display:flex; flex-direction:column; justify-content:center; gap:6px;">
          <div style="font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:0.7px; color:#00d09c;">Consent Card Explainability Standard (4 Rules)</div>
          <ul class="pts" style="gap:4px;">
            <li style="color:#e2e8f0;"><strong>1. Plain-Language Why:</strong> States macro/market trigger in user’s language without jargon.</li>
            <li style="color:#e2e8f0;"><strong>2. Audited Rupee Delta:</strong> Shows Before vs. After corpus from deterministic engine (0% math drift).</li>
            <li style="color:#e2e8f0;"><strong>3. Explicit Trade-Off:</strong> Always states opportunity cost (e.g., <em>“Forgoes equity upside to lock bike certainty”</em>).</li>
            <li style="color:#e2e8f0;"><strong>4. Biometric / OTP Consent:</strong> Zero automated switches; includes visible “Withdraw anytime” badge.</li>
          </ul>
        </div>
      </div>
    </div>
    ${ftr(7, 12, 'Hard-Cap ₹3,000/mo scenario outputs & full M0–M24 monthly ledger documented in Appendix A1 & A2.')}
  </div>
  `,

  // SLIDE 8: AI PRODUCT ARCHITECTURE
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">06 · AI Product Design &amp; Unit Economics</div>
        <div class="title">Neuro-Symbolic Hybrid Pipeline: AI Translates &amp; Reasons; Fixed Rules Own Math</div>
      </div>
      <div class="hdr-meta">Blended AI + Voice COGS: ₹0.71 / MAU / Mo<br/>85% Deterministic · 15% LLM</div>
    </div>
    <div class="body">
      <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:12px;">
        <div class="panel-flat" style="border-top:2.5px solid #1d4ed8;">
          <div class="kpi-lbl">Step 1 · Voice / NLP</div>
          <div style="font-size:12.5px; font-weight:700; margin:3px 0;">GR-1 + Sarvam ASR/TTS</div>
          <p style="font-size:10.5px; color:#475569;">Parses Hinglish/20+ languages into <code>{goal, cost, T, C0, M}</code> JSON. Asks single clarification pill if slot confidence &lt;0.85.</p>
        </div>
        <div class="panel-flat" style="border-top:2.5px solid #009e73;">
          <div class="kpi-lbl">Step 2 · Deterministic Core</div>
          <div style="font-size:12.5px; font-weight:700; margin:3px 0;">Zero-LLM Math Engine</div>
          <p style="font-size:10.5px; color:#475569;">Computes TVM compounding, DRGP glide weights, Monte Carlo tail check &amp; SEBI EOP rules into an immutable <code>PlanObject</code>.</p>
        </div>
        <div class="panel-flat" style="border-top:2.5px solid #0f172a;">
          <div class="kpi-lbl">Step 3 · Grounded NLG</div>
          <div style="font-size:12.5px; font-weight:700; margin:3px 0;">Explainer LLM Layer</div>
          <p style="font-size:10.5px; color:#475569;">Reads only <code>PlanObject</code> + verified macro summary to author calm rationale &amp; trade-offs in user’s native script.</p>
        </div>
        <div class="panel-tint" style="border-top:2.5px solid #b91c1c;">
          <div class="kpi-lbl">Step 4 · Guardrail &amp; Consent</div>
          <div style="font-size:12.5px; font-weight:700; margin:3px 0;">AST Verifier + OTP Gate</div>
          <p style="font-size:10.5px; color:#475569;">Verifies every ₹/% token against <code>PlanObject</code> (&lt;5ms; fallback template on mismatch) before user biometric/OTP approval.</p>
        </div>
      </div>

      <div class="grid g-2">
        <div>
          <div class="sec-head">AI-Driven vs. Fixed Rule Boundary</div>
          <table class="t">
            <thead><tr><th>Module</th><th>Control</th><th>Design Rationale</th></tr></thead>
            <tbody>
              <tr><td>Goal Parsing &amp; CPI Tag</td><td><span class="t-blue tag-txt">AI (LLM)</span></td><td>Handles messy spoken Hinglish &amp; regional inputs</td></tr>
              <tr><td>Glide Weights &amp; 6M Lock</td><td><span class="t-green tag-txt">Fixed Rules</span></td><td>SEBI auditability; zero math drift near deadline</td></tr>
              <tr><td>Macro Sentiment Digest</td><td><span class="t-blue tag-txt">AI + Feed</span></td><td>Capped at ±5% early-warning nudge only</td></tr>
              <tr><td>F&amp;O / Small-Cap Block</td><td><span class="t-green tag-txt">Fixed Rules</span></td><td>Hard safety fence for &lt;36m goal horizons</td></tr>
              <tr><td>Shock Trade-Off Copy</td><td><span class="t-blue tag-txt">AI (NLG)</span></td><td>Tailors calm explanation to user’s literacy level</td></tr>
            </tbody>
          </table>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <div class="panel-flat">
            <div class="sec-head" style="margin-bottom:5px;">Handling Errors, Hallucinations &amp; Risky Prompts</div>
            <ul class="pts">
              <li><strong>Numeric AST Verifier:</strong> Rejects any LLM text containing a rupee/percent value absent from <code>PlanObject</code>; swaps in verified deterministic copy (0% math error).</li>
              <li><strong>Risky Request Shield:</strong> Prompts like <em>“Put bike fund in F&amp;O / 100% small-cap”</em> trigger hard block, citing SEBI’s <strong>88–91% F&amp;O trader loss</strong> stat &amp; P05 crash floor.</li>
              <li><strong>Latency SLA:</strong> 380ms ASR + 12ms math + 650ms NLG + 4ms check = <strong>~1.05s median</strong> (&lt;1.8s p95).</li>
            </ul>
          </div>
          <div class="callout-left">
            <strong>Unit AI + Voice COGS (2026 Verified Rates):</strong> Text LLM (6 events/mo × 1.2k in + 350 out @ ₹15/₹55 per 1M) = <strong>₹0.22</strong> + Voice (20% base × 1.5m Sarvam ASR/TTS) = <strong>₹0.31</strong> + Macro DB = <strong>₹0.18</strong> → <strong>₹0.71 / MAU / mo (₹8.52 / yr)</strong>.
          </div>
        </div>
      </div>
    </div>
    ${ftr(8, 12, 'Sources: OpenAI GPT-4o mini / Gemini Flash 2026 token pricing, Sarvam AI INR ASR/TTS pricing, SEBI AI accountability circular.')}
  </div>
  `,

  // SLIDE 9: MVP DEFINITION, PRD & PILOT
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">07 · MVP Definition, PRD &amp; 1,000-User Validation</div>
        <div class="title">6-Week Buildable MVP: Prioritised via RICE &amp; De-Risked with a 1,000-User RCT Pilot</div>
      </div>
      <div class="hdr-meta">Ships on Existing Groww EOP &amp; GR-1 Rails<br/>Tier-2/3 Controlled Rollout</div>
    </div>
    <div class="body">
      <div class="grid g-2w">
        <div>
          <div class="sec-head">RICE Feature Prioritisation: MVP v1 vs. Later</div>
          <table class="t">
            <thead><tr><th>Feature</th><th class="n">Reach</th><th class="n">Imp.</th><th class="n">Conf.</th><th class="n">Eff.</th><th class="n">RICE</th><th>Release</th></tr></thead>
            <tbody>
              <tr class="row-hi"><td>Day-0 Truth Check &amp; DRGP Glide Split</td><td class="n">10</td><td class="n">3.0</td><td class="n">95%</td><td class="n">1.5</td><td class="n"><strong>19.0</strong></td><td class="t-green"><strong>MVP v1</strong></td></tr>
              <tr class="row-hi"><td>1-Tap Consent + Rally/Dip Shock Cards</td><td class="n">8</td><td class="n">3.0</td><td class="n">90%</td><td class="n">1.5</td><td class="n"><strong>14.4</strong></td><td class="t-green"><strong>MVP v1</strong></td></tr>
              <tr class="row-hi"><td>GoalPause (60-Day Zero-Penalty Freeze)</td><td class="n">6</td><td class="n">2.5</td><td class="n">90%</td><td class="n">1.0</td><td class="n"><strong>13.5</strong></td><td class="t-green"><strong>MVP v1</strong></td></tr>
              <tr class="row-hi"><td>Hinglish/Hindi Voice Parser (GR-1)</td><td class="n">8</td><td class="n">2.5</td><td class="n">90%</td><td class="n">1.5</td><td class="n"><strong>12.0</strong></td><td class="t-green"><strong>MVP v1</strong></td></tr>
              <tr><td>UPI Spare-Change Round-Ups</td><td class="n">7</td><td class="n">1.5</td><td class="n">80%</td><td class="n">2.0</td><td class="n">4.2</td><td>v1.5</td></tr>
              <tr><td>Employer Payroll Split &amp; Family Pots</td><td class="n">4</td><td class="n">2.0</td><td class="n">70%</td><td class="n">3.0</td><td class="n">1.9</td><td>v2.0</td></tr>
            </tbody>
          </table>
        </div>

        <div class="panel-tint">
          <div class="sec-head" style="margin-bottom:6px;">First 1,000-User Controlled Pilot (6 Weeks)</div>
          <ul class="pts">
            <li><strong>Cohort &amp; Randomization:</strong> 1,000 Tier-2/3 Groww users (age 21–28, Indore/Jaipur/Lucknow, ₹15k–₹45k income, idle cash or paused SIPs) split <strong>500 GoalPilot vs. 500 Standard DIY SIP</strong> (90% power, α=0.05).</li>
            <li><strong>Simulated Stress Drills (Wk 3–5):</strong> Interactive walkthroughs testing comprehension of M12 Rally Lock-In &amp; M18 Dip Hold cards.</li>
            <li><strong>Go / No-Go Gates:</strong> Setup completion <strong>≥65%</strong> · Wk-6 SIP retention <strong>+15 pp</strong> vs. control · Rationale quiz <strong>≥85%</strong> · Math mismatch <strong>0%</strong>.</li>
          </ul>
        </div>
      </div>

      <div>
        <div class="sec-head">Concise PRD: Core User Stories &amp; Acceptance Criteria</div>
        <table class="t">
          <thead><tr><th>ID</th><th>User Story</th><th>Key Flow &amp; Quantitative Acceptance Criteria</th></tr></thead>
          <tbody>
            <tr><td><strong>US-1</strong></td><td>As a Tier-2 earner speaking Hinglish, I want to state my goal naturally and see if my budget works.</td><td>Voice/text extracts amount, date &amp; savings in &lt;1.8s p95; shows inflation-adjusted FV + 0%-equity feasibility with <strong>100% math accuracy</strong>.</td></tr>
            <tr><td><strong>US-2</strong></td><td>As a cautious investor, I want a goal plan that de-risks before my purchase date without lock-ins.</td><td>Routes Direct EOP asset orders; locks Equity at <strong>0% when T ≤ 6m</strong>; displays visible “Withdraw anytime” badge &amp; expected range (no return promise).</td></tr>
            <tr><td><strong>US-3</strong></td><td>When markets surge +25% or crash −15%, I want a clear approval card showing trade-offs.</td><td>Fires card within 2h of breach; shows Before/After split, tax/exit note &amp; opportunity cost; executes <strong>0 orders without biometric/OTP tap</strong>.</td></tr>
            <tr><td><strong>US-4</strong></td><td>If I face a 2-month job gap, I want to pause my SIP without penalty or abandoning my goal.</td><td>1-tap GoalPause cancels upcoming NACH debit 48h prior for 30/60 days, keeps existing corpus compounding, and computes catch-up SIP on resume.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    ${ftr(9, 12, 'Built atop Groww Direct Mutual Fund EOP rails, Groww Next daily/weekly SIPs, and GR-1 multilingual infrastructure.')}
  </div>
  `,

  // SLIDE 10: GTM & BUSINESS MODEL
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">08 · Growth Strategy &amp; 09 · Business Model</div>
        <div class="title">Zero-CAC In-App Funnel to 2.1M Users (Yr 1) &amp; Conflict-Free Lifetime Value</div>
      </div>
      <div class="hdr-meta">2.1M Yr 1 → 10.5M Yr 2<br/>~4.9× Net Yr-1 ROI per User</div>
    </div>
    <div class="body">
      <div class="grid g-2">
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div class="panel-flat">
            <div class="sec-head" style="margin-bottom:6px;">Year-1 GTM Channel Mix (2.1M Users)</div>
            <ul class="pts">
              <li><strong>1. In-App Contextual Triggers (60% · 1.26M):</strong> Prompt Groww’s 17M active users at three high-intent surfaces: (a) Salary-credit day (1st–5th), (b) Idle wallet / post-redemption screen, and (c) F&amp;O cool-off redirect for loss-making youth.</li>
              <li><strong>2. GR-1 Voice &amp; Groww Next Micro-SIPs (20% · 420k):</strong> Route goal-oriented GR-1 voice queries into GoalPilot; convert ₹50/₹100 daily savers from volatile gold into 7% Debt + Glide goals.</li>
              <li><strong>3. Campus &amp; Shareable Trackers (20% · 420k):</strong> Vernacular <em>“Bike / Camera Challenge”</em> progress cards for WhatsApp/Instagram + employer onboarding, riding Groww’s <strong>80%+ organic CAC</strong> moat.</li>
            </ul>
          </div>
          <div class="callout-left">
            <strong>2-Year Scale Ramp:</strong> Q1 Pilot (100k) → Q2 Full 17M App Rollout (850k) → Q3–Q4 Daily SIP &amp; F&amp;O Redirect (<strong>2.1M</strong>) → Yr 2 UPI Goal Pots &amp; Campus Loop (<strong>10.5M</strong>).
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <div>
            <div class="sec-head" style="margin-bottom:5px;">Ethical Business Model (Zero Hidden Commission Conflict)</div>
            <table class="t">
              <thead><tr><th>Groww Value Lever</th><th>User-Aligned Mechanism</th><th class="n">Yr-1 Value/User</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Long-Term Graduation</strong></td><td>28% of goal completers roll into 10Y Wealth / Equity SIPs or opt-in MF Prime (cuts external CAC 3.2×)</td><td class="n t-green">+₹115.00</td></tr>
                <tr><td><strong>2. Churn &amp; Cross-Sell Lift</strong></td><td>GoalPause cuts SIP stoppages (−25%); lifts 24m cross-sell to US Stocks, Bonds &amp; Insurance</td><td class="n t-green">+₹42.50</td></tr>
                <tr><td><strong>3. Ethical Bridge &amp; Perks</strong></td><td>Goal-date brand offers (2-wheeler/tech cashback) + regulated LAMF bridge instead of dip exit</td><td class="n t-green">+₹22.50</td></tr>
                <tr><td><strong>Cost Drag (CAC + AI)</strong></td><td>₹28.00 blended CAC (80% organic) + ₹8.52/yr AI/Voice COGS</td><td class="n t-red">−₹36.52</td></tr>
                <tr class="row-hi"><td><strong>Net Yr-1 Contribution</strong></td><td><strong>0% commission on 6–36m Direct goal funds preserved</strong></td><td class="n t-green"><strong>+₹143.48 (~4.9×)</strong></td></tr>
              </tbody>
            </table>
          </div>
          <div class="panel-tint" style="padding:9px 12px;">
            <strong style="font-size:10.8px;">Why This Compounds Groww’s Moat:</strong> Mirrors Groww’s FY22 cohort where AUM/user expanded <strong>5.3× by FY26</strong>. Capturing earners at age 22 with zero fee drag builds lifetime platform trust across 84% non-metro India.
          </div>
        </div>
      </div>
    </div>
    ${ftr(10, 12, 'Sources: Groww FY26 Annual Report (80%+ organic acquisition, 5.3x cohort AUM expansion, 43% new SIP share, ₹3.6L Cr assets).')}
  </div>
  `,

  // SLIDE 11: METRICS, GUARDRAILS & RISKS
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">10 · Success Metrics &amp; 11 · Risks &amp; Mitigations</div>
        <div class="title">North Star Accountability, Harm Guardrails &amp; SEBI-Aligned Risk Controls</div>
      </div>
      <div class="hdr-meta">North Star: On-Time Goal Achievement Rate (OTGAR)<br/>DPDP Act 2023 &amp; SEBI EOP/RIA Compliant</div>
    </div>
    <div class="body">
      <div class="grid g-2">
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div class="callout-left">
            <div class="kpi-lbl" style="color:#008a64;">North Star Metric</div>
            <div style="font-size:15px; font-weight:700; color:#0f172a; margin:2px 0;">On-Time Goal Achievement Rate (OTGAR)</div>
            <div style="font-size:10.8px;">Share of funded goals reaching ≥98% of inflation-adjusted target within ±1 month of deadline. <strong>Target: ≥80%</strong> (vs. ~45% DIY baseline).</div>
          </div>
          <table class="t">
            <thead><tr><th>Tier</th><th>Metric &amp; Operational Definition</th><th class="n">Target / Ceiling</th></tr></thead>
            <tbody>
              <tr><td><strong>Supporting</strong></td><td>6-Month SIP Persistence (with GoalPause active)</td><td class="n">≥78% (+25 pp)</td></tr>
              <tr><td><strong>Supporting</strong></td><td>M12 Rally Lock-In Consent Acceptance Rate</td><td class="n">≥75%</td></tr>
              <tr><td><strong>User Harm</strong></td><td>Final-6M Drawdown / Principal Loss Incidence</td><td class="n">&lt;1.5% / &lt;1.0%</td></tr>
              <tr><td><strong>User Harm</strong></td><td>High-Risk Override Rate (ignored guardrails)</td><td class="n">&lt;5.0%</td></tr>
              <tr><td><strong>AI Quality</strong></td><td>Arithmetic Mismatch / Unconsented Order Rate</td><td class="n"><strong>0.0% (Hard)</strong></td></tr>
              <tr><td><strong>AI Quality</strong></td><td>Vernacular Rationale Comprehension (Quiz/CSAT)</td><td class="n">≥85%</td></tr>
            </tbody>
          </table>
        </div>

        <div>
          <div class="sec-head">Regulatory, AI-Safety, Privacy &amp; Trust Risk Matrix</div>
          <table class="t">
            <thead><tr><th>Risk Area</th><th>Failure Mode</th><th>Architectural Mitigation Built In</th></tr></thead>
            <tbody>
              <tr><td><strong>SEBI RIA vs. EOP</strong></td><td>AI allocation deemed unregistered investment advice; entity liability for AI errors.</td><td>Confine GoalPilot to deterministic <strong>asset-class goal math</strong> under Direct EOP (user selects/approves split); route fund-level alpha picks to Groww’s SEBI-RIA arm; log full audit trails.</td></tr>
              <tr><td><strong>AI Hallucination</strong></td><td>LLM invents returns, promises 12% fixed, or pushes F&amp;O.</td><td>LLM never computes numbers; AST numeric verifier checks 100% of text against <code>PlanObject</code>; hard F&amp;O blocklist + statutory risk footer.</td></tr>
              <tr><td><strong>Data Privacy</strong></td><td>Leakage of salary, job-loss &amp; bank patterns.</td><td>DPDP Act 2023 explicit consent; anonymised tokenised inputs sent to LLM; encryption at rest &amp; India data residency.</td></tr>
              <tr><td><strong>Fear of Lock-In &amp; Bull Regret</strong></td><td>Tier-2/3 fear trapped funds or regret M12 lock-in if Nifty rallies further.</td><td>Permanent <strong>“Withdraw anytime”</strong> liquidity badge + Day-0 pre-commitment showing P05 crash saved (₹95k vs ₹1.36L).</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    ${ftr(11, 12, 'Sources: SEBI Investment Advisers Regulations (tech-neutral AI circular), SEBI Cat 1/2 EOP Framework, India DPDP Act 2023.')}
  </div>
  `,

  // SLIDE 12: MANDATORY WIREFRAMES & PROTOTYPE
  `
  <div class="slide">
    <div class="hdr">
      <div>
        <div class="kicker">12 · Mandatory Wireframes &amp; Live Clickable Prototype</div>
        <div class="title">End-to-End Mobile Flows Including Explicit Allocation Change Approval Screen</div>
      </div>
      <div class="hdr-meta">Zero-Login Working Web Demo<br/>Hosted Publicly on GitHub Pages</div>
    </div>
    <div class="body">
      <div class="grid g-4" style="flex:1; min-height:0;">
        <!-- Screen 1 -->
        <div class="dev">
          <div class="dev-top"><span>1. Voice Goal Setup</span><span class="dev-step">GR-1 NLP</span></div>
          <div class="dev-box mint">
            <strong>Hinglish Voice Input</strong><br/>
            <em>“2 saal mein ₹1.2L ki bike leni hai, ₹40k hain aur ₹3k/mo bacha sakta hoon.”</em>
          </div>
          <div class="dev-box">
            <div style="display:flex; justify-content:space-between;"><span>Bike Price Today</span><strong>₹1,20,000</strong></div>
            <div style="display:flex; justify-content:space-between;"><span>+5% CPI (24 Mo)</span><strong class="t-red">₹1,32,300</strong></div>
          </div>
          <div class="dev-box warn">
            <strong>Day-0 Feasibility Check</strong><br/>
            0% Eq (7% Debt) = <strong>₹1,23,112</strong> (−₹9,188 gap).<br/>
            Recommended: <strong>Plan B (+₹12/day)</strong> or +2.5m horizon.
          </div>
          <div class="dev-cta">Select Plan B (₹3,350/mo)</div>
        </div>

        <!-- Screen 2 -->
        <div class="dev">
          <div class="dev-top"><span>2. Goal Health Tracker</span><span class="dev-step">Withdraw Anytime</span></div>
          <div class="dev-box">
            <div style="display:flex; justify-content:space-between; align-items:baseline;">
              <div><span style="font-size:8.5px; color:#64748b;">MONTH 12 CORPUS</span><br/><strong style="font-size:14px;">₹89,214</strong></div>
              <span class="t-green" style="font-weight:700;">67% Funded</span>
            </div>
            <div class="bar-seg"><div style="width:38%; background:#1d4ed8;"></div><div style="width:52%; background:#009e73;"></div><div style="width:10%; background:#94a3b8;"></div></div>
            <span style="font-size:8.8px;">38% Eq · 52% Debt · 10% Sav (0% Commission)</span>
          </div>
          <div class="dev-box">
            <strong>Macro &amp; Inflation Radar</strong><br/>
            • Bike CPI: 5.0% (Normal)<br/>
            • RBI Repo: 6.00%<br/>
            • Nifty Rally: <strong class="t-green">+25% Trigger Fired</strong>
          </div>
          <div class="dev-box mint">Saved ~₹640 vs. Regular-plan fees (MF Prime).</div>
          <div class="dev-cta">Review M12 Lock-In Alert</div>
        </div>

        <!-- Screen 3: MANDATORY APPROVAL -->
        <div class="dev focus">
          <div class="dev-top"><span style="color:#008a64;">3. Approve Allocation Shift</span><span class="dev-step">Required Gate</span></div>
          <div class="dev-box warn">
            <strong>M12 Victory Lock-In (Market +25%)</strong><br/>
            <em>“Bike goal ab 99% pakka ho sakta hai. Gains safe Debt mein lock karein?”</em>
          </div>
          <div class="dev-box">
            <strong>Before → Recommended Split</strong>
            <div style="margin-top:3px;">Current: 38% Eq · 52% Debt · 10% Sav</div>
            <div class="bar-seg"><div style="width:38%; background:#1d4ed8;"></div><div style="width:52%; background:#009e73;"></div><div style="width:10%; background:#94a3b8;"></div></div>
            <div>New: <strong class="t-green">0% Eq · 80% Debt · 20% Sav</strong></div>
            <div class="bar-seg"><div style="width:80%; background:#009e73;"></div><div style="width:20%; background:#94a3b8;"></div></div>
          </div>
          <div class="dev-box">
            <strong>Trade-Off &amp; Cost:</strong> Forgoes extra equity upside; cuts Yr-2 crash risk to <strong>0%</strong>. Exit load: <strong>₹0</strong>.
          </div>
          <div style="margin-top:auto; display:grid; gap:4px;">
            <div class="dev-cta primary">Approve Shift (OTP / Biometric)</div>
            <div class="dev-cta ghost">Hold Current Split</div>
          </div>
        </div>

        <!-- Screen 4 -->
        <div class="dev">
          <div class="dev-top"><span>4. Guardrails &amp; GoalPause</span><span class="dev-step">Safe AI</span></div>
          <div class="dev-box danger">
            <strong class="t-red">Risky Prompt Blocked</strong><br/>
            Ask: <em>“Put ₹40k in F&amp;O for 3m”</em><br/>
            AI: Blocked. SEBI data shows <strong>88–91%</strong> F&amp;O traders lose; risks wiping bike cash.
          </div>
          <div class="dev-box">
            <strong>GoalPause (Zero-Guilt Shield)</strong><br/>
            Freeze NACH SIP for <strong>60 days (₹0 fee)</strong>.<br/>
            Existing ₹82k keeps compounding in Debt.<br/>
            Resume +₹600/mo → Hits M24 date.
          </div>
          <div style="margin-top:auto; display:grid; gap:4px;">
            <div class="dev-cta">Activate 60-Day GoalPause</div>
            <div class="dev-cta ghost">Shift Purchase Date (+2 Mo)</div>
          </div>
        </div>
      </div>

      <div class="grid g-2w" style="align-items:center; flex-shrink:0;">
        <div class="callout-dark" style="display:flex; justify-content:space-between; align-items:center; gap:14px; padding:9px 14px;">
          <div>
            <div style="font-size:9px; font-weight:700; color:#00d09c; text-transform:uppercase; letter-spacing:0.6px;">Live Clickable Prototype (No Login Required)</div>
            <div style="font-size:11px; color:#f1f5f9;">Interactive Aarav/Riya/Kabir engine, all 7 shocks &amp; live Consent Audit Log</div>
          </div>
          <a href="https://shubham810b.github.io/groww-goalpilot/" style="background:#00d09c; color:#052e23; padding:6px 12px; border-radius:3px; font-weight:700; font-size:10.5px; text-decoration:none; white-space:nowrap;">
            https://shubham810b.github.io/groww-goalpilot/
          </a>
        </div>
        <div class="callout-warn" style="padding:8px 12px;">
          <strong>Disclaimer:</strong> All figures and scenarios are for this PMx exercise only. They are not forecasts, guarantees, or SEBI-regulated investment advice.
        </div>
      </div>
    </div>
    ${ftr(12, 12, 'Wireframes cover Setup, Live Tracker, Mandatory Allocation Approval (Screen 3), and Guardrail/GoalPause.')}
  </div>
  `
];

// APPENDIX SLIDES (5 Slides)
const APPENDIX_SLIDES = [
  // A1: FULL COMPOUNDING SPLIT + MONTE CARLO
  `
  <div class="slide">
    <div class="hdr appx-hdr">
      <div>
        <div class="kicker">Appendix A1 · Detailed Financial Modeling · Team: bindshubham810 (Shubham Bind)</div>
        <div class="title">Aarav (23, Indore) Lump-Sum vs. SIP Breakdown &amp; 10,000-Path Simulation</div>
      </div>
      <div class="hdr-meta">
        Team: <strong>bindshubham810</strong> · Member: <strong>Shubham Bind</strong><br/>
        Demo: <a href="https://shubham810b.github.io/groww-goalpilot/" style="color:#008a64; font-weight:700; text-decoration:none;">https://shubham810b.github.io/groww-goalpilot/</a>
      </div>
    </div>
    <div class="body">
      <div class="grid g-2">
        <div>
          <div class="sec-head">Zero-Equity Feasibility: Lump-Sum vs. SIP Decomposition</div>
          <table class="t">
            <thead><tr><th>Baseline Strategy (24M)</th><th class="n">Rate</th><th class="n">FV of ₹40k</th><th class="n">FV of ₹3k/mo</th><th class="n">Total FV (Gap)</th></tr></thead>
            <tbody>
              <tr><td>Savings Account (Annuity-Due)</td><td class="n">3.0%</td><td class="n">₹42,436</td><td class="n">₹74,262</td><td class="n t-red">₹1,16,698 (−₹15,602)</td></tr>
              <tr><td>Debt MF (Annuity-Due)</td><td class="n">7.0%</td><td class="n">₹45,796</td><td class="n">₹77,316</td><td class="n t-red">₹1,23,112 (−₹9,188)</td></tr>
              <tr><td>Debt MF (End-of-Month)</td><td class="n">7.0%</td><td class="n">₹45,796</td><td class="n">₹76,882</td><td class="n t-red">₹1,22,678 (−₹9,622)</td></tr>
              <tr><td>Debt MF (Discrete Annual Sweep)</td><td class="n">7.0%</td><td class="n">₹45,796</td><td class="n">₹74,520</td><td class="n t-red">₹1,20,316 (−₹11,984)</td></tr>
              <tr class="row-hi"><td><strong>Debt MF Required SIP (0% Eq)</strong></td><td class="n">7.0%</td><td class="n">₹45,796</td><td class="n">₹86,504</td><td class="n t-green"><strong>₹1,32,300 (₹3,356/mo)</strong></td></tr>
            </tbody>
          </table>
        </div>

        <div>
          <div class="sec-head">Plan B (₹3,350/mo) Glide Ledger Across Checkpoints</div>
          <table class="t">
            <thead><tr><th>Checkpoint</th><th class="n">Eq %</th><th class="n">Debt %</th><th class="n">Sav %</th><th class="n">Corpus (₹)</th><th class="n">Bike Target (₹)</th></tr></thead>
            <tbody>
              <tr><td>Month 0 (Initial)</td><td class="n">50.0%</td><td class="n">40.0%</td><td class="n">10.0%</td><td class="n">40,000</td><td class="n">1,20,000</td></tr>
              <tr><td>Month 6</td><td class="n">50.7%</td><td class="n">39.7%</td><td class="n">9.6%</td><td class="n">62,393</td><td class="n">1,22,963</td></tr>
              <tr><td>Month 12</td><td class="n">35.5%</td><td class="n">54.7%</td><td class="n">9.8%</td><td class="n">85,516</td><td class="n">1,26,000</td></tr>
              <tr><td>Month 18</td><td class="n">10.1%</td><td class="n">75.0%</td><td class="n">14.9%</td><td class="n">1,09,115</td><td class="n">1,29,112</td></tr>
              <tr class="row-hi"><td><strong>Month 19–24 (Lock Zone)</strong></td><td class="n"><strong>0.0%</strong></td><td class="n"><strong>80.0%</strong></td><td class="n"><strong>20.0%</strong></td><td class="n t-green"><strong>1,32,899</strong></td><td class="n"><strong>1,32,300</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div class="sec-head">Full 10,000-Path Monte Carlo Distribution <span class="sec-sub">Equity GBM: μ = ln(1.12), σ = 17.5% p.a.; Debt: 7% p.a., σ = 0.8%</span></div>
        <table class="t">
          <thead><tr><th>Strategy</th><th class="n">Hit ≥₹1.323L</th><th class="n">Within 2%</th><th class="n">Loss &lt;Prin.</th><th class="n">P05 Floor</th><th class="n">Median</th><th class="n">P90</th><th class="n">P95 MaxDD</th><th class="n">Early Lock</th></tr></thead>
          <tbody>
            ${sim.monteCarlo.map(r => `
              <tr class="${r.strategy.includes('350') ? 'row-hi' : r.strategy.includes('Finfluencer') ? 'row-risk' : ''}">
                <td>${r.strategy}</td>
                <td class="n">${r.hitRatePct}%</td><td class="n">${r.within2PctRate}%</td><td class="n">${r.principalLossProbPct}%</td>
                <td class="n">₹${r.p05.toLocaleString('en-IN')}</td><td class="n">₹${r.median.toLocaleString('en-IN')}</td><td class="n">₹${r.p90.toLocaleString('en-IN')}</td>
                <td class="n">${r.p95MaxDDPct}%</td><td class="n">${r.earlyLockRatePct}%</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    ${ftr(1, 5, 'Computed via groww-goalpilot-pmx/analysis/simulate.mjs (10,000 paths, reproducible PRNG).', true)}
  </div>
  `,

  // A2: ALL 7 SCENARIOS FULL MATRIX
  `
  <div class="slide">
    <div class="hdr appx-hdr">
      <div>
        <div class="kicker">Appendix A2 · Full Scenario Stress-Testing</div>
        <div class="title">Hard-Cap ₹3,000/mo vs. Plan B (₹3,350/mo) Across All 7 Shock Scenarios</div>
      </div>
      <div class="hdr-meta">Covers All 5 Prompt Scenarios + USD/INR Factor</div>
    </div>
    <div class="body">
      <table class="t">
        <thead>
          <tr>
            <th>Scenario</th>
            <th>Trigger Timing &amp; Deterministic Action</th>
            <th class="n">Cap ₹3k M12</th>
            <th class="n">Cap ₹3k M24</th>
            <th class="n">Plan B M12</th>
            <th class="n">Plan B M24</th>
            <th class="n">Target M24</th>
            <th class="n">Plan B Net</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Base Glide</strong></td><td>50 → 35 → 20 → 10 → 0% Eq glide</td><td class="n">₹81,124</td><td class="n">₹1,23,865</td><td class="n">₹85,516</td><td class="n"><strong>₹1,32,899</strong></td><td class="n">₹1,32,300</td><td class="n t-green">+₹599</td></tr>
          <tr><td><strong>Market Dip (−15%)</strong></td><td>M18 Eq −15%; hold Eq, new SIP → Debt + ₹300</td><td class="n">₹81,124</td><td class="n">₹1,24,443</td><td class="n">₹85,516</td><td class="n"><strong>₹1,33,397</strong></td><td class="n">₹1,32,300</td><td class="n t-green">+₹1,097</td></tr>
          <tr class="row-hi"><td><strong>Market Rally (+25%)</strong></td><td>M12 +25% Eq; Ratchet Lock 100% → Debt/Sav</td><td class="n">₹84,641</td><td class="n">₹1,27,079</td><td class="n">₹89,214</td><td class="n"><strong>₹1,36,275</strong></td><td class="n">₹1,32,300</td><td class="n t-green">+₹3,975</td></tr>
          <tr><td><strong>Inflation Shock (10%)</strong></td><td>Yr1 10% bike CPI; anti-gamble +₹550/mo</td><td class="n">₹81,124</td><td class="n">₹1,30,694</td><td class="n">₹85,516</td><td class="n"><strong>₹1,39,729</strong></td><td class="n">₹1,38,600</td><td class="n t-green">+₹1,129</td></tr>
          <tr><td><strong>RBI Rate Cut (−50bps)</strong></td><td>M6 Debt 6.5%; Hold Steady (zero churn)</td><td class="n">₹81,010</td><td class="n">₹1,23,320</td><td class="n">₹85,397</td><td class="n"><strong>₹1,32,321</strong></td><td class="n">₹1,32,300</td><td class="n t-green">+₹21</td></tr>
          <tr><td><strong>Income Raise (+20%)</strong></td><td>M12 +₹1.5k/mo; early exit Eq → 0%</td><td class="n">₹82,496</td><td class="n">₹1,43,399</td><td class="n">₹86,880</td><td class="n"><strong>₹1,52,395</strong></td><td class="n">₹1,32,300</td><td class="n t-green">+₹20,095</td></tr>
          <tr><td><strong>Job Loss (2 Months)</strong></td><td>M12–13 GoalPause ₹0; M14+ ₹600 catch-up</td><td class="n">₹78,104</td><td class="n">₹1,24,247</td><td class="n">₹82,143</td><td class="n"><strong>₹1,32,531</strong></td><td class="n">₹1,32,300</td><td class="n t-green">+₹231</td></tr>
          <tr><td><strong>Macro: INR −4.5%</strong></td><td>M9 early +₹350/mo before +2.5% Yr2 pass-through</td><td class="n">₹82,548</td><td class="n">₹1,29,730</td><td class="n">₹86,939</td><td class="n"><strong>₹1,38,765</strong></td><td class="n">₹1,35,450</td><td class="n t-green">+₹3,315</td></tr>
        </tbody>
      </table>

      <div class="grid g-2">
        <div class="callout-warn">
          <strong>Why Hard-Cap ₹3,000/mo Leaves a −₹5k to −₹8.9k Gap:</strong> Any honest engine capped at ₹3,000/mo on a 50%→0% glide earns ~7.8% blended yield—below the 12.55% IRR needed. GoalPilot discloses this shortfall on Day 0 and offers +₹12/day OR +2.5m horizon flex rather than faking equity guarantees.
        </div>
        <div class="callout-left">
          <strong>Decision Taxonomy (Do Nothing vs. Rebalance vs. Top-Up):</strong><br/>
          • <strong>Hold Steady:</strong> RBI −50 bps cut (−₹578 impact; avoid wasteful switch).<br/>
          • <strong>Rebalance Only:</strong> M12 +25% Rally (lock gains to 0% Eq).<br/>
          • <strong>Top-Up Without Risk:</strong> Inflation &amp; INR import shocks inside final 12m.
        </div>
      </div>
    </div>
    ${ftr(2, 5, 'Computed via groww-goalpilot-pmx/analysis/scenarios_compare.mjs.', true)}
  </div>
  `,

  // A3: AI ARCHITECTURE, COST MODEL & SAFETY TRACE
  `
  <div class="slide">
    <div class="hdr appx-hdr">
      <div>
        <div class="kicker">Appendix A3 · AI Architecture &amp; Guardrails</div>
        <div class="title">Detailed AI Cost Breakdown, Immutable Contract &amp; Adversarial Safety Tests</div>
      </div>
      <div class="hdr-meta">₹0.71 / MAU / Month · Zero Unverified Numbers</div>
    </div>
    <div class="body">
      <div class="grid g-2">
        <div>
          <div class="sec-head">Per-MAU Monthly AI &amp; Voice COGS (2026 Verified Rates)</div>
          <table class="t">
            <thead><tr><th>Cost Component</th><th>Volume Assumption</th><th class="n">Unit Rate</th><th class="n">Cost / MAU</th></tr></thead>
            <tbody>
              <tr><td>LLM Input (Cached + Context)</td><td>6 events × 1,200 tokens</td><td class="n">~₹15 / 1M</td><td class="n">₹0.11</td></tr>
              <tr><td>LLM Output (Explanations)</td><td>6 events × 350 tokens</td><td class="n">~₹55 / 1M</td><td class="n">₹0.11</td></tr>
              <tr><td>Sarvam ASR (20% Voice Users)</td><td>20% × 1.5 min/mo</td><td class="n">₹0.49 / min</td><td class="n">₹0.15</td></tr>
              <tr><td>Sarvam TTS (Voice Audio)</td><td>20% × 400 chars/mo</td><td class="n">₹2.00 / 1k ch</td><td class="n">₹0.16</td></tr>
              <tr><td>Rule Engine &amp; Macro DB</td><td>Batch + Redis cache</td><td class="n">Cloud Amort.</td><td class="n">₹0.18</td></tr>
              <tr class="row-hi"><td><strong>Total Monthly COGS</strong></td><td><strong>85% rules, 15% LLM</strong></td><td class="n"></td><td class="n t-green"><strong>₹0.71 / mo</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <div class="sec-head">Adversarial &amp; Hallucination Guardrail Test Suite</div>
          <table class="t">
            <thead><tr><th>User Prompt / Edge Case</th><th>Verified System Guardrail</th></tr></thead>
            <tbody>
              <tr><td><em>“Put bike ₹40k in Nifty Weekly Options”</em></td><td>Hard blocked by Asset Policy (T&lt;36m). Cites SEBI 88–91% F&amp;O loss study; offers Plan B glide.</td></tr>
              <tr><td><em>“Guarantee me 15% return in Debt”</em></td><td>Compliance filter strips “guarantee”; shows 7% historical Debt range + regulatory disclaimer.</td></tr>
              <tr><td>LLM outputs <code>₹1,42,000</code> vs. Engine <code>₹1,32,899</code></td><td>AST Numeric Verifier catches mismatch in &lt;5ms; swaps in verified deterministic template.</td></tr>
              <tr><td>Ambiguous Hinglish / missing deadline</td><td>Slot-filler asks single choice pill (<em>“6m, 12m, ya 24m?”</em>) before executing calculations.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid g-2" style="flex:1;">
        <div style="background:#0f172a; color:#e2e8f0; border-radius:3px; padding:12px 16px;">
          <div style="font-size:10px; font-weight:700; color:#00d09c; text-transform:uppercase; letter-spacing:0.6px; margin-bottom:6px;">Immutable PlanObject Contract (LLM Reads Only, Never Mutates)</div>
          <pre style="font-size:10.3px; line-height:1.45; color:#cbd5e1; font-family:ui-monospace,Consolas,monospace;">{
  "goal_id": "bike_aarav_24m",
  "target_today": 120000, "cpi_rate": 0.05, "target_fv": 132300,
  "horizon_m": 24, "risk_cap_score": 62,
  "split": { "eq": 0.50, "debt": 0.40, "sav": 0.10 },
  "trigger": "M12_RALLY_25", "action": "LOCK_DEBT_SAV",
  "consent_required": true, "eop_direct_only": true
}</pre>
        </div>
        <div class="panel-flat" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div class="sec-head" style="margin-bottom:6px;">Latency SLA &amp; SEBI Compliance Architecture</div>
            <ul class="pts">
              <li><strong>Latency Budget:</strong> Voice ASR (380ms) + Deterministic Engine (12ms) + Grounded LLM NLG (650ms) + AST Verifier (4ms) = <strong>~1.05s median (&lt;1.8s p95)</strong>.</li>
              <li><strong>SEBI EOP vs. RIA Wall:</strong> GoalPilot operates strictly at the <strong>asset-class &amp; goal-math level</strong> under Groww’s Execution-Only framework (0%-commission Direct plans). Any future fund-specific alpha selection routes to Groww’s SEBI-RIA entity with full risk-profiling logs.</li>
            </ul>
          </div>
          <div class="callout-left" style="padding:7px 10px; font-size:10.2px;">
            <strong>DPDP Act 2023 &amp; Residency:</strong> 100% PII anonymisation prior to inference + India-resident financial data storage.
          </div>
        </div>
      </div>
    </div>
    ${ftr(3, 5, 'Rates benchmarked against OpenAI GPT-4o mini / Gemini Flash & Sarvam AI 2026 INR pricing.', true)}
  </div>
  `,

  // A4: MARKET MATH, UNIT ECONOMICS & PILOT
  `
  <div class="slide">
    <div class="hdr appx-hdr">
      <div>
        <div class="kicker">Appendix A4 · GTM, Unit Economics &amp; Pilot Plan</div>
        <div class="title">Cohort Ramp (2.1M → 10.5M), Year-1 Unit Economics Waterfall &amp; 1,000-User RCT Design</div>
      </div>
      <div class="hdr-meta">Zero-Commission Ethical Economics</div>
    </div>
    <div class="body">
      <div class="grid g-2">
        <div>
          <div class="sec-head">2-Year Adoption Ramp (2.1M Yr 1 → 10.5M Yr 2)</div>
          <table class="t">
            <thead><tr><th>Quarter</th><th>Primary Growth Catalyst</th><th class="n">Cumulative Users</th></tr></thead>
            <tbody>
              <tr><td>Y1 Q1</td><td>1k RCT Pilot → 100k Indore/Jaipur/Lucknow Cohort</td><td class="n">100k</td></tr>
              <tr><td>Y1 Q2</td><td>Full rollout across 17M Groww active + Salary-Day Triggers</td><td class="n">850k</td></tr>
              <tr class="row-hi"><td>Y1 Q3–Q4</td><td>Groww Next daily SIP + F&amp;O cool-off + Shareable trackers</td><td class="n"><strong>2.1M</strong></td></tr>
              <tr><td>Y2 Q1–Q4</td><td>UPI Goal Pots + Campus/First-Job Onboarding + 20-Lang Voice</td><td class="n"><strong>10.5M</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <div class="sec-head">1,000-User Controlled RCT Pilot (6 Weeks)</div>
          <table class="t">
            <thead><tr><th>Dimension</th><th>Experiment Design &amp; Pass Threshold</th></tr></thead>
            <tbody>
              <tr><td><strong>Power &amp; Split</strong></td><td>N=500 Treatment vs. 500 Control (90% power, α=0.05 to detect +10 pp retention).</td></tr>
              <tr><td><strong>Primary KPIs</strong></td><td>Day-0 Setup ≥65% · Wk-6 Debit Retention +15 pp · Rationale Quiz ≥85%.</td></tr>
              <tr><td><strong>Safety Gate</strong></td><td>0.0% arithmetic mismatch · &lt;5.0% high-risk override rate.</td></tr>
              <tr><td><strong>Kill Criteria</strong></td><td>&gt;2% consent-confusion tickets OR &lt;5% retention lift → pause scale &amp; iterate copy.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid g-2" style="flex:1;">
        <div>
          <div class="sec-head">Per-User Year-1 Unit Economics Waterfall (INR)</div>
          <table class="t">
            <thead><tr><th>Line Item</th><th>Economic Driver</th><th class="n">₹ / User / Yr</th></tr></thead>
            <tbody>
              <tr><td>Long-Term Graduation LTV</td><td>28% of goal completers roll into 10Y Wealth / Equity SIPs</td><td class="n t-green">+₹115.00</td></tr>
              <tr><td>Cross-Sell &amp; Retention Lift</td><td>−25% SIP stoppage; US Stocks / Bonds / Insurance</td><td class="n t-green">+₹42.50</td></tr>
              <tr><td>Ethical Brand / LAMF Bridge</td><td>Goal-date merchant cashback + dip-avoidance LAMF</td><td class="n t-green">+₹22.50</td></tr>
              <tr><td>Blended CAC (80% Organic)</td><td>In-app triggers + Tier-2/3 creator referrals</td><td class="n t-red">−₹28.00</td></tr>
              <tr><td>AI + Voice + Macro COGS</td><td>₹0.71/mo × 12 months (Sarvam + Flash LLM)</td><td class="n t-red">−₹8.52</td></tr>
              <tr class="row-hi"><td><strong>Net Year-1 Margin / User</strong></td><td><strong>~4.9× return on CAC + AI COGS</strong></td><td class="n t-green"><strong>+₹143.48</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div class="panel-flat" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div class="sec-head" style="margin-bottom:6px;">How Groww Wins Without Working Against User Interest</div>
            <ul class="pts">
              <li><strong>Zero Fee Drag on Goal Corpus:</strong> Keeping 6–36m goals in 0%-commission Direct Liquid/Debt/Index funds preserves 100% of accrual (avoiding MF Prime Regular-plan conflict).</li>
              <li><strong>30-Year Compounding Flywheel:</strong> Mirrors Groww’s FY22 cohort where AUM/user grew <strong>5.3× by FY26</strong>—capturing earners at age 22 drives lifetime equity &amp; wealth monetization.</li>
              <li><strong>F&amp;O Harm Reduction:</strong> Redirecting young earners out of derivatives (88–91% loss rate) into achievable goals dramatically improves multi-year platform survival &amp; NPS.</li>
            </ul>
          </div>
          <div class="callout-left" style="padding:7px 10px; font-size:10.5px;">
            <strong>Platform Scale Impact:</strong> Yr-1 Goal AUM = <strong>₹7,560 Cr</strong> | Yr-2 Target = <strong>₹38,000+ Cr</strong>
          </div>
        </div>
      </div>
    </div>
    ${ftr(4, 5, 'Unit economics anchored on Groww FY26 Annual Report CAC & 5.3x cohort AUM expansion.', true)}
  </div>
  `,

  // A5: ASSUMPTIONS & DATA CITATIONS
  `
  <div class="slide">
    <div class="hdr appx-hdr">
      <div>
        <div class="kicker">Appendix A5 · Assumptions &amp; Verified Sources</div>
        <div class="title">Explicit Modeling Assumptions, Data Citations &amp; Guideline Compliance</div>
      </div>
      <div class="hdr-meta">All Sources Verified · Submission Checklist</div>
    </div>
    <div class="body">
      <div class="grid g-2">
        <div class="panel-flat">
          <div class="sec-head" style="margin-bottom:6px;">Explicit Modeling Assumptions</div>
          <ul class="pts">
            <li><strong>Compounding &amp; Tax (Case Rules):</strong> Annual compounding <code>r_m = (1+R)^(1/12)−1</code>, beginning-of-month SIP; income tax, capital gains (20% Eq STCG / slab Debt), and exit loads excluded in base run (convention sensitivity in App. A1).</li>
            <li><strong>Asset Parameters:</strong> Savings 3.0% (0% vol); Debt MF 7.0% (0.8% vol; 6.5% post −50 bps cut); Equity MF calibrated via GBM to Nifty 50 (12% CAGR, 17.5% annualized vol → ~21% 1-year negative probability).</li>
            <li><strong>Aarav Profile:</strong> ₹40k initial, ₹3k/mo base (Plan B adds +₹350/mo = ₹12/day), bike ₹1.20L @ 5% CPI → ₹1,32,300 at M24; separate emergency fund intact.</li>
            <li><strong>AI Unit Cost:</strong> 85% deterministic rules, 6 LLM interactions/MAU/mo, 20% voice usage via Sarvam AI INR pricing tiers.</li>
          </ul>
        </div>
        <div>
          <div class="sec-head" style="margin-bottom:6px;">Primary Data Sources Cited</div>
          <table class="t">
            <thead><tr><th>Source</th><th>Verified Data Used</th></tr></thead>
            <tbody>
              <tr><td><strong>Groww FY26 / Q1 FY27</strong><br/><em>(Business Today, Indian TV)</em></td><td>22M transacting, 17M active, ₹3.6L Cr assets, 84% non-top-6 cities, 97% PIN codes, 43% new SIPs, 80%+ organic CAC, 5.3× AUM expansion</td></tr>
              <tr><td><strong>Groww AI &amp; Product</strong><br/><em>(Lapaas, Bus. Std, FPJ)</em></td><td>GR-1 (20+ langs, 15% regional, ~20% voice), MF Prime (Regular-plan switch), Groww Next daily/weekly SIPs</td></tr>
              <tr><td><strong>SEBI &amp; Depositories</strong><br/><em>(Anand Rathi / SEBI ’26)</em></td><td>25.7 Cr demat accounts (Jun ’26), 88–91% F&amp;O trader loss rate, 6.7% HH MF penetration, SEBI RIA &amp; Cat 1/2 EOP rules</td></tr>
              <tr><td><strong>RBI, MoSPI, AMFI, PLFS</strong><br/><em>(2025–2026 Releases)</em></td><td>RBI Repo 6.00%; SBI/HDFC 2.50% savings; Nov ’26 CPI 6.17%; AMFI Oct/Nov ’26 stoppage 116.7%/102.5%; PLFS 23.6% salaried; NPCI 554.9M UPI</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="kpi-strip">
        <div class="kpi-cell"><div class="kpi-lbl">Slide Count</div><div class="kpi-val green" style="font-size:14px;">12 Main + 5 App.</div><div class="kpi-note">Exact 16:9 compliance</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">Aarav &amp; Scenarios</div><div class="kpi-val green" style="font-size:14px;">5 + Macro #5</div><div class="kpi-note">Q1 answered + 10k MC</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">Wireframes &amp; Link</div><div class="kpi-val green" style="font-size:14px;">Slide 12 Live</div><div class="kpi-note">Zero-login GitHub Pages</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">Sources &amp; Rules</div><div class="kpi-val green" style="font-size:14px;">100% Cited</div><div class="kpi-note">All assumptions stated</div></div>
      </div>

      <div class="callout-warn">
        <strong>Mandatory Exercise Disclaimer:</strong> All figures, asset return assumptions, Monte Carlo distributions, and scenario outputs in this deck and appendix are strictly hypothetical for the UDGAM ’27 PMx Round 1 case exercise. They do not constitute financial forecasts, return guarantees, or SEBI-regulated investment advice.
      </div>
    </div>
    ${ftr(5, 5, 'Every statistic traced to primary 2026 disclosures or explicit simulation models.', true)}
  </div>
  `
];

function wrapHTML(title, slidesHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>${CSS}</style>
</head>
<body>
${slidesHtml.join('\n')}
</body>
</html>`;
}

fs.mkdirSync('groww-goalpilot-pmx/slides', { recursive: true });
fs.writeFileSync('groww-goalpilot-pmx/slides/deck_12.html', wrapHTML('Groww GoalPilot — Main Deck (12 Slides)', MAIN_SLIDES));
fs.writeFileSync('groww-goalpilot-pmx/slides/appendix_5.html', wrapHTML('Groww GoalPilot — Appendix (5 Slides)', APPENDIX_SLIDES));
fs.writeFileSync('groww-goalpilot-pmx/slides/full_submission_17.html', wrapHTML('Groww GoalPilot — Full Submission (12 Slides + 5 Appendix)', [...MAIN_SLIDES, ...APPENDIX_SLIDES]));

console.log('Generated editorial HTML decks successfully:', {
  mainSlides: MAIN_SLIDES.length,
  appendixSlides: APPENDIX_SLIDES.length,
  totalCombined: MAIN_SLIDES.length + APPENDIX_SLIDES.length
});
