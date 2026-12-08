/* ==========================================================================
   VIEW 2: POS TERMINAL (RAPID KEYBOARD WORKFLOW & ENTERPRISE REGISTER)
   ========================================================================== */
function getItemActiveDiscount(item, activeDiscounts) {
  if (!item || !Array.isArray(activeDiscounts) || !activeDiscounts.length) return null;
  let best = null;
  for (const d of activeDiscounts) {
    if (!d || !(d.DiscountPct > 0)) continue;
    let matches = false;
    if (d.Scope === 'All') matches = true;
    else if (d.Scope === 'Category' && Array.isArray(d.targetCategories) && d.targetCategories.includes(item.Category)) matches = true;
    else if (d.Scope === 'Items' && Array.isArray(d.targetItemIds) && d.targetItemIds.includes(item.Id)) matches = true;
    if (matches && (!best || d.DiscountPct > best.pct)) {
      best = { pct: d.DiscountPct, name: d.Name, icon: d.Icon || '🏷️', seasonTag: d.SeasonTag || 'Promo' };
    }
  }
  return best;
}

async function vPos() {
  let activeDiscounts = [];
  [items, , activeDiscounts] = await Promise.all([
    call('items:list'),
    loadCategories(),
    call('discounts:active').catch(() => [])
  ]);
  if (!Array.isArray(activeDiscounts)) activeDiscounts = [];
  try {
    cachedReceiptSettings = await call('settings:getReceipt');
  } catch {}

  posPaymentMethod = 'Cash';
  posBillDiscount = 0;
  let posTouchMode = localStorage.getItem('kade_pos_touchmode') === '1';
  let savedCartWidth = parseInt(localStorage.getItem('kade_pos_cart_width') || '490', 10);
  if (isNaN(savedCartWidth) || savedCartWidth < 380 || savedCartWidth > 760) savedCartWidth = 490;

  let selectedTileIndex = 0;
  let isNavigatingGrid = false;
  let isNavigatingPayMethod = false;

  const getSubtotal = () => Math.round(cart.reduce((s, l) => s + l.price * l.qty * (1 - (l.disc || 0) / 100), 0) * 100) / 100;
  const getDiscount = () => Math.max(0, parseFloat($('#posDiscount')?.value) || 0);
  const getTotal = () => Math.max(0, Math.round((getSubtotal() - getDiscount()) * 100) / 100);

  $('#view').innerHTML = `
    <div class="pos-layout ${posTouchMode ? 'touch-pos-mode' : ''}" id="posLayoutRoot" style="--pos-cart-width:${savedCartWidth}px;">
      <!-- Left: Fast Catalog & Search Section -->
      <section class="pos-catalog">
        <!-- Search Bar with Auto-Type Hint, Touch Clear & On-Screen Keyboard -->
        <div class="pos-search-bar">
          <div class="pos-search-bar-wrap">
            <svg class="pos-search-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="q" placeholder="${t('searchPos')}" autofocus autocomplete="off">
            <button type="button" class="pos-search-clear-btn hide" id="btnClearSearch" title="Clear search">✕</button>
            <button type="button" class="pos-touch-kbd-btn" id="btnTouchQwerty" title="On-Screen Touch Keyboard">⌨️</button>
            <span class="pos-shortcut-hint-pill">Type to search</span>
          </div>

          <div class="pos-action-btn-group">
            <button type="button" class="btn btn-primary pos-quick-action-btn pos-btn-reload" id="btnPosReload" title="Mobile Reload & Bill Payment (Alt+L)">
              <span>📱 Reload</span>
            </button>
            <button type="button" class="btn btn-primary pos-quick-action-btn" id="btnPosCalc" title="Photocopy & Printing Calculator (Alt+C)">
              <span>🖨️ Copy / Print</span>
            </button>
            <button type="button" class="btn btn-secondary pos-quick-action-btn" id="btnPosCustom" title="Quick Custom Item (Alt+I)">
              <span>⚡ Custom Item</span>
            </button>
            <button type="button" class="btn btn-secondary pos-quick-action-btn pos-btn-return" id="btnPosReturn" title="Customer Return & Refund (Alt+R)">
              <span>↩️ Return</span>
            </button>
          </div>
        </div>

        <!-- Active Seasonal Discounts Banner -->
        ${activeDiscounts.length ? `
          <div class="pos-promo-bar">
            <span class="pos-promo-bar-label">🎉 Active Offers:</span>
            <div class="pos-promo-bar-chips">
              ${activeDiscounts.map(d => `
                <span class="pos-promo-chip" title="${esc(d.Name)} (${d.DiscountPct}% OFF)">
                  ${esc(d.Icon || '🏷️')} <b>${esc(d.Name)}</b> · <span>-${d.DiscountPct}%</span>
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Category Chips -->
        <div id="cats" class="category-chips"></div>

        <!-- Product Grid with Arrow Key Navigation -->
        <div id="grid" class="pos-grid"></div>
      </section>

      <!-- Drag-to-Resize Splitter (Mouse & Touch) -->
      <div id="posCartResizer" class="pos-cart-resizer" title="Drag left/right to resize Current Bill (Double-click to reset)">
        <div class="pos-resizer-grip"></div>
      </div>

      <!-- Right: Enterprise Cart & Cash Register Panel -->
      <aside class="pos-cart-panel">
        <div class="cart-header">
          <div class="cart-title-wrap">
            <h3 class="cart-title">${t('currentBill')}</h3>
            <span class="cart-count-pill" id="cartCountPill">0 items</span>
          </div>

          <div class="cart-header-actions">
            <!-- Touch Mode / Numpad Toggle -->
            <button type="button" class="print-toggle-btn ${posTouchMode ? 'active' : ''}" id="posTouchToggle" title="Toggle Touch POS Mode &amp; On-Screen Numpad">
              <span>🖐️</span>
              <span id="posTouchToggleText">${posTouchMode ? 'Touch: ON' : 'Touch'}</span>
            </button>

            <!-- Print Receipt ON/OFF Toggle -->
            <button type="button" class="print-toggle-btn ${posAutoPrint ? 'active' : ''}" id="posPrintToggle" title="Toggle Auto Receipt Printing (Alt+P)">
              <span>🖨️</span>
              <span id="posPrintToggleText">${posAutoPrint ? t('printOn') : t('printOff')}</span>
            </button>

            <!-- Clear Bill -->
            <button id="clr" class="cart-clear-btn" title="Clear Bill">${t('clearBill')}</button>
          </div>
        </div>

        <!-- Cart Lines Stream -->
        <div id="lines" class="cart-lines"></div>

        <!-- Checkout Summary -->
        <div class="cart-summary">
          <!-- Subtotal -->
          <div class="cart-sum-row">
            <span class="muted" style="font-size:13.5px; font-weight:700;">${t('subtotal')}</span>
            <b id="posSubtot" style="font-size:17px; font-weight:900;">LKR 0.00</b>
          </div>

          <!-- Bill Discount Input Field -->
          <div class="discount-field-row" id="discountFieldRow">
            <div style="display:flex; flex-direction:column;">
              <span style="font-size:13.5px; font-weight:800;">${t('billDiscount')}</span>
              <small class="muted" style="font-size:10.5px;">Enter moves to Payment Method ↵</small>
            </div>
            <input id="posDiscount" type="number" min="0" step="1" value="0" placeholder="0">
          </div>

          <!-- High-Contrast Grand Total Banner -->
          <div class="total-payable-banner">
            <div>
              <div class="total-banner-label">${t('total')}</div>
              <small style="font-size:11px; color:#a5b4fc;">Net Payable Amount</small>
            </div>
            <div class="total-banner-amount" id="tot">LKR 0.00</div>
          </div>

          <!-- Payment Method Selector: Cash vs Card vs Split -->
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="field-label" style="font-size:11.5px; text-transform:uppercase; font-weight:800;">${t('paymentMethod')}</span>
              <small class="muted" style="font-size:10.5px;">Use ← / → Arrow keys · Enter to confirm</small>
            </div>
            <div class="pay-method-toggle" id="payMethodToggle" tabindex="0">
              <button type="button" class="pay-method-btn active" data-meth="Cash">
                💵 ${t('cash')}
              </button>
              <button type="button" class="pay-method-btn" data-meth="Card">
                💳 ${t('card')}
              </button>
              <button type="button" class="pay-method-btn" data-meth="Split">
                ⚡ Split
              </button>
            </div>
          </div>

          <!-- Split Payment Breakdown (Only visible in Split mode) -->
          <div id="splitFieldsWrap" class="hide" style="display:flex; flex-direction:column; gap:6px; padding:10px 12px; background:var(--bg-card-subtle); border-radius:10px; border:1px solid var(--border-card); margin-bottom:2px;">
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px;">
              <div>
                <span class="field-label" style="font-size:11px; font-weight:800; display:block; margin-bottom:4px;">💵 Cash Portion (LKR) *</span>
                <input id="splitCash" type="number" min="0" step="10" placeholder="0.00" style="width:100%; font-weight:800; height:36px;">
              </div>
              <div>
                <span class="field-label" style="font-size:11px; font-weight:800; display:block; margin-bottom:4px;">💳 Card Portion (LKR)</span>
                <input id="splitCard" type="text" readonly placeholder="0.00" style="width:100%; font-weight:800; height:36px; background:var(--bg-input); color:var(--brand); border-color:var(--brand);">
              </div>
            </div>
            <small class="muted" style="font-size:10.5px;">Enter cash portion. Remainder will be charged to card terminal.</small>
          </div>

          <!-- Cash Received Inputs (Visible in Cash and Split mode) -->
          <div id="cashFieldsWrap" style="display:flex; flex-direction:column; gap:6px;">
            <div class="cash-received-box">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <span class="field-label" id="cashReceivedLabel" style="font-weight:800; font-size:12.5px;">${t('cashReceived')} (LKR) *</span>
                <small class="muted" style="font-size:10.5px;">Press Enter to Complete ↵</small>
              </div>
              <input id="paid" type="text" inputmode="decimal" placeholder="0.00" autocomplete="off">
            </div>

            <div class="quick-cash-row">
              <button type="button" class="quick-cash-btn" data-add="100">+100</button>
              <button type="button" class="quick-cash-btn" data-add="500">+500</button>
              <button type="button" class="quick-cash-btn" data-add="1000">+1,000</button>
              <button type="button" class="quick-cash-btn" data-add="5000">+5,000</button>
              <button type="button" class="quick-cash-btn" id="qcExact">${t('exact')}</button>
            </div>

            <!-- Touch Numpad (Visible in Touch Mode or when toggled) -->
            <div id="touchNumpad" class="touch-numpad ${posTouchMode ? '' : 'hide'}">
              <button type="button" class="tpad-btn" data-key="7">7</button>
              <button type="button" class="tpad-btn" data-key="8">8</button>
              <button type="button" class="tpad-btn" data-key="9">9</button>
              <button type="button" class="tpad-btn tpad-fn" data-key="BACK">⌫</button>
              <button type="button" class="tpad-btn" data-key="4">4</button>
              <button type="button" class="tpad-btn" data-key="5">5</button>
              <button type="button" class="tpad-btn" data-key="6">6</button>
              <button type="button" class="tpad-btn tpad-fn" data-key="CLR">CLR</button>
              <button type="button" class="tpad-btn" data-key="1">1</button>
              <button type="button" class="tpad-btn" data-key="2">2</button>
              <button type="button" class="tpad-btn" data-key="3">3</button>
              <button type="button" class="tpad-btn tpad-accent" data-key="EXACT">Exact</button>
              <button type="button" class="tpad-btn" data-key="0">0</button>
              <button type="button" class="tpad-btn" data-key="00">00</button>
              <button type="button" class="tpad-btn" data-key=".">.</button>
              <button type="button" class="tpad-btn tpad-pay" data-key="PAY">✓ Pay</button>
            </div>

            <!-- Dynamic Balance / Change Status -->
            <div id="balanceBadge" class="balance-status-badge exact-or-change">
              <span id="balLabel">${t('balance')}</span>
              <b id="bal" style="font-size:16px;">LKR 0.00</b>
            </div>
          </div>

          <!-- Card Ready Notification (Only visible in Card mode) -->
          <div id="cardFieldWrap" class="pay-card-indicator hide">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            <div>
              <div style="font-weight:800;">${t('cardReady')}</div>
              <small style="font-size:11px; opacity:0.85;">Charge <b id="cardChargeAmount">LKR 0.00</b> on card terminal and press Enter to Complete Sale.</small>
            </div>
          </div>

          <!-- Optional Customer Phone for SMS Bill -->
          <div style="display:flex; align-items:center; gap:8px; padding:6px 10px; border-radius:10px; background:var(--bg-card-subtle); border:1px solid var(--border-card);">
            <span style="font-size:15px;" title="Send SMS Receipt">📩</span>
            <input id="posCustomerPhone" type="tel" inputmode="tel" placeholder="Customer Phone (Optional: 07X...)" style="flex:1; height:32px; font-size:12.5px; border:none; background:transparent; padding:0; font-weight:700;">
          </div>

          <!-- Complete Sale Button -->
          <button id="pay" class="btn btn-primary btn-block">
            ✓ ${t('checkout')}
          </button>
        </div>
      </aside>
    </div>

    <!-- Floating Touch QWERTY Keyboard for Search (On-Demand) -->
    <div id="touchQwertyBar" class="touch-qwerty-bar hide">
      <div class="touch-qwerty-head">
        <span>⌨️ Touch Search Keyboard</span>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-sm btn-ghost" id="tqwClear">Clear Search</button>
          <button type="button" class="btn btn-sm btn-primary" id="tqwClose">Done ✕</button>
        </div>
      </div>
      <div class="touch-qwerty-rows" id="touchQwertyRows"></div>
    </div>
  `;

  const getVisibleItems = () => {
    const q = ($('#q')?.value || '').toLowerCase().trim();
    return items.filter(i => (cat === 'All' || i.Category === cat) && (i.Name + ' ' + (i.Barcode || '') + ' ' + i.Category).toLowerCase().includes(q));
  };

  const updateTileFocus = () => {
    const tiles = document.querySelectorAll('.item-tile');
    tiles.forEach((el, idx) => {
      if (isNavigatingGrid && idx === selectedTileIndex) {
        el.classList.add('active-keyboard-tile');
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        el.classList.remove('active-keyboard-tile');
      }
    });
  };

  const updatePayMethodVisual = () => {
    const toggleEl = $('#payMethodToggle');
    if (!toggleEl) return;
    if (isNavigatingPayMethod) {
      toggleEl.classList.add('keyboard-nav-active');
    } else {
      toggleEl.classList.remove('keyboard-nav-active');
    }
    document.querySelectorAll('.pay-method-btn').forEach(btn => {
      const isCurrent = btn.dataset.meth === posPaymentMethod;
      btn.classList.toggle('active', isCurrent);
      if (isNavigatingPayMethod && isCurrent) {
        btn.classList.add('keyboard-selected');
        btn.focus();
      } else {
        btn.classList.remove('keyboard-selected');
      }
    });
  };

  const setPaymentMethod = (meth) => {
    posPaymentMethod = meth;
    document.querySelectorAll('.pay-method-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.meth === meth);
    });

    const cashWrap = $('#cashFieldsWrap');
    const cardWrap = $('#cardFieldWrap');
    const splitWrap = $('#splitFieldsWrap');
    const label = $('#cashReceivedLabel');
    const tot = getTotal();

    if (meth === 'Cash') {
      cashWrap?.classList.remove('hide');
      cardWrap?.classList.add('hide');
      splitWrap?.classList.add('hide');
      if (label) label.textContent = t('cashReceived') + ' (LKR) *';
      if ($('#paid')) $('#paid').placeholder = tot.toFixed(2);
    } else if (meth === 'Card') {
      cashWrap?.classList.add('hide');
      cardWrap?.classList.remove('hide');
      splitWrap?.classList.add('hide');
      if ($('#cardChargeAmount')) $('#cardChargeAmount').textContent = fmt(tot);
    } else if (meth === 'Split') {
      cashWrap?.classList.remove('hide');
      cardWrap?.classList.add('hide');
      splitWrap?.classList.remove('hide');
      if (label) label.textContent = 'Cash Tendered for Cash Portion (LKR) *';

      const splitCashInp = $('#splitCash');
      const splitCardInp = $('#splitCard');
      if (splitCashInp && (!splitCashInp.value || +splitCashInp.value <= 0)) {
        splitCashInp.value = Math.round(tot / 2).toFixed(2);
      }
      const cPort = parseFloat(splitCashInp?.value) || 0;
      if (splitCardInp) splitCardInp.value = Math.max(0, tot - cPort).toFixed(2);
      if ($('#paid')) $('#paid').placeholder = (splitCashInp?.value || '0.00');
    }
    calcBal();
  };

  const drawGrid = () => {
    const cats = ['All', ...new Set([...categoriesList.map(c => c.Name), ...items.map(i => i.Category)].filter(Boolean))];
    $('#cats').innerHTML = cats.map(c => `
      <button class="cat-chip ${c === cat ? 'on' : ''}" data-c="${esc(c)}">
        <span>${c === 'All' ? '🌟' : catIcon(c)}</span> ${c === 'All' ? t('all') : esc(c)}
      </button>
    `).join('');

    const visible = getVisibleItems();
    if (selectedTileIndex >= visible.length) selectedTileIndex = Math.max(0, visible.length - 1);

    $('#grid').innerHTML = visible.map((i, idx) => {
      const isServ = !!(i.IsService || i.ItemType === 'Service');
      const batches = Array.isArray(i.batches) ? i.batches : [];
      const distinctPrices = Array.from(new Set(batches.map(b => +b.SellingPrice))).sort((a, b) => a - b);
      const hasMultiPrices = distinctPrices.length > 1;
      const basePrice = batches.length === 1 ? +batches[0].SellingPrice : +i.Price;
      const promo = getItemActiveDiscount(i, activeDiscounts);
      const promoPrice = promo ? Math.round(basePrice * (1 - promo.pct / 100) * 100) / 100 : basePrice;
      return `
      <div class="item-tile ${!isServ && i.Stock <= 0 ? 'out-of-stock' : ''} ${isNavigatingGrid && idx === selectedTileIndex ? 'active-keyboard-tile' : ''} ${promo ? 'has-promo' : ''}" 
           style="--cat-hue:${hue(i.Category)}" 
           data-id="${i.Id}" 
           data-idx="${idx}">
        ${promo ? `<span class="tile-promo-badge" title="${esc(promo.name)}">${esc(promo.icon)} -${promo.pct}%</span>` : ''}
        ${hasMultiPrices ? `<span class="tile-multi-batch-badge" title="Multiple stock prices available">📦 ${distinctPrices.length} Prices</span>` : ''}
        <span class="tile-enter-badge">↵ Add</span>

        <div class="tile-img-box">
          ${i.ImageUrl ? `
            <img src="${esc(i.ImageUrl)}" class="tile-food-img" alt="${esc(i.Name)}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="tile-img-fallback hide" style="background:hsl(${hue(i.Category)}, 70%, 93%); color:hsl(${hue(i.Category)}, 80%, 40%);">
              <span style="font-size:26px;">${catIcon(i.Category)}</span>
            </div>
          ` : `
            <div class="tile-img-fallback" style="background:hsl(${hue(i.Category)}, 70%, 93%); color:hsl(${hue(i.Category)}, 80%, 40%);">
              <span style="font-size:26px;">${catIcon(i.Category)}</span>
            </div>
          `}
        </div>

        <div>
          <div class="tile-name">${esc(i.Name)}</div>
          <div class="tile-cat-badge">${catIcon(i.Category)} ${esc(i.Category || 'General')}</div>
        </div>
        <div class="tile-bottom">
          ${hasMultiPrices ? `
            <span class="tile-price" style="font-size:12px;">LKR ${distinctPrices[0].toFixed(0)}–${distinctPrices[distinctPrices.length - 1].toFixed(0)}</span>
          ` : (promo ? `
            <div class="tile-price-promo-wrap">
              <span class="tile-price promo">${fmt(promoPrice)}</span>
              <span class="tile-price-old">${fmt(basePrice)}</span>
            </div>
          ` : `<span class="tile-price">${fmt(basePrice)}</span>`)}
          ${isServ 
            ? `<span class="tile-stock" style="background:rgba(99,102,241,0.12); color:#4f46e5; font-weight:800; border:1px solid rgba(99,102,241,0.25);">⚙️ Service</span>`
            : `<span class="tile-stock ${i.Stock <= 5 ? 'low' : ''}">${t('stock')}: ${i.Stock}</span>`
          }
        </div>
      </div>
    `;
    }).join('') || `
      <div class="muted" style="grid-column:1/-1; text-align:center; padding:40px;">
        No products or services found matching your search.
      </div>
    `;
  };

  const calcBal = () => {
    const tot = getTotal();
    const paidInput = $('#paid');
    const badge = $('#balanceBadge');
    if (!paidInput || !badge) return;

    if (posPaymentMethod === 'Card') {
      paidInput.value = tot.toFixed(2);
      $('#bal').textContent = 'LKR 0.00';
      badge.className = 'balance-status-badge exact-or-change';
      return;
    }

    if (posPaymentMethod === 'Split') {
      const splitCashInp = $('#splitCash');
      const splitCardDisp = $('#splitCard');
      let cPort = parseFloat(splitCashInp?.value) || 0;
      cPort = Math.min(tot, Math.max(0, cPort));
      const cardPort = Math.max(0, tot - cPort);
      if (splitCardDisp) splitCardDisp.value = cardPort.toFixed(2);

      const p = parseFloat(paidInput.value);
      if (isNaN(p) || !paidInput.value.trim()) {
        $('#bal').textContent = '—';
        badge.className = 'balance-status-badge exact-or-change';
        return;
      }
      const bal = p - cPort;
      if (bal < 0) {
        $('#bal').textContent = t('shortBy') + ' LKR ' + Math.abs(bal).toFixed(2);
        badge.className = 'balance-status-badge short';
      } else {
        $('#bal').textContent = fmt(bal);
        badge.className = 'balance-status-badge exact-or-change';
      }
      return;
    }

    // Cash mode
    const p = parseFloat(paidInput.value);
    if (isNaN(p) || !paidInput.value.trim()) {
      $('#bal').textContent = '—';
      badge.className = 'balance-status-badge exact-or-change';
    } else if (p >= tot) {
      $('#bal').textContent = fmt(p - tot);
      badge.className = 'balance-status-badge exact-or-change';
    } else {
      $('#bal').textContent = t('shortBy') + ' ' + fmt(tot - p);
      badge.className = 'balance-status-badge short';
    }
  };

  const drawCart = (lastAddedId = null) => {
    const sub = getSubtotal();
    const tot = getTotal();

    $('#cartCountPill').textContent = `${cart.length} items (${cart.reduce((s, l) => s + l.qty, 0)} pcs)`;

    $('#lines').innerHTML = cart.map((l, i) => `
      <div class="cart-line-card ${l.id === lastAddedId ? 'newly-added' : ''}" data-idx="${i}">
        <div class="cart-line-top">
          <div>
            <div class="cart-line-name">${esc(l.name)}</div>
            <div class="cart-line-meta">@ LKR ${l.price.toFixed(2)} ${l.batchNo ? `· <span style="color:var(--brand); font-weight:700;">📦 ${esc(l.batchNo)}</span>` : ''} ${l.isService ? '· <span style="color:#6366f1; font-weight:700;">⚙️ Service</span>' : `· In Stock: ${l.stock}`}</div>
            ${l.promoName && l.disc > 0 ? `<div class="cart-promo-tag">${esc(l.promoName)} · ${l.disc}% OFF</div>` : ''}
          </div>
          <button type="button" class="cart-line-del" data-rm="${i}" title="Remove item">✕</button>
        </div>

        <div class="cart-line-controls">
          <div class="qty-stepper">
            <button type="button" class="qty-step-btn" data-step="-1" data-i="${i}">−</button>
            <input type="number" min="1" max="${l.isService ? 99999 : l.stock}" value="${l.qty}" class="qty-input-box" data-i="${i}" data-f="qty">
            <button type="button" class="qty-step-btn" data-step="1" data-i="${i}">+</button>
          </div>

          <div class="cart-line-disc-wrap">
            <span>Disc %:</span>
            <input type="number" min="0" max="100" value="${l.disc || 0}" class="cart-line-disc-input" data-i="${i}" data-f="disc">
          </div>

          <div class="cart-line-total">LKR ${(l.price * l.qty * (1 - (l.disc || 0) / 100)).toFixed(2)}</div>
        </div>
      </div>
    `).join('') || `
      <div class="cart-empty-state">
        <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" fill="none"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
        <span style="font-size:14px; font-weight:800;">Bill is currently empty</span>
        <small style="color:var(--text-muted);">Type any letter to search · Use Arrow Keys & Enter to add items</small>
      </div>
    `;

    $('#posSubtot').textContent = fmt(sub);
    $('#tot').textContent = fmt(tot);
    calcBal();

    if (lastAddedId) {
      const addedEl = $('#lines .cart-line-card.newly-added');
      if (addedEl) addedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  };

  const add = (id, customLine = null) => {
    if (customLine) {
      const servItem = items.find(i => i.IsService || i.ItemType === 'Service') || items[0] || { Id: 1 };
      cart.push({
        id: servItem.Id,
        name: customLine.name,
        price: +customLine.price,
        qty: customLine.qty || 1,
        disc: 0,
        stock: 99999,
        isService: true,
        customPrice: +customLine.price,
        customName: customLine.name
      });
      drawCart(servItem.Id);
      return;
    }

    const it = items.find(i => i.Id === id);
    if (!it) return;
    const isService = !!(it.IsService || it.ItemType === 'Service');

    const pushBatchToCart = (chosenBatch, addQty = 1) => {
      const batchId = chosenBatch ? chosenBatch.Id : null;
      const batchNo = chosenBatch ? chosenBatch.BatchNo : null;
      const unitPrice = chosenBatch ? +chosenBatch.SellingPrice : +it.Price;
      const availStock = chosenBatch ? chosenBatch.RemainingQty : it.Stock;
      const qAdd = Math.max(1, parseInt(addQty, 10) || 1);

      const l = cart.find(c => c.id === id && (c.batchId || null) === batchId);
      if (!isService && (l ? l.qty : 0) + qAdd > availStock) return toast(t('notEnough'), 1);

      if (l) {
        l.qty += qAdd;
      } else {
        const promo = getItemActiveDiscount(it, activeDiscounts);
        cart.push({
          id,
          batchId,
          batchNo,
          name: it.Name,
          price: unitPrice,
          qty: qAdd,
          disc: promo ? promo.pct : 0,
          promoName: promo ? `${promo.icon} ${promo.name}` : null,
          stock: availStock,
          isService: isService
        });
      }
      drawCart(id);
    };

    const batches = (!isService && Array.isArray(it.batches)) ? it.batches : [];
    const distinctPrices = new Set(batches.map(b => +b.SellingPrice));
    if (batches.length > 1 && distinctPrices.size > 1) {
      showBatchPickerModal(it, batches, pushBatchToCart, cart);
      return;
    }
    pushBatchToCart(batches.length >= 1 ? batches[0] : null);
  };

  const togglePrint = () => {
    posAutoPrint = !posAutoPrint;
    localStorage.setItem('kade_pos_autoprint', posAutoPrint ? '1' : '0');
    const btn = $('#posPrintToggle');
    const txt = $('#posPrintToggleText');
    if (btn && txt) {
      btn.className = `print-toggle-btn ${posAutoPrint ? 'active' : ''}`;
      txt.textContent = posAutoPrint ? t('printOn') : t('printOff');
    }
    toast(posAutoPrint ? 'Receipt Auto-Print Enabled' : 'Receipt Auto-Print Disabled');
  };

  $('#posPrintToggle').onclick = togglePrint;

  // Payment Method Switcher (Cash vs Card vs Split)
  document.querySelectorAll('.pay-method-btn').forEach(btn => {
    btn.onclick = () => {
      setPaymentMethod(btn.dataset.meth);
      isNavigatingPayMethod = false;
      updatePayMethodVisual();
    };
  });

  // Filter numeric cash input
  $('#paid').oninput = e => {
    e.target.value = e.target.value.replace(/[^0-9.]/g, '');
    const parts = e.target.value.split('.');
    if (parts.length > 2) e.target.value = parts[0] + '.' + parts.slice(1).join('');
    calcBal();
  };

  if ($('#splitCash')) {
    $('#splitCash').oninput = () => {
      const tot = getTotal();
      let cPort = parseFloat($('#splitCash').value) || 0;
      cPort = Math.min(tot, Math.max(0, cPort));
      $('#splitCard').value = Math.max(0, tot - cPort).toFixed(2);
      calcBal();
    };
  }

  $('#posDiscount').oninput = () => {
    $('#tot').textContent = fmt(getTotal());
    calcBal();
  };

  const checkout = async () => {
    if (!cart.length) return toast(t('cartEmpty'), 1);
    const tot = getTotal();
    const paidInput = $('#paid');
    const rawPaid = paidInput.value.trim();

    let paid = tot;
    let splitCashVal = 0;
    let splitCardVal = 0;

    if (posPaymentMethod === 'Cash') {
      const p = parseFloat(rawPaid);
      if (!rawPaid || isNaN(p) || p < tot) {
        paidInput.classList.remove('input-shake-error');
        void paidInput.offsetWidth;
        paidInput.classList.add('input-shake-error');
        paidInput.focus();
        paidInput.select();
        toast(t('cashRequiredAlert') + ` (LKR ${tot.toFixed(2)})`, 1);
        return;
      }
      paid = p;
    } else if (posPaymentMethod === 'Split') {
      splitCashVal = Math.max(0, parseFloat($('#splitCash')?.value) || 0);
      splitCardVal = Math.max(0, tot - splitCashVal);
      const p = parseFloat(rawPaid);
      if (!rawPaid || isNaN(p) || p < splitCashVal) {
        paidInput.classList.remove('input-shake-error');
        void paidInput.offsetWidth;
        paidInput.classList.add('input-shake-error');
        paidInput.focus();
        paidInput.select();
        toast(`Cash received must be at least the cash portion (LKR ${splitCashVal.toFixed(2)})`, 1);
        return;
      }
      paid = p;
    } else {
      paid = tot;
    }

    const disc = getDiscount();
    const customerPhone = ($('#posCustomerPhone')?.value || '').trim();

    try {
      const r = await call('sales:checkout', {
        lines: cart.map(l => ({
          id: l.id,
          batchId: l.batchId || null,
          qty: l.qty,
          disc: l.disc,
          customPrice: l.customPrice,
          customName: l.customName
        })),
        paid,
        paymentMethod: posPaymentMethod,
        billDiscount: disc,
        splitCash: splitCashVal,
        splitCard: splitCardVal,
        customerPhone
      });
      if (r.smsStatus?.sent) {
        toast(`📩 SMS receipt sent to ${customerPhone}!`);
      } else if (r.smsStatus && r.smsStatus.error) {
        toast(`Sale saved, but SMS failed: ${r.smsStatus.error}`, 1);
      }
      cart = [];
      receipt(r);
      vPos();
    } catch (e) {
      toast(e.message, 1);
    }
  };

  $('#q').oninput = () => {
    selectedTileIndex = 0;
    drawGrid();
  };

  $('#btnPosReload').onclick = () => showReloadModal(customLine => add(null, customLine));
  $('#btnPosCalc').onclick = () => showPrintServiceCalculator(customLine => add(null, customLine));
  $('#btnPosCustom').onclick = () => showQuickCustomItemModal(customLine => add(null, customLine));
  $('#btnPosReturn').onclick = () => openReturnRefundModal();

  $('#cats').onclick = e => {
    const b = e.target.closest('button');
    if (b) {
      cat = b.dataset.c;
      selectedTileIndex = 0;
      drawGrid();
    }
  };

  $('#grid').onclick = e => {
    const b = e.target.closest('.item-tile');
    if (b) add(+b.dataset.id);
  };

  // Cart event delegation (Steppers, quantity input, discount, deletion)
  $('#lines').onclick = e => {
    const stepBtn = e.target.closest('[data-step]');
    if (stepBtn) {
      const idx = +stepBtn.dataset.i;
      const step = +stepBtn.dataset.step;
      const l = cart[idx];
      if (l) {
        const nextQty = l.qty + step;
        if (nextQty <= 0) {
          cart.splice(idx, 1);
        } else if (l.isService || nextQty <= l.stock) {
          l.qty = nextQty;
        } else {
          toast(t('notEnough'), 1);
        }
        drawCart();
      }
      return;
    }

    const delBtn = e.target.closest('[data-rm]');
    if (delBtn) {
      cart.splice(+delBtn.dataset.rm, 1);
      drawCart();
    }
  };

  $('#lines').oninput = e => {
    const { i, f } = e.target.dataset;
    if (i == null) return;
    const l = cart[i];
    if (!l) return;
    if (f === 'qty') {
      const raw = parseInt(e.target.value, 10);
      if (!isNaN(raw)) {
        if (!l.isService && raw > l.stock) {
          e.target.value = l.stock;
          l.qty = l.stock;
          toast(t('notEnough') + ` (Max: ${l.stock})`, 1);
        } else {
          l.qty = Math.max(1, raw);
        }
        const card = e.target.closest('.cart-line-card');
        const totEl = card?.querySelector('.cart-line-total');
        if (totEl) totEl.textContent = `LKR ${(l.price * l.qty * (1 - (l.disc || 0) / 100)).toFixed(2)}`;
        $('#posSubtot').textContent = fmt(getSubtotal());
        $('#tot').textContent = fmt(getTotal());
        calcBal();
      }
    }
  };

  $('#lines').onchange = e => {
    const { i, f } = e.target.dataset;
    if (i == null) return;
    const l = cart[i];
    if (!l) return;
    const v = Math.max(f === 'qty' ? 1 : 0, parseFloat(e.target.value) || 0);
    if (f === 'qty') {
      if (!l.isService && Math.floor(v) > l.stock) toast(t('notEnough') + ` (Max: ${l.stock})`, 1);
      l.qty = l.isService ? Math.floor(v) : Math.min(Math.floor(v), l.stock);
    } else l.disc = Math.min(v, 100);
    drawCart();
  };

  $('#pay').onclick = checkout;
  $('#clr').onclick = () => { cart = []; drawCart(); };

  document.querySelectorAll('.quick-cash-btn[data-add]').forEach(btn => {
    btn.onclick = () => {
      const addVal = +btn.dataset.add;
      const curr = parseFloat($('#paid').value) || 0;
      $('#paid').value = (curr + addVal).toFixed(2);
      calcBal();
    };
  });

  $('#qcExact').onclick = () => {
    if (posPaymentMethod === 'Split') {
      $('#paid').value = ($('#splitCash')?.value || '0.00');
    } else {
      $('#paid').value = getTotal().toFixed(2);
    }
    calcBal();
  };

  // Rapid Keyboard Navigation Workflow (Zero F-Keys Required)
  window.onkeydown = e => {
    // Guard: Only run POS keyboard logic when on POS tab and NO modal is open.
    // Also guard against any focused input/textarea inside a modal backdrop.
    const activeEl = document.activeElement;
    const hasModalOpen = !!$('.modal-backdrop');
    const activeInModal = activeEl && activeEl.closest('.modal-backdrop');

    if (tab !== 'pos' || hasModalOpen || activeInModal) return;

    const isOtherInput = activeEl && ['INPUT', 'TEXTAREA'].includes(activeEl.tagName) && activeEl.id !== 'q';

    // 1. NON-F SHORTCUTS (Alt Key Combos for tools)
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
      const k = e.key.toLowerCase();
      if (k === 'l' || k === 'm') {
        e.preventDefault();
        showReloadModal(customLine => add(null, customLine));
        return;
      }
      if (k === 'c') {
        e.preventDefault();
        showPrintServiceCalculator(customLine => add(null, customLine));
        return;
      }
      if (k === 'i' || k === 'k') {
        e.preventDefault();
        showQuickCustomItemModal(customLine => add(null, customLine));
        return;
      }
      if (k === 'r') {
        e.preventDefault();
        openReturnRefundModal();
        return;
      }
      if (k === 'p') {
        e.preventDefault();
        togglePrint();
        return;
      }
    }

    // Fallback F-keys for users whose hardware supports them
    if (e.key === 'F1') {
      e.preventDefault();
      $('#q')?.focus();
      $('#q')?.select();
      isNavigatingGrid = false;
      isNavigatingPayMethod = false;
      updateTileFocus();
      updatePayMethodVisual();
      return;
    }
    if (e.key === 'F2') {
      e.preventDefault();
      showPrintServiceCalculator(customLine => add(null, customLine));
      return;
    }
    if (e.key === 'F3') {
      e.preventDefault();
      showQuickCustomItemModal(customLine => add(null, customLine));
      return;
    }
    if (e.key === 'F4') {
      e.preventDefault();
      openReturnRefundModal();
      return;
    }
    if (e.key === 'F6') {
      e.preventDefault();
      showReloadModal(customLine => add(null, customLine));
      return;
    }
    if (e.key === 'F8') {
      e.preventDefault();
      togglePrint();
      return;
    }

    // 2. TAB KEY: Advance from search/grid to Bill Discount
    if (e.key === 'Tab' && !e.shiftKey) {
      if (!isOtherInput) {
        if (cart.length > 0) {
          e.preventDefault();
          isNavigatingGrid = false;
          isNavigatingPayMethod = false;
          updateTileFocus();
          updatePayMethodVisual();
          const discEl = $('#posDiscount');
          if (discEl) {
            discEl.focus();
            discEl.select();
          }
          return;
        }
      }
    }

    // 3. IF FOCUS IS IN CASH RECEIVED (#paid):
    if (activeEl === $('#paid')) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!$('#paid').value.trim()) {
          if (posPaymentMethod === 'Split') {
            $('#paid').value = ($('#splitCash')?.value || getTotal().toFixed(2));
          } else {
            $('#paid').value = getTotal().toFixed(2);
          }
          calcBal();
        }
        checkout();
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (posPaymentMethod === 'Split') {
          $('#splitCash')?.focus();
          $('#splitCash')?.select();
        } else {
          isNavigatingPayMethod = true;
          $('#payMethodToggle')?.focus();
          updatePayMethodVisual();
        }
        return;
      }
      return; // allow numeric typing in #paid
    }

    // 4. IF FOCUS IS IN SPLIT CASH PORTION (#splitCash):
    if (activeEl === $('#splitCash')) {
      if (e.key === 'Enter') {
        e.preventDefault();
        const paidEl = $('#paid');
        if (paidEl) {
          if (!paidEl.value.trim()) {
            paidEl.value = $('#splitCash').value || '0.00';
          }
          paidEl.focus();
          paidEl.select();
        }
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        isNavigatingPayMethod = true;
        $('#payMethodToggle')?.focus();
        updatePayMethodVisual();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        $('#paid')?.focus();
        $('#paid')?.select();
        return;
      }
      return; // allow numeric typing in #splitCash
    }

    // 5. IF FOCUS IS IN BILL DISCOUNT (#posDiscount):
    if (activeEl === $('#posDiscount')) {
      if (e.key === 'Enter' || e.key === 'ArrowDown') {
        e.preventDefault();
        isNavigatingPayMethod = true;
        isNavigatingGrid = false;
        $('#payMethodToggle')?.focus();
        updatePayMethodVisual();
        return;
      }
      return; // allow numeric typing in #posDiscount
    }

    // 6. IF IN PAYMENT METHOD SELECTION (isNavigatingPayMethod or activeEl is payment button/toggle):
    if (isNavigatingPayMethod || activeEl === $('#payMethodToggle') || activeEl?.classList.contains('pay-method-btn')) {
      const payMethods = ['Cash', 'Card', 'Split'];

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        let idx = payMethods.indexOf(posPaymentMethod);
        idx = (idx - 1 + payMethods.length) % payMethods.length;
        setPaymentMethod(payMethods[idx]);
        isNavigatingPayMethod = true;
        updatePayMethodVisual();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        let idx = payMethods.indexOf(posPaymentMethod);
        idx = (idx + 1) % payMethods.length;
        setPaymentMethod(payMethods[idx]);
        isNavigatingPayMethod = true;
        updatePayMethodVisual();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        isNavigatingPayMethod = false;
        updatePayMethodVisual();

        if (posPaymentMethod === 'Cash') {
          const paidEl = $('#paid');
          if (paidEl) {
            paidEl.focus();
            paidEl.select();
          }
        } else if (posPaymentMethod === 'Card') {
          checkout();
        } else if (posPaymentMethod === 'Split') {
          const spCashEl = $('#splitCash');
          if (spCashEl) {
            spCashEl.focus();
            spCashEl.select();
          }
        }
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        isNavigatingPayMethod = false;
        updatePayMethodVisual();
        const discEl = $('#posDiscount');
        if (discEl) {
          discEl.focus();
          discEl.select();
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        isNavigatingPayMethod = false;
        updatePayMethodVisual();
        if (posPaymentMethod === 'Cash') {
          $('#paid')?.focus();
          $('#paid')?.select();
        } else if (posPaymentMethod === 'Split') {
          $('#splitCash')?.focus();
          $('#splitCash')?.select();
        } else {
          checkout();
        }
        return;
      }
    }

    // 7. IF FOCUS IS IN SEARCH BOX (#q):
    if (activeEl === $('#q')) {
      const qVal = $('#q').value.trim();

      if (e.key === 'Enter') {
        e.preventDefault();
        // Exact barcode match
        const exactBarcode = items.find(it => it.Barcode && it.Barcode === qVal);
        if (exactBarcode) {
          add(exactBarcode.Id);
          $('#q').value = '';
          drawGrid();
          return;
        }

        // First matching item
        const visible = getVisibleItems();
        if (qVal && visible.length) {
          add(visible[0].Id);
          $('#q').value = '';
          drawGrid();
          return;
        }

        // Empty search -> Advance directly to Bill Discount
        if (!qVal) {
          if (cart.length > 0) {
            isNavigatingGrid = false;
            isNavigatingPayMethod = false;
            updateTileFocus();
            updatePayMethodVisual();
            const discEl = $('#posDiscount');
            if (discEl) {
              discEl.focus();
              discEl.select();
            }
          } else {
            toast(t('cartEmpty'), 1);
          }
          return;
        }
      }

      // Arrow Down/Right moves focus into products grid
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        const visible = getVisibleItems();
        if (visible.length) {
          e.preventDefault();
          $('#q').blur();
          isNavigatingGrid = true;
          isNavigatingPayMethod = false;
          selectedTileIndex = 0;
          updateTileFocus();
          updatePayMethodVisual();
        }
        return;
      }
    }

    // 8. IF NAVIGATING PRODUCTS GRID WITH ARROW KEYS:
    if (isNavigatingGrid && !isOtherInput) {
      const visible = getVisibleItems();
      if (!visible.length) return;

      const gridEl = $('#grid');
      const cols = (window.innerWidth <= 960 ? 3 : 4);

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectedTileIndex = Math.min(selectedTileIndex + 1, visible.length - 1);
        updateTileFocus();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectedTileIndex = Math.max(selectedTileIndex - 1, 0);
        updateTileFocus();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedTileIndex = Math.min(selectedTileIndex + cols, visible.length - 1);
        updateTileFocus();
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (selectedTileIndex < cols) {
          isNavigatingGrid = false;
          const qEl = $('#q');
          if (qEl) { qEl.focus(); qEl.select(); }
          updateTileFocus();
        } else {
          selectedTileIndex = Math.max(selectedTileIndex - cols, 0);
          updateTileFocus();
        }
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        const it = visible[selectedTileIndex];
        if (it) {
          add(it.Id);
        }
        return;
      }

      if (e.key === 'Escape') {
        isNavigatingGrid = false;
        const qEl = $('#q');
        if (qEl) qEl.focus();
        updateTileFocus();
        return;
      }
    }

    // 9. GLOBAL AUTO-TYPE TO SEARCH:
    // Any letter/number key typed outside other inputs instantly focuses #q and searches!
    if (!isOtherInput && !e.ctrlKey && !e.altKey && !e.metaKey) {
      if (e.key.length === 1) { // Single printable character
        const qEl = $('#q');
        if (qEl && activeEl !== qEl) {
          e.preventDefault();
          isNavigatingGrid = false;
          isNavigatingPayMethod = false;
          updateTileFocus();
          updatePayMethodVisual();
          qEl.focus();
          qEl.value = qEl.value + e.key;
          qEl.dispatchEvent(new Event('input'));
        }
      } else if (e.key === 'Backspace') {
        const qEl = $('#q');
        if (qEl && activeEl !== qEl) {
          e.preventDefault();
          isNavigatingGrid = false;
          isNavigatingPayMethod = false;
          updateTileFocus();
          updatePayMethodVisual();
          qEl.focus();
          qEl.value = qEl.value.slice(0, -1);
          qEl.dispatchEvent(new Event('input'));
        }
      }
    }
  };

  drawGrid();
  drawCart();

  // ── Resizable Current Bill Splitter (Mouse + Touch, Saved) ───────────────
  const resizerEl = $('#posCartResizer');
  const layoutRoot = $('#posLayoutRoot');
  if (resizerEl && layoutRoot) {
    let dragging = false;
    const setCartWidth = (w) => {
      const maxW = Math.min(760, Math.floor(layoutRoot.clientWidth * 0.62));
      const clamped = Math.max(380, Math.min(maxW, Math.round(w)));
      layoutRoot.style.setProperty('--pos-cart-width', clamped + 'px');
      return clamped;
    };

    resizerEl.addEventListener('pointerdown', (e) => {
      dragging = true;
      resizerEl.classList.add('dragging');
      resizerEl.setPointerCapture(e.pointerId);
      document.body.style.userSelect = 'none';
    });

    resizerEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = layoutRoot.getBoundingClientRect();
      const newW = rect.right - e.clientX;
      setCartWidth(newW);
    });

    const stopDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      resizerEl.classList.remove('dragging');
      document.body.style.userSelect = '';
      const rect = layoutRoot.getBoundingClientRect();
      const finalW = setCartWidth(rect.right - e.clientX);
      localStorage.setItem('kade_pos_cart_width', String(finalW));
    };

    resizerEl.addEventListener('pointerup', stopDrag);
    resizerEl.addEventListener('pointercancel', stopDrag);
    resizerEl.addEventListener('dblclick', () => {
      const defW = setCartWidth(490);
      localStorage.setItem('kade_pos_cart_width', String(defW));
      toast('Current Bill width reset to default');
    });
  }

  // ── Touch POS Mode, Numpad & On-Screen Search Keyboard ───────────────────
  let activeNumericInput = $('#paid');
  const trackNumericFocus = (e) => {
    const el = e.target;
    if (el && (el.id === 'paid' || el.id === 'posDiscount' || el.id === 'splitCash' || el.classList.contains('qty-input-box') || el.classList.contains('cart-line-disc-input'))) {
      activeNumericInput = el;
    }
  };
  $('#view').addEventListener('focusin', trackNumericFocus);

  const touchToggleBtn = $('#posTouchToggle');
  if (touchToggleBtn) {
    touchToggleBtn.onclick = () => {
      posTouchMode = !posTouchMode;
      localStorage.setItem('kade_pos_touchmode', posTouchMode ? '1' : '0');
      $('#posLayoutRoot')?.classList.toggle('touch-pos-mode', posTouchMode);
      $('#touchNumpad')?.classList.toggle('hide', !posTouchMode);
      touchToggleBtn.classList.toggle('active', posTouchMode);
      const txt = $('#posTouchToggleText');
      if (txt) txt.textContent = posTouchMode ? 'Touch: ON' : 'Touch';
      toast(posTouchMode ? '🖐️ Touch POS Mode Enabled' : '⌨️ Standard Compact Mode');
    };
  }

  // Numpad button presses
  const numpadEl = $('#touchNumpad');
  if (numpadEl) {
    numpadEl.onclick = (e) => {
      const btn = e.target.closest('.tpad-btn');
      if (!btn) return;
      const key = btn.dataset.key;
      if (key === 'PAY') { $('#pay')?.click(); return; }
      if (key === 'EXACT') { $('#qcExact')?.click(); return; }

      const target = (activeNumericInput && document.body.contains(activeNumericInput)) ? activeNumericInput : $('#paid');
      if (!target) return;

      let cur = String(target.value || '');
      if (key === 'CLR') {
        target.value = '';
      } else if (key === 'BACK') {
        target.value = cur.slice(0, -1);
      } else if (key === '.') {
        if (!cur.includes('.')) target.value = (cur || '0') + '.';
      } else {
        target.value = (cur === '0' && key !== '.') ? key : cur + key;
      }
      target.dispatchEvent(new Event('input', { bubbles: true }));
    };
  }

  // Search clear button visibility
  const qInput = $('#q');
  const btnClearSearch = $('#btnClearSearch');
  if (qInput && btnClearSearch) {
    const syncClearBtn = () => btnClearSearch.classList.toggle('hide', !qInput.value);
    qInput.addEventListener('input', syncClearBtn);
    btnClearSearch.onclick = () => {
      qInput.value = '';
      qInput.dispatchEvent(new Event('input'));
      syncClearBtn();
      qInput.focus();
    };
  }

  // On-screen QWERTY Touch Keyboard for Search
  const qwertyBar = $('#touchQwertyBar');
  const qwertyRowsEl = $('#touchQwertyRows');
  const btnTouchQwerty = $('#btnTouchQwerty');
  if (qwertyBar && qwertyRowsEl && btnTouchQwerty) {
    const QWERTY_ROWS = [
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'],
      ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
      ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
      ['Z', 'X', 'C', 'V', 'B', 'N', 'M', '-', 'SPACE']
    ];
    qwertyRowsEl.innerHTML = QWERTY_ROWS.map(row => `
      <div class="tqw-row">
        ${row.map(k => `<button type="button" class="tqw-key ${k === 'SPACE' ? 'tqw-space' : ''} ${k === '⌫' ? 'tqw-back' : ''}" data-qk="${k}">${k === 'SPACE' ? 'Space' : k}</button>`).join('')}
      </div>
    `).join('');

    btnTouchQwerty.onclick = () => {
      qwertyBar.classList.toggle('hide');
      if (!qwertyBar.classList.contains('hide')) qInput?.focus();
    };
    $('#tqwClose').onclick = () => qwertyBar.classList.add('hide');
    $('#tqwClear').onclick = () => {
      if (!qInput) return;
      qInput.value = '';
      qInput.dispatchEvent(new Event('input'));
    };
    qwertyRowsEl.onclick = (e) => {
      const btn = e.target.closest('.tqw-key');
      if (!btn || !qInput) return;
      const k = btn.dataset.qk;
      if (k === '⌫') qInput.value = qInput.value.slice(0, -1);
      else if (k === 'SPACE') qInput.value += ' ';
      else qInput.value += k.toLowerCase();
      qInput.dispatchEvent(new Event('input'));
    };
  }
}

