/* ==========================================================================
   INVENTORY STOCK BATCHES MODAL (Add/Edit different prices & costs per product)
   ========================================================================== */
async function showItemBatchesModal(item, onDone) {
  let batches = await call('batches:list', { itemId: item.Id });

  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">📦 Stock Batches &amp; Prices — ${esc(item.Name)}</h3>
        <small class="muted">Add multiple stock lots with different Cost Prices &amp; Selling Prices for this same product</small>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="display:flex; flex-direction:column; gap:14px; margin-top:8px;">
      <!-- Add New Stock Batch Form -->
      <form id="addBatchForm" style="padding:14px; border-radius:12px; background:var(--bg-card-subtle); border:1.5px solid var(--border-card); display:flex; flex-direction:column; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
          <strong style="font-size:13.5px;">➕ Add New Stock Batch (Different Cost / Selling Price)</strong>
          <small id="batchMarginPreview" class="muted" style="font-weight:700;"></small>
        </div>
        <div style="display:grid; grid-template-columns: 1.2fr 0.8fr 1fr 1fr 1fr; gap:8px;">
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Batch / Lot #</label>
            <input id="bBatchNo" type="text" placeholder="Auto (e.g. BCH-02)">
          </div>
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Qty *</label>
            <input id="bQty" type="number" min="1" required value="10">
          </div>
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Cost Price (LKR) *</label>
            <input id="bCost" type="number" min="0" step="0.01" required value="${item.CostPrice || 0}">
          </div>
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Selling Price (LKR) *</label>
            <input id="bSell" type="number" min="0" step="0.01" required value="${item.Price || 0}">
          </div>
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Supplier</label>
            <input id="bSupplier" type="text" placeholder="Optional">
          </div>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <input id="bNotes" type="text" placeholder="Optional notes (e.g. New supplier price / Old stock)" style="flex:1;">
          <button type="submit" class="btn btn-primary btn-sm" id="btnAddBatchSubmit">+ Add Stock Batch</button>
        </div>
      </form>

      <!-- Existing Batches Table -->
      <div style="overflow-x:auto; max-height:280px; border:1px solid var(--border-card); border-radius:12px;">
        <table style="width:100%; font-size:12.5px; border-collapse:collapse;">
          <thead>
            <tr style="background:var(--bg-input); text-align:left;">
              <th style="padding:9px 10px;">Batch #</th>
              <th style="padding:9px 8px;">Cost Price</th>
              <th style="padding:9px 8px;">Selling Price</th>
              <th style="padding:9px 8px;">Profit / Unit</th>
              <th style="padding:9px 8px; text-align:center;">Remaining / Init</th>
              <th style="padding:9px 8px;">Status</th>
              <th style="padding:9px 10px; text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody id="batchesTbody"></tbody>
        </table>
      </div>
    </div>
  `, true);

  const updateMarginPreview = () => {
    const c = parseFloat(m.querySelector('#bCost').value) || 0;
    const s = parseFloat(m.querySelector('#bSell').value) || 0;
    const prof = s - c;
    const pct = c > 0 ? ((prof / c) * 100).toFixed(1) : (s > 0 ? '100.0' : '0.0');
    const el = m.querySelector('#batchMarginPreview');
    el.textContent = `Profit: ${fmt(prof)} (${pct}%)`;
    el.style.color = prof >= 0 ? '#10b981' : '#ef4444';
  };
  m.querySelector('#bCost').oninput = updateMarginPreview;
  m.querySelector('#bSell').oninput = updateMarginPreview;
  updateMarginPreview();

  const renderBatches = () => {
    const tbody = m.querySelector('#batchesTbody');
    tbody.innerHTML = batches.map(b => {
      const prof = (+b.SellingPrice || 0) - (+b.CostPrice || 0);
      const isAvail = b.Active && b.RemainingQty > 0;
      return `
        <tr style="border-bottom:1px solid var(--border-card); ${!isAvail ? 'opacity:0.6;' : ''}">
          <td style="padding:8px 10px;">
            <b>${esc(b.BatchNo || 'Batch')}</b>
            ${b.Supplier ? `<div style="font-size:10.5px; color:var(--text-muted);">${esc(b.Supplier)}</div>` : ''}
            ${b.Notes ? `<div style="font-size:10.5px; color:var(--text-muted);">${esc(b.Notes)}</div>` : ''}
          </td>
          <td style="padding:8px;">${fmt(b.CostPrice)}</td>
          <td style="padding:8px;"><b style="color:var(--brand);">${fmt(b.SellingPrice)}</b></td>
          <td style="padding:8px; color:${prof >= 0 ? '#10b981' : '#ef4444'}; font-weight:700;">${fmt(prof)}</td>
          <td style="padding:8px; text-align:center;">
            <span class="pill ${b.RemainingQty > 0 ? 'ok' : 'warn'}">${b.RemainingQty} / ${b.InitialQty}</span>
          </td>
          <td style="padding:8px;">
            <span class="pill ${isAvail ? 'ok' : 'warn'}" style="font-size:10px;">${isAvail ? 'ACTIVE' : (b.RemainingQty <= 0 ? 'SOLD OUT' : 'OFF')}</span>
          </td>
          <td style="padding:8px 10px; text-align:right; white-space:nowrap;">
            <button type="button" class="btn btn-sm btn-ghost btn-edit-batch" data-bid="${b.Id}">Edit</button>
            <button type="button" class="btn btn-sm btn-danger btn-del-batch" data-bid="${b.Id}">✕</button>
          </td>
        </tr>
      `;
    }).join('') || `<tr><td colspan="7" class="muted" style="text-align:center; padding:24px;">No separate batches yet (currently using item stock: ${item.Stock} @ ${fmt(item.Price)}). Add a new batch above!</td></tr>`;

    tbody.querySelectorAll('.btn-edit-batch').forEach(btn => {
      btn.onclick = async () => {
        const b = batches.find(x => x.Id === +btn.dataset.bid);
        if (!b) return;
        const newSell = prompt(`Edit Selling Price for ${b.BatchNo}:`, b.SellingPrice);
        if (newSell === null) return;
        const newCost = prompt(`Edit Cost Price for ${b.BatchNo}:`, b.CostPrice);
        if (newCost === null) return;
        const newQty = prompt(`Edit Remaining Qty for ${b.BatchNo}:`, b.RemainingQty);
        if (newQty === null) return;
        try {
          await call('batches:update', {
            id: b.Id,
            batchNo: b.BatchNo,
            costPrice: parseFloat(newCost) || 0,
            sellingPrice: parseFloat(newSell) || 0,
            remainingQty: parseInt(newQty, 10) || 0,
            active: true,
            notes: b.Notes
          });
          toast('Batch updated!');
          batches = await call('batches:list', { itemId: item.Id });
          renderBatches();
          if (onDone) onDone();
        } catch (err) { toast(err.message, 1); }
      };
    });

    tbody.querySelectorAll('.btn-del-batch').forEach(btn => {
      btn.onclick = async () => {
        const b = batches.find(x => x.Id === +btn.dataset.bid);
        if (!b || !confirm(`Delete batch "${b.BatchNo}"?`)) return;
        try {
          await call('batches:delete', { id: b.Id });
          toast('Batch removed.');
          batches = await call('batches:list', { itemId: item.Id });
          renderBatches();
          if (onDone) onDone();
        } catch (err) { toast(err.message, 1); }
      };
    });
  };

  renderBatches();

  m.querySelector('#addBatchForm').onsubmit = async (e) => {
    e.preventDefault();
    const btn = m.querySelector('#btnAddBatchSubmit');
    try {
      btn.disabled = true;
      await call('batches:add', {
        itemId: item.Id,
        batchNo: m.querySelector('#bBatchNo').value.trim(),
        qty: parseInt(m.querySelector('#bQty').value, 10),
        costPrice: parseFloat(m.querySelector('#bCost').value) || 0,
        sellingPrice: parseFloat(m.querySelector('#bSell').value) || 0,
        supplier: m.querySelector('#bSupplier').value.trim(),
        notes: m.querySelector('#bNotes').value.trim()
      });
      toast('✅ New stock batch added!');
      m.querySelector('#bBatchNo').value = '';
      m.querySelector('#bNotes').value = '';
      batches = await call('batches:list', { itemId: item.Id });
      renderBatches();
      if (onDone) onDone();
    } catch (err) {
      toast(err.message, 1);
    } finally {
      btn.disabled = false;
    }
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

/* ==========================================================================
   VIEW 3: INVENTORY (ITEMS - STATIONERY, BOOKS, TOYS & SERVICES)
   ========================================================================== */
async function vItems() {
  [items] = await Promise.all([
    call('items:list'),
    loadCategories()
  ]);
  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('items')}</h2>
        <span class="muted small">${items.length} products & services listed</span>
      </div>
      <div style="display:flex; gap:10px; align-items:center;">
        <input id="s" placeholder="${t('searchItems')}" style="width:240px;">
        <button class="btn btn-secondary" id="btnManageCategories" title="Add, edit or organize item categories">📂 ${t('manageCategories')}</button>
        <button class="btn btn-secondary" id="btnSeedBookshop" title="Load or reset standard stationery, books, toys & service items">📚 Load Catalog</button>
        <button class="btn btn-secondary" id="btnBarcodeLabels" title="Print barcode stickers for toys, keytags & books">🏷️ Barcode Labels</button>
        <button class="btn btn-primary" id="add">${t('addItem')}</button>
      </div>
    </div>
    <div class="table-card" id="tbl"></div>
  `;

  const draw = () => {
    const q = $('#s').value.toLowerCase();
    const rows = items.filter(i => (i.Name + i.Category + (i.Barcode || '')).toLowerCase().includes(q));
    $('#tbl').innerHTML = `
      <table>
        <thead>
          <tr>
            <th>${t('name')}</th>
            <th>${t('category')}</th>
            <th>Cost Price</th>
            <th>Selling Price</th>
            <th>${t('stock')}</th>
            <th>${t('barcode')}</th>
            <th style="text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(i => {
            const isServ = !!(i.IsService || i.ItemType === 'Service');
            const batches = Array.isArray(i.batches) ? i.batches : [];
            const distinctSell = Array.from(new Set(batches.map(b => +b.SellingPrice))).sort((a, b) => a - b);
            const distinctCost = Array.from(new Set(batches.map(b => +b.CostPrice))).sort((a, b) => a - b);
            const sellDisplay = distinctSell.length > 1
              ? `${fmt(distinctSell[0])} – ${fmt(distinctSell[distinctSell.length - 1])}`
              : fmt(distinctSell.length === 1 ? distinctSell[0] : i.Price);
            const costDisplay = distinctCost.length > 1
              ? `${fmt(distinctCost[0])} – ${fmt(distinctCost[distinctCost.length - 1])}`
              : (distinctCost.length === 1 ? fmt(distinctCost[0]) : (i.CostPrice > 0 ? fmt(i.CostPrice) : '<span class="muted">—</span>'));
            return `
            <tr>
              <td>
                <div style="display:flex; align-items:center; gap:12px;">
                  <div class="table-cat-icon-box" style="width:36px; height:36px; border-radius:8px; display:flex; align-items:center; justify-content:center; background:hsl(${hue(i.Category)}, 70%, 93%); font-size:18px;">
                    ${catIcon(i.Category)}
                  </div>
                  <div>
                    <b>${esc(i.Name)}</b>
                    ${isServ ? `<small style="display:block; color:#6366f1; font-size:10px; font-weight:800;">⚙️ Print / Doc Service</small>` : ''}
                    ${batches.length > 1 ? `<small style="display:block; color:var(--brand); font-size:10.5px; font-weight:800;">📦 ${batches.length} Stock Batches</small>` : ''}
                  </div>
                </div>
              </td>
              <td>
                <span class="pill info" style="display:inline-flex; align-items:center; gap:4px;">
                  <span>${catIcon(i.Category)}</span> ${esc(i.Category)}
                </span>
              </td>
              <td>
                <span style="font-weight:700; color:var(--text-dim);">${costDisplay}</span>
              </td>
              <td>
                <b>${sellDisplay}</b>
              </td>
              <td>
                ${isServ 
                  ? `<span class="pill" style="background:rgba(99,102,241,0.15); color:#4f46e5; font-weight:800; border:1px solid rgba(99,102,241,0.25);">⚙️ Service</span>`
                  : `<span class="pill ${i.Stock <= 5 ? 'no' : 'ok'}">${i.Stock}</span>`
                }
              </td>
              <td><code class="muted">${esc(i.Barcode || '—')}</code></td>
              <td style="text-align:right; white-space:nowrap;">
                ${!isServ ? `<button class="btn btn-sm btn-secondary" data-a="b" data-id="${i.Id}" title="Add or manage stock batches with different cost &amp; selling prices">📦 Batches</button>` : ''}
                <button class="btn btn-sm btn-ghost" data-a="e" data-id="${i.Id}">${t('edit')}</button>
                <button class="btn btn-sm btn-danger" data-a="d" data-id="${i.Id}">${t('del')}</button>
              </td>
            </tr>
          `;
          }).join('') || `<tr><td colspan="7" class="muted" style="text-align:center; padding:30px;">${t('noData')}</td></tr>`}
        </tbody>
      </table>
    `;
  };

  draw();
  $('#s').oninput = draw;
  $('#add').onclick = () => itemForm();
  $('#btnManageCategories').onclick = () => showManageCategoriesModal(() => vItems());
  $('#btnBarcodeLabels').onclick = () => showBarcodeLabelsModal();
  $('#btnSeedBookshop').onclick = async () => {
    if (confirm('Load standard Bookshop, Stationery, Toys & Print/Copy Service presets into inventory?')) {
      try {
        await call('items:seedBookshop');
        toast('Default bookshop catalog loaded successfully!');
        vItems();
      } catch (err) {
        toast(err.message, 1);
      }
    }
  };

  $('#tbl').onclick = async e => {
    const b = e.target.closest('button');
    if (!b) return;
    const id = +b.dataset.id;
    if (b.dataset.a === 'b') {
      const it = items.find(i => i.Id === id);
      if (it) showItemBatchesModal(it, () => vItems());
    }
    if (b.dataset.a === 'e') itemForm(items.find(i => i.Id === id));
    if (b.dataset.a === 'd' && confirm(t('confirmDel'))) {
      try {
        await call('items:delete', { id });
        toast(t('deleted'));
        vItems();
      } catch (x) {
        toast(x.message, 1);
      }
    }
  };
}

