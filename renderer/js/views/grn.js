/* ==========================================================================
   VIEW 4: GRN RECEIVING & SUPPLIER DEBIT NOTES
   ========================================================================== */
async function vGrn() {
  let activeSubTab = 'grn'; // 'grn' | 'returns'

  const [grns, suppReturns] = await Promise.all([
    call('grn:list'),
    call('supplierReturns:list')
  ]);

  const totalReceived = grns.reduce((s, g) => s + Number(g.TotalCost || 0), 0);
  const totalDebited = suppReturns.reduce((s, r) => s + Number(r.TotalDebit || 0), 0);

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('grn')} & Supplier Operations</h2>
        <span class="muted small">Goods inward receipts, supplier purchases & outgoing debit note returns</span>
      </div>
      <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
        <input id="grnSearch" placeholder="Search supplier, GRN # or return #…" style="width:240px;">
        <button class="btn btn-secondary" id="btnSupplierReturn" style="display:flex; align-items:center; gap:6px; color:var(--bad); border:1px solid rgba(239,68,68,0.3); background:rgba(239,68,68,0.06); font-weight:700;">
          <span>🚚 ${t('newSupplierReturn')}</span>
        </button>
        <button class="btn btn-primary" id="btnNewGrn">${t('newGrn')}</button>
      </div>
    </div>

    <!-- Sub-Tabs Switcher (GRN Inward vs Supplier Returns) -->
    <div class="theme-switch-pill" style="margin-bottom:18px; padding:4px; height:auto; gap:6px; display:inline-flex;">
      <button type="button" class="theme-switch-btn active" id="tabBtnGrnInward" style="padding:8px 18px; font-size:13px; font-weight:700;">
        📦 Goods Inward (GRN) (${grns.length})
      </button>
      <button type="button" class="theme-switch-btn" id="tabBtnSuppReturns" style="padding:8px 18px; font-size:13px; font-weight:700;">
        🚚 Supplier Returns (Debit Notes) (${suppReturns.length})
      </button>
    </div>

    <!-- KPI Summary Row -->
    <div id="grnKpiRow" class="top-stats-row" style="margin-bottom:20px;"></div>

    <!-- Content Table Container -->
    <div class="table-card" id="grnTableWrap"></div>
  `;

  const renderView = () => {
    const q = ($('#grnSearch').value || '').toLowerCase();

    if (activeSubTab === 'grn') {
      $('#grnKpiRow').innerHTML = `
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">Total GRN Shipments</span>
            <div class="stat-main-number purple">${grns.length}</div>
            <span class="stat-trend-sub">Completed inward supplier receipts</span>
          </div>
        </div>
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">Total Purchases Value</span>
            <div class="stat-main-number green">${fmt(totalReceived)}</div>
            <span class="stat-trend-sub">Total inventory cost received</span>
          </div>
        </div>
      `;

      const rows = grns.filter(g => (g.GrnNo + g.Supplier + (g.InvoiceRef || '')).toLowerCase().includes(q));

      $('#grnTableWrap').innerHTML = `
        <table>
          <thead>
            <tr>
              <th>${t('grnNo')}</th>
              <th>${t('supplier')}</th>
              <th>${t('invoiceRef')}</th>
              <th>${t('totalCost')}</th>
              <th>${t('itemsCount')}</th>
              <th>${t('receivedBy')}</th>
              <th>${t('createdAt')}</th>
              <th style="text-align:right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(g => `
              <tr>
                <td><b>${esc(g.GrnNo)}</b></td>
                <td><span class="pill info">${esc(g.Supplier)}</span></td>
                <td><code class="muted">${esc(g.InvoiceRef || '—')}</code></td>
                <td><b>${fmt(g.TotalCost)}</b></td>
                <td>${g.ItemCount} items (${g.TotalQty} units)</td>
                <td><small class="muted">${esc(g.ReceivedBy)}</small></td>
                <td><small class="muted">${fd(g.CreatedAt)}</small></td>
                <td style="text-align:right;">
                  <button class="btn btn-sm btn-ghost" data-view-grn="${g.Id}">${t('viewGrn')}</button>
                </td>
              </tr>
            `).join('') || `<tr><td colspan="8" class="muted" style="text-align:center; padding:32px;">${t('noData')}</td></tr>`}
          </tbody>
        </table>
      `;
    } else {
      $('#grnKpiRow').innerHTML = `
        <div class="fin-stat-card" style="border-left:4px solid var(--bad);">
          <div class="stat-text-col">
            <span class="stat-label-title">Supplier Debit Notes Issued</span>
            <div class="stat-main-number" style="color:var(--bad);">${suppReturns.length}</div>
            <span class="stat-trend-sub">Damaged, outdated or returned stock</span>
          </div>
        </div>
        <div class="fin-stat-card" style="border-left:4px solid var(--bad);">
          <div class="stat-text-col">
            <span class="stat-label-title">Total Debited Value</span>
            <div class="stat-main-number" style="color:var(--bad);">${fmt(totalDebited)}</div>
            <span class="stat-trend-sub">Debited from supplier ledgers</span>
          </div>
        </div>
      `;

      const rows = suppReturns.filter(r => (r.ReturnNo + r.Supplier + (r.GrnNo || '') + (r.Reason || '')).toLowerCase().includes(q));

      $('#grnTableWrap').innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Debit Note #</th>
              <th>${t('supplier')}</th>
              <th>GRN Reference</th>
              <th>Reason</th>
              <th>Items Returned</th>
              <th>Total Debit Amount</th>
              <th>${t('returnedBy')}</th>
              <th>Date</th>
              <th style="text-align:right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td><b style="color:var(--bad); font-family:monospace;">${esc(r.ReturnNo)}</b></td>
                <td><b>${esc(r.Supplier)}</b></td>
                <td><code class="muted">${esc(r.GrnNo || 'Direct')}</code></td>
                <td><span class="small muted">${esc(r.Reason || 'Vendor Return')}</span></td>
                <td><span class="pill warn">${r.ItemCount} items (${r.TotalQty} units)</span></td>
                <td><b style="color:var(--bad); font-size:13.5px;">${fmt(r.TotalDebit)}</b></td>
                <td><small class="muted">${esc(r.ReturnedBy)}</small></td>
                <td><small class="muted">${fd(r.CreatedAt)}</small></td>
                <td style="text-align:right;">
                  <button class="btn btn-sm btn-ghost" data-view-supp-ret="${r.Id}">👁️ View Debit Note</button>
                </td>
              </tr>
            `).join('') || `<tr><td colspan="9" class="muted" style="text-align:center; padding:32px;">No supplier returns recorded yet.</td></tr>`}
          </tbody>
        </table>
      `;
    }
  };

  renderView();

  $('#tabBtnGrnInward').onclick = () => {
    activeSubTab = 'grn';
    $('#tabBtnGrnInward').classList.add('active');
    $('#tabBtnSuppReturns').classList.remove('active');
    $('#tabBtnSuppReturns').style.background = '';
    $('#tabBtnSuppReturns').style.color = '';
    renderView();
  };

  $('#tabBtnSuppReturns').onclick = () => {
    activeSubTab = 'returns';
    $('#tabBtnSuppReturns').classList.add('active');
    $('#tabBtnSuppReturns').style.background = 'var(--bad)';
    $('#tabBtnSuppReturns').style.color = '#fff';
    $('#tabBtnGrnInward').classList.remove('active');
    renderView();
  };

  $('#grnSearch').oninput = renderView;
  $('#btnNewGrn').onclick = () => showNewGrnModal();
  $('#btnSupplierReturn').onclick = () => showNewSupplierReturnModal();

  $('#grnTableWrap').onclick = async e => {
    const btnGrn = e.target.closest('[data-view-grn]');
    if (btnGrn) return showGrnDetailsModal(+btnGrn.dataset.viewGrn);

    const btnRet = e.target.closest('[data-view-supp-ret]');
    if (btnRet) return showSupplierReturnDetailsModal(+btnRet.dataset.viewSuppRet);
  };
}

