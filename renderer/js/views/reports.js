/* ==========================================================================
   VIEW 5: REPORTS & ADVANCED BUSINESS INTELLIGENCE
   ========================================================================== */
const REPORTS = {
  daily: [
    'daily',
    () => [
      [t('date'), r => `<b style="font-size:13px;">${r.Day}</b>`],
      [t('bills'), r => `<span class="pill info">${r.Bills} bills</span>`],
      ['Gross Sales', r => fmt(+r.Total + (+r.Discount || 0))],
      ['Discounts', r => +r.Discount ? `<span style="color:var(--bad);">- ${fmt(r.Discount)}</span>` : '—'],
      ['Net Revenue', r => `<b style="color:var(--brand); font-size:14px;">${fmt(r.Total)}</b>`]
    ]
  ],
  items: [
    'itemwise',
    () => [
      [t('item'), r => `<b>${esc(r.Item)}</b>`],
      ['Category', r => `<span class="pill info">${esc(r.Category || 'General')}</span>`],
      [t('qtySold'), r => `<b>${r.Qty} units</b>`],
      ['Total Sales', r => `<b style="color:var(--brand);">${fmt(r.Total)}</b>`]
    ]
  ],
  cashiers: [
    'cashierwise',
    () => [
      [t('cashier'), r => `<b>${esc(r.Cashier)}</b>`],
      [t('bills'), r => `<span class="pill info">${r.Bills} bills</span>`],
      ['Avg Ticket (AOV)', r => fmt(r.AOV || (r.Bills ? r.Total / r.Bills : 0))],
      ['Total Collected', r => `<b style="color:var(--brand); font-size:14px;">${fmt(r.Total)}</b>`]
    ]
  ],
  grn: [
    'grnReport',
    () => [
      ['GRN Number', r => `<b style="color:var(--brand); font-family:monospace;">${esc(r.GrnNo)}</b>`],
      ['Supplier / Vendor', r => `<b>${esc(r.Supplier)}</b>`],
      ['Invoice / Ref', r => `<code style="font-size:11.5px;">${esc(r.InvoiceRef)}</code>`],
      ['Items Received', r => `<span class="pill ok">${r.ItemsCount} items (${r.TotalQty} units)</span>`],
      ['Received By', r => `<span class="small muted">${esc(r.ReceivedBy)}</span>`],
      [t('date'), r => r.Day],
      ['Total Purchase Cost', r => `<b style="font-size:13.5px;">${fmt(r.Total)}</b>`]
    ]
  ],
  grn_items: [
    'grnItemsReport',
    () => [
      ['Item Received', r => `<b>${esc(r.Item)}</b>`],
      ['Supplier', r => esc(r.Supplier)],
      ['GRN Ref', r => `<code style="font-size:11px;">${esc(r.GrnNo)}</code>`],
      ['Batch / Lot', r => `<span class="small muted">${esc(r.BatchNo || '—')}</span>`],
      ['Units', r => `<b>${r.Qty}</b>`],
      ['Unit Cost', r => fmt(r.UnitCost)],
      [t('date'), r => r.Day],
      ['Line Total', r => `<b style="font-size:13px;">${fmt(r.Total)}</b>`]
    ]
  ],
  returns: [
    'returnsReport',
    () => [
      ['Return Voucher', r => `<b style="color:var(--bad); font-family:monospace;">${esc(r.ReturnNo)}</b>`],
      ['Original Invoice', r => `<span class="pill info">${esc(r.InvoiceNo)}</span>`],
      ['Cashier', r => esc(r.Cashier)],
      ['Refund Method', r => `<span class="pill ${r.Method === 'Card' ? 'info' : 'ok'}">${esc(r.Method)}</span>`],
      ['Return Reason', r => `<span class="small muted">${esc(r.Reason)}</span>`],
      ['Returned Units', r => `${r.ItemsCount} items (${r.TotalQty} units)`],
      [t('date'), r => r.Day],
      ['Refund Amount', r => `<b style="color:var(--bad); font-size:13.5px;">${fmt(r.Total)}</b>`]
    ]
  ],
  supplier_returns: [
    'reportSupplierReturns',
    () => [
      ['Debit Note #', r => `<b style="color:var(--brand); font-family:monospace;">${esc(r.ReturnNo)}</b>`],
      ['Supplier / Vendor', r => `<b>${esc(r.Supplier)}</b>`],
      ['GRN Ref', r => `<code style="font-size:11.5px;">${esc(r.GrnNo)}</code>`],
      ['Return Reason', r => `<span class="small muted">${esc(r.Reason)}</span>`],
      ['Returned By', r => `<span class="small muted">${esc(r.ReturnedBy)}</span>`],
      ['Items Returned', r => `<span class="pill info">${r.ItemsCount} items (${r.TotalQty} units)</span>`],
      [t('date'), r => r.Day],
      ['Debit Total', r => `<b style="color:var(--brand); font-size:13.5px;">${fmt(r.Total)}</b>`]
    ]
  ],
  supplier_return_items: [
    'reportSupplierReturnItems',
    () => [
      ['Item Returned', r => `<b>${esc(r.Item)}</b>`],
      ['Supplier', r => esc(r.Supplier)],
      ['Debit Voucher', r => `<code style="font-size:11px;">${esc(r.ReturnNo)}</code>`],
      ['Batch No', r => `<span class="small muted">${esc(r.BatchNo)}</span>`],
      ['Reason', r => `<span class="small muted">${esc(r.Reason)}</span>`],
      ['Units', r => `<b>${r.Qty}</b>`],
      ['Unit Cost', r => fmt(r.UnitCost)],
      [t('date'), r => r.Day],
      ['Total Line Debit', r => `<b style="font-size:13px;">${fmt(r.Total)}</b>`]
    ]
  ],
  categories: [
    'categoryReport',
    () => [
      ['Product / Service Category', r => `<b style="font-size:13.5px;">${esc(r.Category)}</b>`],
      ['Bills Count', r => `<span class="pill info">${r.Bills} bills</span>`],
      ['Units Sold / Jobs', r => `<b>${r.Qty}</b>`],
      ['Revenue Total', r => `<b style="color:var(--brand); font-size:14px;">${fmt(r.Total)}</b>`]
    ]
  ],
  payments: [
    'paymentReport',
    () => [
      ['Payment Method', r => `<b style="font-size:13.5px;">${esc(r.Method)}</b>`],
      ['Transactions Count', r => `<span class="pill info">${r.Bills} transactions</span>`],
      ['Total Collected', r => `<b style="color:var(--brand); font-size:14px;">${fmt(r.Total)}</b>`]
    ]
  ],
  reloads: [
    'reloadsReport',
    () => [
      ['Invoice No', r => `<code style="font-size:11.5px; font-weight:800; color:var(--brand);">${esc(r.InvoiceNo || 'INV-' + String(r.Id).padStart(6, '0'))}</code>`],
      ['Reload / Bill Details', r => `<b>${esc(r.ItemName)}</b>`],
      ['Operator', r => {
        const n = (r.ItemName || '').toLowerCase();
        if (n.includes('dialog')) return '<span class="pill danger" style="background:#ffe4e6; color:#be123c; font-weight:800; display:inline-flex; align-items:center; gap:5px;"><img src="assets/telco/dialog.png" style="height:12px; background:#fff; padding:1px 3px; border-radius:3px;"> Dialog</span>';
        if (n.includes('mobitel')) return '<span class="pill info" style="background:#dbeafe; color:#1d4ed8; font-weight:800; display:inline-flex; align-items:center; gap:5px;"><img src="assets/telco/mobitel.png" style="height:12px; background:#fff; padding:1px 3px; border-radius:3px;"> Mobitel</span>';
        if (n.includes('airtel')) return '<span class="pill danger" style="background:#fee2e2; color:#b91c1c; font-weight:800; display:inline-flex; align-items:center; gap:5px;"><img src="assets/telco/airtel.png" style="height:12px; background:#fff; padding:1px 3px; border-radius:3px;"> Airtel</span>';
        if (n.includes('hutch')) return '<span class="pill warning" style="background:#ffedd5; color:#c2410c; font-weight:800; display:inline-flex; align-items:center; gap:5px;"><img src="assets/telco/hutch.png" style="height:12px; background:#fff; padding:1px 3px; border-radius:3px;"> Hutch</span>';
        return '<span class="pill neutral" style="font-weight:800;">⚡ Utility Bill</span>';
      }],
      [t('paymentMethod'), r => `<span class="pill neutral">${esc(r.PaymentMethod || 'Cash')}</span>`],
      ['Amount (LKR)', r => `<b style="font-size:13.5px;">${fmt(r.Amount)}</b>`],
      ['Est. Profit (4%)', r => `<b style="color:#10b981; font-size:13px;">+${fmt(r.Amount * 0.04)}</b>`],
      ['Cashier', r => `<span class="small muted">${esc(r.Cashier || 'Admin')}</span>`],
      [t('date'), r => `<span class="small muted">${r.Day}</span>`]
    ]
  ]
};

