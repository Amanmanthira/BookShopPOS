/* ==========================================================================
   VIEW: SEASONAL & PROMOTIONAL DISCOUNTS
   ========================================================================== */
const SEASON_PRESETS = [
  { tag: 'Christmas', icon: '🎄', name: 'Christmas Season Sale', pct: 15, notes: 'Holiday & Gift Season Discount' },
  { tag: 'Avurudu', icon: '☀️', name: 'Sinhala & Tamil New Year Offer', pct: 10, notes: 'Avurudu Festive Season Sale' },
  { tag: 'Back to School', icon: '🎒', name: 'Back to School Promo', pct: 12, notes: 'School Books & Stationery Offer' },
  { tag: 'Vesak', icon: '🏮', name: 'Vesak & Poson Special', pct: 10, notes: 'Vesak Season Special Discount' },
  { tag: 'Clearance', icon: '🏷️', name: 'Stock Clearance Sale', pct: 25, notes: 'End of Season Clearance' },
  { tag: 'Custom', icon: '✨', name: '', pct: 10, notes: '' }
];

function getDiscountStatus(d, now = new Date()) {
  if (!d.Active) return { key: 'paused', label: 'PAUSED / OFF', cls: 'warn', dot: '⏸️' };
  if (d.StartDate && new Date(d.StartDate) > now) return { key: 'scheduled', label: 'SCHEDULED', cls: 'info', dot: '🕒' };
  if (d.EndDate && new Date(d.EndDate) < now) return { key: 'expired', label: 'EXPIRED', cls: 'bad', dot: '⌛' };
  return { key: 'active', label: 'ACTIVE NOW', cls: 'ok', dot: '🟢' };
}

function fmtDiscountDateRange(d) {
  const f = (v) => {
    if (!v) return '';
    const dt = new Date(v);
    if (isNaN(dt.getTime())) return '';
    return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };
  const s = f(d.StartDate);
  const e = f(d.EndDate);
  if (!s && !e) return '♾️ Always valid while ON';
  if (s && e) return `📅 ${s} → ${e}`;
  if (s) return `📅 From ${s} onwards`;
  return `📅 Until ${e}`;
}