/* ==========================================================================
   SUPPLIER RETURN / DEBIT NOTE THERMAL & STANDARD PRINTER
   ========================================================================== */
function renderSupplierDebitNoteHtml(ret, cfg = {}) {
  const shopName = cfg.shopName || 'AMECTAR BOOKSHOP & COMMUNICATION';
  const shopAddress = cfg.shopAddress || 'No. 45, Station Road, Colombo';
  const shopPhone = cfg.shopPhone || 'Tel: 071 234 5678 / 011 234 5678';
  const paperWidth = cfg.receiptPaperWidth === '58mm' ? '280px' : '320px';

  const items = Array.isArray(ret.items) ? ret.items : [];
  const tot = +(ret.totalDebit || 0);

  return `
    <div class="thermal-receipt-paper" style="width:${paperWidth}; font-family:'Courier New', monospace; padding:10px; color:#000;">
      <div class="tr-header" style="text-align:center;">
        <h2 class="tr-shop-name" style="margin:0; font-size:16px; font-weight:900;">${esc(shopName)}</h2>
        ${shopAddress ? `<div class="tr-contact" style="font-size:10px; margin-top:2px;">${esc(shopAddress)}</div>` : ''}
        ${shopPhone ? `<div class="tr-contact" style="font-size:10px;">${esc(shopPhone)}</div>` : ''}
        <div style="font-weight:900; font-size:11px; margin-top:6px; letter-spacing:0.8px; border:2px solid #000; padding:3px 6px; display:inline-block;">
          *** SUPPLIER DEBIT NOTE (RTV) ***
        </div>
      </div>

      <hr class="tr-divider-double" style="border-top:2px dashed #000; margin:8px 0;">

      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px;">
        <span><b>DEBIT NOTE:</b> ${esc(ret.returnNo)}</span>
        <span><b>GRN REF:</b> ${esc(ret.grnNo || 'DIRECT')}</span>
      </div>
      <div class="tr-meta-row" style="font-size:11px; margin-top:2px;">
        <span><b>SUPPLIER:</b> ${esc(ret.supplier)}</span>
      </div>
      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px; margin-top:2px;">
        <span><b>DATE:</b> ${new Date(ret.createdAt || Date.now()).toLocaleDateString()}</span>
        <span><b>TIME:</b> ${new Date(ret.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div class="tr-meta-row" style="font-size:11px; margin-top:2px;">
        <span><b>RETURNED BY:</b> ${esc(ret.returnedBy || session?.fullName || 'Manager')}</span>
      </div>
      <div class="tr-meta-row" style="font-size:11px; margin-top:2px;">
        <span><b>REASON:</b> ${esc(ret.reason || 'Vendor Return')}</span>
      </div>

      <hr class="tr-divider-dashed" style="border-top:1px dashed #000; margin:8px 0;">

      <table class="tr-table" style="width:100%; border-collapse:collapse; font-size:11px;">
        <thead>
          <tr style="border-bottom:1px solid #000;">
            <th style="text-align:left; width:48%; padding:3px 0;">ITEM</th>
            <th style="text-align:center; width:14%; padding:3px 0;">QTY</th>
            <th style="text-align:right; width:18%; padding:3px 0;">COST</th>
            <th style="text-align:right; width:20%; padding:3px 0;">DEBIT</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr>
              <td style="padding:4px 0;">
                <div style="font-weight:700;">${esc(it.itemName)}</div>
                ${it.batchNo ? `<div style="font-size:9px; opacity:0.8;">Batch: ${esc(it.batchNo)}</div>` : ''}
              </td>
              <td style="text-align:center; padding:4px 0;">${it.qty}</td>
              <td style="text-align:right; padding:4px 0;">${Number(it.unitCost).toFixed(2)}</td>
              <td style="text-align:right; font-weight:800; padding:4px 0;">${Number(it.lineTotal).toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <hr class="tr-divider-dashed" style="border-top:1px dashed #000; margin:8px 0;">

      <div style="display:flex; justify-content:space-between; align-items:center; font-size:13.5px; font-weight:900; padding:4px 0;">
        <span>TOTAL DEBIT AMOUNT:</span>
        <span>LKR ${tot.toFixed(2)}</span>
      </div>

      <hr class="tr-divider-double" style="border-top:2px dashed #000; margin:8px 0;">

      <div style="margin-top:14px; font-size:10px;">
        <div style="margin-bottom:18px;">
          <div><b>Store Manager Signature:</b></div>
          <div style="margin-top:16px; border-bottom:1px solid #000; width:70%;"></div>
        </div>
        <div>
          <div><b>Supplier / Driver Signature:</b></div>
          <div style="margin-top:16px; border-bottom:1px solid #000; width:70%;"></div>
        </div>
      </div>

      <div class="tr-footer" style="text-align:center; font-size:10px; margin-top:14px; color:#555;">
        Official Debit Note for Stock Adjustment & Supplier Ledger
      </div>
    </div>
  `;
}