async function vReports() {
  const getDaysAgo = n => {
    const d = new Date(Date.now() - n * 864e5 - new Date().getTimezoneOffset() * 6e4);
    return d.toISOString().slice(0, 10);
  };
  const getStartOfMonth = () => {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), 1 - new Date().getTimezoneOffset() * 6e4 / 864e5);
    return d.toISOString().slice(0, 10);
  };

  let currentRows = [];
  let currentCols = [];
  let currentReportKey = 'daily';

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('reports')}</h2>
        <span class="muted small">Sales revenue, supplier GRN purchases, cashier rankings & returns</span>
      </div>
      <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
        <button class="btn btn-ghost" id="btnPrintReport">🖨️ ${t('printReport')}</button>
        <button class="btn btn-secondary" id="btnExportCsv">📥 ${t('exportCsv')}</button>
      </div>
    </div>

    <!-- Filters Panel -->
    <div class="panel-card" style="margin-bottom:18px; padding:18px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
        <div style="min-width:280px; flex:1;">
          <span class="field-label" style="display:block; margin-bottom:5px; font-size:11px; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">Select Report Type</span>
          <select id="rt" style="width:100%; font-weight:700; font-size:13.5px; height:42px;">
            <option value="daily">📊 Daily Sales & Revenue Breakdown</option>
            <option value="items">📦 Item-wise Sales Breakdown</option>
            <option value="cashiers">👨‍💼 Cashier Performance & AOV</option>
            <option value="grn">🚚 GRN Supplier Receiving & Purchase Costs</option>
            <option value="grn_items">📋 GRN Item Receiving Detail (Batch & Costs)</option>
            <option value="returns">↩️ Customer Returns & Refunds Breakdown</option>
            <option value="supplier_returns">📤 Supplier Returns & Debit Notes</option>
            <option value="supplier_return_items">📋 Supplier Return Item Details</option>
            <option value="categories">🏷️ Sales by Category & Service</option>
            <option value="payments">💳 Payment Methods Split (Cash vs Card)</option>
            <option value="reloads">📱 Mobile Reloads & Telco Bill Summary</option>
          </select>
        </div>

        <div>
          <span class="field-label" style="display:block; margin-bottom:5px; font-size:11px; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">Quick Date Range</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="today">Today</button>
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="yesterday">Yesterday</button>
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="week">7 Days</button>
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="month">This Month</button>
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="all">90 Days</button>
          </div>
        </div>

        <div style="display:flex; gap:8px; align-items:flex-end;">
          <div>
            <span class="field-label" style="font-size:11px; text-transform:uppercase; font-weight:800;">${t('from')}</span>
            <input id="f" type="date" value="${getStartOfMonth()}" style="height:42px; width:135px; font-weight:700;">
          </div>
          <div>
            <span class="field-label" style="font-size:11px; text-transform:uppercase; font-weight:800;">${t('to')}</span>
            <input id="t" type="date" value="${today()}" style="height:42px; width:135px; font-weight:700;">
          </div>
          <button class="btn btn-primary" id="run" style="height:42px; padding:0 18px; font-weight:800;">
            ⚡ ${t('run')}
          </button>
        </div>
      </div>
    </div>

    <!-- Summary KPI Cards -->
    <div id="reportSummaryCards" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:18px;"></div>

    <!-- Table Results Card -->
    <div class="table-card" id="out"></div>
  `;

  const run = async () => {
    try {
      currentReportKey = $('#rt').value;
      const reportDef = REPORTS[currentReportKey];
      if (!reportDef) return;

      currentCols = reportDef[1]();
      const fromVal = $('#f').value;
      const toVal = $('#t').value;

      currentRows = await call('reports:' + currentReportKey, { from: fromVal, to: toVal });

      const isReloadsReport = currentReportKey === 'reloads';
      const grandTotal = isReloadsReport
        ? currentRows.reduce((s, r) => s + Number(r.Amount || 0), 0)
        : currentRows.reduce((s, r) => s + Number(r.Total || 0), 0);
      const estProfit = isReloadsReport ? grandTotal * 0.04 : 0;
      const totalUnits = currentRows.reduce((s, r) => s + Number(r.TotalQty || r.Qty || r.Bills || 0), 0);

      const isReturnReport = currentReportKey === 'returns';
      const isSupplierReturn = currentReportKey.startsWith('supplier_return');
      const isGrnReport = currentReportKey.startsWith('grn');

      const volumeLabel = isReloadsReport ? 'Est. Telco Commission (4%)' : isGrnReport ? 'Goods Received Volume' : (isReturnReport || isSupplierReturn) ? 'Items Returned Volume' : 'Total Volume / Units';
      const volumeSub = isReloadsReport ? 'Net profit earned by bookshop' : isGrnReport ? 'Total physical units received' : isSupplierReturn ? 'Units returned to vendor' : isReturnReport ? 'Units processed for refund' : 'Total volume handled';
      const volumeDisplay = isReloadsReport ? `+${fmt(estProfit)}` : totalUnits.toLocaleString();
      const totalAmountLabel = isReloadsReport ? 'Total Reload & Bill Volume' : isReturnReport ? 'Total Customer Refund' : isSupplierReturn ? 'Total Supplier Debit' : isGrnReport ? 'Total Supplier Cost' : 'Grand Total Revenue';
      const themeColor = isReloadsReport ? '#10b981' : isReturnReport ? 'var(--bad)' : isSupplierReturn ? 'var(--accent-amber, #f59e0b)' : 'var(--brand)';

      $('#reportSummaryCards').innerHTML = `
        <div class="panel-card" style="display:flex; flex-direction:column; gap:4px;">
          <span class="muted small" style="text-transform:uppercase; font-weight:800; font-size:11px;">Total Entries</span>
          <h3 style="margin:0; font-size:20px; font-weight:800;">${currentRows.length} ${isReloadsReport ? 'Reloads' : 'Records'}</h3>
          <small class="muted">Matching selected date range</small>
        </div>

        <div class="panel-card" style="display:flex; flex-direction:column; gap:4px; ${isReloadsReport ? 'border-left:4px solid #10b981;' : ''}">
          <span class="muted small" style="text-transform:uppercase; font-weight:800; font-size:11px; ${isReloadsReport ? 'color:#10b981;' : ''}">
            ${volumeLabel}
          </span>
          <h3 style="margin:0; font-size:20px; font-weight:800; ${isReloadsReport ? 'color:#10b981;' : ''}">${volumeDisplay}</h3>
          <small class="muted">${volumeSub}</small>
        </div>

        <div class="panel-card" style="display:flex; flex-direction:column; gap:4px; border-left:4px solid ${themeColor};">
          <span class="muted small" style="text-transform:uppercase; font-weight:800; font-size:11px;">
            ${totalAmountLabel}
          </span>
          <h3 style="margin:0; font-size:20px; font-weight:900; color:${themeColor};">
            ${fmt(grandTotal)}
          </h3>
          <small class="muted">${fromVal} to ${toVal}</small>
        </div>
      `;

      $('#out').innerHTML = `
        <table>
          <thead>
            <tr>${currentCols.map(c => `<th>${c[0]}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${currentRows.map(r => `<tr>${currentCols.map(c => `<td>${c[1](r)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${currentCols.length}" class="muted" style="text-align:center; padding:36px;">${t('noData')}</td></tr>`}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="${currentCols.length - 1}" style="font-weight:800; font-size:13.5px;">${t('grand')}</td>
              <td style="font-weight:900; font-size:15px; color:${themeColor};">
                ${fmt(grandTotal)}
              </td>
            </tr>
          </tfoot>
        </table>
      `;
    } catch (e) {
      toast(e.message, 1);
    }
  };

  // Quick Range Event Handlers
  document.querySelectorAll('.btn-q-range').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.btn-q-range').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const r = btn.dataset.range;
      if (r === 'today') {
        $('#f').value = today();
        $('#t').value = today();
      } else if (r === 'yesterday') {
        $('#f').value = getDaysAgo(1);
        $('#t').value = getDaysAgo(1);
      } else if (r === 'week') {
        $('#f').value = getDaysAgo(7);
        $('#t').value = today();
      } else if (r === 'month') {
        $('#f').value = getStartOfMonth();
        $('#t').value = today();
      } else if (r === 'all') {
        $('#f').value = getDaysAgo(90);
        $('#t').value = today();
      }
      run();
    };
  });

  // Print Report Handler
  $('#btnPrintReport').onclick = () => {
    if (!currentRows || !currentRows.length) return toast('No report data to print', 1);
    const container = document.getElementById('printableReceiptArea');
    if (!container) return;
    const reportTitle = $('#rt').selectedOptions[0]?.text || 'Business Report';
    const grandTotal = currentRows.reduce((s, r) => s + Number(r.Total || 0), 0);

    container.innerHTML = `
      <div style="font-family:sans-serif; color:#000; padding:24px; background:#fff;">
        <div style="border-bottom:2px solid #000; padding-bottom:10px; margin-bottom:16px;">
          <h2 style="margin:0; font-size:20px; font-weight:900;">AMECTAR BOOKSHOP & COMMUNICATION</h2>
          <h3 style="margin:4px 0 0; font-size:16px; font-weight:800; color:#333;">${reportTitle}</h3>
          <div style="font-size:12px; margin-top:4px; color:#666;">
            Date Range: <b>${$('#f').value}</b> to <b>${$('#t').value}</b> · Generated: ${new Date().toLocaleString()} · By: ${me?.fullName || 'Admin'}
          </div>
        </div>

        <table style="width:100%; border-collapse:collapse; font-size:12px; text-align:left;">
          <thead>
            <tr style="border-bottom:2px solid #222; background:#f5f5f5;">
              ${currentCols.map(c => `<th style="padding:8px 6px; font-weight:800;">${c[0]}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${currentRows.map(r => `
              <tr style="border-bottom:1px solid #ddd;">
                ${currentCols.map(c => `<td style="padding:7px 6px;">${String(c[1](r)).replace(/<[^>]*>/g, '').trim()}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr style="border-top:2px solid #000; font-weight:900; background:#f9f9f9;">
              <td colspan="${currentCols.length - 1}" style="padding:10px 6px; font-size:13px;">GRAND TOTAL</td>
              <td style="padding:10px 6px; font-size:14px;">${fmt(grandTotal)}</td>
            </tr>
          </tfoot>
        </table>

        <div style="margin-top:20px; font-size:10px; color:#888; text-align:right;">
          Amectar Bookshop POS Enterprise System · Confidential Business Document
        </div>
      </div>
    `;
    window.print();
  };

  // CSV Export Handler
  $('#btnExportCsv').onclick = () => {
    if (!currentRows || !currentRows.length) return toast('No report data to export', 1);
    const headers = currentCols.map(c => `"${c[0].replace(/"/g, '""')}"`).join(',');
    const lines = currentRows.map(r => {
      return currentCols.map(c => {
        let val = String(c[1](r)).replace(/<[^>]*>/g, '').trim();
        return `"${val.replace(/"/g, '""')}"`;
      }).join(',');
    });
    const csvData = [headers, ...lines].join('\n');
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Report_${currentReportKey}_${today()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast('CSV file exported successfully!');
  };

  $('#run').onclick = run;
  $('#rt').onchange = run;
  run();
}