const itemForm = (it = {}) => {
  const BOOKSHOP_PRESET_CATS = [
    'Stationery', 'Books', 'Toys & Keytags', 'Photocopy & Print',
    'Lamination & Binding', 'Typing & Services', 'Paper & Files', 'Gift Items & Art', 'General'
  ];
  const getCatNames = () => [...new Set([
    ...categoriesList.map(c => c.Name),
    ...items.map(i => i.Category),
    ...BOOKSHOP_PRESET_CATS
  ].filter(Boolean))];

  const cats = getCatNames();
  let isService = !!(it.IsService || it.ItemType === 'Service');
  let hasCost = !!(it.CostPrice && it.CostPrice > 0);

  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">${it.Id ? '✏️' : '📦'}</span>
        <div>
          <h3 class="modal-title" style="margin:0;">${it.Id ? t('editItem') : t('newItem')}</h3>
          <small class="muted">Add or update books, stationery, toys & copy/print service rates</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <form id="itemFormModal" class="auth-form" style="gap:14px; margin-top:6px;">
      <!-- Product vs Service Toggle -->
      <div style="background:var(--bg-input); padding:10px 14px; border-radius:12px; border:1px solid var(--border-card);">
        <span class="field-label" style="display:block; margin-bottom:8px; font-weight:800;">${t('itemType')} *</span>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          <button type="button" class="btn btn-sm ${!isService ? 'btn-primary' : 'btn-ghost'} btn-type-toggle" data-type="product" style="font-weight:700;">
            📦 Physical Product (Track Stock)
          </button>
          <button type="button" class="btn btn-sm ${isService ? 'btn-primary' : 'btn-ghost'} btn-type-toggle" data-type="service" style="font-weight:700;">
            ⚙️ Service (No Stock Limit)
          </button>
        </div>
      </div>

      <!-- Product Name Input -->
      <label class="field-wrap">
        <span class="field-label">${t('name')} *</span>
        <input id="formItemName" value="${esc(it.Name || '')}" placeholder="e.g. Atlas CR Book 120 Pgs, A4 Double Side Copy, Anime Keytag" required autocomplete="off" style="font-size:14px; font-weight:700; height:44px;">
        <small class="muted" style="font-size:11px;">Typing will automatically suggest category, default price & SKU from bookshop catalog</small>
      </label>

      <!-- Auto-Matched Bookshop Preview Box -->
      <div id="imagePreviewContainer" class="auto-match-preview-card hide" style="background:var(--bg-input); border:1px solid var(--border-card); padding:10px 14px; border-radius:12px; display:flex; align-items:center; gap:12px;">
        <span id="previewCatIcon" style="font-size:28px;">📚</span>
        <div style="flex:1;">
          <span class="auto-match-badge" id="previewBadgeText" style="font-size:10px; font-weight:800; color:var(--brand); text-transform:uppercase;">✓ Auto-Matched Preset</span>
          <b id="previewFoodTitle" style="display:block; font-size:13px; margin:2px 0;">Product</b>
          <small class="muted" id="previewFoodSub" style="font-size:11px;">Bookshop & Print Catalog Match</small>
        </div>
      </div>

      <!-- Category & Selling Price -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="field-label">${t('category')} *</span>
            <button type="button" class="btn btn-ghost btn-sm" id="btnQuickManageCats" style="padding:0 6px; font-size:10px; color:var(--brand); font-weight:800;">+ Manage / Add</button>
          </div>
          <input id="formItemCategory" list="catDatalist" value="${esc(it.Category || 'Stationery')}" placeholder="Select or type category" required>
          <datalist id="catDatalist">
            ${cats.map(c => `<option value="${esc(c)}">`).join('')}
          </datalist>
        </label>

        <label class="field-wrap">
          <span class="field-label">${t('priceLkr')} (Selling Price) *</span>
          <input id="formItemPrice" type="number" min="0" step="0.5" value="${it.Price != null ? it.Price : ''}" placeholder="0.00" required style="font-weight:700;">
        </label>
      </div>

      <!-- Cost Price Section (Default Disabled, Enable with Button) -->
      <div style="background:var(--bg-input); padding:12px 14px; border-radius:12px; border:1px solid var(--border-card);">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:16px;">🏷️</span>
            <div>
              <span class="field-label" style="font-weight:800; margin:0;">Cost Price / Buying Price (Optional)</span>
              <small class="muted" style="display:block; font-size:10.5px;">Enable only if this product has a known purchase cost</small>
            </div>
          </div>
          <button type="button" class="btn btn-sm ${hasCost ? 'btn-primary' : 'btn-ghost'}" id="btnToggleCostPrice" style="padding:4px 10px; font-size:11px; font-weight:800; border-radius:8px;">
            ${hasCost ? '✓ Cost Price Enabled' : '+ Enable Cost Price'}
          </button>
        </div>

        <div id="costPriceFieldWrap" style="${hasCost ? '' : 'display:none;'} margin-top:10px;">
          <div style="display:flex; gap:10px; align-items:center;">
            <div style="flex:1;">
              <input id="formItemCostPrice" type="number" min="0" step="0.5" value="${it.CostPrice != null && it.CostPrice > 0 ? it.CostPrice : ''}" placeholder="Enter Cost Price (LKR)" ${hasCost ? '' : 'disabled'} style="font-weight:700;">
            </div>
            <div id="profitMarginPreview" style="font-size:11.5px; font-weight:800; color:var(--text-muted); white-space:nowrap; padding:0 8px;">
              Margin: --
            </div>
          </div>
        </div>
      </div>

      <!-- Stock Quantity & Barcode/SKU -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
        <label class="field-wrap" id="stockFieldWrap" style="${isService ? 'opacity:0.5; pointer-events:none;' : ''}">
          <span class="field-label">${t('stockQty')} ${isService ? '(Service: Unlimited)' : '*'}</span>
          <input id="formItemStock" type="number" min="0" step="1" value="${it.Stock != null ? it.Stock : 50}" placeholder="0" ${isService ? 'disabled' : 'required'}>
        </label>

        <label class="field-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="field-label">${t('barcode')}</span>
            <button type="button" class="btn btn-ghost btn-sm" id="btnGenSku" style="padding:0 6px; font-size:10px; color:var(--brand); font-weight:800;">⚡ Auto SKU</button>
          </div>
          <input id="formItemBarcode" value="${esc(it.Barcode || '')}" placeholder="ISBN / Barcode / SKU">
        </label>
      </div>

      <div class="modal-actions" style="margin-top:12px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary" style="padding:10px 24px; font-weight:800;">✓ ${t('save')}</button>
      </div>
    </form>
  `, true);

  const nameInput = m.querySelector('#formItemName');
  const catInput = m.querySelector('#formItemCategory');
  const priceInput = m.querySelector('#formItemPrice');
  const costBtn = m.querySelector('#btnToggleCostPrice');
  const costWrap = m.querySelector('#costPriceFieldWrap');
  const costInput = m.querySelector('#formItemCostPrice');
  const marginPreview = m.querySelector('#profitMarginPreview');
  const stockInput = m.querySelector('#formItemStock');
  const barcodeInput = m.querySelector('#formItemBarcode');
  const stockWrap = m.querySelector('#stockFieldWrap');
  const previewBox = m.querySelector('#imagePreviewContainer');
  const previewIcon = m.querySelector('#previewCatIcon');
  const previewTitle = m.querySelector('#previewFoodTitle');

  // Immediately focus nameInput so cashier can type without extra clicks
  setTimeout(() => {
    if (nameInput) {
      nameInput.focus();
      nameInput.select();
    }
  }, 60);

  // Toggle Product vs Service
  m.querySelectorAll('.btn-type-toggle').forEach(btn => {
    btn.onclick = () => {
      m.querySelectorAll('.btn-type-toggle').forEach(b => {
        b.classList.remove('btn-primary');
        b.classList.add('btn-ghost');
      });
      btn.classList.add('btn-primary');
      btn.classList.remove('btn-ghost');
      isService = btn.dataset.type === 'service';
      if (isService) {
        stockInput.disabled = true;
        stockInput.value = '0';
        stockWrap.style.opacity = '0.5';
        stockWrap.style.pointerEvents = 'none';
      } else {
        stockInput.disabled = false;
        if (+stockInput.value === 0) stockInput.value = '50';
        stockWrap.style.opacity = '1';
        stockWrap.style.pointerEvents = 'auto';
      }
    };
  });

  // Cost Price Toggle & Profit Margin Calculation
  const updateMargin = () => {
    if (!hasCost) {
      marginPreview.textContent = '';
      return;
    }
    const sell = parseFloat(priceInput.value) || 0;
    const cost = parseFloat(costInput.value) || 0;
    if (sell > 0 && cost > 0) {
      const profit = sell - cost;
      const marginPct = ((profit / sell) * 100).toFixed(1);
      const isGood = profit >= 0;
      marginPreview.innerHTML = `<span style="color:${isGood ? '#10b981' : '#ef4444'}; font-weight:800;">${isGood ? 'Profit' : 'Loss'}: LKR ${profit.toFixed(2)} (${marginPct}%)</span>`;
    } else {
      marginPreview.textContent = 'Enter selling & cost price to preview profit';
    }
  };

  const updateCostVisual = () => {
    costBtn.className = `btn btn-sm ${hasCost ? 'btn-primary' : 'btn-ghost'}`;
    costBtn.textContent = hasCost ? '✓ Cost Price Enabled' : '+ Enable Cost Price';
    costWrap.style.display = hasCost ? 'block' : 'none';
    costInput.disabled = !hasCost;
    if (hasCost) {
      setTimeout(() => {
        costInput.focus();
        costInput.select();
      }, 50);
    }
    updateMargin();
  };

  costBtn.onclick = () => {
    hasCost = !hasCost;
    updateCostVisual();
  };

  priceInput.oninput = updateMargin;
  costInput.oninput = updateMargin;
  updateMargin();

  // Keyboard navigation inside modal inputs
  nameInput.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      priceInput.focus();
      priceInput.select();
    }
  };

  priceInput.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (hasCost && !costInput.value) {
        costInput.focus();
        costInput.select();
      } else if (!isService) {
        stockInput.focus();
        stockInput.select();
      } else {
        m.querySelector('#itemFormModal').requestSubmit();
      }
    }
  };

  // Auto SKU generator for barcode-less items (keytags, toys, loose pens)
  m.querySelector('#btnGenSku').onclick = () => {
    const randomSku = 'BKP-' + Math.floor(100000 + Math.random() * 900000);
    barcodeInput.value = randomSku;
    toast(`Generated SKU: ${randomSku}`);
  };

  const btnQuickCats = m.querySelector('#btnQuickManageCats');
  if (btnQuickCats) {
    btnQuickCats.onclick = () => {
      showManageCategoriesModal(async () => {
        await loadCategories();
        const dl = m.querySelector('#catDatalist');
        if (dl) dl.innerHTML = getCatNames().map(c => `<option value="${esc(c)}">`).join('');
      });
    };
  }

  // Safe Catalog Autocomplete (Does NOT steal focus or interrupt typing)
  const onNameChange = () => {
    const val = nameInput.value.trim();
    if (!val) {
      previewBox.classList.add('hide');
      return;
    }

    if (typeof matchBookshopCatalogItem === 'function') {
      try {
        const match = matchBookshopCatalogItem(val);
        if (match) {
          previewIcon.textContent = catIcon(match.category);
          previewTitle.textContent = match.name;
          previewBox.classList.remove('hide');
          if (!catInput.value || catInput.value === 'Stationery') catInput.value = match.category;
          if (!priceInput.value) {
            priceInput.value = match.defaultPrice;
            updateMargin();
          }
          if (!barcodeInput.value && match.barcode) barcodeInput.value = match.barcode;
          if (match.isService && !isService) {
            isService = true;
            m.querySelectorAll('.btn-type-toggle').forEach(b => {
              const active = b.dataset.type === 'service';
              b.classList.toggle('btn-primary', active);
              b.classList.toggle('btn-ghost', !active);
            });
            stockInput.disabled = true;
            stockInput.value = '0';
            stockWrap.style.opacity = '0.5';
            stockWrap.style.pointerEvents = 'none';
          }
          return;
        }
      } catch (err) {
        console.warn('Auto match note:', err);
      }
    }
    previewBox.classList.add('hide');
  };

  nameInput.oninput = onNameChange;

  // CRITICAL FIX: Block ALL keydown events from the modal form reaching the
  // global window.onkeydown POS handler. The global handler checks for
  // $('.modal-backdrop') but Electron's event dispatch can still interfere.
  const formEl = m.querySelector('#itemFormModal');
  if (formEl) {
    formEl.addEventListener('keydown', e => {
      e.stopPropagation(); // Prevent key events from reaching window.onkeydown
    }, true); // Capture phase: runs before any bubbling
  }
  // Also block at backdrop level for full safety
  m.addEventListener('keydown', e => {
    const tag = e.target?.tagName;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
      e.stopPropagation();
    }
  }, true);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  m.querySelector('#itemFormModal').onsubmit = async e => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const category = catInput.value.trim();
    const price = parseFloat(priceInput.value) || 0;
    const costPrice = hasCost ? (parseFloat(costInput.value) || 0) : null;
    const stock = isService ? 0 : (parseInt(stockInput.value) || 0);
    const barcode = barcodeInput.value.trim();

    try {
      await call('items:save', {
        id: it.Id,
        name,
        category,
        price,
        costPrice,
        stock,
        barcode,
        isService: isService,
        itemType: isService ? 'Service' : 'Product'
      });
      m.close();
      toast(t('saved'));
      vItems();
    } catch (err) {
      toast(err.message, 1);
    }
  };
};

/* ==========================================================================
   CATEGORY MANAGEMENT MODAL (CREATE, RENAME, CUSTOM ICONS & DELETE)
   ========================================================================== */
const DEFAULT_CATEGORY_EMOJIS = [
  '📚', '✏️', '📁', '🖨️', '📑', '⌨️', '📱', '🎨',
  '🧸', '🌟', '🎁', '🛡️', '📐', '🎒', '🔖', '🧩',
  '📦', '🏷️', '✂️', '📋', '💼', '📌', '📖', '🗞️',
  '💡', '🛒', '🖊️', '📏', '🗂️', '🧾'
];

async function showManageCategoriesModal(onCategoriesChanged) {
  await loadCategories();

  let editingId = null;

  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">📂</span>
        <div>
          <h3 class="modal-title">${t('manageCategories')}</h3>
          <small class="muted">Add, rename, customize icons or remove product & service categories</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <!-- Category Create / Edit Form Card -->
    <div style="background:var(--bg-input); border:1px solid var(--border-card); border-radius:14px; padding:14px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span id="catFormModeTitle" style="font-weight:800; font-size:13px; color:var(--brand);">+ Add New Category</span>
        <button type="button" class="btn btn-ghost btn-sm hide" id="btnCancelCatEdit" style="font-size:11px;">Cancel Edit</button>
      </div>

      <form id="categorySaveForm" style="display:flex; flex-direction:column; gap:10px;">
        <div style="display:grid; grid-template-columns: 80px 1fr auto; gap:10px; align-items:flex-end;">
          <label class="field-wrap" style="margin:0;">
            <span class="field-label" style="font-size:11px;">Icon</span>
            <input id="catIconInput" maxlength="4" value="📦" style="text-align:center; font-size:20px; padding:6px; height:40px;" required>
          </label>
          <label class="field-wrap" style="margin:0;">
            <span class="field-label" style="font-size:11px;">${t('categoryName')} *</span>
            <input id="catNameInput" placeholder="e.g. Past Papers, Wooden Toys, School Bags" style="height:40px;" required autocomplete="off">
          </label>
          <button type="submit" class="btn btn-primary" id="btnSubmitCat" style="height:40px; padding:0 18px; font-weight:700;">
            ${t('save')}
          </button>
        </div>

        <!-- Quick Emoji Palette -->
        <div>
          <span style="font-size:11px; color:var(--text-muted); font-weight:600; display:block; margin-bottom:4px;">Quick Emoji Icons:</span>
          <div style="display:flex; flex-wrap:wrap; gap:6px;" id="catEmojiPalette">
            ${DEFAULT_CATEGORY_EMOJIS.map(em => `
              <button type="button" class="btn btn-ghost btn-sm emoji-select-pill" data-emoji="${em}" style="font-size:16px; padding:4px 8px; border-radius:8px; border:1px solid var(--border-card); line-height:1; cursor:pointer;">
                ${em}
              </button>
            `).join('')}
          </div>
        </div>
      </form>
    </div>

    <!-- Existing Categories List -->
    <div style="border:1px solid var(--border-card); border-radius:14px; overflow:hidden;">
      <div style="padding:10px 14px; background:var(--bg-input); font-size:12px; font-weight:800; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-card);">
        <span>Existing Categories (${categoriesList.length})</span>
        <span class="muted" style="font-weight:normal; font-size:11px;">Rename updates all tagged products automatically</span>
      </div>
      <div style="max-height:280px; overflow-y:auto;" id="categoriesTableContainer">
        <!-- Rendered dynamically -->
      </div>
    </div>

    <div class="modal-actions" style="margin-top:16px;">
      <button type="button" class="btn btn-ghost" data-x>${t('close')}</button>
    </div>
  `, true);

  const form = m.querySelector('#categorySaveForm');
  const catIconInput = m.querySelector('#catIconInput');
  const catNameInput = m.querySelector('#catNameInput');
  const modeTitle = m.querySelector('#catFormModeTitle');
  const cancelBtn = m.querySelector('#btnCancelCatEdit');
  const submitBtn = m.querySelector('#btnSubmitCat');
  const tableContainer = m.querySelector('#categoriesTableContainer');

  m.querySelector('#catEmojiPalette').onclick = e => {
    const btn = e.target.closest('[data-emoji]');
    if (btn) {
      catIconInput.value = btn.dataset.emoji;
      catNameInput.focus();
    }
  };

  const resetForm = () => {
    editingId = null;
    catNameInput.value = '';
    catIconInput.value = '📦';
    modeTitle.textContent = '+ Add New Category';
    modeTitle.style.color = 'var(--brand)';
    submitBtn.textContent = t('save');
    cancelBtn.classList.add('hide');
  };

  cancelBtn.onclick = resetForm;

  const renderTable = () => {
    if (!categoriesList.length) {
      tableContainer.innerHTML = `<div class="muted" style="padding:24px; text-align:center;">No categories found. Add your first category above!</div>`;
      return;
    }

    tableContainer.innerHTML = `
      <table style="width:100%; border-collapse:collapse; font-size:13px;">
        <tbody>
          ${categoriesList.map(cat => {
            const safeIcon = (cat.Icon && !String(cat.Icon).includes('?')) ? cat.Icon : catIcon(cat.Name);
            return `
            <tr style="border-bottom:1px solid var(--border-card);">
              <td style="padding:10px 14px; width:44px; text-align:center;">
                <span style="font-size:22px; display:inline-block; line-height:1;">${esc(safeIcon)}</span>
              </td>
              <td style="padding:10px 10px;">
                <b style="font-size:13.5px;">${esc(cat.Name)}</b>
                <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">
                  ${cat.ItemCount || 0} active products & services
                </div>
              </td>
              <td style="padding:10px 14px; text-align:right; white-space:nowrap;">
                <button type="button" class="btn btn-sm btn-ghost" data-cat-edit="${cat.Id}" data-cat-name="${esc(cat.Name)}" data-cat-icon="${esc(safeIcon)}" style="padding:4px 10px; margin-right:4px;">
                  ✏️ Edit
                </button>
                <button type="button" class="btn btn-sm btn-ghost" data-cat-del="${cat.Id}" data-cat-name="${esc(cat.Name)}" data-cat-count="${cat.ItemCount || 0}" style="color:var(--bad); padding:4px 10px;">
                  🗑️
                </button>
              </td>
            </tr>
          `;
          }).join('')}
        </tbody>
      </table>
    `;
  };

  renderTable();

  // Handle Edit & Delete inside table
  tableContainer.onclick = async e => {
    const editBtn = e.target.closest('[data-cat-edit]');
    if (editBtn) {
      editingId = +editBtn.dataset.catEdit;
      catNameInput.value = editBtn.dataset.catName;
      catIconInput.value = editBtn.dataset.catIcon;
      modeTitle.textContent = `✏️ Edit Category: "${editBtn.dataset.catName}"`;
      modeTitle.style.color = '#eab308';
      submitBtn.textContent = 'Update Category';
      cancelBtn.classList.remove('hide');
      catNameInput.focus();
      return;
    }

    const delBtn = e.target.closest('[data-cat-del]');
    if (delBtn) {
      const catId = +delBtn.dataset.catDel;
      const catName = delBtn.dataset.catName;
      const count = +delBtn.dataset.catCount || 0;

      const confirmMsg = count > 0
        ? `Delete category "${catName}"?\n\nNote: ${count} products currently in this category will be automatically moved to "General".`
        : `Are you sure you want to delete category "${catName}"?`;

      if (!confirm(confirmMsg)) return;

      try {
        await call('categories:delete', { id: catId, reassignTo: 'General' });
        toast(t('categoryDeleted'));
        await loadCategories();
        renderTable();
        if (editingId === catId) resetForm();
        if (onCategoriesChanged) onCategoriesChanged();
      } catch (err) {
        toast(err.message, 1);
      }
    }
  };

  form.onsubmit = async e => {
    e.preventDefault();
    const name = catNameInput.value.trim();
    const icon = catIconInput.value.trim() || '📦';
    if (!name) return toast('Category name is required', 1);

    try {
      await call('categories:save', {
        id: editingId,
        name,
        icon
      });
      toast(t('categorySaved'));
      resetForm();
      await loadCategories();
      renderTable();
      if (onCategoriesChanged) onCategoriesChanged();
    } catch (err) {
      toast(err.message, 1);
    }
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