/* ==========================================================================
   SUPPLIER RETURN DETAILS MODAL
   ========================================================================== */
async function showSupplierReturnDetailsModal(returnId) {
  try {
    const { return: ret, items } = await call('supplierReturns:get', { id: returnId });
    const m = modal(`
      <div class="modal-header">
        <div>
          <h3 class="modal-title" style="color:var(--bad);">Debit Note ${esc(ret.ReturnNo)}</h3>
          <small class="muted">${esc(ret.Supplier)} · ${fd(ret.CreatedAt)}</small>
        </div>
        <button class="modal-close-x" data-x>✕</button>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:12.5px; margin: 12px 0; background:var(--bg-card-subtle); padding:12px; border-radius:10px;">
        <div><b>Supplier:</b> ${esc(ret.Supplier)}</div>
        <div><b>Linked GRN:</b> ${esc(ret.GrnNo || 'Direct Return')}</div>
        <div><b>Returned By:</b> ${esc(ret.ReturnedBy)}</div>
        <div><b>Total Debited:</b> <span style="color:var(--bad); font-weight:900; font-size:14px;">${fmt(ret.TotalDebit)}</span></div>
        <div><b>Reason:</b> ${esc(ret.Reason || 'Vendor Return')}</div>
        ${ret.Notes ? `<div style="grid-column:1/-1;"><b>Notes:</b> ${esc(ret.Notes)}</div>` : ''}
      </div>

      <table style="width:100%; border:1px solid var(--border-card); border-radius:12px; margin-top:8px;">
        <thead>
          <tr>
            <th>Item Name</th>
            <th style="width:70px;">Qty</th>
            <th style="width:100px;">Unit Cost</th>
            <th style="width:100px;">Batch / Lot</th>
            <th style="width:120px;">Reason</th>
            <th style="text-align:right; width:110px;">Line Total</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr>
              <td><b>${esc(it.ItemName)}</b></td>
              <td><b>${it.Qty}</b></td>
              <td>${fmt(it.UnitCost)}</td>
              <td><code>${esc(it.BatchNo || '—')}</code></td>
              <td><span class="small muted">${esc(it.Reason || '—')}</span></td>
              <td style="text-align:right;"><b style="color:var(--bad);">${fmt(it.LineTotal)}</b></td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="modal-actions" style="margin-top:16px;">
        <button class="btn btn-ghost" data-x>${t('close')}</button>
        <button class="btn btn-primary" id="btnPrintDebitNote">🖨️ Print Debit Note</button>
      </div>
    `, true);

    m.querySelectorAll('[data-x]').forEach(el => el.onclick = () => el.closest('.modal-backdrop').remove());

    m.querySelector('#btnPrintDebitNote').onclick = () => {
      const container = document.getElementById('printableReceiptArea');
      if (container) {
        container.innerHTML = renderSupplierDebitNoteHtml({
          returnNo: ret.ReturnNo,
          grnNo: ret.GrnNo,
          supplier: ret.Supplier,
          createdAt: ret.CreatedAt,
          returnedBy: ret.ReturnedBy,
          reason: ret.Reason,
          totalDebit: ret.TotalDebit,
          items: items.map(it => ({
            itemName: it.ItemName,
            qty: it.Qty,
            unitCost: it.UnitCost,
            lineTotal: it.LineTotal,
            batchNo: it.BatchNo
          }))
        });
        window.print();
      }
    };
  } catch (err) {
    toast(err.message, 1);
  }
}

