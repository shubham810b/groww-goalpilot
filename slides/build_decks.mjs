import fs from 'fs';

const sim = JSON.parse(fs.readFileSync('groww-goalpilot-pmx/analysis/simulation_results.json', 'utf8'));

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
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
    background: #ffffff;
    color: #0f172a;
    font-size: 12.2px;
    line-height: 1.38;
  }
  .slide {
    width: 1280px;
    height: 720px;
    padding: 24px 36px 34px 36px;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    background: #f8fafc;
    display: flex;
    flex-direction: column;
  }
  .slide.dark-cover {
    background: linear-gradient(135deg, #091224 0%, #101e36 58%, #043b2f 100%);
    color: #ffffff;
    padding: 36px 46px 40px 46px;
  }
  .slide.appx {
    background: #f1f5f9;
  }
  /* Header bar on content slides */
  .s-hdr {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    border-bottom: 2px solid #e2e8f0;
    padding-bottom: 8px;
    margin-bottom: 12px;
    flex-shrink: 0;
  }
  .s-kicker {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: #008f6b;
    margin-bottom: 2px;
  }
  .s-title {
    font-size: 21px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.3px;
  }
  .s-tag {
    background: #e6fbf5;
    color: #065f46;
    border: 1px solid #99f6e4;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 10.5px;
    font-weight: 700;
    white-space: nowrap;
  }
  .s-tag.navy { background: #0f172a; color: #00d09c; border-color: #0f172a; }
  .s-tag.amber { background: #fef3c7; color: #92400e; border-color: #fcd34d; }

  /* Layout helpers */
  .content { flex: 1; display: flex; flex-direction: column; gap: 10px; min-height: 0; }
  .row { display: grid; gap: 12px; }
  .cols-2 { grid-template-columns: 1fr 1fr; }
  .cols-2-wide { grid-template-columns: 1.18fr 0.82fr; }
  .cols-2-right { grid-template-columns: 0.85fr 1.15fr; }
  .cols-3 { grid-template-columns: repeat(3, 1fr); }
  .cols-4 { grid-template-columns: repeat(4, 1fr); }
  .cols-5 { grid-template-columns: repeat(5, 1fr); }

  /* Cards */
  .card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 11px 13px;
    box-shadow: 0 1px 2px rgba(15,23,42,0.03);
  }
  .card-mint { background: #ecfdf5; border-color: #a7f3d0; }
  .card-navy { background: #0f172a; color: #ffffff; border-color: #1e293b; }
  .card-amber { background: #fffbeb; border-color: #fde68a; }
  .card-red { background: #fef2f2; border-color: #fecaca; }
  .card-blue { background: #eff6ff; border-color: #bfdbfe; }

  .c-title {
    font-size: 12.5px;
    font-weight: 800;
    color: #0f172a;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .card-navy .c-title { color: #ffffff; }
  .lbl {
    font-size: 9.8px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #64748b;
  }
  .stat { font-size: 20px; font-weight: 800; color: #0f172a; line-height: 1.15; }
  .stat.mint { color: #008f6b; }
  .stat.red { color: #dc2626; }
  .stat.blue { color: #2563eb; }
  .stat.amber { color: #d97706; }

  ul.clean { list-style: none; display: flex; flex-direction: column; gap: 4.5px; }
  ul.clean li { position: relative; padding-left: 13px; font-size: 11.4px; color: #334155; }
  ul.clean li::before {
    content: "▸"; position: absolute; left: 0; color: #00a87e; font-weight: 800;
  }
  .card-navy ul.clean li { color: #cbd5e1; }

  /* Tables */
  table.tbl { width: 100%; border-collapse: collapse; font-size: 11px; }
  table.tbl th, table.tbl td {
    padding: 5.5px 7px; text-align: left; border-bottom: 1px solid #e2e8f0; vertical-align: middle;
  }
  table.tbl th {
    background: #f1f5f9; font-size: 9.8px; font-weight: 800; text-transform: uppercase; color: #475569;
  }
  table.tbl td.num, table.tbl th.num { text-align: right; font-variant-numeric: tabular-nums; }
  table.tbl tr.hi { background: #ecfdf5; font-weight: 700; }
  table.tbl tr.bad { background: #fef2f2; }

  .pill {
    display: inline-block; padding: 2px 7px; border-radius: 999px; font-size: 9.5px; font-weight: 700;
  }
  .p-green { background: #dcfce7; color: #166534; }
  .p-red { background: #fee2e2; color: #991b1b; }
  .p-amber { background: #fef3c7; color: #92400e; }
  .p-blue { background: #dbeafe; color: #1e40af; }
  .p-slate { background: #e2e8f0; color: #334155; }

  /* Footer */
  .s-ftr {
    position: absolute;
    left: 36px; right: 36px; bottom: 10px;
    display: flex; justify-content: space-between; align-items: center;
    font-size: 9.5px; color: #64748b;
    border-top: 1px solid #e2e8f0;
    padding-top: 5px;
  }
  .dark-cover .s-ftr {
    left: 46px; right: 46px; bottom: 14px;
    color: #94a3b8; border-top-color: rgba(255,255,255,0.14);
  }
  .bar-inline { height: 8px; border-radius: 999px; background: #e2e8f0; overflow: hidden; display: flex; }

  /* Mobile Wireframe Mockup Cards on Slide 12 */
  .wf-phone {
    background: #0f172a; border-radius: 16px; padding: 7px; display: flex; flex-direction: column; height: 100%;
  }
  .wf-scr {
    background: #f8fafc; border-radius: 11px; padding: 8px 9px; flex: 1; display: flex; flex-direction: column; gap: 5px;
    font-size: 10px; color: #0f172a; overflow: hidden;
  }
  .wf-hdr {
    display: flex; justify-content: space-between; align-items: center;
    font-weight: 800; font-size: 10px; padding-bottom: 4px; border-bottom: 1px solid #e2e8f0;
  }
  .wf-box {
    background: #ffffff; border: 1px solid #e2e8f0; border-radius: 7px; padding: 6px 7px;
  }
  .wf-btn {
    background: #00d09c; color: #052e23; text-align: center; font-weight: 800;
    padding: 5px; border-radius: 6px; font-size: 9.8px;
  }
  .wf-btn-sec {
    background: #ffffff; border: 1px solid #cbd5e1; color: #334155; text-align: center; font-weight: 700;
    padding: 4px; border-radius: 6px; font-size: 9.3px;
  }
`;

function ftr(num, total, src, isApp = false) {
  const label = isApp ? `Appendix A${num} / 0${total}` : `${String(num).padStart(2,'0')} / ${total}`;
  return `
    <div class="s-ftr">
      <span>UDGAM '27 · PMx Round 1 · <strong>Groww GoalPilot</strong></span>
      <span style="max-width:740px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${src}</span>
      <span><strong>${label}</strong></span>
    </div>`;
}

// Generate SVG chart for Slide 6: Aarav 24M Glide Path + Corpus Trajectory
function svgGlideAndTrajectory() {
  const rows = sim.planBScenarios.base;
  const bars = [1,3,6,9,12,15,18,21,24].map(m => {
    const r = rows[m - 1];
    const x = 36 + ((m - 1) / 23) * 365;
    const w = 22;
    const hTot = 104;
    const hSav = (r.wSav / 100) * hTot;
    const hDebt = (r.wDebt / 100) * hTot;
    const hEq = (r.wEq / 100) * hTot;
    const ySav = 148 - hSav;
    const yDebt = ySav - hDebt;
    const yEq = yDebt - hEq;
    return `
      <rect x="${x}" y="${ySav}" width="${w}" height="${hSav}" fill="#f59e0b"/>
      <rect x="${x}" y="${yDebt}" width="${w}" height="${hDebt}" fill="#00d09c"/>
      <rect x="${x}" y="${yEq}" width="${w}" height="${hEq}" fill="#2563eb"/>
      <text x="${x+11}" y="161" text-anchor="middle" font-size="8.5" fill="#475569" font-weight="700">M${m}</text>
      <text x="${x+11}" y="${(yEq - 4).toFixed(1)}" text-anchor="middle" font-size="7.8" fill="#1e40af" font-weight="800">${Math.round(r.wEq)}%</text>
    `;
  }).join('');

  return `
  <svg viewBox="0 0 430 172" style="width:100%; height:158px;">
    <rect x="0" y="0" width="430" height="172" rx="8" fill="#f8fafc"/>
    <text x="36" y="15" font-size="9.2" font-weight="800" fill="#0f172a">Dynamic Asset Glide (Eq % labeled above bars)</text>
    <rect x="292" y="7" width="8" height="8" rx="1.5" fill="#2563eb"/><text x="303" y="14" font-size="8.5" font-weight="700">Eq</text>
    <rect x="326" y="7" width="8" height="8" rx="1.5" fill="#00d09c"/><text x="337" y="14" font-size="8.5" font-weight="700">Debt</text>
    <rect x="368" y="7" width="8" height="8" rx="1.5" fill="#f59e0b"/><text x="379" y="14" font-size="8.5" font-weight="700">Sav</text>
    <line x1="30" y1="44" x2="30" y2="148" stroke="#cbd5e1"/>
    <text x="26" y="47" text-anchor="end" font-size="8" fill="#64748b">100%</text>
    <text x="26" y="98" text-anchor="end" font-size="8" fill="#64748b">50%</text>
    <text x="26" y="148" text-anchor="end" font-size="8" fill="#64748b">0%</text>
    ${bars}
  </svg>`;
}

// Slide 2 SVG Chart: Why Young Earners Lose Today (Real Return & Risk Gap)
function svgProblemChart() {
  const items = [
    { label: 'Bank Savings (SBI/HDFC)', val: 2.5, color: '#f59e0b', sub: '2.5% vs 6.17% CPI (-3.7% real)' },
    { label: 'Goal Bike Inflation', val: 5.0, color: '#dc2626', sub: '5–10% price drift/yr' },
    { label: 'Debt MF (Liquid/Short)', val: 7.0, color: '#00a87e', sub: '7.0% steady (0% 1Y loss)' },
    { label: 'Nifty 50 (1Y Holding)', val: 12.0, color: '#2563eb', sub: '12% E[R] (22% 1Y loss prob)' }
  ];
  const x0 = 148;
  const cpiX = x0 + (6.17 / 13.5) * 145;
  return `
  <svg viewBox="0 0 460 165" style="width:100%; height:152px;">
    <rect x="0" y="0" width="460" height="165" rx="8" fill="#f8fafc"/>
    <text x="12" y="17" font-size="9.5" font-weight="800" fill="#0f172a">Indian Short-Horizon Asset Reality (Nominal Yield vs CPI 6.17%)</text>
    <line x1="${cpiX.toFixed(1)}" y1="26" x2="${cpiX.toFixed(1)}" y2="145" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,3"/>
    ${items.map((it, i) => {
      const y = 34 + i * 28;
      const barW = (it.val / 13.5) * 145;
      const txtX = Math.max(x0 + barW + 6, it.val < 6.17 ? cpiX + 6 : x0 + barW + 6);
      return `
        <text x="12" y="${y+10}" font-size="9" font-weight="700" fill="#334155">${it.label}</text>
        <rect x="${x0}" y="${y}" width="${barW.toFixed(1)}" height="13" rx="3" fill="${it.color}"/>
        <text x="${txtX.toFixed(1)}" y="${y+10}" font-size="8.6" font-weight="700" fill="#0f172a">${it.sub}</text>
      `;
    }).join('')}
    <text x="${cpiX.toFixed(1)}" y="157" text-anchor="middle" font-size="8.2" font-weight="800" fill="#dc2626">▲ Nov '26 CPI Threshold = 6.17%</text>
  </svg>`;
}

// Slide 6 Monte Carlo Comparison SVG
function svgMonteCarloChart() {
  const data = [
    { name: 'Savings 3%', p05: 116698, med: 116698, hit: '0%', loss: '0%' },
    { name: 'Debt 7%', p05: 121441, med: 123108, hit: '0%', loss: '0%' },
    { name: '100% Equity', p05: 95326, med: 128682, hit: '44%', loss: '22.1%' },
    { name: 'GoalPilot +₹350', p05: 124292, med: 132256, hit: '82%*', loss: '0.8%' },
    { name: 'Zero-Eq +₹383', p05: 130700, med: 132271, hit: '100%*', loss: '0%' }
  ];
  const xMap = v => 95 + ((v - 88000) / 52000) * 215;
  return `
  <svg viewBox="0 0 450 165" style="width:100%; height:152px;">
    <rect x="0" y="0" width="450" height="165" rx="8" fill="#f8fafc"/>
    <text x="12" y="16" font-size="9.2" font-weight="800" fill="#0f172a">10,000-Path Monte Carlo: P05 Crash Floor (red dot) vs Median (Target ₹1.323L)</text>
    <line x1="${xMap(112000).toFixed(1)}" y1="24" x2="${xMap(112000).toFixed(1)}" y2="148" stroke="#94a3b8" stroke-dasharray="2,2"/>
    <text x="${xMap(112000).toFixed(1)}" y="159" text-anchor="middle" font-size="7.8" fill="#64748b">₹1.12L Prin.</text>
    <line x1="${xMap(132300).toFixed(1)}" y1="24" x2="${xMap(132300).toFixed(1)}" y2="148" stroke="#008f6b" stroke-width="1.5" stroke-dasharray="3,2"/>
    <text x="${xMap(132300).toFixed(1)}" y="159" text-anchor="middle" font-size="7.8" font-weight="800" fill="#008f6b">₹1.323L Goal</text>
    ${data.map((d, i) => {
      const y = 34 + i * 23;
      const x1 = xMap(d.p05), x2 = xMap(d.med);
      const col = d.name.includes('100% Eq') ? '#dc2626' : d.name.includes('GoalPilot') ? '#00a87e' : d.name.includes('Zero-Eq') ? '#2563eb' : '#64748b';
      return `
        <text x="8" y="${y+8}" font-size="8.5" font-weight="700" fill="#1e293b">${d.name}</text>
        <line x1="${x1.toFixed(1)}" y1="${y+5}" x2="${Math.max(x1+2, x2).toFixed(1)}" y2="${y+5}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="${x1.toFixed(1)}" cy="${y+5}" r="3.2" fill="#dc2626"/>
        <circle cx="${x2.toFixed(1)}" cy="${y+5}" r="3.5" fill="${col}"/>
        <text x="325" y="${y+8}" font-size="8.2" font-weight="700" fill="#334155">Loss: ${d.loss} | Hit: ${d.hit}</text>
      `;
    }).join('')}
  </svg>`;
}

// Slide 4 TAM/SAM/SOM SVG Funnel
function svgMarketFunnel() {
  const levels = [
    { lbl: 'India Youth Cohort (Age 21–28): 215.0M', sub: '14.5% of 1.48B population (UN/Census 2026)', w: 432, c: '#cbd5e1', tc: '#0f172a' },
    { lbl: 'TAM (Digital Goal-Oriented Youth): 38.0M', sub: '52M salaried/gig × 73% UPI active (PLFS + NPCI)', w: 392, c: '#93c5fd', tc: '#0f172a' },
    { lbl: 'SAM (KYC & MF-Ready Tier 1–3): 16.5M', sub: '≥₹15k/mo income, smartphone + UPI Autopay', w: 352, c: '#3b82f6', tc: '#ffffff' },
    { lbl: 'SOM Yr 2 (10M+ Scale Mandate): 10.5M', sub: '63% of SAM via Groww SIP + UPI Goal Pots', w: 312, c: '#00a87e', tc: '#ffffff' },
    { lbl: 'SOM Yr 1 (Launch Base): 2.1M', sub: '12% of Groww 17M active + organic viral', w: 272, c: '#0f172a', tc: '#00d09c' }
  ];
  return `
  <svg viewBox="0 0 460 245" style="width:100%; height:230px;">
    ${levels.map((l, i) => {
      const y = 8 + i * 47;
      const x = (460 - l.w) / 2;
      return `
        <rect x="${x}" y="${y}" width="${l.w}" height="40" rx="8" fill="${l.c}"/>
        <text x="230" y="${y+16}" text-anchor="middle" font-size="10.2" font-weight="800" fill="${l.tc}">${l.lbl}</text>
        <text x="230" y="${y+31}" text-anchor="middle" font-size="8.6" fill="${l.tc}" opacity="0.92">${l.sub}</text>
      `;
    }).join('')}
  </svg>`;
}

// Slide 7 Scenario Outcome Chart SVG
function svgScenarioBars() {
  const items = [
    { name: 'Base Glide +₹350', val: 132899, tgt: 132300 },
    { name: 'M12 Rally (+25%)', val: 136275, tgt: 132300 },
    { name: 'M18 Dip (-15%)', val: 133397, tgt: 132300 },
    { name: 'Yr1 Infl (10%)', val: 139729, tgt: 138600 },
    { name: 'M6 RBI (-50 bps)', val: 132321, tgt: 132300 },
    { name: 'M12 Job Loss (2m)', val: 132531, tgt: 132300 },
    { name: 'Macro: INR (-4.5%)', val: 138765, tgt: 135450 }
  ];
  return `
  <svg viewBox="0 0 470 185" style="width:100%; height:172px;">
    <rect x="0" y="0" width="470" height="185" rx="8" fill="#f8fafc"/>
    <text x="12" y="16" font-size="9.5" font-weight="800" fill="#0f172a">Plan B (₹3,350/mo) M24 Final Corpus vs Shock-Adjusted Target</text>
    ${items.map((it, i) => {
      const y = 26 + i * 22;
      const wVal = (it.val / 155000) * 235;
      const wTgt = (it.tgt / 155000) * 235;
      return `
        <text x="10" y="${y+11}" font-size="8.7" font-weight="700" fill="#334155">${it.name}</text>
        <rect x="122" y="${y+2}" width="${wVal.toFixed(1)}" height="12" rx="3" fill="#00a87e"/>
        <line x1="${(122+wTgt).toFixed(1)}" y1="${y}" x2="${(122+wTgt).toFixed(1)}" y2="${y+16}" stroke="#0f172a" stroke-width="2"/>
        <text x="${(128+wVal).toFixed(1)}" y="${y+11}" font-size="8.5" font-weight="800" fill="#065f46">₹${(it.val/1000).toFixed(1)}k (+₹${((it.val-it.tgt)/1000).toFixed(1)}k)</text>
      `;
    }).join('')}
  </svg>`;
}

const MAIN_SLIDES = [
  // SLIDE 1: COVER
  `
  <div class="slide dark-cover">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="width:42px; height:42px; border-radius:10px; background:linear-gradient(135deg,#00d09c,#3b82f6); display:grid; place-items:center; font-weight:900; font-size:20px; color:#091224;">G</div>
        <div>
          <div style="font-size:12px; font-weight:800; letter-spacing:1.2px; color:#00d09c; text-transform:uppercase;">UDGAM '27 · PMx Round 1 · Groww Case</div>
          <div style="font-size:13px; color:#cbd5e1;">Goal-First Investing with AI: From First Salary to First Big Goal</div>
        </div>
      </div>
      <div style="background:rgba(0,208,156,0.14); border:1px solid rgba(0,208,156,0.45); color:#6ee7b7; padding:6px 14px; border-radius:999px; font-size:11px; font-weight:700;">
        SEBI-Compliant · 0% Commission Direct EOP
      </div>
    </div>

    <div style="margin:auto 0;">
      <h1 style="font-size:48px; font-weight:900; letter-spacing:-1px; line-height:1.08; margin-bottom:14px;">
        Groww <span style="color:#00d09c;">GoalPilot</span>
      </h1>
      <p style="font-size:20px; color:#e2e8f0; max-width:920px; font-weight:500; line-height:1.38; margin-bottom:26px;">
        An AI-first, deterministic-math Goal Co-Pilot helping India’s 21–28 first-time earners plan, fund, and protect <strong style="color:#ffffff;">6–36 month life goals</strong> through market crashes, rallies, inflation spikes, and income shocks.
      </p>

      <div class="row cols-5" style="gap:14px; margin-bottom:24px;">
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.14); border-radius:12px; padding:14px;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700; text-transform:uppercase;">Addressable Market</div>
          <div style="font-size:24px; font-weight:900; color:#00d09c; margin:4px 0;">38.0M</div>
          <div style="font-size:11px; color:#cbd5e1;">TAM (16.5M SAM Tier 1–3)</div>
        </div>
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.14); border-radius:12px; padding:14px;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700; text-transform:uppercase;">Adoption Target</div>
          <div style="font-size:24px; font-weight:900; color:#60a5fa; margin:4px 0;">2.1M → 10.5M</div>
          <div style="font-size:11px; color:#cbd5e1;">Yr 1 → Yr 2 Scale Plan</div>
        </div>
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.14); border-radius:12px; padding:14px;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700; text-transform:uppercase;">Principal Loss Risk</div>
          <div style="font-size:24px; font-weight:900; color:#00d09c; margin:4px 0;">0.8% vs 22.1%</div>
          <div style="font-size:11px; color:#cbd5e1;">28× safer than 100% Eq</div>
        </div>
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.14); border-radius:12px; padding:14px;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700; text-transform:uppercase;">AI + Voice COGS</div>
          <div style="font-size:24px; font-weight:900; color:#fbbf24; margin:4px 0;">₹0.71 / mo</div>
          <div style="font-size:11px; color:#cbd5e1;">₹8.52/user/yr · &gt;15× LTV</div>
        </div>
        <div style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.14); border-radius:12px; padding:14px;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700; text-transform:uppercase;">North Star Goal</div>
          <div style="font-size:24px; font-weight:900; color:#ffffff; margin:4px 0;">82% → 99%</div>
          <div style="font-size:11px; color:#cbd5e1;">On-Time Goal Hit (MC)</div>
        </div>
      </div>

      <div style="background:rgba(0,208,156,0.1); border-left:4px solid #00d09c; border-radius:8px; padding:12px 16px; max-width:960px;">
        <strong style="color:#00d09c; font-size:12px; text-transform:uppercase;">Core Thesis:</strong>
        <span style="font-size:13px; color:#f1f5f9;"> Today’s apps sell <em>products</em> (stocks, MFs, F&amp;O); young earners think in <em>dated outcomes</em>. GoalPilot pairs a <strong>deterministic, inflation-aware glide engine</strong> with <strong>GR-1’s 20+ language voice explainer</strong> and <strong>1-tap consent</strong>—never pushing Regular-plan fees (MF Prime) or F&amp;O risk onto a 2-year bike fund.</span>
      </div>
    </div>
    ${ftr(1, 12, 'Sources: Groww FY26 Annual Report & Q1 FY27, SEBI, AMFI, RBI, MoSPI CPI, PLFS 2025–26, NPCI FY26 | Hypothetical modeling disclaimer on Slide 12.')}
  </div>
  `,

  // SLIDE 2: COHORT & USER PROBLEMS
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">01 · Cohort &amp; User Problems</div>
        <div class="s-title">Why India’s 21–28 First-Time Earners Miss 6–36 Month Goals</div>
      </div>
      <span class="s-tag">Cohort: Aspirational Bharat Salaried (21–28, ₹18k–₹45k/mo)</span>
    </div>
    <div class="content">
      <div class="row cols-2-wide">
        <div class="card">
          <div class="c-title">Target Cohort Profile: Tier-2 &amp; Tier-3 Early Earners <span class="pill p-blue">84% Groww Base</span></div>
          <ul class="clean">
            <li><strong>Demographics &amp; Income:</strong> Aged 21–28 (0–3 yrs work), ₹18,000–₹45,000/mo regular/semi-formal pay (PLFS national avg ₹24.2k men / ₹18.4k women); 64.7% of Groww women are first-time investors.</li>
            <li><strong>Concrete Near-Term Goals (6–36m):</strong> Bike (₹1.2L), side-biz camera (₹80k), laptop/upskilling (₹65k–₹95k), sibling wedding share, rental deposit—missing the date carries real financial/social cost.</li>
            <li><strong>Digital &amp; Language Behaviour:</strong> UPI-native (NPCI 554.9M users), smartphone-first, low jargon fluency; ~15% of Groww GR-1 queries are regional &amp; ~20% are voice-driven.</li>
          </ul>
        </div>
        <div class="card" style="padding:8px;">
          ${svgProblemChart()}
        </div>
      </div>

      <div class="row cols-4">
        <div class="card card-red">
          <div class="lbl">1. Inflation Erosion</div>
          <div class="stat red">-3.67% Real</div>
          <p style="font-size:11px; margin-top:4px; color:#7f1d1d;">SBI/HDFC savings pay <strong>2.50%</strong> while Nov ’26 CPI hit <strong>6.17%</strong> (food &gt;9%, transport ~5–6%). Cash loses purchasing power quietly.</p>
        </div>
        <div class="card card-amber">
          <div class="lbl">2. Horizon–Risk Mismatch</div>
          <div class="stat amber">20–25% Loss</div>
          <p style="font-size:11px; margin-top:4px; color:#78350f;">Finfluencer tips push 1–2 yr goals into equity/F&amp;O. Nifty 50 1Y rolling has <strong>~22% negative odds</strong>; <strong>88–91%</strong> F&amp;O traders lose money.</p>
        </div>
        <div class="card card-blue">
          <div class="lbl">3. Behavioral Churn</div>
          <div class="stat blue">116.7% Stop</div>
          <p style="font-size:11px; margin-top:4px; color:#1e3a8a;">AMFI SIP stoppage spiked to <strong>116.7% (Oct ’26)</strong> &amp; 102.5% (Nov ’26). Users cancel SIPs during dips or cash crunches instead of pausing.</p>
        </div>
        <div class="card">
          <div class="lbl">4. Guidance Vacuum</div>
          <div class="stat">Static UI</div>
          <p style="font-size:11px; margin-top:4px; color:#334155;">Apps ask <em>“Which fund?”</em> not <em>“Will I hit ₹1.32L in 24m?”</em>—leaving young earners dependent on WhatsApp forwards.</p>
        </div>
      </div>

      <div class="card" style="padding:8px 12px;">
        <div class="c-title" style="margin-bottom:4px;">Current Informal Workarounds &amp; Why They Fail</div>
        <table class="tbl">
          <thead><tr><th>Workaround</th><th>Why Youth Use It</th><th>Structural Failure Mode</th><th>Quantified Cost / Risk</th></tr></thead>
          <tbody>
            <tr><td><strong>Bank Savings / Auto-FD</strong></td><td>Zero effort, trusted</td><td>2.5% savings / 6.5% pre-tax FD lags category inflation</td><td><strong>-₹15,602 shortfall</strong> on Aarav’s bike</td></tr>
            <tr><td><strong>Tip-Based Equity SIP / F&amp;O</strong></td><td>“Catch-up” FOMO</td><td>No glide path; 15–55% drawdown right before purchase</td><td><strong>22.1% principal-loss risk</strong> in 24m</td></tr>
            <tr><td><strong>Chit Funds / Gold / Spreadsheets</strong></td><td>Peer habit, physical feel</td><td>Chit default/liquidity trap; gold volatility; spreadsheets static</td><td>Zero macro adjustment or inflation tracking</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    ${ftr(2, 12, 'Sources: PLFS 2025–26, SBI/HDFC Savings Rates (2.50%), MoSPI CPI Nov 2026 (6.17%), AMFI Oct–Nov 2026, SEBI F&O Study, Groww FY26 Annual Report.')}
  </div>
  `,

  // SLIDE 3: USE-CASES, MOMENTS THAT MATTER & COMPETITIVE GAPS
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">02 · Use-Cases, Context &amp; Competitive Landscape</div>
        <div class="s-title">Pain Peaks at “Moments That Matter” — Where Existing Apps Stay Silent</div>
      </div>
      <span class="s-tag">3 Core Shock Scenarios · 6 Competitor Gaps</span>
    </div>
    <div class="content">
      <div class="row cols-3">
        <div class="card card-red">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="pill p-red">Moment 1 · High Pain</span><span style="font-size:10px; font-weight:700; color:#991b1b;">Freq: ~22% of 1Y cycles</span>
          </div>
          <div class="c-title" style="margin-top:5px;">Market Crash 6 Months Before Deadline</div>
          <ul class="clean">
            <li><strong>Context:</strong> Equity dips -15% at Month 18 while goal purchase is 180 days away.</li>
            <li><strong>What Happens Today:</strong> Static apps send generic market banners; user panics after WhatsApp noise, redeems at loss (crystallizing -15% hit + exit load), and delays/cancels purchase.</li>
          </ul>
        </div>
        <div class="card card-amber">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="pill p-amber">Moment 2 · High Pain</span><span style="font-size:10px; font-weight:700; color:#92400e;">Freq: ~35% bull rallies</span>
          </div>
          <div class="c-title" style="margin-top:5px;">Early Rally Hits Target Ahead of Schedule</div>
          <ul class="clean">
            <li><strong>Context:</strong> By Month 12, +25% equity rally puts goal corpus within reach of target.</li>
            <li><strong>What Happens Today:</strong> Friends/apps reward “+25% XIRR” green numbers and urge <em>“stay invested for more upside.”</em> Subsequent correction wipes gains; goal missed at M24.</li>
          </ul>
        </div>
        <div class="card card-blue">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="pill p-blue">Moment 3 · Chronic Pain</span><span style="font-size:10px; font-weight:700; color:#1e40af;">Freq: ~40% of 2Y goals</span>
          </div>
          <div class="c-title" style="margin-top:5px;">Price Inflation or 2-Month Cash Crunch</div>
          <ul class="clean">
            <li><strong>Context:</strong> Bike price jumps 10% (₹1.386L) or user faces a 2-month job gap.</li>
            <li><strong>What Happens Today:</strong> Rigid SIPs bounce (NACH penalty); user cancels SIP permanently (AMFI 102–116% stoppage) or gambles in F&amp;O to bridge the price gap.</li>
          </ul>
        </div>
      </div>

      <div class="card" style="flex:1; display:flex; flex-direction:column; gap:8px;">
        <div class="c-title" style="margin-bottom:2px;">Competitive Landscape &amp; Why Groww’s Existing AI Tools Aren’t Enough</div>
        <table class="tbl">
          <thead>
            <tr>
              <th>Platform / Feature</th>
              <th>Primary Paradigm</th>
              <th>6–36m Glide Engine?</th>
              <th>Macro &amp; Inflation Shock Response</th>
              <th>Vernacular Voice &amp; Consent</th>
              <th>Critical Gap vs GoalPilot</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Groww GR-1</strong> (Oct ’26)</td>
              <td>Reactive AI Q&amp;A</td>
              <td><span class="pill p-red">No</span></td>
              <td>Explains news; no multi-asset stateful glide</td>
              <td><span class="pill p-green">20+ Langs/Voice</span></td>
              <td>Answers <em>“Why did X drop?”</em> — doesn’t govern goal trajectory</td>
            </tr>
            <tr>
              <td><strong>Groww MF Prime</strong> (Jul ’26)</td>
              <td>Fund Buy/Hold/Exit</td>
              <td><span class="pill p-amber">Fund-level</span></td>
              <td>Research desk rebalancing</td>
              <td><span class="pill p-amber">App-guided</span></td>
              <td><strong>Converts future SIPs to Regular plans</strong> (fee drag kills short debt)</td>
            </tr>
            <tr>
              <td><strong>ET Money (Genius)</strong></td>
              <td>Algo MF Portfolios</td>
              <td><span class="pill p-amber">Paid Tier</span></td>
              <td>Valuation-based Ultimate SIP</td>
              <td><span class="pill p-red">English / Paid</span></td>
              <td>Subscription friction &amp; English jargon deter ₹3k/mo Tier-2 youth</td>
            </tr>
            <tr>
              <td><strong>INDmoney</strong></td>
              <td>Net-Worth Tracker</td>
              <td><span class="pill p-red">Static Gap</span></td>
              <td>Shows gap %; no proactive de-risk lock-in</td>
              <td><span class="pill p-red">English-First</span></td>
              <td>Built for multi-asset HNIs/US stocks, overwhelming for first salary</td>
            </tr>
            <tr>
              <td><strong>Jar / Bank Pots</strong></td>
              <td>UPI Round-ups / RD</td>
              <td><span class="pill p-red">Single Asset</span></td>
              <td>100% Gold (volatile) or 2.5–6% Bank Pot</td>
              <td><span class="pill p-green">Simple UI</span></td>
              <td>Digital gold spread/volatility or inflation-losing savings yield</td>
            </tr>
            <tr class="hi">
              <td><strong>Groww GoalPilot</strong></td>
              <td><strong>Outcome Co-Pilot</strong></td>
              <td><span class="pill p-green">Dynamic DRGP</span></td>
              <td><strong>CPI, Repo, Dip/Rally, INR &amp; Pause Rules</strong></td>
              <td><span class="pill p-green">GR-1 Voice + 1-Tap</span></td>
              <td><strong>0% Commission Direct Plans + Truth-First Shortfall Math</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    ${ftr(3, 12, 'Sources: Groww GR-1 & MF Prime product docs (2026), ET Money Genius/Ultimate SIP, INDmoney Goal Tracker, Jar SafeGold model, AMFI SIP Stoppage Data.')}
  </div>
  `,

  // SLIDE 4: MARKET POTENTIAL (TAM, SAM, SOM)
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">03 · Market Potential (TAM · SAM · SOM)</div>
        <div class="s-title">38M TAM &amp; Clear Path from 2.1M (Yr 1) to 10.5M+ Users (Yr 2)</div>
      </div>
      <span class="s-tag navy">Scale Mandate: 10M+ Users in 1–2 Years</span>
    </div>
    <div class="content">
      <div class="row cols-2-right" style="flex:1;">
        <div class="card" style="display:flex; flex-direction:column; gap:10px;">
          <div class="c-title" style="margin-bottom:0;">Bottom-Up Market Sizing Funnel (2026 India Baseline)</div>
          ${svgMarketFunnel()}
          <div style="background:#f8fafc; border-radius:8px; padding:8px 10px; font-size:10.5px; color:#334155; margin-top:6px;">
            <strong>Sanity Check vs SEBI &amp; Groww Scale:</strong> India has <strong>25.7 Cr demat accounts</strong> (Jun ’26), <strong>55.5 Cr UPI users</strong>, and Groww alone commands <strong>2.2 Cr transacting / 1.7 Cr active users</strong> + <strong>43% of all new Indian SIPs</strong>. Capturing 2.1M in Yr 1 requires only <strong>12.4% activation</strong> of Groww’s existing active base.
          </div>
        </div>

        <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div class="c-title">Explicit Sizing Logic, Assumptions &amp; Verified Sources</div>
          <table class="tbl">
            <thead><tr><th>Tier</th><th>Formula &amp; Assumptions</th><th class="num">Users</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Base Cohort</strong></td>
                <td>India pop 1.48B × 14.5% age 21–28 (UN/Census ’26 est.)</td>
                <td class="num">215.0M</td>
              </tr>
              <tr>
                <td><strong>Employed Formal/Gig</strong></td>
                <td>~24.2% regular salaried &amp; formal gig youth (PLFS 2025–26: 23.6% regular wage + urban gig)</td>
                <td class="num">52.0M</td>
              </tr>
              <tr class="hi">
                <td><strong>TAM</strong></td>
                <td>52M × 73% digitally active UPI/smartphone youth with recurring 6–36m purchase goals</td>
                <td class="num"><strong>38.0M</strong></td>
              </tr>
              <tr>
                <td><strong>SAM</strong></td>
                <td>TAM × 43.4% with ≥₹15k/mo salary + KYC-ready / bank-UPI Autopay investable surplus</td>
                <td class="num"><strong>16.5M</strong></td>
              </tr>
              <tr class="hi">
                <td><strong>SOM (Yr 1)</strong></td>
                <td>12% of Groww 17M active users (2.04M) + 60k net-new via Groww Next daily-SIP &amp; campus</td>
                <td class="num"><strong>2.1M</strong></td>
              </tr>
              <tr>
                <td><strong>SOM (Yr 2)</strong></td>
                <td>Expanding to 35% of Groww active base (~6.5M) + 4.0M new Tier-2/3 UPI savers (63% SAM)</td>
                <td class="num"><strong>10.5M</strong></td>
              </tr>
            </tbody>
          </table>

          <div class="row cols-2" style="margin-top:8px;">
            <div class="card card-mint" style="padding:9px;">
              <div class="lbl">AUM Opportunity (Yr 1)</div>
              <div class="stat mint">₹7,560 Cr</div>
              <p style="font-size:10.5px; color:#065f46; margin-top:2px;">2.1M users × ₹3,000/mo avg × 12m = ₹7,560 Cr sticky goal inflows (+16% to Groww’s ₹46,600 Cr FY26 SIP flow).</p>
            </div>
            <div class="card card-blue" style="padding:9px;">
              <div class="lbl">AUM Opportunity (Yr 2)</div>
              <div class="stat blue">₹38,000+ Cr</div>
              <p style="font-size:10.5px; color:#1e3a8a; margin-top:2px;">10.5M users compounding 18–24m average goals with 5.3× cohort AUM expansion precedent (Groww FY22–26).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${ftr(4, 12, 'Sources: UN Population/Census 2026 (1.48B), PLFS 2025–26, NPCI FY26 (554.9M UPI), IAMAI (958M AIU), SEBI (25.7Cr Demat), Groww FY26 Annual Report.')}
  </div>
  `,

  // SLIDE 5: PROPOSED SOLUTION & WHERE AI CHANGES THE ANSWER
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">04 · Proposed Solution: Groww GoalPilot</div>
        <div class="s-title">Outcome-First Co-Pilot: Vernacular AI + Deterministic Glide Math</div>
      </div>
      <span class="s-tag">Direct EOP Plans (0% Commission) · Consent-First</span>
    </div>
    <div class="content">
      <div class="row cols-4">
        <div class="card card-mint">
          <div class="lbl">Pillar 1 · Day-0 Truth Check</div>
          <div class="c-title" style="margin-top:3px;">Voice Goal Parser</div>
          <p style="font-size:11px; color:#064e3b;">User speaks in Hinglish/20+ languages; AI extracts cost, horizon &amp; category CPI, then runs an honest 0%-equity feasibility test.</p>
        </div>
        <div class="card card-blue">
          <div class="lbl">Pillar 2 · Glide Engine</div>
          <div class="c-title" style="margin-top:3px;">Dynamic Risk Budget</div>
          <p style="font-size:11px; color:#1e3a8a;">Splits across Equity, Debt &amp; Savings and steps equity down to <strong>0%</strong> 6 months before deadline—never risking purchase-day cash.</p>
        </div>
        <div class="card card-amber">
          <div class="lbl">Pillar 3 · Shock Radar</div>
          <div class="c-title" style="margin-top:3px;">Moments That Matter</div>
          <p style="font-size:11px; color:#78350f;">Monitors Nifty P/E, RBI Repo, MoSPI CPI sub-indices &amp; USD/INR; triggers Victory Lock-In on rallies, Dip Hold on crashes, or Hold Steady.</p>
        </div>
        <div class="card">
          <div class="lbl">Pillar 4 · Behavioral Shield</div>
          <div class="c-title" style="margin-top:3px;">1-Tap Consent &amp; Pause</div>
          <p style="font-size:11px; color:#334155;">Zero silent switches. Offers <strong>GoalPause</strong> (60-day SIP freeze on job/cash shock) &amp; Daily ₹50/₹100 top-up rails via Groww Next.</p>
        </div>
      </div>

      <div class="card" style="padding:10px 13px;">
        <div class="c-title">Where AI Truly Changes the Answer vs. Simple Deterministic Rules &amp; Good Design</div>
        <table class="tbl">
          <thead><tr><th>Capability</th><th>Truly Needs AI (LLM / NLP / Context)</th><th>Better Solved by Fixed Rules &amp; Good UX</th><th>Why This Split Matters</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Goal Onboarding</strong></td>
              <td>Parses messy voice/Hinglish (<em>“bhai 2 saal mein bike leni hai”</em>) into asset class, flexibility &amp; category inflation tag.</td>
              <td>Inflation compounding <code>P×(1+i)^T</code>, Debt FV &amp; shortfall math.</td>
              <td>Zero arithmetic hallucination; high Tier-2/3 inclusivity.</td>
            </tr>
            <tr>
              <td><strong>Portfolio Allocation</strong></td>
              <td>Synthesizes qualitative macro cues (RBI tone, auto/tech import cost news) into bounded <code>±5%</code> watchlists.</td>
              <td>Core Glide Matrix, 6-month 0%-Equity Capital Lock, Monte Carlo VaR bounds.</td>
              <td>SEBI auditability &amp; deterministic risk ceiling.</td>
            </tr>
            <tr>
              <td><strong>Moments That Matter</strong></td>
              <td>Detects emotional panic/FOMO intent in queries &amp; crafts calm, culturally resonant Hinglish trade-off explanations.</td>
              <td>Ratchet trigger (<code>SafeProj ≥ 99%</code>), F&amp;O blocklist, 1-Tap Consent signature gate.</td>
              <td>Prevents panic exits &amp; FOMO mis-selling at exact decision second.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="row cols-3">
        <div class="card card-navy" style="padding:10px 12px;">
          <div class="lbl" style="color:#00d09c;">Moment 1 Solved · M18 Market Dip</div>
          <p style="font-size:11px; margin-top:4px; color:#e2e8f0;">Glide had already cut Equity to <strong>10%</strong> → crash hit only <strong>-1.5%</strong>. AI says: <em>“Mat becho!”</em> Diverts new SIPs to Debt.</p>
        </div>
        <div class="card card-navy" style="padding:10px 12px;">
          <div class="lbl" style="color:#60a5fa;">Moment 2 Solved · M12 Market Rally</div>
          <p style="font-size:11px; margin-top:4px; color:#e2e8f0;"><strong>Victory Ratchet</strong> detects safe corpus ≥ target; 1-Tap Lock shifts 100% Equity → Debt (7%), beating friend’s greed trap.</p>
        </div>
        <div class="card card-navy" style="padding:10px 12px;">
          <div class="lbl" style="color:#fbbf24;">Moment 3 Solved · Inflation / Job Gap</div>
          <p style="font-size:11px; margin-top:4px; color:#e2e8f0;">Never pushes equity to “catch up.” Translates +₹6.3k shock into <strong>₹18/day</strong> top-up or triggers penalty-free <strong>GoalPause</strong>.</p>
        </div>
      </div>
    </div>
    ${ftr(5, 12, 'Architecture aligned with SEBI EOP/RIA boundaries and Groww Next / GR-1 platform stack (2026).')}
  </div>
  `,

  // SLIDE 6: SOLUTION DESIGN - ALLOCATION ENGINE (PART 1: INPUTS, BASELINE, AARAV START)
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">05 · Allocation Engine (Core — Part 1)</div>
        <div class="s-title">Dynamic Risk-Budgeted Glide Path (DRGP) &amp; Aarav’s Starting Plan</div>
      </div>
      <span class="s-tag navy">Sample User: Aarav, 23, Indore · Bike ₹1.20L → ₹1.323L (24M)</span>
    </div>
    <div class="content">
      <div class="row cols-2">
        <div class="card">
          <div class="c-title">Engine Inputs &amp; Zero-Equity Feasibility Proof (Aarav)</div>
          <ul class="clean" style="margin-bottom:7px;">
            <li><strong>User Inputs:</strong> Target ₹1,32,300 (5% CPI), T = 24m, Saved C₀ = ₹40,000, Budget M = ₹3,000/mo (8.6% of ₹35k pay), Separate Emergency Fund = Yes → <em>Moderate Risk Capacity (62/100)</em>.</li>
            <li><strong>4 Macro Signals:</strong> (1) Nifty 50 P/E Regime, (2) RBI Repo &amp; 1Y G-Sec Yield, (3) MoSPI Category CPI, (4) <strong>USD/INR Import Pass-Through</strong>.</li>
            <li><strong>Total Principal:</strong> ₹40,000 + (24 × ₹3,000) = <strong>₹1,12,000</strong> → Needs <strong>12.55% p.a. IRR</strong>!</li>
          </ul>
          <div class="card-amber" style="padding:8px 10px; border-radius:8px; border:1px solid #fcd34d;">
            <strong style="font-size:11.5px; color:#92400e;">Q1 Verdict: Can Aarav hit ₹1,32,300 WITHOUT equity risk? NO.</strong>
            <div style="font-size:11px; color:#78350f; margin-top:3px;">
              • <strong>100% Savings (3%):</strong> ₹1,16,698 (<strong>-₹15,602 shortfall</strong>)<br/>
              • <strong>100% Debt MF (7%):</strong> ₹1,23,112 (<strong>-₹9,188 shortfall</strong>)<br/>
              • <strong>To succeed at 0% equity:</strong> Needs <strong>₹3,356/mo</strong> (100% Debt) or <strong>₹3,383/mo</strong> (90D/10S).
            </div>
          </div>
        </div>

        <div class="card" style="padding:8px 10px;">
          ${svgGlideAndTrajectory()}
          <p style="font-size:10.5px; color:#334155; margin-top:2px;">
            <strong>Initial Split (M1–M6): 50% Equity / 40% Debt / 10% Savings</strong> (E[R] ≈ 9.1%). Equity steps down deterministically (<strong>50%→35%→20%→10%→0% by M19</strong>), locking 100% safe capital in the final 6 months.
          </p>
        </div>
      </div>

      <div class="row cols-2">
        <div class="card" style="padding:8px 10px;">
          ${svgMonteCarloChart()}
        </div>
        <div class="card">
          <div class="c-title">Day-0 Honest Recommendation: 3 Transparent Choices <span class="pill p-green">10k MC Paths</span></div>
          <table class="tbl">
            <thead><tr><th>Plan Presented to Aarav</th><th class="num">M24 Med.</th><th class="num">P05 Floor</th><th class="num">Loss Risk</th></tr></thead>
            <tbody>
              <tr class="bad">
                <td><em>Finfluencer Trap:</em> 100% Eq (₹3k/mo)</td>
                <td class="num">₹1,28,682</td><td class="num" style="color:#dc2626;">₹95,326</td><td class="num">22.1%</td>
              </tr>
              <tr>
                <td><strong>Hard Cap ₹3,000/mo:</strong> Glide (discloses -₹8.4k gap / +2.5m flex)</td>
                <td class="num">₹1,23,613</td><td class="num">₹1,15,181</td><td class="num">1.0%</td>
              </tr>
              <tr class="hi">
                <td><strong>Plan B (Recommended):</strong> Glide + ₹350/mo (₹12/day)</td>
                <td class="num"><strong>₹1,32,256</strong></td><td class="num"><strong>₹1,24,292</strong></td><td class="num"><strong>0.8%</strong></td>
              </tr>
              <tr>
                <td><strong>Zero-Eq Safe:</strong> 90% Debt / 10% Sav + ₹383/mo</td>
                <td class="num">₹1,32,271</td><td class="num">₹1,30,700</td><td class="num">0.0%</td>
              </tr>
            </tbody>
          </table>
          <p style="font-size:10.3px; color:#065f46; margin-top:5px;"><strong>Key Insight:</strong> Plan B reaches ≥98% of target in <strong>81.7% of worlds</strong> (81.6% trigger early Debt lock-in!) while cutting principal-loss risk <strong>28×</strong> vs 100% Equity.</p>
        </div>
      </div>
    </div>
    ${ftr(6, 12, 'Assumptions: Annual compounding (r_m = (1+R)^(1/12)-1), annuity-due SIP, Equity 12% CAGR / 17.5% vol, Debt 7%, Savings 3%; taxes/exit loads excluded (App. A1).')}
  </div>
  `,

  // SLIDE 7: ALLOCATION ENGINE (PART 2: SCENARIOS & EXPLAINABILITY)
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">05 · Allocation Engine (Core — Part 2)</div>
        <div class="s-title">Scenario Stress-Tests on Aarav &amp; Plain-Language Explainability</div>
      </div>
      <span class="s-tag">All 5 Prompt Scenarios + Macro #5 Simulated</span>
    </div>
    <div class="content">
      <div class="card" style="padding:8px 11px;">
        <table class="tbl">
          <thead>
            <tr>
              <th>Scenario Shock</th>
              <th>Engine Trigger &amp; Rebalance vs Top-Up vs Hold Rule</th>
              <th>What Aarav Is Told (Simple Language) &amp; Consent Action</th>
              <th class="num">Plan B M24 (vs Target)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Market Dip</strong><br/><span class="pill p-red">M18: Equity -15%</span></td>
              <td>Glide already shrunk Eq to <strong>10%</strong> → dip cuts corpus by only <strong>-1.5% (-₹1,600)</strong> vs -15%! <strong>HOLD existing Eq</strong> (don’t sell low); route new SIP to Debt + ₹300/mo.</td>
              <td><em>“Crash ka asar sirf ₹1,600 pada kyunki humne pehle hi 90% safe kar liya tha. Purana equity mat becho, naya SIP Debt mein daalo.”</em> <strong>Approve +₹300/mo</strong></td>
              <td class="num"><strong>₹1,33,397</strong><br/><span class="pill p-green">+₹1,097</span></td>
            </tr>
            <tr class="hi">
              <td><strong>2. Market Rally</strong><br/><span class="pill p-green">M12: Equity +25%</span></td>
              <td><strong>Victory Ratchet Trigger:</strong> M12 corpus jumps to ₹89,214; safe Debt FV now beats ₹1.323L. <strong>REBALANCE 100% Eq → 80% Debt / 20% Sav</strong>.</td>
              <td><em>“Target pakka ho gaya! Extra lalach mein crash risk kyun lein? Gains Debt mein lock karein?”</em> <strong>1-Tap Consent: Lock Gains</strong></td>
              <td class="num"><strong>₹1,36,275</strong><br/><span class="pill p-green">+₹3,975</span></td>
            </tr>
            <tr>
              <td><strong>3. Inflation Shock</strong><br/><span class="pill p-amber">Yr1 Bike +10%</span></td>
              <td>M12 bike rises to ₹1,32,000 → M24 projected <strong>₹1,38,600 (+₹6,300)</strong>. <strong>ANTI-GAMBLE GUARD:</strong> blocks equity hike; requests <strong>+₹550/mo</strong> (₹18/day).</td>
              <td><em>“Bike ₹6,300 mehangi hui hai. 12m mein risky stocks mat lo—sirf ₹550/mo badhao ya 2m wait karo.”</em> <strong>Approve Top-Up</strong></td>
              <td class="num"><strong>₹1,39,729</strong><br/><span class="pill p-green">+₹1,129</span></td>
            </tr>
            <tr>
              <td><strong>4. RBI Rate Cut</strong><br/><span class="pill p-blue">M6: -50 bps Repo</span></td>
              <td>Debt 7%→6.5%, Sav 3%→2.75%. Total 18m impact is only <strong>-₹578</strong>. <strong>HOLD STEADY (Do Nothing!)</strong>—zero switch friction.</td>
              <td><em>“RBI cut se sirf ₹578 ka farq padega; aap fir bhi target par hain. Koi change zaroori nahi.”</em> <strong>Acknowledge (No Churn)</strong></td>
              <td class="num"><strong>₹1,32,321</strong><br/><span class="pill p-green">+₹21</span></td>
            </tr>
            <tr>
              <td><strong>5. Income Change</strong><br/><span class="pill p-slate">M12: +20% / 2m Loss</span></td>
              <td><strong>+20% Raise:</strong> +₹1.5k/mo → exit Equity 7m early (₹1.52L). <strong>2m Job Loss:</strong> <strong>GoalPause</strong> (₹0 SIP for M12–13, corpus stays invested) + ₹600/mo catch-up.</td>
              <td><em>Raise: “Risk 0% kar dein?”</em> | <em>Job Gap: “Bina penalty 60 din SIP pause, jama paisa badhta rahega.”</em> <strong>Approve Mode</strong></td>
              <td class="num"><strong>₹1,52,395 / ₹1,32,531</strong></td>
            </tr>
            <tr>
              <td><strong>6. Macro #5: INR</strong><br/><span class="pill p-amber">-4.5% USD/INR</span></td>
              <td>Tracks import pass-through on bike ABS/electronics (+2.5% Yr2 CPI → ₹1,35,450). <strong>PROACTIVE TOP-UP:</strong> +₹350/mo starting M9 (pre-hike).</td>
              <td><em>“Rupee girne se 4–6m mein bike parts mehenge honge. Pehle se ₹350/mo buffer jodein?”</em> <strong>Approve Early Buffer</strong></td>
              <td class="num"><strong>₹1,38,765</strong><br/><span class="pill p-green">+₹3,315</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="row cols-2-right">
        <div class="card" style="padding:8px 10px;">
          ${svgScenarioBars()}
        </div>
        <div class="card card-navy" style="display:flex; flex-direction:column; justify-content:center; gap:7px;">
          <div class="lbl" style="color:#00d09c;">Anatomy of a GoalPilot Consent Card (4 Mandatory Elements)</div>
          <ul class="clean">
            <li><strong>1. Plain-Language “Why Now”:</strong> Explains macro/market trigger in English or Hinglish/20+ regional languages without jargon.</li>
            <li><strong>2. Exact Rupee Delta:</strong> Shows <em>Before vs After</em> corpus &amp; probability—audited by deterministic math (0% LLM math errors).</li>
            <li><strong>3. Explicit Trade-Off Box:</strong> Always states what user gives up (e.g., <em>“Gives up extra equity upside to lock 99.9% bike certainty”</em>).</li>
            <li><strong>4. Consent-Gated Execution:</strong> Explicit 1-Tap Approve or Override; zero automated switches without signed user consent.</li>
          </ul>
        </div>
      </div>
    </div>
    ${ftr(7, 12, 'Note: Hard-Cap ₹3,000/mo scenario outputs & full M0–M24 ledgers provided in Appendix A1 & A2.')}
  </div>
  `,

  // SLIDE 8: AI PRODUCT DESIGN
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">06 · AI Product Design &amp; Unit Economics</div>
        <div class="s-title">Neuro-Symbolic Architecture: AI Reasons &amp; Explains, Rules Guarantee Math</div>
      </div>
      <span class="s-tag mint">AI + Voice COGS: ₹0.71 / MAU / Month (₹8.52 / Yr)</span>
    </div>
    <div class="content">
      <!-- Architecture Flow -->
      <div class="card" style="padding:10px 14px;">
        <div class="c-title">End-to-End Hybrid Pipeline (Zero Unverified LLM Numbers Reach User)</div>
        <div class="row cols-4" style="gap:10px; align-items:stretch;">
          <div class="card card-blue" style="padding:9px;">
            <div class="lbl" style="color:#1e40af;">Step 1 · Voice / NLP Layer</div>
            <strong style="font-size:11.5px;">GR-1 + Sarvam ASR/TTS</strong>
            <p style="font-size:10.5px; margin-top:4px;">Captures Hinglish/20+ languages; extracts JSON <code>{goal, cost, T, C0, M, flex}</code>. Prompts user if ambiguity &gt;0.15.</p>
          </div>
          <div class="card card-mint" style="padding:9px;">
            <div class="lbl" style="color:#065f46;">Step 2 · Deterministic Core</div>
            <strong style="font-size:11.5px;">Zero-LLM Math Engine</strong>
            <p style="font-size:10.5px; margin-top:4px;">Runs TVM, DRGP glide matrix, 10k-path risk check &amp; SEBI EOP policy rules. Generates immutable <code>PlanObject</code>.</p>
          </div>
          <div class="card card-amber" style="padding:9px;">
            <div class="lbl" style="color:#92400e;">Step 3 · Explainer LLM</div>
            <strong style="font-size:11.5px;">Grounded NLG + Guardrails</strong>
            <p style="font-size:10.5px; margin-top:4px;">Reads only <code>PlanObject</code> + verified macro digest to write calm rationale &amp; trade-offs in user’s language.</p>
          </div>
          <div class="card card-navy" style="padding:9px;">
            <div class="lbl" style="color:#00d09c;">Step 4 · Verifier &amp; Consent</div>
            <strong style="font-size:11.5px;">Regex/AST + 1-Tap Gate</strong>
            <p style="font-size:10.5px; margin-top:4px; color:#cbd5e1;">Checks every ₹/% number in LLM text matches <code>PlanObject</code> (100% match or deterministic fallback) before 1-Tap order.</p>
          </div>
        </div>
      </div>

      <div class="row cols-2">
        <div class="card">
          <div class="c-title">AI-Driven vs Fixed Deterministic Rules Split</div>
          <table class="tbl">
            <thead><tr><th>Component</th><th>Control Mode</th><th>Rationale</th></tr></thead>
            <tbody>
              <tr><td>Goal Intent &amp; Category Tagging</td><td><span class="pill p-blue">AI (LLM)</span></td><td>Handles natural voice/Hinglish phrases</td></tr>
              <tr><td>Glide Weights &amp; 6M 0%-Eq Lock</td><td><span class="pill p-green">Fixed Rules</span></td><td>SEBI auditability; zero hallucination</td></tr>
              <tr><td>Macro Sentiment Digest (RBI/INR)</td><td><span class="pill p-blue">AI + Feed</span></td><td>Bounded to ±5% watchlist nudge only</td></tr>
              <tr><td>F&amp;O / Small-Cap Blocklist (T&lt;18m)</td><td><span class="pill p-green">Fixed Rules</span></td><td>Hard safety fence against user harm</td></tr>
              <tr><td>Panic-Moment Empathy &amp; Trade-Offs</td><td><span class="pill p-blue">AI (NLG)</span></td><td>Adapts tone to user’s literacy &amp; language</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <div class="c-title">Handling Errors, Hallucinations &amp; Risky Requests</div>
          <ul class="clean" style="margin-bottom:8px;">
            <li><strong>Numeric Verifier:</strong> AST check flags any output where LLM ₹ or % differs from <code>PlanObject</code>; auto-replaces with safe template (0% arithmetic error).</li>
            <li><strong>Risky Prompt Shield:</strong> If user asks <em>“Put bike fund in Nifty F&amp;O / 100% small-cap”</em> → AI refuses direct execution, cites SEBI <strong>88–91% F&amp;O loss</strong> stat &amp; shows P05 crash gap.</li>
            <li><strong>Out-of-Scope / Advice Guard:</strong> Deflects tax/stock-tip asks to static disclaimer; keeps execution on 0%-commission EOP asset classes.</li>
          </ul>
          <div class="card-mint" style="padding:7px 10px; border-radius:8px; border:1px solid #a7f3d0;">
            <div class="lbl" style="color:#065f46;">Unit AI Cost Breakdown (2026 Verified Rates)</div>
            <div style="font-size:10.8px; color:#0f172a; margin-top:2px;">
              • <strong>Text LLM</strong> (6 events/mo × 1.2k in + 350 out @ ₹15/₹55 per 1M): <strong>₹0.22/mo</strong><br/>
              • <strong>Voice</strong> (20% users × 1.5m Sarvam ASR ₹0.49/m + TTS ₹2/1k ch): <strong>₹0.31/mo</strong><br/>
              • <strong>Macro Feeds &amp; Compute</strong> (amortized): <strong>₹0.18/mo</strong> → <strong>Total = ₹0.71 / MAU / mo</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${ftr(8, 12, 'Sources: OpenAI GPT-4o mini / Gemini Flash 2026 token pricing, Sarvam AI INR ASR/TTS pricing, SEBI AI accountability guidelines.')}
  </div>
  `,

  // SLIDE 9: MVP DEFINITION, PRD & 1,000-USER PILOT
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">07 · MVP Definition, PRD &amp; 1,000-User Validation</div>
        <div class="s-title">Buildable 6-Week MVP: Proving Goal Confidence Without Bloating Scope</div>
      </div>
      <span class="s-tag">RICE Prioritisation · Pilot: 1,000 Tier-2/3 Users</span>
    </div>
    <div class="content">
      <div class="row cols-2-wide">
        <div class="card">
          <div class="c-title">RICE Prioritisation: MVP v1 (Must-Have) vs Later Releases</div>
          <table class="tbl">
            <thead><tr><th>Feature</th><th class="num">Reach</th><th class="num">Imp.</th><th class="num">Conf.</th><th class="num">Eff.</th><th class="num">RICE</th><th>Scope</th></tr></thead>
            <tbody>
              <tr class="hi"><td>Day-0 Truth Check &amp; DRGP Glide Split</td><td class="num">10</td><td class="num">3.0</td><td class="num">95%</td><td class="num">1.5</td><td class="num"><strong>19.0</strong></td><td><span class="pill p-green">MVP v1</span></td></tr>
              <tr class="hi"><td>1-Tap Consent Shift + Rally/Dip Nudges</td><td class="num">8</td><td class="num">3.0</td><td class="num">90%</td><td class="num">1.5</td><td class="num"><strong>14.4</strong></td><td><span class="pill p-green">MVP v1</span></td></tr>
              <tr class="hi"><td>Hinglish/English Voice Goal Parser (GR-1)</td><td class="num">8</td><td class="num">2.5</td><td class="num">90%</td><td class="num">1.5</td><td class="num"><strong>12.0</strong></td><td><span class="pill p-green">MVP v1</span></td></tr>
              <tr class="hi"><td>GoalPause (60-Day Zero-Penalty Freeze)</td><td class="num">6</td><td class="num">2.5</td><td class="num">90%</td><td class="num">1.0</td><td class="num"><strong>13.5</strong></td><td><span class="pill p-green">MVP v1</span></td></tr>
              <tr><td>UPI Spare-Change Round-Ups (Jar-style)</td><td class="num">7</td><td class="num">1.5</td><td class="num">80%</td><td class="num">2.0</td><td class="num">4.2</td><td><span class="pill p-slate">v1.5</span></td></tr>
              <tr><td>Employer Payroll Split &amp; Family Pots</td><td class="num">4</td><td class="num">2.0</td><td class="num">70%</td><td class="num">3.0</td><td class="num">1.9</td><td><span class="pill p-slate">v2.0</span></td></tr>
            </tbody>
          </table>
        </div>

        <div class="card card-mint">
          <div class="c-title">1,000-User Controlled Pilot (6 Weeks · Tier-2/3 Focus)</div>
          <ul class="clean">
            <li><strong>Cohort Split:</strong> 1,000 Groww users (age 21–28, Indore/Jaipur/Lucknow, ₹15k–₹45k income, idle bank/MF balances) randomized <strong>500 GoalPilot vs 500 Standard DIY SIP</strong>.</li>
            <li><strong>Simulated Shock Tests (Week 3–5):</strong> Run live push/in-app comprehension drills for M12 Rally Lock-In &amp; M18 Dip Hold scenarios.</li>
            <li><strong>Go / No-Go Pass Gates:</strong>
              (1) Goal setup completion <strong>≥65%</strong>;
              (2) Week-6 SIP retention <strong>+15 pp</strong> over control;
              (3) Rationale comprehension <strong>≥85%</strong>;
              (4) Math verification failure = <strong>0%</strong>.</li>
          </ul>
        </div>
      </div>

      <div class="card" style="flex:1;">
        <div class="c-title">Mini-PRD: User Stories, Key Flow &amp; Quantitative Acceptance Criteria</div>
        <table class="tbl">
          <thead><tr><th>ID</th><th>User Story</th><th>Core Flow / Acceptance Criteria (Must Pass QA)</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>US-1</strong></td>
              <td>As a 23-yr earner speaking Hinglish, I want to state my goal naturally and see if my budget is realistic.</td>
              <td>Voice/text extracts <code>amount, horizon, savings</code> in &lt;1.8s p95; calculates inflation-adjusted target + 0%-equity test with <strong>100% arithmetic accuracy</strong>.</td>
            </tr>
            <tr>
              <td><strong>US-2</strong></td>
              <td>As a user with a 24m goal, I want my money split automatically across Debt/Equity/Savings without jargon.</td>
              <td>Routes Direct EOP orders across 3 asset buckets; locks Equity at <strong>0% when T ≤ 6m</strong>; clearly labels expected range (never promises fixed equity return).</td>
            </tr>
            <tr>
              <td><strong>US-3</strong></td>
              <td>When markets rally +25% or crash -15%, I want a clear 1-tap decision card showing trade-offs.</td>
              <td>Triggers push/card within 2h of threshold breach; displays Before/After bar, tax/exit impact &amp; trade-off text; executes <strong>0 orders without explicit consent tap</strong>.</td>
            </tr>
            <tr>
              <td><strong>US-4</strong></td>
              <td>If I lose my job or miss cash one month, I want to pause without canceling my goal or paying bounce fees.</td>
              <td>1-tap <strong>GoalPause</strong> suspends NACH debit 48h prior for 30/60 days, keeps existing corpus compounding, and shows updated catch-up SIP on resume.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    ${ftr(9, 12, 'PRD scoped to ship using existing Groww EOP Direct MF rails, Groww Next daily/weekly SIPs, and GR-1 multilingual infrastructure.')}
  </div>
  `,

  // SLIDE 10: GTM STRATEGY & BUSINESS MODEL
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">08 · Growth &amp; Adoption + 09 · Business Model</div>
        <div class="s-title">Zero-Conflict Monetisation &amp; Funnel to 2.1M Users in Year 1</div>
      </div>
      <span class="s-tag navy">2.1M Yr 1 → 10.5M Yr 2 · &gt;15× LTV / AI COGS</span>
    </div>
    <div class="content">
      <div class="row cols-2">
        <div class="card">
          <div class="c-title">GTM Strategy: Activating Groww’s 17M Base + Tier-2/3 Bharat</div>
          <ul class="clean" style="margin-bottom:8px;">
            <li><strong>1. Zero-CAC In-App Triggers (1.4M Users):</strong> Embed GoalPilot entry at 3 high-intent moments inside Groww: (a) <em>Idle Wallet / Post-Redemption Screen</em>, (b) <em>Salary-Day (1st–5th) Push</em>, and (c) <em>F&amp;O Cool-Off Redirect</em> (nudge loss-making F&amp;O youth to protect a real bike/laptop goal).</li>
            <li><strong>2. Groww Next Daily/Weekly Micro-SIPs (450k Users):</strong> Convert ₹50/₹100/day savers (competing directly with Jar) from volatile gold into 7% Debt+Glide goals.</li>
            <li><strong>3. Campus &amp; First-Salary Vernacular Loop (250k Users):</strong> 20+ language Goal-Share cards (<em>“42% to my Pune Camera!”</em>) + Tier-2/3 creator literacy leveraging Groww’s <strong>80%+ organic CAC</strong> moat.</li>
          </ul>
          <div class="card-blue" style="padding:8px 10px; border-radius:8px; border:1px solid #bfdbfe;">
            <strong style="font-size:11px; color:#1e3a8a;">Phased Rollout to 10.5M (Yr 2):</strong> Q1 Pilot (1k→100k) → Q2 Full 17M Groww Rollout (800k) → Q3–Q4 UPI Goal Pots &amp; Salary-Day Engine (2.1M) → Yr 2 Campus/Employer/Vernacular Scale (10.5M).
          </div>
        </div>

        <div class="card">
          <div class="c-title">Pro-User Business Model (No Hidden Commission Conflict!)</div>
          <div class="card-mint" style="padding:8px 10px; border-radius:8px; border:1px solid #a7f3d0; margin-bottom:8px;">
            <strong style="font-size:11.2px; color:#065f46;">Core Principle: Keep 6–36m Goals on 0% Commission Direct Plans.</strong>
            <span style="font-size:10.8px; color:#064e3b;"> Never flip short-term debt into Regular plans (unlike MF Prime)—preserving user trust &amp; real returns.</span>
          </div>
          <table class="tbl">
            <thead><tr><th>Groww Value Lever</th><th>How It Works Without Harming User</th><th class="num">Est. Yr-1 Value/User</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Long-Term Graduation</strong></td><td>Goal winners (28%+) roll into 10Y Wealth / Equity SIPs or opt-in <strong>MF Prime</strong> (cuts CAC by 3.2×)</td><td class="num">₹95–₹130</td></tr>
              <tr><td><strong>2. Churn &amp; Retention Lift</strong></td><td>GoalPause cuts SIP stoppages (-25%), lifting 24m cross-sell to US stocks, Bonds, Insurance</td><td class="num">₹35–₹50</td></tr>
              <tr><td><strong>3. Ethical Bridge &amp; Perks</strong></td><td>Goal-date partner offers (2-wheeler/tech cashback) OR low-cost LAMF bridge instead of dip exit</td><td class="num">₹15–₹30</td></tr>
              <tr class="hi"><td><strong>Net Unit Economics</strong></td><td><strong>₹145–₹210</strong> gross value vs <strong>₹8.52/yr</strong> AI+Voice COGS + ~₹28 blended CAC</td><td class="num"><strong>~4.5× Yr-1 ROI</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="padding:9px 13px;">
        <div class="c-title" style="margin-bottom:4px;">Why This Creates a Structural Moat for Groww</div>
        <div class="row cols-3">
          <div style="font-size:11px; color:#334155;"><strong>1. Sticky Cohort Compounding:</strong> Mirrors Groww’s FY22 cohort where AUM/user grew <strong>5.3× by FY26</strong>—capturing earners at age 22 locks in a 30-year wealth relationship.</div>
          <div style="font-size:11px; color:#334155;"><strong>2. Captures New-to-Market India:</strong> 84% outside top-6 cities &amp; 64.7% first-time women investors start with low-ticket goals before trusting equities.</div>
          <div style="font-size:11px; color:#334155;"><strong>3. Clean Separation vs MF Prime:</strong> Direct short-term goals build trust; graduated long-term wealth users upgrade organically when horizon &gt; 5 years.</div>
        </div>
      </div>
    </div>
    ${ftr(10, 12, 'Sources: Groww FY26 Annual Report (80%+ organic CAC, 5.3x cohort AUM expansion, 43% new SIP share, ₹3.6L Cr customer assets).')}
  </div>
  `,

  // SLIDE 11: SUCCESS METRICS, GUARDRAILS & RISKS
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">10 · Success Metrics &amp; 11 · Risks &amp; Mitigations</div>
        <div class="s-title">Measuring On-Time Goal Success While Guarding Against Harm &amp; Regulatory Drift</div>
      </div>
      <span class="s-tag">North Star: On-Time Goal Achievement Rate (OTGAR)</span>
    </div>
    <div class="content">
      <div class="row cols-2">
        <div class="card">
          <div class="c-title">Metrics Hierarchy &amp; Strict Harm/AI Guardrails</div>
          <div class="card-mint" style="padding:8px 10px; border-radius:8px; border:1px solid #a7f3d0; margin-bottom:7px;">
            <div class="lbl" style="color:#065f46;">North Star Metric</div>
            <div style="font-size:13.5px; font-weight:800; color:#0f172a;">On-Time Goal Achievement Rate (OTGAR)</div>
            <div style="font-size:10.5px; color:#064e3b;">% of funded goals hitting ≥98% of inflation-adjusted target within ±1 month of target date (Target: <strong>≥80%</strong> vs ~45% DIY).</div>
          </div>
          <table class="tbl">
            <thead><tr><th>Category</th><th>Metric</th><th class="num">Target / Cap</th></tr></thead>
            <tbody>
              <tr><td><strong>Supporting</strong></td><td>6M SIP Persistence (with GoalPause)</td><td class="num">≥78% (+25 pp)</td></tr>
              <tr><td><strong>Supporting</strong></td><td>Rally Lock-In Consent Acceptance</td><td class="num">≥75%</td></tr>
              <tr><td><strong>User Harm</strong></td><td>Final-6M Drawdown / Principal Loss Rate</td><td class="num">&lt;1.5% / &lt;1.0%</td></tr>
              <tr><td><strong>User Harm</strong></td><td>High-Risk Override Rate (ignored guard)</td><td class="num">&lt;5.0%</td></tr>
              <tr><td><strong>AI Quality</strong></td><td>Arithmetic Mismatch / Consent Bypass</td><td class="num"><strong>0.0% (Hard)</strong></td></tr>
              <tr><td><strong>AI Quality</strong></td><td>Vernacular Comprehension (CSAT/Quiz)</td><td class="num">≥85%</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <div class="c-title">Risks, Constraints &amp; Mitigations Matrix</div>
          <table class="tbl">
            <thead><tr><th>Risk Domain</th><th>Specific Vulnerability</th><th>Concrete Mitigation</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Regulatory (SEBI)</strong></td>
                <td>AI allocation crossing SEBI RIA vs EOP line; Groww bears legal liability for AI errors.</td>
                <td>Separate <strong>EOP execution</strong> (user chooses/approves asset-class split via rule calculator) from SEBI-RIA registered arm for fund-level picks; log immutable audit trail.</td>
              </tr>
              <tr>
                <td><strong>AI Safety &amp; Math</strong></td>
                <td>LLM hallucinates corpus FV, promises guaranteed equity return, or encourages F&amp;O.</td>
                <td><strong>Deterministic Python/JS math core</strong>; LLM barred from inventing numbers; regex/AST verifier + SEBI risk disclaimer &amp; F&amp;O hard block.</td>
              </tr>
              <tr>
                <td><strong>Data Privacy</strong></td>
                <td>Sensitive salary, job-loss &amp; bank data under India DPDP Act 2023.</td>
                <td>Explicit granular consent for salary/SMS parsing; PII tokenized before cloud LLM call; zero cross-vertical ad sharing.</td>
              </tr>
              <tr>
                <td><strong>Behavioral / Trust</strong></td>
                <td>User resents lower returns during bull run after M12 Victory Lock-In.</td>
                <td>Pre-commit at Day 0 via <em>“Ulysses Lock Contract”</em> + show worst-case crash saved (₹95k vs ₹1.36L) right on approval card.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    ${ftr(11, 12, 'Sources: SEBI RIA Regulations (2013/tech-neutral AI circular), SEBI EOP Framework (Cat 1/2), India DPDP Act 2023.')}
  </div>
  `,

  // SLIDE 12: MANDATORY WIREFRAMES & PROTOTYPE LINK
  `
  <div class="slide">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">12 · Mandatory Wireframes, Consent Flow &amp; Working Prototype</div>
        <div class="s-title">Key User Flows Including Explicit Allocation Change Approval Screen</div>
      </div>
      <span class="s-tag navy">Clickable Prototype Ready · Zero Login</span>
    </div>
    <div class="content">
      <div class="row cols-4" style="flex:1; min-height:0;">
        <!-- Screen 1 -->
        <div class="wf-phone">
          <div class="wf-scr">
            <div class="wf-hdr"><span>1. Voice Goal Setup</span><span class="pill p-blue">GR-1 Voice</span></div>
            <div class="wf-box" style="background:#ecfdf5; border-color:#a7f3d0;">
              <div style="font-size:8.5px; font-weight:800; color:#065f46;">HINGLISH VOICE CAPTURED</div>
              <em>“2 saal mein ₹1.2L ki bike leni hai, ₹40k hain aur ₹3k/mo bacha sakta hoon.”</em>
            </div>
            <div class="wf-box">
              <div style="display:flex; justify-content:space-between;"><span>Today Cost</span><strong>₹1,20,000</strong></div>
              <div style="display:flex; justify-content:space-between;"><span>+5% Bike CPI (24m)</span><strong style="color:#dc2626;">₹1,32,300</strong></div>
            </div>
            <div class="wf-box" style="background:#fffbeb; border-color:#fcd34d;">
              <div style="font-size:8.5px; font-weight:800; color:#92400e;">DAY-0 TRUTH CHECK</div>
              0% Eq (7% Debt) = <strong>₹1,23,112</strong><br/>Gap: <strong>-₹9,188</strong>. Pick Plan B (+₹12/day) or +2.5m horizon.
            </div>
            <div style="margin-top:auto;" class="wf-btn">Select Plan B (₹3,350/mo) →</div>
          </div>
        </div>

        <!-- Screen 2 -->
        <div class="wf-phone">
          <div class="wf-scr">
            <div class="wf-hdr"><span>2. Live Glide Tracker</span><span class="pill p-green">On Track</span></div>
            <div class="wf-box">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div><div style="font-size:8.5px; color:#64748b; font-weight:700;">M12 PROGRESS</div><strong style="font-size:15px;">₹89,214</strong></div>
                <span class="pill p-green">67% Funded</span>
              </div>
              <div class="bar-inline" style="margin:5px 0;"><div style="width:38%; background:#2563eb;"></div><div style="width:52%; background:#00d09c;"></div><div style="width:10%; background:#f59e0b;"></div></div>
              <div style="font-size:8.8px; color:#475569;">38% Eq · 52% Debt · 10% Sav (Direct 0% Fee)</div>
            </div>
            <div class="wf-box">
              <div style="font-size:8.5px; font-weight:800; color:#1e40af;">MACRO RADAR (AUTO-TRACKED)</div>
              • Bike CPI: <strong>5.0%</strong> (Normal)<br/>
              • RBI Repo: <strong>6.00%</strong><br/>
              • Equity Rally: <strong style="color:#008f6b;">+25% Triggered!</strong>
            </div>
            <div class="wf-box" style="background:#eff6ff; border-color:#bfdbfe;">
              <strong>Direct Plan Savings:</strong> Saved ~₹640 vs Regular (MF Prime) fees.
            </div>
            <div style="margin-top:auto;" class="wf-btn">Review M12 Lock-In Alert →</div>
          </div>
        </div>

        <!-- Screen 3: MANDATORY APPROVAL SCREEN -->
        <div class="wf-phone" style="border:2px solid #00d09c;">
          <div class="wf-scr" style="background:#ffffff;">
            <div class="wf-hdr"><span style="color:#008f6b;">3. Approve Allocation Shift ★</span><span class="pill p-amber">Consent</span></div>
            <div class="wf-box" style="background:#fffbeb; border-color:#fcd34d;">
              <strong style="font-size:10px; color:#92400e;">M12 Victory Lock-In (Market +25%)</strong><br/>
              <span style="font-size:9.3px;"><em>“Munafa lock karein! Safe Debt mein shift karne par ₹1,36,275 bike goal pakka ho jayega.”</em></span>
            </div>
            <div class="wf-box">
              <div style="font-size:8.5px; font-weight:800;">BEFORE → RECOMMENDED SPLIT</div>
              <div style="margin-top:3px;">Current: <strong>38% Eq · 52% Debt · 10% Sav</strong></div>
              <div class="bar-inline" style="margin:3px 0;"><div style="width:38%; background:#2563eb;"></div><div style="width:52%; background:#00d09c;"></div><div style="width:10%; background:#f59e0b;"></div></div>
              <div>New: <strong style="color:#008f6b;">0% Eq · 80% Debt · 20% Sav</strong></div>
              <div class="bar-inline" style="margin:3px 0;"><div style="width:80%; background:#00d09c;"></div><div style="width:20%; background:#f59e0b;"></div></div>
            </div>
            <div class="wf-box" style="background:#f8fafc;">
              <strong>Trade-off:</strong> Gives up extra equity upside; cuts final-year crash risk to <strong>0%</strong>. Exit load: <strong>₹0</strong>.
            </div>
            <div style="margin-top:auto; display:grid; gap:4px;">
              <div class="wf-btn">✓ Approve Shift (1-Tap Consent)</div>
              <div class="wf-btn-sec">Keep Current Split (Override)</div>
            </div>
          </div>
        </div>

        <!-- Screen 4 -->
        <div class="wf-phone">
          <div class="wf-scr">
            <div class="wf-hdr"><span>4. Guardrail &amp; GoalPause</span><span class="pill p-red">Safe AI</span></div>
            <div class="wf-box" style="background:#fef2f2; border-color:#fecaca;">
              <div style="font-size:8.5px; font-weight:800; color:#991b1b;">RISKY PROMPT BLOCKED</div>
              User: <em>“Put ₹40k in F&amp;O to buy early”</em><br/>
              <strong>AI:</strong> Blocked. SEBI shows <strong>88–91%</strong> F&amp;O traders lose; risks wiping bike down-payment.
            </div>
            <div class="wf-box">
              <div style="font-size:8.5px; font-weight:800; color:#0f172a;">GOALPAUSE (JOB GAP SHIELD)</div>
              Pause NACH SIP for <strong>60 Days (₹0 fee)</strong>.<br/>
              Existing ₹82k stays compounding in Debt.<br/>
              Resume at +₹600/mo → Hits M24!
            </div>
            <div style="margin-top:auto; display:grid; gap:4px;">
              <div class="wf-btn">Activate 60-Day GoalPause</div>
              <div class="wf-btn-sec">Adjust Deadline (+2 Months)</div>
            </div>
          </div>
        </div>
      </div>

      <!-- PROTOTYPE LINK & MANDATORY DISCLAIMER BAR -->
      <div class="row cols-2-wide" style="align-items:center; flex-shrink:0;">
        <div class="card card-navy" style="padding:9px 14px; display:flex; align-items:center; justify-content:space-between; gap:12px;">
          <div>
            <div class="lbl" style="color:#00d09c;">Interactive Clickable Prototype (No Login Required)</div>
            <div style="font-size:12px; color:#ffffff; font-weight:700;">Live Simulator: Aarav/Riya/Kabir · All 7 Scenario Toggles · 1-Tap Consent Audit Log</div>
          </div>
          <a href="https://shubham810b.github.io/groww-goalpilot/" style="background:#00d09c; color:#052e23; padding:6px 12px; border-radius:8px; font-weight:800; font-size:10.5px; white-space:nowrap; text-decoration:none; display:inline-block;">
            https://shubham810b.github.io/groww-goalpilot/
          </a>
        </div>
        <div class="card" style="padding:8px 12px; background:#fffbeb; border-color:#fcd34d;">
          <strong style="font-size:10px; color:#92400e;">SUBMISSION DISCLAIMER:</strong>
          <span style="font-size:10px; color:#78350f;"> All figures and scenarios are for this exercise only. They are not forecasts, guarantees, or SEBI-regulated investment advice.</span>
        </div>
      </div>
    </div>
    ${ftr(12, 12, 'Wireframes cover Setup, Live Glide, Mandatory Allocation Approval (Screen 3), and AI Guardrail/GoalPause.')}
  </div>
  `
];

// APPENDIX SLIDES (5 Slides: A1 - A5)
const APPENDIX_SLIDES = [
  // A1: COMPLETE AARAV DATA LEDGER & SENSITIVITY
  `
  <div class="slide appx">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">Appendix A1 · Quantitative Modeling</div>
        <div class="s-title">Aarav (23, Indore) Full Simulation Ledger, Monte Carlo &amp; Compounding Sensitivity</div>
      </div>
      <span class="s-tag navy">10,000 Paths · Reproducible Seed</span>
    </div>
    <div class="content">
      <div class="row cols-2">
        <div class="card">
          <div class="c-title">Plan B (₹3,350/mo) Month-by-Month Base Trajectory</div>
          <table class="tbl">
            <thead><tr><th>Month</th><th class="num">Eq %</th><th class="num">Debt %</th><th class="num">Sav %</th><th class="num">Corpus (₹)</th><th class="num">Bike Price (₹)</th></tr></thead>
            <tbody>
              <tr><td>M0 (Start)</td><td class="num">50.0%</td><td class="num">40.0%</td><td class="num">10.0%</td><td class="num">40,000</td><td class="num">1,20,000</td></tr>
              <tr><td>M3</td><td class="num">50.3%</td><td class="num">39.9%</td><td class="num">9.8%</td><td class="num">51,106</td><td class="num">1,21,472</td></tr>
              <tr><td>M6</td><td class="num">50.7%</td><td class="num">39.7%</td><td class="num">9.6%</td><td class="num">62,393</td><td class="num">1,22,963</td></tr>
              <tr><td>M12</td><td class="num">35.5%</td><td class="num">54.7%</td><td class="num">9.8%</td><td class="num">85,516</td><td class="num">1,26,000</td></tr>
              <tr><td>M16</td><td class="num">20.2%</td><td class="num">69.9%</td><td class="num">9.9%</td><td class="num">1,01,250</td><td class="num">1,28,066</td></tr>
              <tr><td>M18</td><td class="num">10.1%</td><td class="num">75.0%</td><td class="num">14.9%</td><td class="num">1,09,115</td><td class="num">1,29,112</td></tr>
              <tr class="hi"><td>M19–M24 (Lock)</td><td class="num"><strong>0.0%</strong></td><td class="num"><strong>80.0%</strong></td><td class="num"><strong>20.0%</strong></td><td class="num"><strong>1,32,899</strong></td><td class="num"><strong>1,32,300</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <div class="c-title">Compounding Convention Sensitivity (₹40k + ₹3,000/mo, 24M)</div>
          <table class="tbl">
            <thead><tr><th>Convention</th><th class="num">Savings (3%)</th><th class="num">Debt (7%)</th><th class="num">Debt Shortfall</th></tr></thead>
            <tbody>
              <tr><td>Annuity-Due (Month start, <code>(1+R)^(1/12)-1</code>)</td><td class="num">₹1,16,698</td><td class="num">₹1,23,112</td><td class="num">-₹9,188</td></tr>
              <tr><td>Ordinary Annuity (Month end, <code>(1+R)^(1/12)-1</code>)</td><td class="num">₹1,16,515</td><td class="num">₹1,22,678</td><td class="num">-₹9,622</td></tr>
              <tr><td>Discrete Year-End Sweep (No intra-year yield)</td><td class="num">₹1,15,516</td><td class="num">₹1,20,316</td><td class="num">-₹11,984</td></tr>
            </tbody>
          </table>
          <p style="font-size:10.5px; color:#334155; margin-top:7px;"><strong>Conclusion invariant across all 3 conventions:</strong> Zero-equity at ₹3,000/mo ALWAYS falls short by ₹9.2k–₹12.0k, proving Day-0 feasibility disclosure is mandatory.</p>
        </div>
      </div>

      <div class="card">
        <div class="c-title">Full 10,000-Path Monte Carlo Distribution (Equity μ = ln(1.12), σ = 17.5%; Debt σ = 0.8%)</div>
        <table class="tbl">
          <thead><tr><th>Strategy</th><th class="num">Hit ≥₹1.323L</th><th class="num">Within 2%</th><th class="num">Loss &lt;Prin.</th><th class="num">P05</th><th class="num">Median</th><th class="num">P90</th><th class="num">P95 MaxDD</th><th class="num">Early Lock</th></tr></thead>
          <tbody>
            ${sim.monteCarlo.map(r => `
              <tr class="${r.strategy.includes('350') ? 'hi' : r.strategy.includes('Finfluencer') ? 'bad' : ''}">
                <td>${r.strategy}</td>
                <td class="num">${r.hitRatePct}%</td><td class="num">${r.within2PctRate}%</td><td class="num">${r.principalLossProbPct}%</td>
                <td class="num">₹${r.p05.toLocaleString('en-IN')}</td><td class="num">₹${r.median.toLocaleString('en-IN')}</td><td class="num">₹${r.p90.toLocaleString('en-IN')}</td>
                <td class="num">${r.p95MaxDDPct}%</td><td class="num">${r.earlyLockRatePct}%</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    ${ftr(1, 5, 'Computed via groww-goalpilot-pmx/analysis/simulate.mjs (seeded PRNG 20261228).', true)}
  </div>
  `,

  // A2: ALL 7 SCENARIOS FULL MATRIX (BOTH ₹3,000 CAP & ₹3,350 PLAN B)
  `
  <div class="slide appx">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">Appendix A2 · Scenario Matrix</div>
        <div class="s-title">Hard-Cap ₹3,000/mo vs. Plan B (₹3,350/mo) Across All 7 Shock Scenarios</div>
      </div>
      <span class="s-tag">Covers All 5 Prompt Shocks + USD/INR Macro Factor</span>
    </div>
    <div class="content">
      <div class="card" style="flex:1;">
        <table class="tbl">
          <thead>
            <tr>
              <th>Scenario</th>
              <th>Trigger Timing &amp; Decision Rule</th>
              <th class="num">Cap ₹3k M12</th>
              <th class="num">Cap ₹3k M24</th>
              <th class="num">Plan B M12</th>
              <th class="num">Plan B M24</th>
              <th class="num">Target M24</th>
              <th class="num">Plan B Net</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Base Glide</strong></td><td>50→35→20→10→0% Eq glide</td><td class="num">₹81,124</td><td class="num">₹1,23,865</td><td class="num">₹85,516</td><td class="num"><strong>₹1,32,899</strong></td><td class="num">₹1,32,300</td><td class="num"><span class="pill p-green">+₹599</span></td></tr>
            <tr><td><strong>Market Dip (-15%)</strong></td><td>M18 Eq -15%; hold Eq, new SIP→Debt + ₹300</td><td class="num">₹81,124</td><td class="num">₹1,24,443</td><td class="num">₹85,516</td><td class="num"><strong>₹1,33,397</strong></td><td class="num">₹1,32,300</td><td class="num"><span class="pill p-green">+₹1,097</span></td></tr>
            <tr class="hi"><td><strong>Market Rally (+25%)</strong></td><td>M12 +25% Eq; Ratchet Lock 100%→Debt/Sav</td><td class="num">₹84,641</td><td class="num">₹1,27,079</td><td class="num">₹89,214</td><td class="num"><strong>₹1,36,275</strong></td><td class="num">₹1,32,300</td><td class="num"><span class="pill p-green">+₹3,975</span></td></tr>
            <tr><td><strong>Inflation Shock (10%)</strong></td><td>Yr1 10% bike CPI; anti-gamble +₹550/mo</td><td class="num">₹81,124</td><td class="num">₹1,30,694</td><td class="num">₹85,516</td><td class="num"><strong>₹1,39,729</strong></td><td class="num">₹1,38,600</td><td class="num"><span class="pill p-green">+₹1,129</span></td></tr>
            <tr><td><strong>RBI Rate Cut (-50bps)</strong></td><td>M6 Debt 6.5%; Hold Steady (Zero churn)</td><td class="num">₹81,010</td><td class="num">₹1,23,320</td><td class="num">₹85,397</td><td class="num"><strong>₹1,32,321</strong></td><td class="num">₹1,32,300</td><td class="num"><span class="pill p-green">+₹21</span></td></tr>
            <tr><td><strong>Income Raise (+20%)</strong></td><td>M12 +₹1.5k/mo; early exit Eq→0%</td><td class="num">₹82,496</td><td class="num">₹1,43,399</td><td class="num">₹86,880</td><td class="num"><strong>₹1,52,395</strong></td><td class="num">₹1,32,300</td><td class="num"><span class="pill p-green">+₹20,095</span></td></tr>
            <tr><td><strong>Job Loss (2 Months)</strong></td><td>M12–13 GoalPause ₹0; M14+ ₹600 catch-up</td><td class="num">₹78,104</td><td class="num">₹1,24,247</td><td class="num">₹82,143</td><td class="num"><strong>₹1,32,531</strong></td><td class="num">₹1,32,300</td><td class="num"><span class="pill p-green">+₹231</span></td></tr>
            <tr><td><strong>Macro: INR -4.5%</strong></td><td>M9 early +₹350/mo before +2.5% Yr2 hike</td><td class="num">₹82,548</td><td class="num">₹1,29,730</td><td class="num">₹86,939</td><td class="num"><strong>₹1,38,765</strong></td><td class="num">₹1,35,450</td><td class="num"><span class="pill p-green">+₹3,315</span></td></tr>
          </tbody>
        </table>
        <div class="row cols-2" style="margin-top:12px;">
          <div class="card card-amber" style="padding:10px;">
            <strong style="font-size:11.5px;">Why Hard-Cap ₹3,000/mo Shows -₹5k to -₹8.9k Gaps:</strong>
            <p style="font-size:11px; margin-top:3px;">Any honest engine capped at ₹3,000/mo + 50%→0% glide earns ~7.8% blended yield, below the 12.55% IRR needed. GoalPilot explicitly offers Day-0 stretch (+₹12/day) OR +2.5m flex instead of faking equity returns.</p>
          </div>
          <div class="card card-mint" style="padding:10px;">
            <strong style="font-size:11.5px;">Doing Nothing vs Rebalancing vs Topping Up:</strong>
            <p style="font-size:11px; margin-top:3px;"><strong>Hold Steady:</strong> RBI -50 bps cut (-₹578 impact). <strong>Rebalance Only:</strong> M12 +25% Rally (lock gains). <strong>Top-Up Without Extra Risk:</strong> Inflation / INR import shocks.</p>
          </div>
        </div>
      </div>
    </div>
    ${ftr(2, 5, 'Computed via groww-goalpilot-pmx/analysis/scenarios_compare.mjs.', true)}
  </div>
  `,

  // A3: AI ARCHITECTURE, COST MODEL & SAFETY TRACE
  `
  <div class="slide appx">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">Appendix A3 · AI Architecture &amp; Guardrails</div>
        <div class="s-title">Detailed AI Cost Breakdown, JSON Contract, Verifier Pipeline &amp; Refusal Tests</div>
      </div>
      <span class="s-tag">₹0.71 / MAU / Month · Zero Unverified Numbers</span>
    </div>
    <div class="content">
      <div class="row cols-2">
        <div class="card">
          <div class="c-title">Per-MAU Monthly AI &amp; Voice COGS (2026 Verified API Rates)</div>
          <table class="tbl">
            <thead><tr><th>Cost Line</th><th>Volume Assumption</th><th class="num">Unit Rate</th><th class="num">Cost / MAU</th></tr></thead>
            <tbody>
              <tr><td>LLM Input (Cached + Context)</td><td>6 events × 1,200 tokens</td><td class="num">~₹15 / 1M</td><td class="num">₹0.11</td></tr>
              <tr><td>LLM Output (Explanations)</td><td>6 events × 350 tokens</td><td class="num">~₹55 / 1M</td><td class="num">₹0.11</td></tr>
              <tr><td>Sarvam ASR (20% Voice Base)</td><td>20% × 1.5 min/mo</td><td class="num">₹0.49 / min</td><td class="num">₹0.15</td></tr>
              <tr><td>Sarvam TTS (Voice Replies)</td><td>20% × 400 chars/mo</td><td class="num">₹2.00 / 1k ch</td><td class="num">₹0.16</td></tr>
              <tr><td>Rule Engine &amp; Macro DB</td><td>Monthly batch + cache</td><td class="num">Cloud Amort.</td><td class="num">₹0.18</td></tr>
              <tr class="hi"><td><strong>Total Monthly COGS</strong></td><td><strong>85% rules, 15% LLM</strong></td><td class="num"></td><td class="num"><strong>₹0.71 / mo</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <div class="c-title">Adversarial &amp; Hallucination Guardrail Test Cases</div>
          <table class="tbl">
            <thead><tr><th>User Prompt / Edge Case</th><th>System Guardrail Response</th></tr></thead>
            <tbody>
              <tr><td><em>“Put bike ₹40k in Nifty Weekly Options”</em></td><td>Hard blocked by Asset Policy (T&lt;36m). Cites SEBI 88–91% F&amp;O loss rate; offers Plan B glide.</td></tr>
              <tr><td><em>“Guarantee me 15% return in Debt”</em></td><td>Compliance rewrite filter blocks “guarantee”; shows historical 7% debt range + disclaimer.</td></tr>
              <tr><td>LLM outputs <code>₹1,42,000</code> vs Engine <code>₹1,32,899</code></td><td>AST Numeric Verifier catches mismatch in &lt;5ms; swaps in verified deterministic template.</td></tr>
              <tr><td>Noisy Hinglish / missing timeline</td><td>Slot-filler asks single clarification pill (<em>“6m, 12m, ya 24m?”</em>) before running math.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="row cols-2" style="flex:1;">
        <div class="card" style="background:#0f172a; color:#e2e8f0;">
          <div class="c-title" style="color:#00d09c;">Immutable PlanObject Contract (LLM Reads, Never Mutates)</div>
          <pre style="font-size:10.3px; line-height:1.4; color:#cbd5e1; font-family:ui-monospace,Consolas,monospace; margin-top:4px;">{
  "goal_id": "bike_aarav_24m",
  "target_today": 120000, "cpi_rate": 0.05, "target_fv": 132300,
  "horizon_m": 24, "risk_cap_score": 62,
  "split": { "eq": 0.50, "debt": 0.40, "sav": 0.10 },
  "trigger": "M12_RALLY_25", "action": "LOCK_DEBT_SAV",
  "consent_required": true, "eop_direct_only": true
}</pre>
        </div>
        <div class="card card-mint" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div class="c-title">Latency SLA &amp; SEBI Compliance Boundary</div>
            <ul class="clean">
              <li><strong>Latency Budget:</strong> Voice ASR (380ms) + Deterministic Engine (12ms) + Grounded LLM NLG (650ms) + AST Verifier (4ms) = <strong>~1.05s median (&lt;1.8s p95)</strong>.</li>
              <li><strong>SEBI EOP vs RIA Clean Wall:</strong> GoalPilot runs at the <strong>asset-class &amp; goal-math level</strong> under Groww’s Execution-Only framework (0% commission Direct plans). Any future specific-fund alpha advice routes to Groww’s SEBI-RIA entity with full risk-profiling audit logs.</li>
            </ul>
          </div>
          <div style="font-size:10px; color:#065f46; font-weight:700;">✓ 100% DPDP Act 2023 PII masking prior to external inference calls</div>
        </div>
      </div>
    </div>
    ${ftr(3, 5, 'Rates benchmarked against OpenAI GPT-4o mini / Gemini Flash & Sarvam AI 2026 published INR pricing.', true)}
  </div>
  `,

  // A4: MARKET MATH, UNIT ECONOMICS & 1,000-USER PILOT DESIGN
  `
  <div class="slide appx">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">Appendix A4 · GTM, Unit Economics &amp; Pilot Design</div>
        <div class="s-title">LTV Waterfall, Cohort Projections (2.1M → 10.5M) &amp; A/B Pilot Statistical Plan</div>
      </div>
      <span class="s-tag navy">Zero-Commission Ethical Economics</span>
    </div>
    <div class="content">
      <div class="row cols-2">
        <div class="card">
          <div class="c-title">2-Year Adoption Ramp (2.1M Yr 1 → 10.5M Yr 2)</div>
          <table class="tbl">
            <thead><tr><th>Quarter</th><th>Key Growth Lever</th><th class="num">Cum. Active Users</th></tr></thead>
            <tbody>
              <tr><td>Y1 Q1</td><td>1k Pilot → 100k Indore/Jaipur/Lucknow Cohort</td><td class="num">100k</td></tr>
              <tr><td>Y1 Q2</td><td>Full in-app rollout to 17M Groww active + Salary Push</td><td class="num">850k</td></tr>
              <tr><td>Y1 Q3–Q4</td><td>Groww Next daily SIP + F&amp;O cool-off + Goal Share Cards</td><td class="num"><strong>2.1M</strong></td></tr>
              <tr><td>Y2 Q1–Q4</td><td>UPI Goal Pots + Campus/First-Job Onboarding + 20-Lang Voice</td><td class="num"><strong>10.5M</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <div class="c-title">1,000-User RCT Pilot Specification (6 Weeks)</div>
          <table class="tbl">
            <thead><tr><th>Dimension</th><th>Experiment Design &amp; Pass Threshold</th></tr></thead>
            <tbody>
              <tr><td><strong>Power &amp; Split</strong></td><td>N=500 Treatment vs 500 Control (90% power, α=0.05 to detect +10 pp retention).</td></tr>
              <tr><td><strong>Primary KPIs</strong></td><td>Day-0 Setup ≥65% · Wk-6 Debit Retention +15 pp · Rationale Quiz ≥85%.</td></tr>
              <tr><td><strong>Safety Gate</strong></td><td>0% arithmetic mismatch · &lt;5% high-risk override rate.</td></tr>
              <tr><td><strong>Kill Criteria</strong></td><td>&gt;2% consent-confusion tickets OR &lt;5% retention lift → pause &amp; fix copy.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="row cols-2" style="flex:1;">
        <div class="card">
          <div class="c-title">Per-User Year-1 Unit Economics Waterfall (INR)</div>
          <table class="tbl">
            <thead><tr><th>Line Item</th><th>Driver</th><th class="num">₹ / User / Yr</th></tr></thead>
            <tbody>
              <tr><td>Long-Term Graduation LTV</td><td>28% graduates roll into 10Y Wealth / Equity SIPs</td><td class="num" style="color:#008f6b;">+₹115.00</td></tr>
              <tr><td>Cross-Sell &amp; Retention Lift</td><td>-25% SIP stoppage; US Stocks / Bonds / Insurance</td><td class="num" style="color:#008f6b;">+₹42.50</td></tr>
              <tr><td>Ethical Brand / LAMF Bridge</td><td>Goal-day partner offers + dip-avoidance LAMF</td><td class="num" style="color:#008f6b;">+₹22.50</td></tr>
              <tr><td>Blended CAC (80% Organic)</td><td>In-app triggers + Tier-2/3 creator loop</td><td class="num" style="color:#dc2626;">-₹28.00</td></tr>
              <tr><td>AI + Voice + Macro COGS</td><td>₹0.71/mo × 12 months (Sarvam + Flash LLM)</td><td class="num" style="color:#dc2626;">-₹8.52</td></tr>
              <tr class="hi"><td><strong>Net Year-1 Margin / User</strong></td><td><strong>~4.9× return on CAC + AI COGS</strong></td><td class="num"><strong>+₹143.48</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card card-blue" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div class="c-title">Groww Value Without Working Against User Interest</div>
            <ul class="clean">
              <li><strong>Zero Fee Drag on Goal Corpus:</strong> 0% commission Direct Liquid/Debt/Index funds protect 100% of short-term accrual (avoiding MF Prime Regular-plan conflict).</li>
              <li><strong>30-Year Compounding Flywheel:</strong> Mirrors Groww’s FY22 cohort where AUM/user grew <strong>5.3× by FY26</strong>—capturing earners at age 22 creates lifetime wealth equity.</li>
              <li><strong>F&amp;O Harm Reduction:</strong> Redirecting loss-making youth from derivatives (88–91% loss rate) into goal pots boosts long-term platform survival &amp; NPS.</li>
            </ul>
          </div>
          <div style="font-size:10.5px; color:#1e3a8a; font-weight:700;">Yr-1 Portfolio AUM = ₹7,560 Cr | Yr-2 Target AUM = ₹38,000+ Cr</div>
        </div>
      </div>
    </div>
    ${ftr(4, 5, 'Pilot & unit-economic model anchored on Groww FY26 Annual Report CAC & 5.3x cohort AUM benchmarks.', true)}
  </div>
  `,

  // A5: ASSUMPTIONS & FULL DATA CITATIONS
  `
  <div class="slide appx">
    <div class="s-hdr">
      <div>
        <div class="s-kicker">Appendix A5 · Assumptions &amp; Verified Sources</div>
        <div class="s-title">Complete Modeling Assumptions &amp; Primary Data Citations</div>
      </div>
      <span class="s-tag">Strict Guideline Compliance</span>
    </div>
    <div class="content">
      <div class="row cols-2">
        <div class="card">
          <div class="c-title">Explicit Modeling Assumptions</div>
          <ul class="clean">
            <li><strong>Compounding &amp; Tax (Case Rules):</strong> Annual compounding <code>r_m = (1+R)^(1/12)-1</code>, beginning-of-month SIP; taxes (20% Eq STCG / slab Debt) &amp; exit loads excluded in base run (sensitivity in App. A1).</li>
            <li><strong>Asset Parameters:</strong> Savings 3.0% (0% vol); Debt MF 7.0% (0.8% vol); Equity MF calibrated via GBM to Nifty 50 (12% CAGR, 17.5% annualized vol → ~21% 1Y loss probability).</li>
            <li><strong>Aarav Inputs:</strong> ₹40k initial, ₹3k/mo base (Plan B +₹350/mo = ₹12/day), bike ₹1.20L @ 5% CPI → ₹1.323L at M24; separate emergency fund intact.</li>
            <li><strong>AI Costing:</strong> 85% deterministic rules, 6 LLM events/MAU/mo, 20% voice usage via Sarvam AI INR tiers.</li>
          </ul>
        </div>
        <div class="card">
          <div class="c-title">Problem Statement &amp; Primary Industry Sources</div>
          <table class="tbl">
            <thead><tr><th>Source</th><th>Key Verified Statistic Used</th></tr></thead>
            <tbody>
              <tr><td><strong>Groww FY26 / Q1 FY27</strong><br/><em>(Business Today, Indian TV)</em></td><td>22M transacting, 17M active, ₹3.6L Cr assets, 84% non-top-6, 43% new SIPs, 80%+ organic CAC, 5.3× AUM growth</td></tr>
              <tr><td><strong>Groww AI &amp; Product</strong><br/><em>(Lapaas, Bus. Std, FPJ)</em></td><td>GR-1 (20+ langs, 15% regional, ~20% voice), MF Prime (Regular-plan switch), Groww Next daily/weekly SIPs</td></tr>
              <tr><td><strong>SEBI &amp; Depositories</strong><br/><em>(Anand Rathi / SEBI ’26)</em></td><td>25.7 Cr demat (Jun ’26), 88–91% F&amp;O trader loss rate, 6.7% HH MF penetration, SEBI RIA &amp; Cat 1/2 EOP rules</td></tr>
              <tr><td><strong>RBI, MoSPI, AMFI, PLFS</strong><br/><em>(2025–2026 Releases)</em></td><td>RBI Repo 6.00%; SBI/HDFC 2.50% savings; Nov ’26 CPI 6.17%; AMFI Oct/Nov ’26 stoppage 116.7%/102.5%; PLFS 23.6% salaried; NPCI 554.9M UPI</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="c-title">Submission Guidelines Compliance Verification Checklist</div>
        <div class="row cols-4" style="gap:10px;">
          <div class="card card-mint" style="padding:8px;"><strong style="font-size:10.5px;">✓ Slide Limits</strong><div style="font-size:10px; margin-top:2px;">Exact 12 Main Slides + 5 Appendix Slides (16:9 widescreen PDF).</div></div>
          <div class="card card-mint" style="padding:8px;"><strong style="font-size:10.5px;">✓ Aarav &amp; 3+ Scenarios</strong><div style="font-size:10px; margin-top:2px;">Starting plan + Q1 answer + all 5 scenarios + Macro #5 simulated.</div></div>
          <div class="card card-mint" style="padding:8px;"><strong style="font-size:10.5px;">✓ Wireframes + Demo</strong><div style="font-size:10px; margin-top:2px;">Approval screen &amp; zero-login prototype link on Slide 12.</div></div>
          <div class="card card-mint" style="padding:8px;"><strong style="font-size:10.5px;">✓ Sources &amp; Assumptions</strong><div style="font-size:10px; margin-top:2px;">Every metric sourced; compounding &amp; return assumptions stated.</div></div>
        </div>
      </div>

      <div class="card card-amber" style="padding:10px 14px;">
        <strong style="font-size:11px; color:#92400e;">MANDATORY EXERCISE DISCLAIMER:</strong>
        <span style="font-size:11px; color:#78350f;"> All figures, asset return assumptions, Monte Carlo distributions, and scenario outputs in this deck and appendix are strictly hypothetical for the UDGAM ’27 PMx Round 1 case exercise. They do not constitute financial forecasts, return guarantees, or SEBI-regulated investment advice.</span>
      </div>
    </div>
    ${ftr(5, 5, 'Every statistic in Deck & Appendix traced to primary 2026 disclosures or explicit simulation models.', true)}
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

console.log('Generated HTML decks successfully:', {
  mainSlides: MAIN_SLIDES.length,
  appendixSlides: APPENDIX_SLIDES.length,
  totalCombined: MAIN_SLIDES.length + APPENDIX_SLIDES.length
});