async function vDiscounts() {
  const [discountsList, allItems, allCats] = await Promise.all([
    call('discounts:list'),
    call('items:list'),
    call('categories:list').catch(() => [])
  ]);

  let filterStatus = 'all';
  let searchQ = '';

  const renderPage = () => {
    const now = new Date();
    const withStatus = discountsList.map(d => ({ ...d, _st: getDiscountStatus(d, now) }));
    const counts = {
      all: withStatus.length,
      active: withStatus.filter(d => d._st.key === 'active').length,
      scheduled: withStatus.filter(d => d._st.key === 'scheduled').length,
      paused: withStatus.filter(d => d._st.key === 'paused').length,
      expired: withStatus.filter(d => d._st.key === 'expired').length
    };

    const filtered = withStatus.filter(d => {
      if (filterStatus !== 'all' && d._st.key !== filterStatus) return false;
      if (searchQ.trim()) {
        const q = searchQ.trim().toLowerCase();
        const hay = `${d.Name} ${d.SeasonTag || ''} ${d.Notes || ''} ${(d.targetCategories || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const itemMap = new Map(allItems.map(i => [i.Id, i]));

    $('#view').innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
        <div>
          <h2 style="margin:0; font-size:22px; font-weight:800;">🏷️ ${t('discountsTitle')}</h2>
          <span class="muted small">${t('discountsSub')}</span>
        </div>
        <button class="btn btn-primary" id="btnNewDiscount">${t('addDiscount')}</button>
      </div>

      <!-- KPI Cards -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:14px; margin-bottom:20px;">
        <div class="panel-card" style="display:flex; flex-direction:column; gap:6px; border-left:4px solid #10b981;">
          <span class="muted small" style="text-transform:uppercase; font-weight:800;">🟢 Active Right Now</span>
          <h3 style="margin:0; font-size:24px; font-weight:900; color:#10b981;">${counts.active}</h3>
          <small class="muted">Auto-applying in POS</small>
        </div>
        <div class="panel-card" style="display:flex; flex-direction:column; gap:6px; border-left:4px solid #6366f1;">
          <span class="muted small" style="text-transform:uppercase; font-weight:800;">🕒 Scheduled</span>
          <h3 style="margin:0; font-size:24px; font-weight:900; color:#6366f1;">${counts.scheduled}</h3>
          <small class="muted">Starts on future date</small>
        </div>
        <div class="panel-card" style="display:flex; flex-direction:column; gap:6px; border-left:4px solid #f59e0b;">
          <span class="muted small" style="text-transform:uppercase; font-weight:800;">⏸️ Paused (OFF)</span>
          <h3 style="margin:0; font-size:24px; font-weight:900; color:#f59e0b;">${counts.paused}</h3>
          <small class="muted">Saved for next season</small>
        </div>
        <div class="panel-card" style="display:flex; flex-direction:column; gap:6px; border-left:4px solid var(--brand);">
          <span class="muted small" style="text-transform:uppercase; font-weight:800;">🏷️ Total Campaigns</span>
          <h3 style="margin:0; font-size:24px; font-weight:900;">${counts.all}</h3>
          <small class="muted">All saved discount rules</small>
        </div>
      </div>

      <!-- Quick Seasonal Templates Bar -->
      <div class="panel-card" style="margin-bottom:20px; padding:16px 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <strong style="font-size:13.5px;">✨ Quick Create Seasonal Campaign</strong>
          <small class="muted">Click a season template to pre-fill and customize</small>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${SEASON_PRESETS.map((p, idx) => `
            <button type="button" class="btn btn-sm btn-ghost season-preset-btn" data-preset="${idx}" style="border-radius:99px;">
              <span>${p.icon}</span>
              <span>${p.tag === 'Custom' ? 'Custom Campaign' : p.name}</span>
              ${p.tag !== 'Custom' ? `<span class="pill info" style="font-size:10px; padding:2px 7px;">${p.pct}%</span>` : ''}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Filter Tabs & Search -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
        <div class="discount-filter-tabs">
          <button type="button" class="disc-tab-btn ${filterStatus === 'all' ? 'active' : ''}" data-st="all">All (${counts.all})</button>
          <button type="button" class="disc-tab-btn ${filterStatus === 'active' ? 'active' : ''}" data-st="active">🟢 Active (${counts.active})</button>
          <button type="button" class="disc-tab-btn ${filterStatus === 'scheduled' ? 'active' : ''}" data-st="scheduled">🕒 Scheduled (${counts.scheduled})</button>
          <button type="button" class="disc-tab-btn ${filterStatus === 'paused' ? 'active' : ''}" data-st="paused">⏸️ Paused (${counts.paused})</button>
          <button type="button" class="disc-tab-btn ${filterStatus === 'expired' ? 'active' : ''}" data-st="expired">⌛ Expired (${counts.expired})</button>
        </div>
        <div style="min-width:240px; flex:0 1 320px;">
          <input id="txtDiscSearch" value="${esc(searchQ)}" placeholder="Search campaigns, seasons, categories..." style="width:100%; padding:9px 14px; border-radius:10px; border:1.5px solid var(--border-card); background:var(--bg-card); color:var(--text-main);">
        </div>
      </div>

      <!-- Discounts List Grid -->
      ${filtered.length ? `
        <div class="discounts-grid">
          ${filtered.map(d => {
            const st = d._st;
            let scopeHtml = '';
            if (d.Scope === 'All') {
              scopeHtml = `<span class="disc-scope-pill all">🌐 Entire Store (All Items)</span>`;
            } else if (d.Scope === 'Category') {
              const cats = d.targetCategories || [];
              scopeHtml = `
                <div class="disc-target-list">
                  <span class="disc-scope-pill cat">📁 Categories (${cats.length}):</span>
                  ${cats.slice(0, 5).map(c => `<span class="disc-mini-chip">${catIcon(c)} ${esc(c)}</span>`).join('')}
                  ${cats.length > 5 ? `<span class="disc-mini-chip">+${cats.length - 5} more</span>` : ''}
                </div>
              `;
            } else {
              const ids = d.targetItemIds || [];
              const names = ids.map(id => itemMap.get(id)?.Name).filter(Boolean);
              scopeHtml = `
                <div class="disc-target-list">
                  <span class="disc-scope-pill items">📦 Specific Items (${ids.length}):</span>
                  ${names.slice(0, 4).map(n => `<span class="disc-mini-chip">${esc(n)}</span>`).join('')}
                  ${names.length > 4 ? `<span class="disc-mini-chip">+${names.length - 4} more</span>` : ''}
                </div>
              `;
            }

            return `
              <div class="discount-card ${st.key === 'paused' ? 'is-paused' : ''} ${st.key === 'active' ? 'is-active' : ''}">
                <div class="discount-card-head">
                  <div style="display:flex; align-items:center; gap:12px; min-width:0;">
                    <div class="discount-icon-badge">${esc(d.Icon || '🏷️')}</div>
                    <div style="min-width:0;">
                      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <h3 style="margin:0; font-size:16px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(d.Name)}</h3>
                        <span class="pill ${st.cls}" style="font-size:10px; font-weight:800;">${st.dot} ${st.label}</span>
                      </div>
                      <small class="muted">${esc(d.SeasonTag || 'Seasonal')} ${d.Notes ? `· ${esc(d.Notes)}` : ''}</small>
                    </div>
                  </div>
                  <div class="discount-pct-badge">-${d.DiscountPct}%</div>
                </div>

                <div class="discount-card-body">
                  ${scopeHtml}
                  <div class="discount-date-row">
                    <span>${fmtDiscountDateRange(d)}</span>
                  </div>
                </div>

                <div class="discount-card-foot">
                  <label class="disc-switch-label" title="${d.Active ? 'Turn OFF (keep saved)' : 'Turn ON'}">
                    <input type="checkbox" class="disc-toggle-chk" data-id="${d.Id}" ${d.Active ? 'checked' : ''} style="display:none;">
                    <span class="disc-switch-track ${d.Active ? 'on' : ''}">
                      <span class="disc-switch-thumb"></span>
                    </span>
                    <span style="font-size:12.5px; font-weight:700;">${d.Active ? 'ON' : 'OFF'}</span>
                  </label>

                  <div style="display:flex; gap:8px;">
                    <button type="button" class="btn btn-sm btn-ghost btn-edit-disc" data-id="${d.Id}">✏️ Edit</button>
                    <button type="button" class="btn btn-sm btn-ghost btn-del-disc" data-id="${d.Id}" style="color:var(--danger);">🗑️ Delete</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="panel-card" style="text-align:center; padding:48px 24px;">
          <div style="font-size:40px; margin-bottom:10px;">🏷️</div>
          <h3 style="margin:0 0 6px;">No discounts found</h3>
          <p class="muted" style="margin:0 0 16px;">Create a seasonal discount for Christmas, Sinhala & Tamil Avurudu, Back to School, or specific items & categories.</p>
          <button class="btn btn-primary" id="btnEmptyNewDisc">${t('addDiscount')}</button>
        </div>
      `}
    `;

    // Wire events
    const openCreate = (preset = null) => openDiscountModal(null, preset, allItems, allCats, vDiscounts);
    const btnNew = $('#btnNewDiscount');
    if (btnNew) btnNew.onclick = () => openCreate(null);
    const btnEmptyNew = $('#btnEmptyNewDisc');
    if (btnEmptyNew) btnEmptyNew.onclick = () => openCreate(null);

    document.querySelectorAll('.season-preset-btn').forEach(btn => {
      btn.onclick = () => openCreate(SEASON_PRESETS[parseInt(btn.dataset.preset, 10)]);
    });

    document.querySelectorAll('.disc-tab-btn').forEach(btn => {
      btn.onclick = () => { filterStatus = btn.dataset.st; renderPage(); };
    });

    const searchInp = $('#txtDiscSearch');
    if (searchInp) {
      searchInp.oninput = (e) => {
        searchQ = e.target.value;
        const pos = searchInp.selectionStart;
        renderPage();
        const nextInp = $('#txtDiscSearch');
        if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(pos, pos); }
      };
    }

    document.querySelectorAll('.disc-toggle-chk').forEach(chk => {
      chk.onchange = async () => {
        const id = parseInt(chk.dataset.id, 10);
        try {
          await call('discounts:toggle', { id, active: chk.checked });
          toast(chk.checked ? 'Discount turned ON!' : 'Discount turned OFF (saved for later).');
          await vDiscounts();
        } catch (err) {
          toast(err.message, 1);
          await vDiscounts();
        }
      };
    });

    document.querySelectorAll('.btn-edit-disc').forEach(btn => {
      btn.onclick = () => {
        const id = parseInt(btn.dataset.id, 10);
        const found = discountsList.find(x => x.Id === id);
        if (found) openDiscountModal(found, null, allItems, allCats, vDiscounts);
      };
    });

    document.querySelectorAll('.btn-del-disc').forEach(btn => {
      btn.onclick = async () => {
        const id = parseInt(btn.dataset.id, 10);
        const found = discountsList.find(x => x.Id === id);
        if (!confirm(`Delete discount "${found?.Name || ''}" permanently? (Tip: You can also just switch it OFF to keep it for next year.)`)) return;
        try {
          await call('discounts:delete', { id });
          toast('Discount deleted.');
          await vDiscounts();
        } catch (err) {
          toast(err.message, 1);
        }
      };
    });
  };

  renderPage();
}

function openDiscountModal(existing = null, preset = null, allItems = [], allCats = [], onSaved = null) {
  const isEdit = !!existing;
  const initName = existing ? existing.Name : (preset?.name || '');
  const initTag = existing ? (existing.SeasonTag || 'Seasonal') : (preset?.tag || 'Seasonal');
  const initIcon = existing ? (existing.Icon || '🏷️') : (preset?.icon || '🏷️');
  const initPct = existing ? existing.DiscountPct : (preset?.pct || 10);
  const initScope = existing ? existing.Scope : 'Items';
  const initNotes = existing ? (existing.Notes || '') : (preset?.notes || '');
  const initActive = existing ? !!existing.Active : true;

  const toDateInput = (val) => {
    if (!val) return '';
    const d = new Date(val);
    if (isNaN(d.getTime())) return '';
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };

  const initStart = existing ? toDateInput(existing.StartDate) : '';
  const initEnd = existing ? toDateInput(existing.EndDate) : '';

  const selectedCats = new Set(existing?.targetCategories || []);
  const selectedItemIds = new Set(existing?.targetItemIds || []);

  // Unique category list from Categories table + Items
  const catNames = Array.from(new Set([
    ...allCats.map(c => c.Name),
    ...allItems.map(i => i.Category).filter(Boolean)
  ])).sort();

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal-card" id="discountFormModal" style="max-width:740px; width:95vw; max-height:90vh; overflow-y:auto;">
      <div class="modal-head">
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:24px;" id="discModalEmojiPreview">${esc(initIcon)}</span>
          <div>
            <h3 style="margin:0;">${isEdit ? 'Edit Seasonal / Promotional Discount' : 'Create Seasonal / Promotional Discount'}</h3>
            <small class="muted">Apply percentage discount by item, category, or entire store</small>
          </div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" id="btnCloseDiscModal">✕</button>
      </div>

      <form id="discountForm" style="display:flex; flex-direction:column; gap:14px; margin-top:14px;">
        <!-- Season Presets Strip -->
        <div>
          <label class="form-label" style="font-size:11.5px; font-weight:800; text-transform:uppercase;">Season / Occasion Preset</label>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:4px;">
            ${SEASON_PRESETS.map((p, idx) => `
              <button type="button" class="btn btn-sm btn-ghost modal-season-chip" data-idx="${idx}" style="border-radius:99px; font-size:12px;">
                ${p.icon} ${p.tag}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Name, Icon, Discount % -->
        <div style="display:grid; grid-template-columns: 76px 1fr 130px; gap:10px;">
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Badge</label>
            <select id="discIcon" style="width:100%; height:40px; font-size:18px; text-align:center;">
              ${['🎄', '☀️', '🎒', '🏮', '🏷️', '🎉', '🎁', '🛍️', '⚡', '✨', '📚', '✏️'].map(em =>
                `<option value="${em}" ${em === initIcon ? 'selected' : ''}>${em}</option>`
              ).join('')}
            </select>
          </div>
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Campaign / Discount Name *</label>
            <input id="discName" type="text" required value="${esc(initName)}" placeholder="e.g. Christmas Sale 2026, Avurudu Offer">
          </div>
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Discount (%) *</label>
            <input id="discPct" type="number" min="0.1" max="100" step="0.1" required value="${initPct}" style="font-weight:800; color:var(--brand);">
          </div>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Season Tag</label>
            <input id="discSeasonTag" type="text" value="${esc(initTag)}" placeholder="e.g. Christmas, Avurudu, Clearance">
          </div>
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Notes (Optional)</label>
            <input id="discNotes" type="text" value="${esc(initNotes)}" placeholder="Short description for staff">
          </div>
        </div>

        <!-- Scope Selector -->
        <div>
          <label class="form-label" style="font-size:12px; font-weight:700;">Applies To *</label>
          <div class="disc-scope-selector">
            <label class="disc-scope-opt ${initScope === 'Items' ? 'active' : ''}">
              <input type="radio" name="discScope" value="Items" ${initScope === 'Items' ? 'checked' : ''}>
              <span>📦 Specific Items (Item by Item)</span>
            </label>
            <label class="disc-scope-opt ${initScope === 'Category' ? 'active' : ''}">
              <input type="radio" name="discScope" value="Category" ${initScope === 'Category' ? 'checked' : ''}>
              <span>📁 By Category</span>
            </label>
            <label class="disc-scope-opt ${initScope === 'All' ? 'active' : ''}">
              <input type="radio" name="discScope" value="All" ${initScope === 'All' ? 'checked' : ''}>
              <span>🌐 Entire Store</span>
            </label>
          </div>
        </div>

        <!-- Item-by-Item Picker -->
        <div id="discItemsPanel" class="${initScope === 'Items' ? '' : 'hide'}" style="border:1.5px solid var(--border-card); border-radius:12px; padding:12px; background:var(--bg-card-subtle);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <strong style="font-size:13px;">Select Products / Services (<span id="discSelItemCount">${selectedItemIds.size}</span> selected)</strong>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscSelectAllItems">Select Visible</button>
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscClearItems">Clear All</button>
            </div>
          </div>
          <div style="display:grid; grid-template-columns: 1fr 170px; gap:8px; margin-bottom:10px;">
            <input id="discItemSearch" type="text" placeholder="Search item name or barcode...">
            <select id="discItemCatFilter">
              <option value="All">All Categories</option>
              ${catNames.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div id="discItemsList" style="max-height:220px; overflow-y:auto; display:flex; flex-direction:column; gap:5px;"></div>
        </div>

        <!-- Category Picker -->
        <div id="discCatsPanel" class="${initScope === 'Category' ? '' : 'hide'}" style="border:1.5px solid var(--border-card); border-radius:12px; padding:12px; background:var(--bg-card-subtle);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="font-size:13px;">Select Categories (<span id="discSelCatCount">${selectedCats.size}</span> selected)</strong>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscSelectAllCats">Select All</button>
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscClearCats">Clear</button>
            </div>
          </div>
          <div id="discCatsGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(180px, 1fr)); gap:8px;">
            ${catNames.map(c => {
              const cnt = allItems.filter(i => i.Category === c).length;
              const checked = selectedCats.has(c);
              return `
                <label class="disc-cat-check-card ${checked ? 'checked' : ''}">
                  <input type="checkbox" class="disc-cat-cb" value="${esc(c)}" ${checked ? 'checked' : ''}>
                  <span>${catIcon(c)} <b>${esc(c)}</b></span>
                  <small class="muted">(${cnt})</small>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Optional Time Range -->
        <div style="border:1.5px solid var(--border-card); border-radius:12px; padding:12px; background:var(--bg-card-subtle);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <div>
              <strong style="font-size:13px;">📅 Valid Time Range (Optional)</strong>
              <div class="muted" style="font-size:11.5px;">Leave empty if you want this discount valid whenever turned ON</div>
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-ghost disc-date-quick" data-days="7">7 Days</button>
              <button type="button" class="btn btn-sm btn-ghost disc-date-quick" data-days="14">14 Days</button>
              <button type="button" class="btn btn-sm btn-ghost disc-date-quick" data-days="30">30 Days</button>
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscClearDates">Clear (Always Valid)</button>
            </div>
          </div>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
            <div>
              <label class="form-label" style="font-size:12px;">Valid From (Start Date)</label>
              <input id="discStartDate" type="date" value="${initStart}">
            </div>
            <div>
              <label class="form-label" style="font-size:12px;">Valid Until (End Date)</label>
              <input id="discEndDate" type="date" value="${initEnd}">
            </div>
          </div>
        </div>

        <!-- Active Toggle & Actions -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-top:6px;">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:700; font-size:13.5px;">
            <input type="checkbox" id="discActive" ${initActive ? 'checked' : ''} style="width:18px; height:18px; accent-color:var(--brand);">
            <span>Discount is ON (Active)</span>
          </label>
          <div style="display:flex; gap:10px;">
            <button type="button" class="btn btn-ghost" id="btnCancelDiscModal">Cancel</button>
            <button type="submit" class="btn btn-primary" id="btnSaveDisc">${isEdit ? '💾 Update Discount' : '✅ Save Discount'}</button>
          </div>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(backdrop);

  const closeModal = () => backdrop.remove();
  $('#btnCloseDiscModal').onclick = closeModal;
  $('#btnCancelDiscModal').onclick = closeModal;
  backdrop.onclick = (e) => { if (e.target === backdrop) closeModal(); };

  // Icon preview sync
  $('#discIcon').onchange = (e) => { $('#discModalEmojiPreview').textContent = e.target.value; };

  // Season preset chips inside modal
  backdrop.querySelectorAll('.modal-season-chip').forEach(btn => {
    btn.onclick = () => {
      const p = SEASON_PRESETS[parseInt(btn.dataset.idx, 10)];
      if (!p) return;
      $('#discIcon').value = p.icon;
      $('#discModalEmojiPreview').textContent = p.icon;
      $('#discSeasonTag').value = p.tag;
      if (p.name) $('#discName').value = p.name;
      if (p.pct) $('#discPct').value = p.pct;
      if (p.notes) $('#discNotes').value = p.notes;
      renderItemsList();
    };
  });

  // Scope switching
  const getScope = () => backdrop.querySelector('input[name="discScope"]:checked')?.value || 'Items';
  backdrop.querySelectorAll('input[name="discScope"]').forEach(r => {
    r.onchange = () => {
      const sc = getScope();
      backdrop.querySelectorAll('.disc-scope-opt').forEach(el => {
        el.classList.toggle('active', el.querySelector('input').value === sc);
      });
      $('#discItemsPanel').classList.toggle('hide', sc !== 'Items');
      $('#discCatsPanel').classList.toggle('hide', sc !== 'Category');
    };
  });

  // Render item-by-item list with live discounted price preview
  const getFilteredPickerItems = () => {
    const q = ($('#discItemSearch')?.value || '').trim().toLowerCase();
    const cf = $('#discItemCatFilter')?.value || 'All';
    return allItems.filter(it => {
      if (cf !== 'All' && it.Category !== cf) return false;
      if (q && !it.Name.toLowerCase().includes(q) && !(it.Barcode || '').toLowerCase().includes(q)) return false;
      return true;
    });
  };

  const renderItemsList = () => {
    const pct = Math.min(100, Math.max(0, parseFloat($('#discPct')?.value) || 0));
    const list = getFilteredPickerItems();
    $('#discSelItemCount').textContent = selectedItemIds.size;
    $('#discItemsList').innerHTML = list.slice(0, 120).map(it => {
      const checked = selectedItemIds.has(it.Id);
      const discPrice = Math.round(it.Price * (1 - pct / 100) * 100) / 100;
      return `
        <label class="disc-item-pick-row ${checked ? 'checked' : ''}">
          <input type="checkbox" class="disc-item-cb" value="${it.Id}" ${checked ? 'checked' : ''}>
          <div style="flex:1; min-width:0;">
            <div style="font-weight:700; font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(it.Name)}</div>
            <small class="muted">${esc(it.Category)}</small>
          </div>
          <div style="text-align:right; font-size:12px;">
            <span class="muted" style="text-decoration:line-through; margin-right:5px;">${fmt(it.Price)}</span>
            <b style="color:#10b981;">${fmt(discPrice)}</b>
          </div>
        </label>
      `;
    }).join('') || `<div class="muted" style="padding:16px; text-align:center;">No matching items found.</div>`;

    backdrop.querySelectorAll('.disc-item-cb').forEach(cb => {
      cb.onchange = () => {
        const id = parseInt(cb.value, 10);
        if (cb.checked) selectedItemIds.add(id);
        else selectedItemIds.delete(id);
        cb.closest('.disc-item-pick-row').classList.toggle('checked', cb.checked);
        $('#discSelItemCount').textContent = selectedItemIds.size;
      };
    });
  };

  renderItemsList();
  $('#discItemSearch').oninput = renderItemsList;
  $('#discItemCatFilter').onchange = renderItemsList;
  $('#discPct').oninput = renderItemsList;

  $('#btnDiscSelectAllItems').onclick = () => {
    getFilteredPickerItems().forEach(it => selectedItemIds.add(it.Id));
    renderItemsList();
  };
  $('#btnDiscClearItems').onclick = () => {
    selectedItemIds.clear();
    renderItemsList();
  };

  // Category checkboxes
  const syncCatCount = () => {
    selectedCats.clear();
    backdrop.querySelectorAll('.disc-cat-cb').forEach(cb => {
      if (cb.checked) selectedCats.add(cb.value);
      cb.closest('.disc-cat-check-card').classList.toggle('checked', cb.checked);
    });
    $('#discSelCatCount').textContent = selectedCats.size;
  };
  backdrop.querySelectorAll('.disc-cat-cb').forEach(cb => { cb.onchange = syncCatCount; });
  $('#btnDiscSelectAllCats').onclick = () => {
    backdrop.querySelectorAll('.disc-cat-cb').forEach(cb => { cb.checked = true; });
    syncCatCount();
  };
  $('#btnDiscClearCats').onclick = () => {
    backdrop.querySelectorAll('.disc-cat-cb').forEach(cb => { cb.checked = false; });
    syncCatCount();
  };

  // Quick date range buttons
  backdrop.querySelectorAll('.disc-date-quick').forEach(btn => {
    btn.onclick = () => {
      const days = parseInt(btn.dataset.days, 10);
      const start = new Date();
      const end = new Date();
      end.setDate(end.getDate() + days);
      $('#discStartDate').value = toDateInput(start);
      $('#discEndDate').value = toDateInput(end);
    };
  });
  $('#btnDiscClearDates').onclick = () => {
    $('#discStartDate').value = '';
    $('#discEndDate').value = '';
  };

  // Submit
  $('#discountForm').onsubmit = async (e) => {
    e.preventDefault();
    const scope = getScope();
    const payload = {
      id: existing?.Id || null,
      name: $('#discName').value.trim(),
      seasonTag: $('#discSeasonTag').value.trim() || 'Seasonal',
      icon: $('#discIcon').value,
      discountPct: parseFloat($('#discPct').value),
      scope,
      targetCategories: scope === 'Category' ? Array.from(selectedCats) : [],
      targetItemIds: scope === 'Items' ? Array.from(selectedItemIds) : [],
      startDate: $('#discStartDate').value || null,
      endDate: $('#discEndDate').value || null,
      active: $('#discActive').checked,
      notes: $('#discNotes').value.trim()
    };

    const btn = $('#btnSaveDisc');
    try {
      btn.disabled = true;
      btn.textContent = '⏳ Saving…';
      await call('discounts:save', payload);
      toast(isEdit ? '✅ Discount updated!' : '✅ Discount created!');
      closeModal();
      if (onSaved) await onSaved();
    } catch (err) {
      toast(err.message, 1);
      btn.disabled = false;
      btn.innerHTML = isEdit ? '💾 Update Discount' : '✅ Save Discount';
    }
  };

  setTimeout(() => { $('#discName')?.focus(); }, 60);
}