/* ==========================================================================
   NEW SUPPLIER RETURN MODAL (DEBIT NOTE & STOCK DEDUCTION)
   ========================================================================== */
async function showNewSupplierReturnModal(preselectedGrn = null) {
  const catalog = await call('items:list');
  const physicalItems = catalog.filter(it => it.Active && !it.IsService);
  if (!physicalItems.length) return toast('No physical items in inventory to return', 1);

  const pad = n => String(n).padStart(2, '0');
  const d = new Date();
  const defaultRetNo = `SRT-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${Math.floor(100 + Math.random()*900)}`;

  let returnRows = [];

  let supplierName = preselectedGrn?.supplier || '';
  let linkedGrnNo = preselectedGrn?.grnNo || '';
  let linkedGrnId = preselectedGrn?.grnId || null;

  if (preselectedGrn && Array.isArray(preselectedGrn.items)) {
    returnRows = preselectedGrn.items.map(it => {
      const liveItem = catalog.find(p => p.Id === it.ItemId);
      const stock = liveItem ? liveItem.Stock : it.Qty;
      return {
        itemId: it.ItemId,
        name: it.ItemName,
        currentStock: stock,
        qty: Math.min(stock, it.Qty) || 1,
        unitCost: it.UnitCost,
        batchNo: it.BatchNo || '',
        reason: 'Damaged / Defective Goods'
      };
    }).filter(r => r.currentStock > 0);
  }

  if (!returnRows.length && physicalItems.length) {
    returnRows.push({
      itemId: physicalItems[0].Id,
      name: physicalItems[0].Name,
      currentStock: physicalItems[0].Stock,
      qty: 1,
      unitCost: Math.round(physicalItems[0].Price * 0.75),
      batchNo: '',
      reason: 'Damaged / Defective Goods'
    });
  }

  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">🚚</span>
        <div>
          <h3 class="modal-title">${t('newSupplierReturn')}</h3>
          <small class="muted">Return damaged, outdated edition or defective stock back to vendor & deduct inventory</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <form id="suppReturnForm" style="margin-top:14px; display:flex; flex-direction:column; gap:14px;">
      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">Debit Note / Return Number *</span>
          <input name="returnNo" value="${defaultRetNo}" required style="font-family:monospace; font-weight:700;">
        </label>
        <label class="field-wrap">
          <span class="field-label">Supplier / Vendor Name *</span>
          <input name="supplier" value="${esc(supplierName)}" placeholder="e.g. Atlas Axillia, Richard Trading" required>
        </label>
        <label class="field-wrap">
          <span class="field-label">Linked GRN Number (Optional)</span>
          <input name="grnNo" value="${esc(linkedGrnNo)}" placeholder="e.g. GRN-20261025-01">
        </label>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 2fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">Primary Return Reason</span>
          <select name="reason" id="suppGeneralReason">
            <option value="Damaged / Defective Goods">Damaged / Defective Goods (හානි වූ භාණ්ඩ)</option>
            <option value="Old Edition / Outdated Stock">Old Edition / Outdated Stock (පරණ සංස්කරණ / පැරණි තොග)</option>
            <option value="Printing / Binding Defect">Printing / Binding Defect (මුද්‍රණ / බයින්ඩින් දෝෂ)</option>
            <option value="Wrong Item Delivered by Supplier">Wrong Item Delivered by Supplier (වැරදි භාණ්ඩයක් එවීම)</option>
            <option value="Overstock Return">Overstock Return (අතිරික්ත තොග ආපසු යැවීම)</option>
            <option value="Other">Other Reason (වෙනත්)</option>
          </select>
        </label>
        <label class="field-wrap">
          <span class="field-label">Notes / Instructions</span>
          <input name="notes" placeholder="Credit note reference or driver transport notes…">
        </label>
      </div>

      <!-- Return Items Table -->
      <div style="border:1px solid var(--border); border-radius:12px; overflow:hidden;">
        <div style="padding:10px 14px; background:var(--bg-input); display:flex; justify-content:space-between; align-items:center;">
          <b style="font-size:13px;">Items to Return to Supplier</b>
          <button type="button" class="btn btn-xs btn-primary" id="btnAddSuppRetRow">+ Add Another Product</button>
        </div>
        <div style="max-height:260px; overflow-y:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
            <thead>
              <tr style="background:var(--bg-card-subtle);">
                <th style="padding:8px 10px;">Product Name</th>
                <th style="width:80px; padding:8px 10px;">Stock</th>
                <th style="width:95px; padding:8px 10px;">Return Qty</th>
                <th style="width:110px; padding:8px 10px;">Unit Cost</th>
                <th style="width:100px; padding:8px 10px;">Batch / Lot</th>
                <th style="width:110px; text-align:right; padding:8px 10px;">Total Debit</th>
                <th style="width:40px; padding:8px 10px;"></th>
              </tr>
            </thead>
            <tbody id="suppRetTableBody"></tbody>
          </table>
        </div>
      </div>

      <!-- Total Debit Footer Banner -->
      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 18px; border-radius:12px; background:radial-gradient(ellipse at top left, rgba(239,68,68,0.1), transparent 70%); border:1px solid rgba(239,68,68,0.3);">
        <div>
          <span class="muted small" style="text-transform:uppercase; font-weight:800; font-size:11px;">Total Debit Note Value</span>
          <h2 id="suppRetTotalDisplay" style="margin:2px 0 0; color:var(--bad); font-size:22px; font-weight:900;">LKR 0.00</h2>
        </div>
        <div class="modal-actions" style="margin:0;">
          <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
          <button type="submit" class="btn btn-primary" id="btnSubmitSuppRet" style="background:var(--bad); border:none; box-shadow:0 4px 12px rgba(239,68,68,0.3); font-weight:800;">
            🚚 Issue Debit Note & Deduct Stock
          </button>
        </div>
      </div>
    </form>
  `, true);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  const recalculateTotal = () => {
    let tot = 0;
    returnRows.forEach(r => {
      tot += (r.qty * r.unitCost);
    });
    m.querySelector('#suppRetTotalDisplay').textContent = fmt(tot);
    return tot;
  };

  const renderTableRows = () => {
    const tbody = m.querySelector('#suppRetTableBody');
    if (!returnRows.length) {
      tbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center; padding:24px;">No items selected. Click "+ Add Another Product" above.</td></tr>`;
      recalculateTotal();
      return;
    }

    tbody.innerHTML = returnRows.map((r, idx) => `
      <tr data-row="${idx}">
        <td style="padding:6px 10px;">
          <select class="sr-item-select" data-idx="${idx}" style="width:100%; font-size:12px; font-weight:700;">
            ${physicalItems.map(p => `<option value="${p.Id}" ${p.Id === r.itemId ? 'selected' : ''}>${esc(p.Name)} (Stock: ${p.Stock})</option>`).join('')}
          </select>
        </td>
        <td style="padding:6px 10px;">
          <b class="sr-stock-disp" style="font-size:12.5px;">${r.currentStock}</b>
        </td>
        <td style="padding:6px 10px;">
          <input type="number" class="sr-qty-inp" data-idx="${idx}" min="1" max="${r.currentStock}" value="${r.qty}" style="width:75px; padding:4px 6px; font-weight:800;">
        </td>
        <td style="padding:6px 10px;">
          <input type="number" step="0.5" class="sr-cost-inp" data-idx="${idx}" min="0" value="${r.unitCost}" style="width:90px; padding:4px 6px; font-weight:700;">
        </td>
        <td style="padding:6px 10px;">
          <input type="text" class="sr-batch-inp" data-idx="${idx}" value="${esc(r.batchNo)}" placeholder="Lot/Batch" style="width:85px; padding:4px 6px; font-size:11px;">
        </td>
        <td style="padding:6px 10px; text-align:right; font-weight:800; color:var(--bad);">
          ${fmt(r.qty * r.unitCost)}
        </td>
        <td style="padding:6px 10px; text-align:center;">
          <button type="button" class="btn btn-xs btn-ghost btn-del-row" data-idx="${idx}" style="color:var(--bad);">✕</button>
        </td>
      </tr>
    `).join('');

    // Wire inputs
    tbody.querySelectorAll('.sr-item-select').forEach(sel => {
      sel.onchange = () => {
        const idx = +sel.dataset.idx;
        const it = physicalItems.find(p => p.Id === +sel.value);
        if (it) {
          returnRows[idx].itemId = it.Id;
          returnRows[idx].name = it.Name;
          returnRows[idx].currentStock = it.Stock;
          returnRows[idx].unitCost = Math.round(it.Price * 0.75);
          if (returnRows[idx].qty > it.Stock) returnRows[idx].qty = Math.max(1, it.Stock);
          renderTableRows();
        }
      };
    });

    tbody.querySelectorAll('.sr-qty-inp').forEach(inp => {
      inp.oninput = () => {
        const idx = +inp.dataset.idx;
        let val = parseInt(inp.value) || 1;
        if (val > returnRows[idx].currentStock) {
          val = returnRows[idx].currentStock;
          inp.value = val;
          toast(`Cannot return more than available stock (${returnRows[idx].currentStock})`, 1);
        }
        if (val < 1) { val = 1; inp.value = 1; }
        returnRows[idx].qty = val;
        recalculateTotal();
        const tr = inp.closest('tr');
        if (tr) tr.querySelectorAll('td')[5].textContent = fmt(returnRows[idx].qty * returnRows[idx].unitCost);
      };
    });

    tbody.querySelectorAll('.sr-cost-inp').forEach(inp => {
      inp.oninput = () => {
        const idx = +inp.dataset.idx;
        returnRows[idx].unitCost = Math.max(0, parseFloat(inp.value) || 0);
        recalculateTotal();
        const tr = inp.closest('tr');
        if (tr) tr.querySelectorAll('td')[5].textContent = fmt(returnRows[idx].qty * returnRows[idx].unitCost);
      };
    });

    tbody.querySelectorAll('.sr-batch-inp').forEach(inp => {
      inp.oninput = () => {
        const idx = +inp.dataset.idx;
        returnRows[idx].batchNo = inp.value;
      };
    });

    tbody.querySelectorAll('.btn-del-row').forEach(btn => {
      btn.onclick = () => {
        returnRows.splice(+btn.dataset.idx, 1);
        renderTableRows();
      };
    });

    recalculateTotal();
  };

  m.querySelector('#btnAddSuppRetRow').onclick = () => {
    if (physicalItems.length) {
      returnRows.push({
        itemId: physicalItems[0].Id,
        name: physicalItems[0].Name,
        currentStock: physicalItems[0].Stock,
        qty: 1,
        unitCost: Math.round(physicalItems[0].Price * 0.75),
        batchNo: '',
        reason: 'Damaged / Defective Goods'
      });
      renderTableRows();
    }
  };

  renderTableRows();

  m.querySelector('#suppReturnForm').onsubmit = async e => {
    e.preventDefault();
    if (!returnRows.length) return toast('Please select at least one item to return', 1);

    const fd = new FormData(e.target);
    const supplier = fd.get('supplier')?.trim();
    if (!supplier) return toast('Supplier name is required', 1);

    const btn = m.querySelector('#btnSubmitSuppRet');
    btn.disabled = true;
    btn.textContent = 'Processing Return…';

    try {
      const res = await call('supplierReturns:create', {
        returnNo: fd.get('returnNo'),
        grnId: linkedGrnId,
        grnNo: fd.get('grnNo'),
        supplier,
        reason: fd.get('reason'),
        notes: fd.get('notes'),
        items: returnRows.map(r => ({
          itemId: r.itemId,
          qty: r.qty,
          unitCost: r.unitCost,
          batchNo: r.batchNo,
          reason: fd.get('reason')
        }))
      });

      m.close();
      toast(t('supplierReturnSuccess') + ` (${res.returnNo})`);

      // Refresh catalog and GRN view
      try {
        items = await call('items:list');
      } catch {}
      vGrn();

      // Print Debit Note Voucher
      const printContainer = document.getElementById('printableReceiptArea');
      if (printContainer) {
        printContainer.innerHTML = renderSupplierDebitNoteHtml(res, res.shopSettings);
        window.print();
      }
    } catch (err) {
      toast(err.message, 1);
      btn.disabled = false;
      btn.textContent = '🚚 Issue Debit Note & Deduct Stock';
    }
  };
}

