/* ==========================================================================
   DYNAMIC REAL DATA SVG CHART GENERATOR
   ========================================================================== */
function renderDynamicWaveChart(days, width = 650, height = 210) {
  if (!days || !days.length) {
    return `<div class="muted small" style="text-align:center; padding:50px;">No sales recorded in the past 14 days</div>`;
  }

  const maxSales = Math.max(...days.map(d => +d.Total || 0), 100);
  const maxBills = Math.max(...days.map(d => +d.Bills || 0), 5);
  const padX = 20;
  const padY = 25;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;
  const step = plotW / (days.length - 1);

  // Compute exact coordinate points for Sales curve
  const salesPoints = days.map((d, i) => {
    const x = padX + i * step;
    const y = padY + plotH - ((+d.Total || 0) / maxSales) * plotH;
    return { x, y, val: +d.Total || 0, date: d.Day, label: d.Weekday.slice(0, 3) };
  });

  // Compute exact coordinate points for Bills curve
  const billsPoints = days.map((d, i) => {
    const x = padX + i * step;
    const y = padY + plotH - ((+d.Bills || 0) / maxBills) * (plotH * 0.75);
    return { x, y, val: +d.Bills || 0 };
  });

  function smoothPath(pts) {
    if (pts.length < 2) return '';
    let path = `M ${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx1 = p0.x + (p1.x - p0.x) / 2;
      const cy1 = p0.y;
      const cx2 = p0.x + (p1.x - p0.x) / 2;
      const cy2 = p1.y;
      path += ` C ${cx1},${cy1} ${cx2},${cy2} ${p1.x},${p1.y}`;
    }
    return path;
  }

  const salesLine = smoothPath(salesPoints);
  const salesArea = `${salesLine} L ${salesPoints[salesPoints.length - 1].x},${height} L ${salesPoints[0].x},${height} Z`;

  const billsLine = smoothPath(billsPoints);
  const billsArea = `${billsLine} L ${billsPoints[billsPoints.length - 1].x},${height} L ${billsPoints[0].x},${height} Z`;

  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="width:100%; height:100%;">
      <defs>
        <linearGradient id="dynSalesGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5b52f9" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#5b52f9" stop-opacity="0.0"/>
        </linearGradient>
        <linearGradient id="dynBillsGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f43f72" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#f43f72" stop-opacity="0.0"/>
        </linearGradient>
      </defs>

      <!-- Background Grid lines -->
      <line x1="0" y1="${padY}" x2="${width}" y2="${padY}" stroke="rgba(140,160,190,0.12)" stroke-dasharray="4"/>
      <line x1="0" y1="${padY + plotH / 2}" x2="${width}" y2="${padY + plotH / 2}" stroke="rgba(140,160,190,0.12)" stroke-dasharray="4"/>
      <line x1="0" y1="${height - padY}" x2="${width}" y2="${height - padY}" stroke="rgba(140,160,190,0.12)"/>

      <!-- Area Fills -->
      <path d="${salesArea}" fill="url(#dynSalesGrad)"/>
      <path d="${billsArea}" fill="url(#dynBillsGrad)"/>

      <!-- Smooth Line Strokes -->
      <path d="${billsLine}" fill="none" stroke="#f43f72" stroke-width="2.5" stroke-linecap="round"/>
      <path d="${salesLine}" fill="none" stroke="#5b52f9" stroke-width="3.5" stroke-linecap="round"/>

      <!-- Dynamic Data Nodes with Native Tooltip -->
      ${salesPoints.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="4" fill="#ffffff" stroke="#5b52f9" stroke-width="2.5" class="chart-interactive-dot">
          <title>${p.date} (${p.label}): LKR ${p.val.toFixed(2)}</title>
        </circle>
      `).join('')}
    </svg>
  `;
}

/* ==========================================================================
   VIEW 1: EXECUTIVE DASHBOARD (COMPREHENSIVE & DYNAMIC REAL DATA)
   ========================================================================== */
async function vDashboard() {
  const data = await call('dashboard:overview');
  const isSub = sub?.subEnabled !== false;
  const b = sub?.bankDetails || {};
  const currentDueDay = sub?.dueDay || 25;
  const curPeriod = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
  const isFreeMonth = sub?.freeMonth && curPeriod <= sub.freeMonth;

  const totalCatRevenue = data.categorySales?.reduce((s, c) => s + (+c.Total || 0), 0) || 1;
  const catColors = ['#5b52f9', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#8b5cf6'];

  const cashMethod = data.paymentMethods?.find(m => m.Method === 'Cash') || { Bills: 0, Total: 0 };
  const cardMethod = data.paymentMethods?.find(m => m.Method === 'Card') || { Bills: 0, Total: 0 };
  const totalPayMethodRevenue = (+cashMethod.Total || 0) + (+cardMethod.Total || 0) || 1;
  const cashShare = Math.round(((+cashMethod.Total || 0) / totalPayMethodRevenue) * 100);
  const cardShare = 100 - cashShare;

  $('#view').innerHTML = `
    <div class="dash-layout-grid">
      <!-- Row 1: Top 4 Executive KPI Cards -->
      <div class="top-stats-row">
        <!-- Card 1: Today's Revenue -->
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">${t('currentBalance')}</span>
            <div class="stat-main-number coral">${fmt(data.todaySales)}</div>
            <span class="stat-trend-sub">${data.todayBills} ${t('bills')} · Disc: ${fmt(data.todayDiscount)}</span>
          </div>
          <div class="stat-sparkline-box">
            <svg viewBox="0 0 90 48">
              <path d="M 0,40 Q 20,38 35,28 T 65,15 T 90,8 L 90,48 L 0,48 Z" fill="rgba(244,63,114,0.15)"/>
              <path d="M 0,40 Q 20,38 35,28 T 65,15 T 90,8" fill="none" stroke="#f43f72" stroke-width="2.5"/>
            </svg>
          </div>
        </div>

        <!-- Card 2: Monthly Sales & Average Order Value -->
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">${t('latestIncome')}</span>
            <div class="stat-main-number green">+ ${fmt(data.monthSales)}</div>
            <span class="stat-trend-sub">AOV: ${fmt(data.aov)} (${data.monthBills} bills)</span>
          </div>
          <div class="stat-sparkline-box">
            <svg viewBox="0 0 90 48">
              <path d="M 0,42 Q 25,40 45,22 T 70,18 T 90,6 L 90,48 L 0,48 Z" fill="rgba(16,185,129,0.15)"/>
              <path d="M 0,42 Q 25,40 45,22 T 70,18 T 90,6" fill="none" stroke="#10b981" stroke-width="2.5"/>
            </svg>
          </div>
        </div>

        <!-- Card 3: Inventory Valuation & Stock Units -->
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">${t('inventoryValuation')}</span>
            <div class="stat-main-number purple">${fmt(data.totalValuation)}</div>
            <span class="stat-trend-sub">${data.totalUnits} units across ${data.totalItems} items</span>
          </div>
          <div class="stat-sparkline-box">
            <svg viewBox="0 0 90 48">
              <path d="M 0,38 Q 20,40 40,25 T 65,30 T 90,10 L 90,48 L 0,48 Z" fill="rgba(91,82,249,0.15)"/>
              <path d="M 0,38 Q 20,40 40,25 T 65,30 T 90,10" fill="none" stroke="#5b52f9" stroke-width="2.5"/>
            </svg>
          </div>
        </div>

        <!-- Card 4: Due Calendar (Subscription Mode) OR Lifetime Ownership Badge (One-Payment Mode) -->
        ${isSub ? `
        <div class="due-calendar-card">
          <div class="due-cal-header">
            <span>${new Date().toLocaleDateString(lang === 'si' ? 'si-LK' : 'en-US', { weekday: 'long' })}</span>
            <span class="muted">${t('dueTag')}</span>
          </div>
          <div style="font-size:10.5px; color:var(--text-muted); margin:4px 0 6px; display:flex; justify-content:space-between; align-items:center;">
            <span>📅 Installed: <b>${sub?.installedOn || '—'}</b></span>
            <span class="pill ${isFreeMonth ? 'ok' : 'info'}" style="font-size:9px; padding:1px 6px;">${isFreeMonth ? 'FREE MONTH' : 'ACTIVE'}</span>
          </div>
          <div class="due-cal-days">
            <div class="cal-day-cell"><span>22</span><span>Thu</span></div>
            <div class="cal-day-cell"><span>23</span><span>Fri</span></div>
            <div class="cal-day-cell"><span>24</span><span>Sat</span></div>
            <div class="cal-day-cell active-due"><span>25</span><span>DUE</span></div>
            <div class="cal-day-cell"><span>26</span><span>Mon</span></div>
            <div class="cal-day-cell"><span>27</span><span>Tue</span></div>
            <div class="cal-day-cell"><span>28</span><span>Wed</span></div>
          </div>
        </div>
        ` : `
        <div class="fin-stat-card" style="border-left: 5px solid var(--accent-lime); background: radial-gradient(ellipse at top right, rgba(16,185,129,0.08), transparent 70%);">
          <div class="stat-text-col" style="width:100%;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="stat-label-title">License Status</span>
              <span class="pill ok" style="font-size:9.5px; font-weight:800;">PERPETUAL</span>
            </div>
            <div class="stat-main-number" style="color:var(--accent-lime); font-size:19px; margin:4px 0;">💎 Lifetime License</div>
            <span class="stat-trend-sub" style="color:var(--text-main); font-weight:700;">One-Time Project · Full Access</span>
            <div style="font-size:10.5px; color:var(--text-dim); margin-top:4px;">Installed: <b>${sub?.installedOn || 'Active'}</b> · Zero Recurring Fees</div>
          </div>
        </div>
        `}
      </div>

      <!-- Row 2: 3 Columns (Dynamic Real-Data Wave Chart + Center Column + History) -->
      <div class="dash-middle-row">
        <!-- 1. Revenue Real-Data Dynamic Waves Chart -->
        <div class="chart-panel-card">
          <div class="chart-panel-header">
            <div>
              <h3 class="chart-title">${t('revenueChartTitle')}</h3>
              <div class="chart-legends" style="margin-top:4px;">
                <span><span class="legend-dot sales"></span> ${t('salesLegend')}</span>
                <span><span class="legend-dot bills"></span> ${t('billsLegend')}</span>
              </div>
            </div>
            <span class="small muted" style="background:var(--bg-input); padding:4px 10px; border-radius:8px;">
              Live Database Stream · ${data.trendDays?.length || 14} Days
            </span>
          </div>

          <!-- Dynamic SVG Wave generated with exact SQL coordinates -->
          <div class="svg-wave-chart-wrap">
            ${renderDynamicWaveChart(data.trendDays)}
          </div>

          <!-- Real Dates on X-Axis -->
          <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-dim); padding-top:4px;">
            ${data.trendDays?.slice(-7).map(d => `<span>${d.Day.slice(5)}</span>`).join('')}
          </div>
        </div>

        <!-- 2. Middle Panel: Super Admin Bank Card (Subscription Mode) OR Perpetual Ownership Shield (Lifetime Mode) -->
        ${isSub ? `
        <div class="bank-showcase-panel">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('myCardsTitle')}</h3>
            <button class="btn btn-sm btn-ghost" id="dashViewBankBtn">Details</button>
          </div>

          <!-- Purple Credit Card Element -->
          <div class="superadmin-credit-card">
            <div class="card-hologram-shine"></div>
            <div class="card-top-row">
              <span class="card-brand-label">SUPER ADMIN / VENDOR</span>
              <span class="card-subscription-tag">${t('dueTag')}</span>
            </div>
            <div class="card-number-row">
              <span id="dashCardAccNo">${esc(b.accNumber || '8030194935')}</span>
              <button type="button" class="btn-card-copy" id="dashCardCopyBtn">
                <svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                <span>${t('copy')}</span>
              </button>
            </div>
            <div class="card-bottom-row">
              <div>
                <div style="font-size:9.5px; opacity:0.8;">CARD HOLDER</div>
                <div class="card-holder-name">${esc(b.accName || 'H.A AMAN MANTHIRA HAPUARACHCHI')}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:9.5px; opacity:0.8;">BANK & BRANCH</div>
                <b>${esc(b.bankName || 'Commercial Bank')}</b> · <span>${esc(b.bankBranch || 'Gampaha')}</span>
              </div>
            </div>
          </div>

          <!-- Meta rows below credit card -->
          <div class="bank-info-meta-list">
            <div class="bank-meta-item">
              <span class="bank-meta-label">Bank:</span>
              <span class="bank-meta-val">${esc(b.bankName || 'Commercial Bank')}</span>
            </div>
            <div class="bank-meta-item">
              <span class="bank-meta-label">Account Name:</span>
              <span class="bank-meta-val">${esc(b.accName || 'H.A Aman Manthira Hapuarachchi')}</span>
            </div>
            <div class="bank-meta-item">
              <span class="bank-meta-label">Branch:</span>
              <span class="bank-meta-val">${esc(b.bankBranch || 'Gampaha')}</span>
            </div>
          </div>

          <!-- Activation / Renewal Code Section -->
          <div class="dash-code-box ${isFreeMonth ? 'free-month-box' : sub?.state === 'warning' ? 'warn-box' : sub?.state === 'locked' ? 'lock-box' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <div style="display:flex; align-items:center; gap:6px;">
                <span style="font-size:14px;">${isFreeMonth ? '🎉' : '🔑'}</span>
                <b style="font-size:12px; font-weight:700;">${isFreeMonth ? t('freeInstallMonth') : t('enterCode')}</b>
              </div>
              <span class="pill ${isFreeMonth ? 'ok' : sub?.state === 'warning' ? 'warn' : sub?.state === 'locked' ? 'bad' : 'ok'}" style="font-size:9.5px; padding:1px 6px;">
                ${isFreeMonth ? 'FREE PERIOD' : sub?.state === 'warning' ? 'PAYMENT DUE' : sub?.state === 'locked' ? 'LOCKED' : 'ACTIVE'}
              </span>
            </div>
            <p class="small muted" style="margin:0 0 10px; font-size:11px; line-height:1.4;">
              ${isFreeMonth 
                ? `System installed on <b>${sub.installedOn}</b>. This installation month (${sub.freeMonth}) is completely free — no codes or payments required! First monthly subscription begins on <b>${sub.nextDue || 'next month'}</b>.`
                : sub?.state === 'warning'
                ? `Pay fee (${fmt(sub.fee)}) to the bank above, then enter the code from your vendor to clear warning.`
                : `Enter vendor activation code after monthly transfer to extend subscription and keep terminal active.`}
            </p>
            <form id="dashActivationForm" style="display:flex; gap:6px;">
              <input 
                id="dashCodeInput" 
                class="dash-code-inp" 
                placeholder="${isFreeMonth ? 'Optional advance code' : t('codePlaceholder')}" 
                maxlength="24" 
                autocomplete="off"
                ${isFreeMonth ? '' : 'required'}
              >
              <button type="submit" class="btn btn-primary btn-sm" id="dashCodeSubmitBtn" style="white-space:nowrap; padding:0 12px; font-weight:700;">
                ${t('activateCode')}
              </button>
            </form>
          </div>
        </div>
        ` : `
        <div class="panel-card" style="display:flex; flex-direction:column; justify-content:space-between; border:1px solid rgba(16,185,129,0.25); background:radial-gradient(ellipse at top left, rgba(16,185,129,0.06), transparent 70%);">
          <div>
            <div class="panel-header-row" style="margin-bottom:12px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:22px;">💎</span>
                <div>
                  <h3 class="panel-heading" style="margin:0;">Lifetime Software License</h3>
                  <small class="muted">Perpetual Standalone Edition</small>
                </div>
              </div>
              <span class="pill ok" style="font-size:10px; font-weight:800;">VERIFIED</span>
            </div>

            <div style="background:var(--bg-input); border-radius:14px; padding:14px; border:1px solid var(--border-light); margin-bottom:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <span style="font-size:11px; font-weight:800; color:var(--accent-lime); text-transform:uppercase; letter-spacing:0.5px;">✓ One-Payment Project</span>
                <span class="small muted">Installed: ${sub?.installedOn || 'Active'}</span>
              </div>
              <div style="font-size:13.5px; font-weight:800; color:var(--text-main); margin-bottom:3px;">
                Permanent Station Ownership
              </div>
              <small class="muted" style="display:block; font-size:11.5px; line-height:1.45;">
                This POS software is licensed as a one-time payment project. Monthly renewals and recurring subscription requirements are completely disabled.
              </small>
            </div>

            <div style="display:flex; flex-direction:column; gap:8px; font-size:12px;">
              <div style="display:flex; justify-content:space-between; padding:5px 0; border-bottom:1px solid var(--border-light);">
                <span class="muted">License Type:</span>
                <b style="color:var(--accent-lime);">Perpetual Lifetime Ownership</b>
              </div>
              <div style="display:flex; justify-content:space-between; padding:5px 0; border-bottom:1px solid var(--border-light);">
                <span class="muted">Recurring Fees:</span>
                <b>None (0.00 LKR / Free forever)</b>
              </div>
              <div style="display:flex; justify-content:space-between; padding:5px 0;">
                <span class="muted">System Access:</span>
                <span style="color:var(--accent-lime); font-weight:700;">● 100% Unlocked</span>
              </div>
            </div>
          </div>

          <div style="margin-top:14px; padding:10px 12px; background:rgba(16,185,129,0.08); border-radius:10px; border:1px solid rgba(16,185,129,0.2); font-size:11px; color:var(--text-muted); display:flex; align-items:center; gap:8px;">
            <span>🛡️</span>
            <span>All cashier POS billing, inventory, GRN, barcode sticker printing and reporting are permanently active.</span>
          </div>
        </div>
        `}

        <!-- 3. History / Recent Transactions Column with Payment Badges -->
        <div class="history-panel-card">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('historyTitle')}</h3>
            <span class="small muted">${t('today')}</span>
          </div>

          <input class="history-search-input" id="histSearch" placeholder="Search invoices…">

          ${isSub ? `
          <!-- Upcoming Subscription Payment Notice on 25th (Subscription Mode Only) -->
          <div style="background:var(--brand-light); border-radius:12px; padding:10px 12px; display:flex; flex-direction:column; gap:2px;">
            <span style="font-size:10.5px; font-weight:800; color:var(--brand); text-transform:uppercase;">${t('upcomingPayments')}</span>
            <b style="font-size:12px; color:var(--text-main);">${t('softwareSubDue')}</b>
          </div>
          ` : ''}

          <div class="history-list-stream" id="histStream">
            ${data.recentSales.length ? data.recentSales.map(s => `
              <div class="history-item-row">
                <div>
                  <h5 class="history-item-title">${esc(s.InvoiceNo)}</h5>
                  <p class="history-item-time">${esc(s.Cashier)} · ${new Date(s.CreatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div style="text-align:right;">
                  <span class="pill ${s.PaymentMethod === 'Card' ? 'info' : 'ok'}" style="font-size:9.5px; padding:1px 6px;">${esc(s.PaymentMethod || 'Cash')}</span>
                  <div class="history-amount-badge">+${fmt(s.Total).replace('LKR ', '')}</div>
                </div>
              </div>
            `).join('') : `<div class="muted small" style="text-align:center; padding:20px;">${t('noData')}</div>`}
          </div>
        </div>
      </div>

      <!-- Row 3: Best Selling Items (Today / Weekly / Monthly Switcher) & Category Breakdown -->
      <div class="dash-bottom-row" style="grid-template-columns: 1.35fr 1fr; margin-bottom: 20px;">
        <!-- 1. Best Selling Items Panel -->
        <div class="best-selling-panel">
          <div class="best-selling-header">
            <div>
              <div style="display:flex; align-items:center; gap:8px;">
                <h3 class="panel-heading" style="margin:0;">🏆 ${t('bestSelling')}</h3>
                <span class="pill ok" style="font-size:10px; font-weight:800;">TOP REVENUE</span>
              </div>
              <small class="muted">${t('bestSellingSub')}</small>
            </div>

            <!-- Timeframe Pill Switcher -->
            <div class="timeframe-pill" id="bestSellingTimeframe">
              <button type="button" class="timeframe-btn active" data-timeframe="today">⚡ ${t('timeToday')}</button>
              <button type="button" class="timeframe-btn" data-timeframe="weekly">📅 ${t('timeWeek')}</button>
              <button type="button" class="timeframe-btn" data-timeframe="monthly">📊 ${t('timeMonth')}</button>
            </div>
          </div>

          <!-- Dynamic Best Selling Stream Container -->
          <div id="bestSellingContainer" class="best-selling-list">
          </div>
        </div>

        <!-- 2. Category Sales Multi-color Breakdown -->
        <div class="panel-card" style="display:flex; flex-direction:column; gap:14px;">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('categorySales')}</h3>
            <span class="small muted">${data.categorySales?.length || 0} Categories</span>
          </div>

          ${data.categorySales?.length ? `
            <div style="display:flex; flex-direction:column; gap:12px;">
              <!-- Multi-color Progress Strip -->
              <div style="display:flex; height:12px; border-radius:99px; overflow:hidden; background:var(--bg-input);">
                ${data.categorySales.map((c, i) => {
                  const pct = Math.max(2, Math.round(((+c.Total || 0) / totalCatRevenue) * 100));
                  return `<div style="width:${pct}%; background:${catColors[i % catColors.length]};" title="${c.Category}: ${pct}% (${fmt(c.Total)})"></div>`;
                }).join('')}
              </div>

              <!-- Category Grid -->
              <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:10px;">
                ${data.categorySales.map((c, i) => {
                  const pct = Math.round(((+c.Total || 0) / totalCatRevenue) * 100);
                  return `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:var(--bg-input); border-radius:10px;">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="width:8px; height:8px; border-radius:50%; background:${catColors[i % catColors.length]}; flex-shrink:0;"></span>
                        <b style="font-size:12.5px;">${esc(c.Category)}</b>
                      </div>
                      <div style="text-align:right;">
                        <b style="font-size:12px; color:var(--brand);">${fmt(c.Total)}</b>
                        <span class="muted small" style="display:block;">${pct}% (${c.Qty} items)</span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : `<div class="muted small" style="text-align:center; padding:20px;">No category sales records in past 30 days</div>`}
        </div>
      </div>

      <!-- Row 4: Cash vs Card Payment Split & Staff Leaderboard -->
      <div class="dash-bottom-row" style="grid-template-columns: 1fr 1fr;">
        <!-- Cash vs Card Payment Split -->
        <div class="panel-card" style="display:flex; flex-direction:column; gap:14px;">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('paymentBreakdown')}</h3>
          </div>

          <div style="display:flex; gap:12px;">
            <div style="flex:1; padding:14px; background:var(--bg-input); border-radius:14px; border:1px solid var(--border-card);">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <b style="font-size:12px; color:var(--accent-lime);">💵 CASH</b>
                <span class="pill ok" style="font-size:10px;">${cashShare}%</span>
              </div>
              <div style="font-size:18px; font-weight:800; margin:6px 0;">${fmt(cashMethod.Total)}</div>
              <small class="muted">${cashMethod.Bills} transactions</small>
            </div>

            <div style="flex:1; padding:14px; background:var(--bg-input); border-radius:14px; border:1px solid var(--border-card);">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <b style="font-size:12px; color:var(--brand);">💳 CARD</b>
                <span class="pill info" style="font-size:10px;">${cardShare}%</span>
              </div>
              <div style="font-size:18px; font-weight:800; margin:6px 0;">${fmt(cardMethod.Total)}</div>
              <small class="muted">${cardMethod.Bills} transactions</small>
            </div>
          </div>
        </div>

        <!-- Staff Performance Leaderboard -->
        <div class="panel-card" style="display:flex; flex-direction:column; gap:12px;">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('staffLeaderboard')}</h3>
            <span class="small muted">${data.cashiers?.length || 0} Staff</span>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            ${data.cashiers?.length ? data.cashiers.map(c => `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:var(--bg-input); border-radius:10px; font-size:12px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span style="font-size:16px;">👤</span>
                  <b>${esc(c.Cashier)}</b>
                </div>
                <div>
                  <b style="color:var(--brand);">${fmt(c.Total)}</b> <span class="muted small">(${c.Bills} bills)</span>
                </div>
              </div>
            `).join('') : '<div class="muted small" style="text-align:center; padding:18px;">No staff sales yet</div>'}
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach Dashboard events & Best Selling Items interactive switcher
  let activeTimeframe = 'today';
  if (!data.topItemsToday?.length && (data.topItemsWeekly?.length || data.topItemsMonthly?.length)) {
    activeTimeframe = data.topItemsWeekly?.length ? 'weekly' : 'monthly';
  }

  const renderBestSellingList = (tf) => {
    const list = tf === 'today' ? (data.topItemsToday || []) 
               : tf === 'weekly' ? (data.topItemsWeekly || []) 
               : (data.topItemsMonthly || []);
    const container = $('#bestSellingContainer');
    if (!container) return;

    // Toggle active timeframe pill button
    document.querySelectorAll('.timeframe-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.timeframe === tf);
    });

    if (!list.length) {
      container.innerHTML = `
        <div style="text-align:center; padding:34px 16px; background:var(--bg-input); border-radius:14px; border:1px dashed var(--border-light);">
          <div style="font-size:32px; margin-bottom:8px;">🛍️</div>
          <b style="font-size:13.5px; color:var(--text-main);">${t('noTopSales')}</b>
          <p class="small muted" style="margin:5px 0 0; font-size:11.5px;">New sales transactions completed at the POS terminal will automatically rank here in real time.</p>
        </div>
      `;
      return;
    }

    const maxTotal = Math.max(...list.map(x => +x.Total || 0), 1);

    container.innerHTML = list.map((item, idx) => {
      const rank = idx + 1;
      const rankCls = rank === 1 ? 'rank-gold' : rank === 2 ? 'rank-silver' : rank === 3 ? 'rank-bronze' : 'rank-other';
      const rankLabel = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
      const icon = catIcon(item.Category);
      const pct = Math.max(10, Math.round(((+item.Total || 0) / maxTotal) * 100));

      return `
        <div class="best-selling-row">
          <div style="display:flex; align-items:center; gap:10px; min-width:0; flex:1;">
            <div class="rank-medal-badge ${rankCls}">${rankLabel}</div>
            <div class="best-item-icon">${icon}</div>
            <div class="best-item-details">
              <span class="best-item-name" title="${esc(item.Name)}">${esc(item.Name)}</span>
              <div class="best-item-meta">
                <span class="pill info" style="font-size:9.5px; padding:1px 6px;">${esc(item.Category || 'General')}</span>
                <span><b>${item.Qty}</b> ${t('unitsSold')}</span>
                ${item.Bills ? `<span>· ${item.Bills} ${t('bills')}</span>` : ''}
              </div>
            </div>
          </div>

          <div class="best-item-rev-col">
            <span class="best-item-rev">${fmt(item.Total)}</span>
            <div class="best-progress-track" title="${pct}% of top seller volume">
              <div class="best-progress-fill" style="width:${pct}%;"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  };

  renderBestSellingList(activeTimeframe);

  document.querySelectorAll('.timeframe-btn').forEach(btn => {
    btn.onclick = () => {
      activeTimeframe = btn.dataset.timeframe;
      renderBestSellingList(activeTimeframe);
    };
  });

  if ($('#dashViewBankBtn')) $('#dashViewBankBtn').onclick = showBankModal;
  if ($('#dashCardCopyBtn')) {
    $('#dashCardCopyBtn').onclick = () => {
      navigator.clipboard.writeText((b.accNumber || '8030194935').replace(/\s+/g, ''));
      toast(t('copied'));
    };
  }

  const dashCodeForm = $('#dashActivationForm');
  if (dashCodeForm) {
    dashCodeForm.onsubmit = async e => {
      e.preventDefault();
      const inp = $('#dashCodeInput');
      const code = (inp.value || '').trim();
      if (!code) return;
      const btn = $('#dashCodeSubmitBtn');
      btn.disabled = true;
      btn.textContent = 'Verifying…';
      try {
        const res = await call('sub:redeemCode', { code });
        toast(t('codeSuccess', { p: res.period }));
        inp.value = '';
        await refreshSub();
        vDashboard();
      } catch (err) {
        toast(err.message, 1);
        btn.disabled = false;
        btn.textContent = t('activateCode');
        await refreshSub();
      }
    };
  }

  $('#histSearch').oninput = e => {
    const q = e.target.value.toLowerCase();
    const rows = data.recentSales.filter(s => (s.InvoiceNo + s.Cashier).toLowerCase().includes(q));
    $('#histStream').innerHTML = rows.map(s => `
      <div class="history-item-row">
        <div>
          <h5 class="history-item-title">${esc(s.InvoiceNo)}</h5>
          <p class="history-item-time">${esc(s.Cashier)} · ${new Date(s.CreatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
        <div style="text-align:right;">
          <span class="pill ${s.PaymentMethod === 'Card' ? 'info' : 'ok'}" style="font-size:9.5px; padding:1px 6px;">${esc(s.PaymentMethod || 'Cash')}</span>
          <div class="history-amount-badge">+${fmt(s.Total).replace('LKR ', '')}</div>
        </div>
      </div>
    `).join('') || `<div class="muted small" style="text-align:center; padding:16px;">${t('noData')}</div>`;
  };

  // Super Admin: Birthday Surprise & 3 PM Banner Preview Widget
  if (me && me.role === A) {
    try {
      const staff = await call('users:birthdays').catch(() => []);
      const todayBdays = staff.filter(u => u.BirthDate && isTodayBirthday(u.BirthDate));
      const previewUser = todayBdays[0] || staff.find(u => u.BirthDate) || { FullName: 'Dilani Perera', Gender: 'Girl' };
      const bdayCard = document.createElement('div');
      bdayCard.className = 'panel-card bday-admin-preview-card';
      bdayCard.style.marginTop = '18px';
      bdayCard.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width:44px; height:44px; border-radius:12px; background:linear-gradient(135deg,#ec4899,#8b5cf6); color:#fff; display:flex; align-items:center; justify-content:center; font-size:22px; flex-shrink:0;">🎂</div>
            <div>
              <h3 style="margin:0; font-size:15.5px; font-weight:800;">Birthday Surprise &amp; 3:00 PM Banner Preview</h3>
              <small class="muted">
                ${todayBdays.length
                  ? `🎉 Today's Birthday: <b>${todayBdays.map(u => esc(u.FullName)).join(', ')}</b>`
                  : `Preview the animated login wish &amp; 3:00 PM global afternoon banner (${staff.filter(u => u.BirthDate).length} staff birthdays saved)`}
              </small>
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-secondary" id="dashPreviewBdayModal">🎁 Preview Surprise Wish</button>
            <button type="button" class="btn btn-sm btn-primary" id="dashPreviewBdayBanner">🍰 Preview 3 PM Banner</button>
            <button type="button" class="btn btn-sm btn-ghost" id="dashOpenBirthdays">🎂 All Birthdays →</button>
          </div>
        </div>
      `;
      $('#view').appendChild(bdayCard);
      $('#dashPreviewBdayModal').onclick = () => showBirthdaySurpriseModal(previewUser, true);
      $('#dashPreviewBdayBanner').onclick = () => showBirthdayAfternoonBanner(previewUser, true);
      $('#dashOpenBirthdays').onclick = () => go('birthdays');
    } catch {}

    // Super Admin: SMS Receipt Gateway API Configuration Card
    try {
      const smsCfg = await call('settings:getSms');
      const smsCard = document.createElement('div');
      smsCard.className = 'panel-card';
      smsCard.style.marginTop = '16px';
      smsCard.style.borderLeft = '4px solid #0ea5e9';
      smsCard.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width:42px; height:42px; border-radius:12px; background:linear-gradient(135deg,#0284c7,#06b6d4); color:#fff; display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0;">📩</div>
            <div>
              <h3 style="margin:0; font-size:15.5px; font-weight:800;">SMS Receipt Gateway (API Details)</h3>
              <small class="muted">Configure Sri Lankan SMS API (Notify.lk / Text.lk / Custom) to send digital bills to customer mobile numbers</small>
            </div>
          </div>
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:800; font-size:13px;">
            <input type="checkbox" id="dashSmsEnabled" ${smsCfg.smsEnabled ? 'checked' : ''} style="width:18px; height:18px; accent-color:var(--brand);">
            <span>${smsCfg.smsEnabled ? '🟢 Auto-SMS ON' : '⏸️ Auto-SMS OFF'}</span>
          </label>
        </div>

        <form id="dashSmsApiForm" style="display:flex; flex-direction:column; gap:10px;">
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px;">
            <div>
              <label class="form-label" style="font-size:11.5px; font-weight:700;">SMS Provider</label>
              <select id="dashSmsProvider" style="width:100%;">
                <option value="notify.lk" ${smsCfg.smsProvider === 'notify.lk' ? 'selected' : ''}>Notify.lk (Sri Lanka)</option>
                <option value="text.lk" ${smsCfg.smsProvider === 'text.lk' ? 'selected' : ''}>Text.lk (Sri Lanka)</option>
                <option value="custom" ${smsCfg.smsProvider === 'custom' ? 'selected' : ''}>Custom HTTP API</option>
              </select>
            </div>
            <div id="dashSmsUserWrap" class="${smsCfg.smsProvider === 'text.lk' ? 'hide' : ''}">
              <label class="form-label" style="font-size:11.5px; font-weight:700;">User ID ${smsCfg.smsProvider === 'notify.lk' ? '*' : '(Optional)'}</label>
              <input id="dashSmsUserId" type="text" value="${esc(smsCfg.smsUserId || '')}" placeholder="e.g. 12345">
            </div>
            <div>
              <label class="form-label" style="font-size:11.5px; font-weight:700;">API Key / Bearer Token *</label>
              <input id="dashSmsApiKey" type="password" value="${esc(smsCfg.smsApiKey || '')}" placeholder="Enter API Key">
            </div>
            <div>
              <label class="form-label" style="font-size:11.5px; font-weight:700;">Sender ID</label>
              <input id="dashSmsSenderId" type="text" value="${esc(smsCfg.smsSenderId || 'NotifyDEMO')}" placeholder="e.g. NotifyDEMO / AMECTAR">
            </div>
          </div>

          <div id="dashSmsCustomWrap" class="${smsCfg.smsProvider === 'custom' ? '' : 'hide'}">
            <label class="form-label" style="font-size:11.5px; font-weight:700;">Custom SMS Endpoint URL</label>
            <input id="dashSmsCustomUrl" type="text" value="${esc(smsCfg.smsCustomUrl || '')}" placeholder="https://api.example.com/sms/send">
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:4px;">
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              <input id="dashSmsTestPhone" type="text" placeholder="Test phone: 0771234567" style="width:190px;">
              <button type="button" class="btn btn-sm btn-secondary" id="btnDashTestSms">📤 Send Test SMS</button>
            </div>
            <button type="submit" class="btn btn-sm btn-primary" id="btnDashSaveSms">💾 Save API Details</button>
          </div>
        </form>
      `;
      $('#view').appendChild(smsCard);

      const provSel = $('#dashSmsProvider');
      provSel.onchange = () => {
        const p = provSel.value;
        $('#dashSmsUserWrap').classList.toggle('hide', p === 'text.lk');
        $('#dashSmsCustomWrap').classList.toggle('hide', p !== 'custom');
      };

      $('#dashSmsApiForm').onsubmit = async (e) => {
        e.preventDefault();
        const btn = $('#btnDashSaveSms');
        try {
          btn.disabled = true;
          await call('settings:saveSms', {
            smsEnabled: $('#dashSmsEnabled').checked,
            smsProvider: $('#dashSmsProvider').value,
            smsUserId: $('#dashSmsUserId').value.trim(),
            smsApiKey: $('#dashSmsApiKey').value.trim(),
            smsSenderId: $('#dashSmsSenderId').value.trim(),
            smsCustomUrl: $('#dashSmsCustomUrl').value.trim()
          });
          toast('✅ SMS Gateway API details saved!');
          vDashboard();
        } catch (err) {
          toast(err.message, 1);
          btn.disabled = false;
        }
      };

      $('#btnDashTestSms').onclick = async () => {
        const ph = $('#dashSmsTestPhone').value.trim();
        if (!ph) return toast('Enter a mobile number to test SMS', 1);
        const btn = $('#btnDashTestSms');
        try {
          btn.disabled = true;
          btn.textContent = '⏳ Sending…';
          // Save current form values first so test uses latest inputs
          await call('settings:saveSms', {
            smsEnabled: $('#dashSmsEnabled').checked,
            smsProvider: $('#dashSmsProvider').value,
            smsUserId: $('#dashSmsUserId').value.trim(),
            smsApiKey: $('#dashSmsApiKey').value.trim(),
            smsSenderId: $('#dashSmsSenderId').value.trim(),
            smsCustomUrl: $('#dashSmsCustomUrl').value.trim()
          });
          await call('sms:test', { phone: ph });
          toast(`✅ Test SMS sent to ${ph}!`);
        } catch (err) {
          toast(err.message, 1);
        } finally {
          btn.disabled = false;
          btn.textContent = '📤 Send Test SMS';
        }
      };
    } catch {}
  }
}