async function showGrnDetailsModal(grnId) {
  try {
    const { grn, items } = await call('grn:get', { id: grnId });
    const m = modal(`
      <div class="modal-header">
        <div>
          <h3 class="modal-title">${esc(grn.GrnNo)}</h3>
          <small class="muted">${esc(grn.Supplier)} · ${fd(grn.CreatedAt)}</small>
        </div>
        <button class="modal-close-x" data-x>✕</button>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:12.5px; margin: 10px 0;">
        <div><b>${t('supplier')}:</b> ${esc(grn.Supplier)}</div>
        <div><b>${t('invoiceRef')}:</b> ${esc(grn.InvoiceRef || '—')}</div>
        <div><b>${t('receivedBy')}:</b> ${esc(grn.ReceivedBy)}</div>
        <div><b>${t('totalCost')}:</b> <span style="color:var(--brand); font-weight:800;">${fmt(grn.TotalCost)}</span></div>
        ${grn.Notes ? `<div style="grid-column:1/-1;"><b>${t('notes')}:</b> ${esc(grn.Notes)}</div>` : ''}
      </div>

      <table style="width:100%; border:1px solid var(--border-card); border-radius:12px; margin-top:8px;">
        <thead>
          <tr>
            <th>${t('item')}</th>
            <th>Qty</th>
            <th>${t('unitCost')}</th>
            <th>${t('batchNo')}</th>
            <th style="text-align:right;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr>
              <td><b>${esc(it.ItemName)}</b></td>
              <td>${it.Qty}</td>
              <td>${fmt(it.UnitCost)}</td>
              <td><code>${esc(it.BatchNo || '—')}</code></td>
              <td style="text-align:right;"><b>${fmt(it.LineTotal)}</b></td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="modal-actions" style="margin-top:16px;">
        <button class="btn btn-ghost" data-x>${t('close')}</button>
        <button class="btn btn-secondary" id="btnReturnFromGrn" style="color:var(--bad); border:1px solid rgba(239,68,68,0.3); font-weight:700;">
          ↩️ Return to Supplier (Debit Note)
        </button>
        <button class="btn btn-primary" onclick="window.print()">${t('print')}</button>
      </div>
    `, true);

    m.querySelectorAll('[data-x]').forEach(el => el.onclick = () => el.closest('.modal-backdrop').remove());

    const btnRet = m.querySelector('#btnReturnFromGrn');
    if (btnRet) {
      btnRet.onclick = () => {
        m.close();
        showNewSupplierReturnModal({
          grnId: grn.Id,
          grnNo: grn.GrnNo,
          supplier: grn.Supplier,
          items: items
        });
      };
    }
  } catch (err) {
    toast(err.message, 1);
  }
}

async function showNewGrnModal() {
  const [catalog] = await Promise.all([
    call('items:list'),
    loadCategories()
  ]);
  if (!catalog.length) return toast('Please add products to inventory before receiving GRN', 1);

  const categories = ['All', ...new Set([...categoriesList.map(c => c.Name), ...catalog.map(c => c.Category)].filter(Boolean))];
  const pad = n => String(n).padStart(2, '0');
  const d = new Date();
  const defaultGrnNo = `GRN-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${Math.floor(100 + Math.random()*900)}`;

  let rows = [];
  // Preload first item
  rows.push({
    itemId: catalog[0].Id,
    name: catalog[0].Name,
    category: catalog[0].Category,
    currentStock: catalog[0].Stock,
    qty: 10,
    unitCost: catalog[0].CostPrice > 0 ? +catalog[0].CostPrice : Math.round(catalog[0].Price * 0.75),
    sellingPrice: +catalog[0].Price,
    batchNo: `BCH-${d.getFullYear()}${pad(d.getMonth()+1)}-01`
  });

  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">${t('newGrn')}</h3>
        <small class="muted">Receive stock for Stationery, Books, Toys & inventory categories</small>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <form id="grnForm" class="auth-form" style="gap:14px;">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">${t('grnNo')}</span>
          <input name="grnNo" value="${defaultGrnNo}" required>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('supplier')}</span>
          <input name="supplier" placeholder="e.g. Atlas Axillia / Richard Trading / Sarasavi Publishers" required>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('invoiceRef')}</span>
          <input name="invoiceRef" placeholder="e.g. INV-99201">
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('notes')}</span>
          <input name="notes" placeholder="Delivery notes / Vehicle No / Batch info">
        </label>
      </div>

      <!-- Searchable Product Selector with Category Filter -->
      <div style="background:var(--bg-input); padding:12px; border-radius:12px; border:1px solid var(--border-card); display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <b style="font-size:13px;">🔍 Add Products to GRN (Search Across All Categories)</b>
          <button type="button" class="btn btn-sm" id="grnManualAddBtn">+ Add Row</button>
        </div>
        <div class="grn-product-search-box">
          <select id="grnCatFilter" style="width:160px; padding:8px 10px; font-weight:700;">
            ${categories.map(c => `<option value="${esc(c)}">${c === 'All' ? t('allCategories') : esc(c)}</option>`).join('')}
          </select>
          <div style="position:relative; flex:1;">
            <input id="grnItemSearch" placeholder="${t('selectProduct')}" autocomplete="off" style="width:100%; padding:8px 12px;">
            <div id="grnSuggestList" class="grn-suggest-dropdown hide"></div>
          </div>
        </div>
      </div>

      <!-- Inward Items Table -->
      <div style="overflow-x:auto; max-height:260px; border:1px solid var(--border-card); border-radius:12px;">
        <table style="width:100%; font-size:12.5px; border-collapse:collapse;">
          <thead>
            <tr style="background:var(--bg-input); text-align:left;">
              <th style="padding:8px 10px;">Item & Category</th>
              <th style="padding:8px 6px; text-align:center;">Current</th>
              <th style="padding:8px 6px; width:80px; text-align:center;">Inward Qty</th>
              <th style="padding:8px 6px; width:100px;">Cost Price</th>
              <th style="padding:8px 6px; width:105px;">Selling Price</th>
              <th style="padding:8px 6px; width:130px;">Batch / Lot No</th>
              <th style="padding:8px 6px; text-align:right;">Line Total</th>
              <th style="padding:8px 6px; width:30px;"></th>
            </tr>
          </thead>
          <tbody id="grnTbody"></tbody>
        </table>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:var(--bg-input); border-radius:12px;">
        <span style="font-weight:700;">${t('totalCost')}:</span>
        <b id="grnTotalCost" style="font-size:20px; color:var(--brand);">LKR 0.00</b>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${t('saveGrn')}</button>
      </div>
    </form>
  `, true);

  const renderRows = () => {
    const tbody = m.querySelector('#grnTbody');
    if (!tbody) return;

    tbody.innerHTML = rows.map((r, i) => `
      <tr style="border-bottom:1px solid var(--border-card);">
        <td style="padding:8px 10px;">
          <b>${esc(r.name)}</b>
          <div style="font-size:10.5px; color:var(--text-muted);">${esc(r.category || 'General')}</div>
        </td>
        <td style="padding:8px 6px; text-align:center; color:var(--text-muted); font-size:11.5px;">
          ${r.currentStock}
        </td>
        <td style="padding:8px 6px;">
          <input type="number" min="1" value="${r.qty}" data-idx="${i}" data-f="qty" style="padding:5px; text-align:center; width:100%;">
        </td>
        <td style="padding:8px 6px;">
          <input type="number" min="0" step="0.01" value="${r.unitCost}" data-idx="${i}" data-f="unitCost" style="padding:5px; width:100%;">
        </td>
        <td style="padding:8px 6px;">
          <input type="number" min="0" step="0.01" value="${r.sellingPrice}" data-idx="${i}" data-f="sellingPrice" style="padding:5px; width:100%; font-weight:700; color:var(--brand);">
        </td>
        <td style="padding:8px 6px;">
          <input type="text" value="${esc(r.batchNo)}" placeholder="Batch / Lot #" data-idx="${i}" data-f="batchNo" style="padding:5px; width:100%;">
        </td>
        <td style="padding:8px 6px; text-align:right; font-weight:800; color:var(--brand);">
          ${fmt((+r.qty || 0) * (+r.unitCost || 0))}
        </td>
        <td style="padding:8px 6px; text-align:center;">
          <button type="button" class="btn-ghost" data-delrow="${i}" style="color:var(--bad); font-size:14px; cursor:pointer; border:0; padding:2px;">✕</button>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="8" class="muted" style="text-align:center; padding:20px;">No items added yet. Search and select items above.</td></tr>`;

    const tot = rows.reduce((s, r) => s + (Number(r.qty) || 0) * (Number(r.unitCost) || 0), 0);
    m.querySelector('#grnTotalCost').textContent = fmt(tot);
  };

  renderRows();

  // Search and Autocomplete Logic
  const searchInput = m.querySelector('#grnItemSearch');
  const catFilter = m.querySelector('#grnCatFilter');
  const suggestList = m.querySelector('#grnSuggestList');

  const updateSuggestions = () => {
    const selCat = catFilter.value;
    const q = searchInput.value.toLowerCase().trim();

    const matches = catalog.filter(it => 
      (selCat === 'All' || it.Category === selCat) &&
      (it.Name + ' ' + (it.Barcode || '') + ' ' + it.Category).toLowerCase().includes(q)
    );

    if (!matches.length) {
      suggestList.innerHTML = `<div class="muted small" style="padding:10px 14px;">No products found</div>`;
      suggestList.classList.remove('hide');
      return;
    }

    suggestList.innerHTML = matches.slice(0, 15).map(it => `
      <div class="grn-suggest-item" data-item-id="${it.Id}">
        <div>
          <b>${esc(it.Name)}</b>
          <div style="font-size:11px; color:var(--text-muted);">${esc(it.Category)} · Stock: ${it.Stock} ${it.Barcode ? `· ${it.Barcode}` : ''}</div>
        </div>
        <div style="text-align:right;">
          <b style="color:var(--brand);">${fmt(it.Price)}</b>
          <span class="pill ok" style="font-size:10px; margin-left:6px;">+ Select</span>
        </div>
      </div>
    `).join('');
    suggestList.classList.remove('hide');
  };

  searchInput.oninput = updateSuggestions;
  searchInput.onfocus = updateSuggestions;
  catFilter.onchange = updateSuggestions;

  // Add selected item from autocomplete
  suggestList.onclick = e => {
    const itemEl = e.target.closest('[data-item-id]');
    if (!itemEl) return;
    const itId = +itemEl.dataset.itemId;
    const it = catalog.find(c => c.Id === itId);
    if (it) {
      rows.push({
        itemId: it.Id,
        name: it.Name,
        category: it.Category,
        currentStock: it.Stock,
        qty: 10,
        unitCost: it.CostPrice > 0 ? +it.CostPrice : Math.round(it.Price * 0.75),
        sellingPrice: +it.Price,
        batchNo: `BCH-${d.getFullYear()}${pad(d.getMonth()+1)}-${String(rows.length + 1).padStart(2, '0')}`
      });
      searchInput.value = '';
      suggestList.classList.add('hide');
      renderRows();
    }
  };

  // Close suggestions when clicking outside
  m.onclick = e => {
    if (!e.target.closest('.grn-product-search-box')) {
      suggestList.classList.add('hide');
    }
  };

  m.querySelector('#grnManualAddBtn').onclick = () => {
    const first = catalog[0];
    rows.push({
      itemId: first.Id,
      name: first.Name,
      category: first.Category,
      currentStock: first.Stock,
      qty: 10,
      unitCost: first.CostPrice > 0 ? +first.CostPrice : Math.round(first.Price * 0.75),
      sellingPrice: +first.Price,
      batchNo: ''
    });
    renderRows();
  };

  m.querySelector('#grnTbody').oninput = e => {
    const { idx, f } = e.target.dataset;
    if (idx != null && f && rows[idx]) {
      rows[idx][f] = e.target.value;
      const tot = rows.reduce((s, r) => s + (Number(r.qty) || 0) * (Number(r.unitCost) || 0), 0);
      m.querySelector('#grnTotalCost').textContent = fmt(tot);
    }
  };

  m.querySelector('#grnTbody').onclick = e => {
    const del = e.target.closest('[data-delrow]');
    if (del) {
      rows.splice(+del.dataset.delrow, 1);
      renderRows();
    }
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  m.querySelector('#grnForm').onsubmit = async e => {
    e.preventDefault();
    if (!rows.length) return toast('Please add at least one product row to receive', 1);

    const fd = new FormData(e.target);
    try {
      await call('grn:create', {
        grnNo: fd.get('grnNo'),
        supplier: fd.get('supplier'),
        invoiceRef: fd.get('invoiceRef'),
        notes: fd.get('notes'),
        items: rows.map(r => ({
          itemId: +r.itemId,
          qty: +r.qty || 1,
          unitCost: +r.unitCost || 0,
          sellingPrice: r.sellingPrice !== undefined && r.sellingPrice !== '' ? +r.sellingPrice : undefined,
          batchNo: r.batchNo
        }))
      });
      m.close();
      toast(t('grnSaved'));
      vGrn();
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

