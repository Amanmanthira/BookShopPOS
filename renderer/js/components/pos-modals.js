/* ==========================================================================
   STANDARD THERMAL RECEIPT GENERATOR & LIVE PREVIEW SYSTEM
   ========================================================================== */
function renderStandardReceiptHtml(r, cfg = {}) {
  const shopName = cfg.shopName || 'KADE POS SUPERMARKET & CAFE';
  const shopTagline = cfg.shopTagline || 'Quality Groceries & Dining';
  const shopAddress = cfg.shopAddress || 'No 124, High Level Road, Colombo 03';
  const shopPhone = cfg.shopPhone || 'Tel: 071 234 5678 / 011 234 5678';
  const shopTaxNo = cfg.shopTaxNo ? `BR/VAT: ${cfg.shopTaxNo}` : '';
  const headerNote = cfg.receiptHeader || 'TAX INVOICE / OFFICIAL RECEIPT';
  const footerNote = cfg.receiptFooter || 'Thank you for shopping with us! Please come again.';
  const paperWidth = cfg.receiptPaperWidth === '58mm' ? '280px' : '320px';

  const sub = +(r.subtotal || r.total || 0);
  const disc = +(r.discount || 0);
  const tot = +(r.total || 0);
  const paid = +(r.paid || 0);
  const bal = +(r.balance || 0);
  const lines = Array.isArray(r.lines) ? r.lines : [];

  return `
    <div class="thermal-receipt-paper" style="width:${paperWidth};">
      <div class="tr-header">
        <h2 class="tr-shop-name">${esc(shopName)}</h2>
        ${shopTagline ? `<div class="tr-tagline">${esc(shopTagline)}</div>` : ''}
        ${shopAddress ? `<div class="tr-contact">${esc(shopAddress)}</div>` : ''}
        ${shopPhone ? `<div class="tr-contact">${esc(shopPhone)}</div>` : ''}
        ${shopTaxNo ? `<div class="tr-tax">${esc(shopTaxNo)}</div>` : ''}
        <div style="font-weight:800; font-size:11px; margin-top:5px; letter-spacing:0.8px;">${esc(headerNote)}</div>
      </div>

      <hr class="tr-divider-double">

      <div class="tr-meta-row">
        <span><b>INV:</b> ${esc(r.invoiceNo || 'INV-000000')}</span>
        <span><b>METH:</b> ${esc(r.paymentMethod || 'Cash').toUpperCase()}</span>
      </div>
      <div class="tr-meta-row">
        <span><b>DATE:</b> ${new Date(r.createdAt || Date.now()).toLocaleDateString()}</span>
        <span><b>TIME:</b> ${new Date(r.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div class="tr-meta-row">
        <span><b>CASHIER:</b> ${esc(r.cashier || me?.fullName || 'Cashier')}</span>
      </div>

      <hr class="tr-divider-dashed">

      <table class="tr-table">
        <thead>
          <tr>
            <th style="width:48%;">ITEM</th>
            <th style="text-align:center; width:14%;">QTY</th>
            <th style="text-align:right; width:18%;">PRICE</th>
            <th style="text-align:right; width:20%;">TOTAL</th>
          </tr>
        </thead>
        <tbody>
          ${lines.map(l => `
            <tr>
              <td>
                <b>${esc(l.name)}</b>
                ${l.disc ? `<br><small style="color:#000000;">Disc -${l.disc}%</small>` : ''}
              </td>
              <td style="text-align:center;">${l.qty}</td>
              <td style="text-align:right;">${(+l.price).toFixed(2)}</td>
              <td style="text-align:right;"><b>${(+l.total).toFixed(2)}</b></td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <hr class="tr-divider-dashed">

      <div class="tr-sum-row">
        <span>SUBTOTAL:</span>
        <b>LKR ${sub.toFixed(2)}</b>
      </div>
      ${disc > 0 ? `
        <div class="tr-sum-row" style="color:#000000;">
          <span>BILL DISCOUNT:</span>
          <b>- LKR ${disc.toFixed(2)}</b>
        </div>
      ` : ''}

      <div class="tr-sum-row tr-total-row">
        <span>NET TOTAL PAYABLE:</span>
        <span>LKR ${tot.toFixed(2)}</span>
      </div>

      ${r.paymentMethod === 'Split' ? `
        <div class="tr-sum-row" style="font-size:11px;">
          <span>• CASH PORTION:</span>
          <b>LKR ${Number(r.splitCash || 0).toFixed(2)}</b>
        </div>
        <div class="tr-sum-row" style="font-size:11px;">
          <span>• CARD PORTION:</span>
          <b>LKR ${Number(r.splitCard || 0).toFixed(2)}</b>
        </div>
        <div class="tr-sum-row">
          <span>CASH TENDERED:</span>
          <b>LKR ${paid.toFixed(2)}</b>
        </div>
        <div class="tr-sum-row">
          <span>CHANGE / BALANCE:</span>
          <b>LKR ${bal.toFixed(2)}</b>
        </div>
      ` : `
        <div class="tr-sum-row">
          <span>PAYMENT (${esc(r.paymentMethod || 'Cash').toUpperCase()}):</span>
          <b>LKR ${paid.toFixed(2)}</b>
        </div>
        <div class="tr-sum-row">
          <span>CHANGE / BALANCE:</span>
          <b>LKR ${bal.toFixed(2)}</b>
        </div>
      `}

      <hr class="tr-divider-dashed">

      <div class="tr-meta-row" style="justify-content:center; gap:16px; font-weight:700;">
        <span>ITEMS: ${lines.length}</span>
        <span>TOTAL QTY: ${lines.reduce((s, l) => s + (+l.qty || 0), 0)}</span>
      </div>

      <div class="tr-footer">
        <p style="margin:6px 0 3px;">${esc(footerNote)}</p>
        <p style="margin:2px 0 0; font-size:10px; font-weight:700; color:#000000;">Powered by amectar</p>
        <p style="margin:1px 0 3px; font-size:9.5px; color:#000000; font-family:monospace; letter-spacing:0.5px;">0741800901</p>
        <div style="letter-spacing:3px; font-weight:800; margin-top:6px; font-size:11px;">*${esc(r.invoiceNo || 'INV-000000')}*</div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PHOTOCOPY, PRINTING, LAMINATION & TYPING SPEED CALCULATOR
   ========================================================================== */
function showPrintServiceCalculator(onAdd) {
  let activeTab = 'copy';

  const COPY_PRESETS = [
    { id: 'A4_BW_1', name: 'Photocopy A4 B/W (1-Side)', rate: 10, icon: '📄' },
    { id: 'A4_BW_2', name: 'Photocopy A4 B/W (Double Sided)', rate: 15, icon: '📑' },
    { id: 'A4_COL', name: 'Color Photocopy / Print A4', rate: 50, icon: '🌈' },
    { id: 'A4_DOC_BW', name: 'Computer Document Print A4 B/W', rate: 15, icon: '🖨️' },
    { id: 'A3_BW', name: 'Photocopy A3 B/W (Large Sheet)', rate: 25, icon: '📰' },
    { id: 'A3_COL', name: 'Color Photocopy / Print A3', rate: 120, icon: '🎨' },
    { id: 'PHOTO_4X6', name: 'Photo Print 4x6 / Passport (4 Photos)', rate: 200, icon: '📷' }
  ];

  const LAM_PRESETS = [
    { id: 'ID', name: 'ID Card / License Lamination', rate: 80, icon: '🪪' },
    { id: 'A4', name: 'A4 Document / Certificate Lamination', rate: 150, icon: '📜' },
    { id: 'A3', name: 'A3 Document / Poster Lamination', rate: 300, icon: '🖼️' }
  ];

  const TYP_PRESETS = [
    { id: 'sin_ltr', name: 'Sinhala Letter / Document Typing (Per Page)', rate: 200, icon: '⌨️' },
    { id: 'eng_ltr', name: 'English Letter / Agreement Typing (Per Page)', rate: 150, icon: '💻' },
    { id: 'cv', name: 'Professional CV / Resume Creation', rate: 500, icon: '👔' },
    { id: 'scan', name: 'Document Scanning to PDF / Email (Per Page)', rate: 30, icon: '📥' },
    { id: 'typeset', name: 'Exam Paper / Book Typesetting (Per Page)', rate: 180, icon: '📖' }
  ];

  const BND_PRESETS = [
    { id: 'sp_sm', name: 'Spiral / Comb Binding Small (Up to 50 pgs)', rate: 180, icon: '🌀' },
    { id: 'sp_lg', name: 'Spiral / Comb Binding Large (50-150 pgs)', rate: 280, icon: '📚' },
    { id: 'tape', name: 'Tape / Strip Document Binding', rate: 120, icon: '📑' }
  ];

  let curPreset = COPY_PRESETS[0];
  let curCount = 1;
  let curRate = curPreset.rate;

  const m = modal(`
    <div class="modal-header" style="border-bottom:1px solid var(--border); padding-bottom:12px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:26px;">🖨️</span>
        <div>
          <h3 class="modal-title" style="margin:0; font-size:18px;">Print, Copy & Services Calculator</h3>
          <small class="muted">Instant billing for Photocopy, Printouts, Laminating, Typing & Binding (Alt+C)</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <!-- Mode Tabs -->
    <div class="calc-nav-tabs" style="display:flex; gap:6px; margin:14px 0 16px; border-bottom:1px solid var(--border); padding-bottom:10px;">
      <button type="button" class="btn btn-sm btn-calc-tab active" data-tab="copy" style="font-weight:700;">📄 Copy & Print</button>
      <button type="button" class="btn btn-sm btn-calc-tab" data-tab="lam" style="font-weight:700;">🛡️ Lamination</button>
      <button type="button" class="btn btn-sm btn-calc-tab" data-tab="typ" style="font-weight:700;">⌨️ Typing & Doc</button>
      <button type="button" class="btn btn-sm btn-calc-tab" data-tab="bnd" style="font-weight:700;">🌀 Binding</button>
    </div>

    <div id="calcBody"></div>
  `, true);

  const renderCalcBody = () => {
    let presets = COPY_PRESETS;
    let unitLabel = 'Pages / Copies';
    let stepBtns = [1, 5, 10, 25, 50, 100];

    if (activeTab === 'lam') {
      presets = LAM_PRESETS;
      unitLabel = 'Lamination Count';
      stepBtns = [1, 2, 5, 10, 20];
    } else if (activeTab === 'typ') {
      presets = TYP_PRESETS;
      unitLabel = 'Pages / Documents';
      stepBtns = [1, 2, 5, 10, 20];
    } else if (activeTab === 'bnd') {
      presets = BND_PRESETS;
      unitLabel = 'Book / Binding Count';
      stepBtns = [1, 2, 5, 10];
    }

    if (!presets.find(p => p.id === curPreset.id)) {
      curPreset = presets[0];
      curRate = curPreset.rate;
    }

    const subtotal = Math.round(curCount * curRate * 100) / 100;

    m.querySelector('#calcBody').innerHTML = `
      <div style="display:flex; flex-direction:column; gap:16px;">
        <!-- Preset Cards Grid -->
        <div>
          <span style="display:block; font-size:12px; font-weight:700; margin-bottom:8px; text-transform:uppercase; letter-spacing:0.5px; color:var(--text-dim);">Select Service Type</span>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:8px;">
            ${presets.map(p => `
              <button type="button" class="calc-preset-card ${p.id === curPreset.id ? 'active' : ''}" data-pid="${p.id}" style="
                display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border-radius:10px;
                border:1.5px solid ${p.id === curPreset.id ? 'var(--brand)' : 'var(--border)'};
                background:${p.id === curPreset.id ? 'rgba(99,102,241,0.08)' : 'var(--bg-card)'};
                cursor:pointer; text-align:left; transition:all 0.15s;
              ">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span style="font-size:18px;">${p.icon}</span>
                  <div>
                    <b style="display:block; font-size:12px; color:var(--text-main);">${esc(p.name)}</b>
                    <small class="muted" style="font-size:10.5px;">Default: LKR ${p.rate.toFixed(2)}</small>
                  </div>
                </div>
                ${p.id === curPreset.id ? '<span style="color:var(--brand); font-weight:800; font-size:16px;">✓</span>' : ''}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Quantity Steppers & Rate Inputs -->
        <div style="display:grid; grid-template-columns:1.4fr 1fr; gap:14px; background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span class="field-label" style="font-size:12px; font-weight:800;">${unitLabel}</span>
              <small class="muted" style="font-size:11px;">Quick Add:</small>
            </div>
            <div style="display:flex; gap:8px; margin-bottom:8px;">
              <input id="calcCountInput" type="number" min="1" step="1" value="${curCount}" style="width:100px; font-size:18px; font-weight:800; text-align:center;">
              <div style="display:flex; gap:4px; flex-wrap:wrap; align-items:center;">
                ${stepBtns.map(n => `<button type="button" class="btn btn-sm btn-ghost btn-step-pill" data-n="${n}" style="padding:4px 8px; font-size:11px; font-weight:700;">+${n}</button>`).join('')}
                <button type="button" class="btn btn-sm btn-ghost btn-step-set" data-s="1" style="padding:4px 8px; font-size:11px; font-weight:700; color:var(--brand);">Reset</button>
              </div>
            </div>
          </div>

          <div>
            <span class="field-label" style="display:block; font-size:12px; font-weight:800; margin-bottom:6px;">Unit Rate (LKR)</span>
            <input id="calcRateInput" type="number" min="0" step="0.5" value="${curRate}" style="font-size:16px; font-weight:700;">
            <small class="muted" style="font-size:10px; display:block; margin-top:4px;">You can override the unit price anytime.</small>
          </div>
        </div>

        <!-- Summary & Add to Bill -->
        <div style="display:flex; justify-content:space-between; align-items:center; background:linear-gradient(135deg, rgba(79,70,229,0.12) 0%, rgba(124,58,237,0.12) 100%); padding:14px 18px; border-radius:12px; border:1px solid rgba(99,102,241,0.3);">
          <div>
            <div style="font-size:11px; text-transform:uppercase; font-weight:800; color:var(--brand); letter-spacing:0.5px;">Calculated Bill Line</div>
            <b style="font-size:14px; display:block; margin:2px 0;">${esc(curPreset.name)}</b>
            <span style="font-size:12px; color:var(--text-dim);">${curCount} units × LKR ${Number(curRate).toFixed(2)}</span>
          </div>
          <div style="text-align:right;">
            <div style="font-size:22px; font-weight:900; color:var(--text-main);">${fmt(subtotal)}</div>
            <button type="button" class="btn btn-primary" id="btnCalcAddToBill" style="margin-top:6px; padding:10px 22px; font-weight:800; border-radius:10px; box-shadow:0 4px 12px rgba(99,102,241,0.35);">
              ➕ Add to Bill
            </button>
          </div>
        </div>
      </div>
    `;

    m.querySelectorAll('.calc-preset-card').forEach(btn => {
      btn.onclick = () => {
        const pid = btn.dataset.pid;
        const found = presets.find(p => p.id === pid);
        if (found) {
          curPreset = found;
          curRate = found.rate;
          renderCalcBody();
        }
      };
    });

    m.querySelectorAll('.btn-step-pill').forEach(btn => {
      btn.onclick = () => {
        curCount += +btn.dataset.n;
        renderCalcBody();
      };
    });

    m.querySelectorAll('.btn-step-set').forEach(btn => {
      btn.onclick = () => {
        curCount = +btn.dataset.s;
        renderCalcBody();
      };
    });

    const cntInput = m.querySelector('#calcCountInput');
    if (cntInput) {
      cntInput.onchange = () => {
        curCount = Math.max(1, parseInt(cntInput.value) || 1);
        renderCalcBody();
      };
    }

    const rtInput = m.querySelector('#calcRateInput');
    if (rtInput) {
      rtInput.onchange = () => {
        curRate = Math.max(0, parseFloat(rtInput.value) || 0);
        renderCalcBody();
      };
    }

    const addBtn = m.querySelector('#btnCalcAddToBill');
    if (addBtn) {
      addBtn.onclick = () => {
        onAdd({
          name: curPreset.name,
          price: curRate,
          qty: curCount,
          isService: true
        });
        m.close();
        toast(`Added "${curPreset.name}" (${curCount} pcs) to bill!`);
      };
    }
  };

  m.querySelectorAll('.btn-calc-tab').forEach(btn => {
    btn.onclick = () => {
      m.querySelectorAll('.btn-calc-tab').forEach(b => {
        b.classList.remove('active', 'btn-primary');
        b.classList.add('btn-ghost');
      });
      btn.classList.add('active', 'btn-primary');
      btn.classList.remove('btn-ghost');
      activeTab = btn.dataset.tab;
      renderCalcBody();
    };
  });

  renderCalcBody();
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

/* ==========================================================================
   MOBILE RELOAD & TELCO BILL PAYMENT MODAL (Alt+L)
   Dialog, Mobitel, Airtel, Hutch (Fast Telco, Number, Call/Data Type & Amount)
   ========================================================================== */
function showReloadModal(onAdd) {
  const TELCO_OPERATORS = [
    {
      id: 'Dialog',
      name: 'Dialog',
      logo: 'assets/telco/dialog.png',
      dot: '#e11d48',
      bg: '#ffe4e6',
      text: '#be123c',
      border: '#f43f5e',
      glow: 'rgba(225, 29, 72, 0.25)',
      prefixes: ['077', '076', '074'],
      icon: '🔴'
    },
    {
      id: 'Mobitel',
      name: 'Mobitel',
      logo: 'assets/telco/mobitel.png',
      dot: '#0284c7',
      bg: '#e0f2fe',
      text: '#0369a1',
      border: '#0284c7',
      glow: 'rgba(2, 132, 199, 0.25)',
      prefixes: ['071', '070'],
      icon: '🔵'
    },
    {
      id: 'Airtel',
      name: 'Airtel',
      logo: 'assets/telco/airtel.png',
      dot: '#dc2626',
      bg: '#fee2e2',
      text: '#b91c1c',
      border: '#dc2626',
      glow: 'rgba(220, 38, 38, 0.25)',
      prefixes: ['075'],
      icon: '🔴'
    },
    {
      id: 'Hutch',
      name: 'Hutch',
      logo: 'assets/telco/hutch.png',
      dot: '#ea580c',
      bg: '#ffedd5',
      text: '#c2410c',
      border: '#ea580c',
      glow: 'rgba(234, 88, 12, 0.25)',
      prefixes: ['078', '072'],
      icon: '🟠'
    },
    {
      id: 'Other',
      name: 'Other / Utility',
      logo: null,
      dot: '#8b5cf6',
      bg: '#ede9fe',
      text: '#6d28d9',
      border: '#8b5cf6',
      glow: 'rgba(139, 92, 246, 0.25)',
      prefixes: [],
      icon: '⚡'
    }
  ];

  const QUICK_AMOUNTS = [50, 100, 200, 350, 500, 1000, 2000];
  const commissionRate = 0.04; // 4% default shop commission

  let curOp = 'Dialog';
  let curType = 'Call'; // 'Call' | 'Data' | 'Bill'
  let curPhone = '';
  let curAmount = 100;

  const m = modal(`
    <div class="modal-header" style="border-bottom:1px solid var(--border); padding-bottom:12px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:26px;">📱</span>
        <div>
          <h3 class="modal-title" style="margin:0; font-size:18px;">Mobile Reload & Bill Payment</h3>
          <small class="muted">Fast Airtime & Data Reload for Dialog, Mobitel, Airtel & Hutch (Alt+L)</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <!-- 1. Select Telco Operator -->
    <div style="margin:14px 0 12px;">
      <span class="field-label" style="display:block; margin-bottom:8px; font-size:11px; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">1. Select Telco Operator</span>
      <div id="reloadOpBar" style="display:grid; grid-template-columns:repeat(5, 1fr); gap:10px;">
        ${TELCO_OPERATORS.map(op => `
          <button type="button" class="reload-op-btn ${op.id === curOp ? 'active' : ''}" data-op="${op.id}" style="--op-color:${op.dot}; --op-bg:${op.bg}; --op-text:${op.text}; --op-border:${op.border}; --op-glow:${op.glow}; --op-dot:${op.dot};">
            <div class="reload-op-logo-box">
              ${op.logo 
                ? `<img src="${op.logo}" alt="${op.name}" class="reload-op-logo-img">`
                : `<span class="reload-op-util-icon">⚡</span>`
              }
            </div>
            <div class="reload-op-label-wrap">
              <span class="reload-badge-dot"></span>
              <span class="reload-op-name">${op.name}</span>
            </div>
          </button>
        `).join('')}
      </div>
    </div>

    <!-- 2. Customer Mobile Number -->
    <div style="margin-bottom:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
        <span class="field-label" id="phoneFieldLabel" style="font-size:11.5px; font-weight:800;">2. Customer Mobile Number (10 Digits) *</span>
        <span id="detectedOpBadge" class="pill" style="font-size:11px; font-weight:800; background:#ffe4e6; color:#be123c; display:inline-flex; align-items:center; gap:5px;">
          <img src="assets/telco/dialog.png" style="height:14px; width:auto; max-width:40px; object-fit:contain; vertical-align:middle; background:#fff; padding:1px 4px; border-radius:3px;"> Dialog Detected
        </span>
      </div>
      <input id="reloadPhone" type="tel" maxlength="15" placeholder="077 123 4567" autofocus autocomplete="off"
             style="width:100%; height:44px; font-size:18px; font-weight:800; padding:8px 14px; border-radius:10px;">
      <small class="muted" style="font-size:10.5px; margin-top:3px; display:block;">Typing 077/076/074 auto-selects Dialog, 071/070 Mobitel, 075 Airtel, 078/072 Hutch.</small>
    </div>

    <!-- 3. Select Type: Call vs Data vs Bill -->
    <div style="margin-bottom:14px;">
      <span class="field-label" style="display:block; margin-bottom:6px; font-size:11px; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">3. Select Reload / Service Type</span>
      <div class="calc-nav-tabs" style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
        <button type="button" class="btn btn-sm btn-reload-type active" data-type="Call" style="font-weight:800; padding:10px 6px; font-size:13px;">
          📞 Call / Voice Reload
        </button>
        <button type="button" class="btn btn-sm btn-reload-type btn-ghost" data-type="Data" style="font-weight:800; padding:10px 6px; font-size:13px;">
          🌐 Data Reload
        </button>
        <button type="button" class="btn btn-sm btn-reload-type btn-ghost" data-type="Bill" style="font-weight:800; padding:10px 6px; font-size:13px;">
          ⚡ Bill Payment
        </button>
      </div>
    </div>

    <!-- 4. Enter Amount & Quick Amount Chips -->
    <div style="margin-bottom:12px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
        <span class="field-label" style="font-size:11.5px; font-weight:800;">4. Reload Amount (LKR) *</span>
        <small class="muted" style="font-size:10.5px;">Type any amount or click below</small>
      </div>
      <input id="reloadAmountInput" type="number" min="10" step="1" value="${curAmount}" autocomplete="off"
             style="width:100%; height:44px; font-size:20px; font-weight:900; padding:8px 14px; border-radius:10px; color:var(--brand);">
      
      <!-- Quick Chips -->
      <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:6px; margin-top:8px;">
        ${QUICK_AMOUNTS.map(a => `
          <button type="button" class="reload-quick-chip ${curAmount === a ? 'active' : ''}" data-val="${a}">
            ${a}
          </button>
        `).join('')}
      </div>
    </div>

    <!-- Live Profit & Float Preview Banner -->
    <div class="reload-profit-banner">
      <div>
        <div style="font-size:10.5px; text-transform:uppercase; font-weight:800; color:#a5b4fc; letter-spacing:0.5px;">Charge to Customer</div>
        <div id="reloadDisplayTotal" style="font-size:24px; font-weight:900; color:#ffffff;">LKR 100.00</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:11.5px; color:#34d399; font-weight:800;">
          Est. Shop Profit (4%): <span id="reloadDisplayProfit">+LKR 4.00</span>
        </div>
        <small style="color:#94a3b8; font-size:10px;">Merchant SIM Cost: <span id="reloadDisplayCost">LKR 96.00</span></small>
      </div>
    </div>

    <!-- Footer Actions -->
    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px;">
      <button type="button" class="btn btn-ghost" data-x style="font-weight:700;">Cancel (Esc)</button>
      <button type="button" class="btn btn-primary" id="btnAddReloadToBill" style="padding:11px 26px; font-size:15px; font-weight:800; border-radius:10px; background:linear-gradient(135deg, #10b981 0%, #059669 100%); border:none; box-shadow:0 4px 14px rgba(16,185,129,0.35);">
        ✓ Add to Current Bill (Enter)
      </button>
    </div>
  `, true);

  const phoneEl = m.querySelector('#reloadPhone');
  const amountEl = m.querySelector('#reloadAmountInput');
  const badgeEl = m.querySelector('#detectedOpBadge');

  const updatePreview = () => {
    const tot = Math.max(0, +curAmount || 0);
    const profit = tot * commissionRate;
    const cost = Math.max(0, tot - profit);
    m.querySelector('#reloadDisplayTotal').textContent = fmt(tot);
    m.querySelector('#reloadDisplayProfit').textContent = `+${fmt(profit)}`;
    m.querySelector('#reloadDisplayCost').textContent = fmt(cost);
    
    m.querySelectorAll('.reload-quick-chip').forEach(chip => {
      chip.classList.toggle('active', +chip.dataset.val === curAmount);
    });
  };

  const updateOperatorVisual = () => {
    const opDef = TELCO_OPERATORS.find(o => o.id === curOp) || TELCO_OPERATORS[0];
    m.querySelectorAll('.reload-op-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.op === curOp);
    });
    if (opDef.logo) {
      badgeEl.innerHTML = `<img src="${opDef.logo}" style="height:14px; width:auto; max-width:40px; object-fit:contain; vertical-align:middle; background:#fff; padding:1px 4px; border-radius:3px;"> ${opDef.name} Detected`;
    } else {
      badgeEl.innerHTML = `<span style="font-size:12px;">⚡</span> ${opDef.name} Detected`;
    }
    badgeEl.style.background = opDef.bg;
    badgeEl.style.color = opDef.text;
  };

  // Auto-Operator Detection as customer types phone number
  phoneEl.oninput = () => {
    const raw = phoneEl.value.replace(/\D/g, '');
    curPhone = phoneEl.value;

    if (raw.length >= 3) {
      const prefix = raw.slice(0, 3);
      for (const op of TELCO_OPERATORS) {
        if (op.prefixes.includes(prefix)) {
          if (curOp !== op.id) {
            curOp = op.id;
            updateOperatorVisual();
          }
          break;
        }
      }
    }
  };

  phoneEl.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!curAmount) {
        amountEl.focus();
        amountEl.select();
      } else {
        submitReload();
      }
    }
  };

  // Manual Operator Buttons
  m.querySelectorAll('.reload-op-btn').forEach(btn => {
    btn.onclick = () => {
      curOp = btn.dataset.op;
      if (curOp === 'Other') {
        curType = 'Bill';
        m.querySelectorAll('.btn-reload-type').forEach(tBtn => {
          tBtn.classList.toggle('active', tBtn.dataset.type === 'Bill');
          tBtn.classList.toggle('btn-ghost', tBtn.dataset.type !== 'Bill');
        });
        m.querySelector('#phoneFieldLabel').textContent = '2. Account / Connection Number *';
        phoneEl.placeholder = 'e.g. 12345678 or 0112123456';
      } else {
        m.querySelector('#phoneFieldLabel').textContent = '2. Customer Mobile Number (10 Digits) *';
        phoneEl.placeholder = '077 123 4567';
      }
      updateOperatorVisual();
    };
  });

  // Reload Type Buttons (Call vs Data vs Bill)
  m.querySelectorAll('.btn-reload-type').forEach(btn => {
    btn.onclick = () => {
      m.querySelectorAll('.btn-reload-type').forEach(b => {
        b.classList.remove('active');
        b.classList.add('btn-ghost');
      });
      btn.classList.add('active');
      btn.classList.remove('btn-ghost');
      curType = btn.dataset.type;

      if (curType === 'Bill') {
        m.querySelector('#phoneFieldLabel').textContent = '2. Account / Connection Number *';
        phoneEl.placeholder = 'e.g. 12345678 or 0112123456';
      } else {
        m.querySelector('#phoneFieldLabel').textContent = '2. Customer Mobile Number (10 Digits) *';
        phoneEl.placeholder = '077 123 4567';
      }
    };
  });

  // Amount input
  amountEl.oninput = () => {
    curAmount = Math.max(0, +amountEl.value || 0);
    updatePreview();
  };
  amountEl.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitReload();
    }
  };

  // Quick Amount Chips
  m.querySelectorAll('.reload-quick-chip').forEach(btn => {
    btn.onclick = () => {
      curAmount = +btn.dataset.val;
      amountEl.value = curAmount;
      updatePreview();
      amountEl.focus();
      amountEl.select();
    };
  });

  const submitReload = () => {
    const amt = parseFloat(curAmount);
    if (!amt || amt <= 0) {
      toast('Please enter a valid reload amount', 1);
      amountEl.focus();
      return;
    }
    const phone = curPhone.trim() || 'Prepaid';
    const lineName = `${curOp} (${curType}) - ${phone}`;

    onAdd({
      name: lineName,
      price: amt,
      qty: 1,
      isService: true
    });
    m.close();
    toast(`✓ Added ${lineName} (LKR ${amt.toFixed(2)}) to Current Bill`, 0);
  };

  m.querySelector('#btnAddReloadToBill').onclick = submitReload;
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  updateOperatorVisual();
  updatePreview();
  setTimeout(() => phoneEl?.focus(), 60);
}


/* ==========================================================================
   QUICK CUSTOM ITEM MODAL (OPEN PRICE ITEM - F3)
   ========================================================================== */
function showQuickCustomItemModal(onAdd) {
  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-size:22px;">⚡</span>
        <div>
          <h3 class="modal-title" style="margin:0;">Quick Custom Item / Open Price</h3>
          <small class="muted">Add unique keytags, toys, or custom services directly to bill (Alt+I)</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form id="quickCustomForm" class="auth-form" style="gap:14px; margin-top:10px;">
      <!-- Quick Bookshop Presets -->
      <div>
        <span class="field-label" style="display:block; margin-bottom:6px;">1-Click Bookshop Presets</span>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          <button type="button" class="quick-preset-pill" data-pname="Cartoon Rubber Keytag" data-pprice="150">🏷️ Rubber Keytag (150)</button>
          <button type="button" class="quick-preset-pill" data-pname="Small Toy Car / Figurine" data-pprice="250">🧸 Small Toy (250)</button>
          <button type="button" class="quick-preset-pill" data-pname="ID Card Lamination" data-pprice="80">🪪 ID Lamination (80)</button>
          <button type="button" class="quick-preset-pill" data-pname="WhatsApp / Phone Print" data-pprice="25">📱 WhatsApp Print (25)</button>
          <button type="button" class="quick-preset-pill" data-pname="Scan Document to USB / Email" data-pprice="50">💾 Scan to USB (50)</button>
          <button type="button" class="quick-preset-pill" data-pname="Gift Wrapping Service" data-pprice="100">🎁 Gift Wrap (100)</button>
        </div>
      </div>

      <label class="field-wrap">
        <span class="field-label">Item / Service Description *</span>
        <input id="qcName" placeholder="e.g. Spider-Man Keychain, Custom Toy, Laminate Poster" required autofocus autocomplete="off">
      </label>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">Price (LKR) *</span>
          <input id="qcPrice" type="number" min="0" step="0.5" placeholder="0.00" required>
        </label>
        <label class="field-wrap">
          <span class="field-label">Quantity *</span>
          <input id="qcQty" type="number" min="1" step="1" value="1" required>
        </label>
      </div>
      <div class="modal-actions" style="margin-top:8px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary" style="padding:10px 24px; font-weight:800;">➕ Add to Bill</button>
      </div>
    </form>
  `);
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  m.querySelectorAll('.quick-preset-pill').forEach(btn => {
    btn.onclick = () => {
      m.querySelector('#qcName').value = btn.dataset.pname;
      m.querySelector('#qcPrice').value = btn.dataset.pprice;
      m.querySelector('#qcQty').focus();
    };
  });
  m.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const name = m.querySelector('#qcName').value.trim();
    const price = Math.max(0, parseFloat(m.querySelector('#qcPrice').value) || 0);
    const qty = Math.max(1, parseInt(m.querySelector('#qcQty').value) || 1);
    if (!name) return toast('Please enter an item description', 1);
    onAdd({
      name,
      price,
      qty,
      isService: true
    });
    m.close();
    toast(`Added "${name}" to bill`);
  };
}

/* ==========================================================================
   BARCODE LABELS GENERATOR FOR STICKERS & LABELS
   ========================================================================== */
function showBarcodeLabelsModal() {
  const products = items.filter(i => !i.IsService);
  if (!products.length) return toast('No physical products available for barcode labels', 1);

  let selectedId = products[0].Id;
  let labelQty = 12;

  const m = modal(`
    <div class="modal-header" style="border-bottom:1px solid var(--border); padding-bottom:12px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">🏷️</span>
        <div>
          <h3 class="modal-title" style="margin:0;">Barcode Sticker Labels Generator</h3>
          <small class="muted">Generate and print price barcode stickers for keytags, toys & stationery</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="display:grid; grid-template-columns: 2fr 1fr; gap:12px; margin:14px 0;">
      <label class="field-wrap">
        <span class="field-label">Select Product to Print Stickers</span>
        <select id="lblProduct">
          ${products.map(p => `<option value="${p.Id}" ${p.Id === selectedId ? 'selected' : ''}>${esc(p.Name)} (LKR ${p.Price.toFixed(2)}) · ${p.Barcode || 'No SKU'}</option>`).join('')}
        </select>
      </label>
      <label class="field-wrap">
        <span class="field-label">Number of Stickers</span>
        <input id="lblQty" type="number" min="1" max="100" value="${labelQty}">
      </label>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <b style="font-size:13px;">Sticker Sheet Live Preview</b>
      <button type="button" class="btn btn-primary btn-sm" id="btnPrintLabels" style="display:flex; align-items:center; gap:6px;">
        <span>🖨️ Print Labels</span>
      </button>
    </div>

    <div id="labelsPreviewWrap" class="labels-sheet-preview" style="max-height:360px; overflow-y:auto; background:var(--bg-card); border:1px solid var(--border); padding:16px; border-radius:12px; display:grid; grid-template-columns:repeat(auto-fill, minmax(140px, 1fr)); gap:10px;">
    </div>
  `, true);

  const drawPreview = () => {
    const it = products.find(p => p.Id === +m.querySelector('#lblProduct').value);
    const count = Math.min(100, Math.max(1, parseInt(m.querySelector('#lblQty').value) || 12));
    if (!it) return;

    const bc = it.Barcode || ('SKU-' + String(it.Id).padStart(6, '0'));
    const stickersHtml = Array.from({ length: count }).map(() => `
      <div class="barcode-sticker" style="background:#ffffff; color:#000000; border:1px dashed #cccccc; padding:8px 6px; border-radius:6px; text-align:center; font-family:sans-serif; box-shadow:0 1px 3px rgba(0,0,0,0.06);">
        <div style="font-size:8px; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;">AMECTAR BOOKSHOP</div>
        <div style="font-size:9.5px; font-weight:700; margin:2px 0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;">${esc(it.Name)}</div>
        <div style="background:#000; height:24px; margin:3px 4px; display:flex; align-items:stretch; justify-content:center; gap:1.5px; padding:0 3px;">
          ${Array.from({ length: 22 }).map((_, idx) => `<span style="background:${(idx * 7 + bc.length) % 2 === 0 ? '#fff' : '#000'}; flex:${(idx % 3 === 0) ? '2' : '1'};"></span>`).join('')}
        </div>
        <div style="font-family:monospace; font-size:8px; letter-spacing:1px; font-weight:700;">*${esc(bc)}*</div>
        <div style="font-size:11px; font-weight:800; color:#000000; margin-top:2px;">LKR ${it.Price.toFixed(2)}</div>
      </div>
    `).join('');

    m.querySelector('#labelsPreviewWrap').innerHTML = stickersHtml;
  };

  m.querySelector('#lblProduct').onchange = drawPreview;
  m.querySelector('#lblQty').oninput = drawPreview;
  drawPreview();

  m.querySelector('#btnPrintLabels').onclick = () => {
    const previewContent = m.querySelector('#labelsPreviewWrap').innerHTML;
    const printWin = window.open('', '_blank', 'width=800,height=600');
    if (!printWin) return toast('Pop-up blocked. Please allow popups.', 1);
    printWin.document.write(`
      <html>
        <head>
          <title>Barcode Labels</title>
          <style>
            @page { size: auto; margin: 10mm; }
            body { margin: 0; font-family: sans-serif; background: #fff; color: #000; }
            .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8mm; }
            .barcode-sticker { border: 1px dashed #bbb; padding: 6px; border-radius: 4px; text-align: center; page-break-inside: avoid; }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          <div class="grid">\${previewContent}</div>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

/* ==========================================================================
   CUSTOMER RETURN & REFUND RECEIPT GENERATOR
   ========================================================================== */
function renderReturnReceiptHtml(ret, cfg = {}) {
  const shopName = cfg.shopName || 'AMECTAR BOOKSHOP & COMMUNICATION';
  const shopAddress = cfg.shopAddress || 'No. 45, Station Road, Colombo';
  const shopPhone = cfg.shopPhone || 'Tel: 071 234 5678 / 011 234 5678';
  const paperWidth = cfg.receiptPaperWidth === '58mm' ? '280px' : '320px';

  const items = Array.isArray(ret.items) ? ret.items : [];
  const tot = +(ret.totalRefund || 0);

  return `
    <div class="thermal-receipt-paper" style="width:${paperWidth}; font-family:'Courier New', monospace; padding:10px; color:#000;">
      <div class="tr-header" style="text-align:center;">
        <h2 class="tr-shop-name" style="margin:0; font-size:16px; font-weight:900;">${esc(shopName)}</h2>
        ${shopAddress ? `<div class="tr-contact" style="font-size:10px; margin-top:2px;">${esc(shopAddress)}</div>` : ''}
        ${shopPhone ? `<div class="tr-contact" style="font-size:10px;">${esc(shopPhone)}</div>` : ''}
        <div style="font-weight:900; font-size:11.5px; margin-top:6px; letter-spacing:0.8px; border:1px solid #000; padding:2px 4px; display:inline-block;">
          *** RETURN & REFUND VOUCHER ***
        </div>
      </div>

      <hr class="tr-divider-double" style="border-top:2px dashed #000; margin:8px 0;">

      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px;">
        <span><b>RET NO:</b> ${esc(ret.returnNo)}</span>
        <span><b>REF INV:</b> ${esc(ret.invoiceNo || 'DIRECT')}</span>
      </div>
      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px; margin-top:2px;">
        <span><b>DATE:</b> ${new Date(ret.createdAt || Date.now()).toLocaleDateString()}</span>
        <span><b>TIME:</b> ${new Date(ret.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px; margin-top:2px;">
        <span><b>CASHIER:</b> ${esc(ret.cashier || me?.fullName || 'Cashier')}</span>
        <span><b>METHOD:</b> ${esc(ret.refundMethod || 'Cash').toUpperCase()}</span>
      </div>
      <div class="tr-meta-row" style="font-size:11px; margin-top:2px;">
        <span><b>REASON:</b> ${esc(ret.reason || 'Customer Return')}</span>
      </div>

      <hr class="tr-divider-dashed" style="border-top:1px dashed #000; margin:8px 0;">

      <table class="tr-table" style="width:100%; border-collapse:collapse; font-size:11px;">
        <thead>
          <tr style="border-bottom:1px solid #000;">
            <th style="text-align:left; width:48%; padding:3px 0;">ITEM</th>
            <th style="text-align:center; width:14%; padding:3px 0;">QTY</th>
            <th style="text-align:right; width:18%; padding:3px 0;">PRICE</th>
            <th style="text-align:right; width:20%; padding:3px 0;">REFUND</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr>
              <td style="padding:4px 0;">
                <div style="font-weight:700;">${esc(it.itemName)}</div>
                <div style="font-size:9.5px; opacity:0.8;">${it.restock ? '[Restocked]' : '[No Restock]'}</div>
              </td>
              <td style="text-align:center; padding:4px 0;">${it.qty}</td>
              <td style="text-align:right; padding:4px 0;">${Number(it.unitPrice).toFixed(2)}</td>
              <td style="text-align:right; font-weight:800; padding:4px 0;">${Number(it.refundTotal).toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <hr class="tr-divider-dashed" style="border-top:1px dashed #000; margin:8px 0;">

      <div style="display:flex; justify-content:space-between; align-items:center; font-size:14px; font-weight:900; padding:4px 0;">
        <span>TOTAL REFUND:</span>
        <span>LKR ${tot.toFixed(2)}</span>
      </div>

      <hr class="tr-divider-double" style="border-top:2px dashed #000; margin:8px 0;">

      <div class="tr-footer" style="text-align:center; font-size:10.5px; margin-top:6px;">
        <div>Items accepted for refund / exchange.</div>
        <div style="font-weight:700; margin-top:2px;">Thank you for shopping at Amectar!</div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   CUSTOMER RETURN & REFUND MODAL WORKFLOW (F4)
   ========================================================================== */
function openReturnRefundModal() {
  let invoiceData = null;
  let itemsToReturn = [];
  let isManual = false;

  const m = modal(`
    <div class="modal-header" style="border-bottom:1px solid var(--border); padding-bottom:12px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">↩️</span>
        <div>
          <h3 class="modal-title" style="margin:0; font-size:18px;">${t('returnVoucher')}</h3>
          <small class="muted">Search original bill by invoice number or perform a direct item return (Alt+R)</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="margin-top:14px; display:flex; flex-direction:column; gap:12px;">
      <!-- Search Invoice Row -->
      <div id="retSearchRow" style="display:flex; gap:10px; align-items:center;">
        <div style="flex:1;">
          <input id="retInvInput" placeholder="${t('invPlaceholder')}" style="width:100%; font-size:13.5px; font-weight:700; padding:10px 14px; border-radius:10px; border:1px solid var(--border); background:var(--bg-input); color:var(--text-main);">
        </div>
        <button type="button" class="btn btn-primary" id="btnFindInvoice" style="white-space:nowrap; padding:10px 16px;">
          🔍 ${t('searchInvoiceBtn')}
        </button>
        <button type="button" class="btn btn-secondary" id="btnToggleManual" style="white-space:nowrap; padding:10px 14px;">
          📋 ${t('directReturn')}
        </button>
      </div>

      <!-- Manual Item Picker Row (Direct Return Mode) -->
      <div id="retManualPickerRow" style="display:none; padding:12px; border-radius:10px; background:var(--bg-card-subtle); border:1px solid var(--border); flex-direction:column; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <b style="font-size:13px; color:var(--text-main);">Direct Return: Pick Product from Store Inventory</b>
          <button type="button" class="btn btn-xs btn-ghost" id="btnBackToSearch">← Switch to Invoice Search</button>
        </div>
        <div style="display:grid; grid-template-columns:2fr 1fr 1fr auto; gap:10px; align-items:end;">
          <label class="field-wrap" style="margin:0;">
            <span class="field-label">Select Product</span>
            <select id="retManualItemSelect" style="width:100%;">
              ${items.filter(it => it.Active).map(it => `<option value="${it.Id}">${esc(it.Name)} · LKR ${it.Price.toFixed(2)} (${it.IsService ? 'Service' : 'Stock: ' + it.Stock})</option>`).join('')}
            </select>
          </label>
          <label class="field-wrap" style="margin:0;">
            <span class="field-label">Return Qty</span>
            <input id="retManualQty" type="number" min="1" value="1">
          </label>
          <label class="field-wrap" style="margin:0;">
            <span class="field-label">Refund Unit Price</span>
            <input id="retManualPrice" type="number" step="0.5" value="0">
          </label>
          <button type="button" class="btn btn-primary btn-sm" id="btnAddManualItem" style="height:38px;">
            + Add Item
          </button>
        </div>
      </div>

      <!-- Invoice Info Banner -->
      <div id="retInvBanner" style="display:none; padding:12px 14px; border-radius:10px; background:radial-gradient(ellipse at top left, rgba(91,82,249,0.08), transparent 70%); border:1px solid rgba(91,82,249,0.2);"></div>

      <!-- Items Table Area -->
      <div id="retItemsArea" style="max-height:280px; overflow-y:auto; border:1px solid var(--border); border-radius:10px; padding:4px; background:var(--bg-card);">
        <div style="padding:32px; text-align:center; color:var(--text-muted); font-size:13px;" id="retEmptyPrompt">
          Type an Invoice Number above (e.g. <code>INV-000042</code> or <code>42</code>) and click <b>Find Invoice</b>, or click <b>Direct Return</b>.
        </div>
      </div>

      <!-- Refund Details Bar -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">${t('refundMethod')}</span>
          <select id="retRefundMethod">
            <option value="Cash">Cash Refund (මුදල්)</option>
            <option value="Card">Card Reversal (කාඩ්පත්)</option>
            <option value="Credit">Store Credit / Exchange (මාරු කිරීම)</option>
          </select>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('returnReason')}</span>
          <select id="retGeneralReason">
            <option value="Customer Change of Mind">Customer Change of Mind (අදහස වෙනස් වීම)</option>
            <option value="Wrong Item Purchased">Wrong Item Purchased (වැරදි භාණ්ඩයක් රැගෙන යාම)</option>
            <option value="Defective / Damaged Item">Defective / Damaged Item (දෝෂ සහිත / හානි වූ භාණ්ඩය)</option>
            <option value="Exchange for Other Product">Exchange for Other Product (වෙනත් භාණ්ඩයකට මාරු කිරීම)</option>
            <option value="Other">Other Reason (වෙනත්)</option>
          </select>
        </label>
      </div>

      <label class="field-wrap">
        <span class="field-label">Additional Notes / Remarks</span>
        <input id="retNotes" placeholder="Optional notes regarding returned items condition or replacement bill…">
      </label>

      <!-- Total Refund Banner & Actions -->
      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 18px; border-radius:12px; background:radial-gradient(ellipse at top left, rgba(239,68,68,0.1), transparent 70%); border:1px solid rgba(239,68,68,0.3);">
        <div>
          <span class="muted small" style="display:block; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">${t('totalRefund')}</span>
          <h2 id="retTotalDisplay" style="margin:2px 0 0; color:var(--bad); font-size:22px; font-weight:900;">LKR 0.00</h2>
        </div>
        <div style="display:flex; gap:10px;">
          <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
          <button type="button" class="btn btn-primary" id="btnSubmitRefund" style="background:var(--bad); border:none; box-shadow:0 4px 12px rgba(239,68,68,0.3); font-weight:800;">
            ↩️ ${t('processRefund')}
          </button>
        </div>
      </div>
    </div>
  `, true);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  const updateTotalRefundDisplay = () => {
    let tot = 0;
    if (isManual) {
      tot = itemsToReturn.reduce((s, it) => s + (it.qty * it.unitPrice), 0);
    } else {
      m.querySelectorAll('.ret-item-row').forEach(tr => {
        const chk = tr.querySelector('.ret-item-check');
        const qtyInp = tr.querySelector('.ret-qty-inp');
        const price = +tr.dataset.price || 0;
        if (chk && chk.checked && qtyInp) {
          const q = parseInt(qtyInp.value) || 0;
          tot += (q * price);
        }
      });
    }
    m.querySelector('#retTotalDisplay').textContent = fmt(tot);
    return tot;
  };

  const renderInvoiceItemsTable = (itemsList) => {
    if (!itemsList || !itemsList.length) {
      m.querySelector('#retItemsArea').innerHTML = `
        <div style="padding:24px; text-align:center; color:var(--text-muted);">
          No returnable items found on this bill.
        </div>
      `;
      return;
    }
    m.querySelector('#retItemsArea').innerHTML = `
      <table class="data-table" style="width:100%; font-size:12.5px;">
        <thead>
          <tr>
            <th style="width:40px; text-align:center;">Return</th>
            <th>Item Name</th>
            <th style="width:90px;">Price</th>
            <th style="width:75px;">Bought</th>
            <th style="width:80px;">Returned</th>
            <th style="width:85px;">Return Qty</th>
            <th style="width:110px;">Restock?</th>
            <th style="width:90px; text-align:right;">Refund</th>
          </tr>
        </thead>
        <tbody>
          ${itemsList.map(it => {
            const avail = it.availableReturnQty;
            const disabled = avail <= 0;
            return `
              <tr class="ret-item-row" data-id="${it.ItemId}" data-name="${esc(it.ItemName)}" data-price="${it.UnitPrice}" data-avail="${avail}" style="${disabled ? 'opacity:0.5;' : ''}">
                <td style="text-align:center;">
                  <input type="checkbox" class="ret-item-check" ${disabled ? 'disabled' : ''} style="cursor:pointer; accent-color:var(--bad);">
                </td>
                <td>
                  <b>${esc(it.ItemName)}</b>
                  ${it.IsService ? '<span class="pill info" style="font-size:9px; margin-left:4px;">Service</span>' : ''}
                </td>
                <td>${fmt(it.UnitPrice)}</td>
                <td>${it.Qty}</td>
                <td>${it.ReturnedQty > 0 ? `<span class="pill warn" style="font-size:10px;">${it.ReturnedQty} ret</span>` : '0'}</td>
                <td>
                  <input type="number" class="ret-qty-inp" min="1" max="${avail}" value="1" ${disabled ? 'disabled' : ''} style="width:65px; padding:4px 6px; font-size:12px; font-weight:700;">
                </td>
                <td>
                  <label style="display:flex; align-items:center; gap:6px; font-size:11.5px; cursor:pointer; user-select:none;">
                    <input type="checkbox" class="ret-restock-check" ${it.IsService ? 'disabled' : 'checked'} style="accent-color:var(--brand);">
                    <span>${it.IsService ? 'No Stock' : 'Restock'}</span>
                  </label>
                </td>
                <td style="text-align:right; font-weight:800; color:var(--bad);" class="ret-line-total">
                  ${disabled ? '0.00' : fmt(it.UnitPrice)}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    m.querySelectorAll('.ret-item-check, .ret-qty-inp').forEach(el => {
      el.onchange = () => {
        const tr = el.closest('tr');
        const chk = tr.querySelector('.ret-item-check');
        const qtyInp = tr.querySelector('.ret-qty-inp');
        const price = +tr.dataset.price || 0;
        const avail = +tr.dataset.avail || 0;
        let q = parseInt(qtyInp.value) || 1;
        if (q > avail) { q = avail; qtyInp.value = q; }
        if (q < 1) { q = 1; qtyInp.value = 1; }
        const lineTot = chk.checked ? (q * price) : 0;
        tr.querySelector('.ret-line-total').textContent = fmt(lineTot);
        updateTotalRefundDisplay();
      };
      if (el.classList.contains('ret-qty-inp')) {
        el.oninput = el.onchange;
      }
    });

    updateTotalRefundDisplay();
  };

  const renderManualItemsTable = () => {
    if (!itemsToReturn.length) {
      m.querySelector('#retItemsArea').innerHTML = `
        <div style="padding:24px; text-align:center; color:var(--text-muted);">
          No items added to return list yet. Pick a product above and click <b>+ Add Item</b>.
        </div>
      `;
      updateTotalRefundDisplay();
      return;
    }
    m.querySelector('#retItemsArea').innerHTML = `
      <table class="data-table" style="width:100%; font-size:12.5px;">
        <thead>
          <tr>
            <th>Item Name</th>
            <th style="width:90px;">Unit Price</th>
            <th style="width:85px;">Return Qty</th>
            <th style="width:110px;">Restock?</th>
            <th style="width:100px; text-align:right;">Refund</th>
            <th style="width:40px;"></th>
          </tr>
        </thead>
        <tbody>
          ${itemsToReturn.map((it, idx) => `
            <tr>
              <td><b>${esc(it.itemName)}</b></td>
              <td>${fmt(it.unitPrice)}</td>
              <td>${it.qty}</td>
              <td><span class="pill ${it.restock ? 'ok' : 'info'}" style="font-size:10px;">${it.restock ? 'Restock' : 'No Restock'}</span></td>
              <td style="text-align:right; font-weight:800; color:var(--bad);">${fmt(it.qty * it.unitPrice)}</td>
              <td>
                <button type="button" class="btn btn-xs btn-ghost btn-del-manual" data-idx="${idx}" style="color:var(--bad);">✕</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    m.querySelectorAll('.btn-del-manual').forEach(btn => {
      btn.onclick = () => {
        itemsToReturn.splice(+btn.dataset.idx, 1);
        renderManualItemsTable();
      };
    });

    updateTotalRefundDisplay();
  };

  const findInvoiceAction = async () => {
    const raw = (m.querySelector('#retInvInput')?.value || '').trim();
    if (!raw) return toast('Please enter an invoice number to search', 1);

    const btn = m.querySelector('#btnFindInvoice');
    btn.disabled = true;
    btn.textContent = 'Searching…';

    try {
      const res = await call('returns:findInvoice', { invoiceNo: raw });
      invoiceData = res.sale;
      isManual = false;
      m.querySelector('#retManualPickerRow').style.display = 'none';
      m.querySelector('#retSearchRow').style.display = 'flex';

      const banner = m.querySelector('#retInvBanner');
      banner.style.display = 'block';
      banner.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <b style="font-size:14px; color:var(--brand);">Bill ${res.sale.InvoiceNo}</b>
            <span class="muted small" style="margin-left:8px;">Cashier: <b>${esc(res.sale.CashierName || 'Cashier')}</b> · Date: <b>${new Date(res.sale.CreatedAt).toLocaleDateString()}</b></span>
          </div>
          <div>
            <span class="muted small">Original Paid: <b>${fmt(res.sale.Total)}</b> (${esc(res.sale.PaymentMethod)})</span>
          </div>
        </div>
      `;

      renderInvoiceItemsTable(res.items);
    } catch (err) {
      toast(err.message, 1);
    } finally {
      btn.disabled = false;
      btn.textContent = '🔍 ' + t('searchInvoiceBtn');
    }
  };

  m.querySelector('#btnFindInvoice').onclick = findInvoiceAction;
  m.querySelector('#retInvInput').onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      findInvoiceAction();
    }
  };

  // Toggle Direct Manual Return Mode
  m.querySelector('#btnToggleManual').onclick = () => {
    isManual = true;
    invoiceData = null;
    itemsToReturn = [];
    m.querySelector('#retSearchRow').style.display = 'none';
    m.querySelector('#retInvBanner').style.display = 'none';
    m.querySelector('#retManualPickerRow').style.display = 'flex';

    // Set initial price for selected item in picker
    const sel = m.querySelector('#retManualItemSelect');
    if (sel) {
      const firstIt = items.find(it => it.Id === +sel.value);
      if (firstIt) m.querySelector('#retManualPrice').value = firstIt.Price;
      sel.onchange = () => {
        const it = items.find(x => x.Id === +sel.value);
        if (it) m.querySelector('#retManualPrice').value = it.Price;
      };
    }

    renderManualItemsTable();
  };

  m.querySelector('#btnBackToSearch').onclick = () => {
    isManual = false;
    itemsToReturn = [];
    m.querySelector('#retManualPickerRow').style.display = 'none';
    m.querySelector('#retSearchRow').style.display = 'flex';
    m.querySelector('#retItemsArea').innerHTML = `
      <div style="padding:32px; text-align:center; color:var(--text-muted); font-size:13px;">
        Type an Invoice Number above (e.g. <code>INV-000042</code> or <code>42</code>) and click <b>Find Invoice</b>.
      </div>
    `;
    updateTotalRefundDisplay();
  };

  m.querySelector('#btnAddManualItem').onclick = () => {
    const sel = m.querySelector('#retManualItemSelect');
    const it = items.find(x => x.Id === +sel.value);
    if (!it) return;
    const qty = parseInt(m.querySelector('#retManualQty').value) || 1;
    const unitPrice = parseFloat(m.querySelector('#retManualPrice').value) || it.Price;
    if (qty < 1) return toast('Quantity must be at least 1', 1);

    itemsToReturn.push({
      itemId: it.Id,
      itemName: it.Name,
      qty,
      unitPrice,
      restock: !it.IsService
    });

    renderManualItemsTable();
  };

  // Submit Refund
  m.querySelector('#btnSubmitRefund').onclick = async () => {
    try {
      const refundMethod = m.querySelector('#retRefundMethod').value;
      const generalReason = m.querySelector('#retGeneralReason').value;
      const notes = m.querySelector('#retNotes').value;

      let payloadItems = [];
      let saleId = invoiceData ? invoiceData.Id : null;
      let invoiceNo = invoiceData ? invoiceData.InvoiceNo : null;

      if (isManual) {
        if (!itemsToReturn.length) {
          return toast('Please add at least one item to return list', 1);
        }
        payloadItems = itemsToReturn.map(it => ({
          itemId: it.itemId,
          itemName: it.itemName,
          qty: it.qty,
          unitPrice: it.unitPrice,
          restock: it.restock,
          reason: generalReason
        }));
      } else {
        m.querySelectorAll('.ret-item-row').forEach(tr => {
          const chk = tr.querySelector('.ret-item-check');
          if (chk && chk.checked) {
            const qty = parseInt(tr.querySelector('.ret-qty-inp').value) || 0;
            if (qty > 0) {
              payloadItems.push({
                itemId: +tr.dataset.id,
                itemName: tr.dataset.name,
                qty,
                unitPrice: +tr.dataset.price,
                restock: tr.querySelector('.ret-restock-check').checked,
                reason: generalReason
              });
            }
          }
        });
        if (!payloadItems.length) {
          return toast('Please check at least one item to return', 1);
        }
      }

      const submitBtn = m.querySelector('#btnSubmitRefund');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Processing…';

      const res = await call('returns:process', {
        saleId,
        invoiceNo,
        items: payloadItems,
        refundMethod,
        reason: generalReason,
        notes
      });

      m.close();
      toast(t('returnSuccess') + ` (Voucher: ${res.returnNo})`);

      // Refresh inventory items
      try {
        items = await call('items:list');
        if (tab === 'pos') drawGrid();
      } catch {}

      // Print Return Voucher
      const printArea = document.getElementById('printableReceiptArea');
      if (printArea) {
        printArea.innerHTML = renderReturnReceiptHtml(res, res.shopSettings);
        window.print();
      }
    } catch (err) {
      toast(err.message, 1);
      const submitBtn = m.querySelector('#btnSubmitRefund');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '↩️ ' + t('processRefund');
      }
    }
  };
}


function receipt(r) {
  const settings = r.shopSettings || cachedReceiptSettings || {};

  // Update dedicated thermal print container
  const printArea = document.getElementById('printableReceiptArea');
  if (printArea) {
    printArea.innerHTML = renderStandardReceiptHtml(r, settings);
  }

  // If Auto-Print is enabled, trigger printer immediately
  if (posAutoPrint) {
    window.print();
  }

  // Display receipt modal with live thermal layout
  const m = modal(`
    <div style="display:flex; flex-direction:column; align-items:center;">
      <div style="display:flex; justify-content:space-between; align-items:center; width:100%; margin-bottom:12px;">
        <h3 class="modal-title" style="margin:0;">🧾 ${t('checkout')} Completed</h3>
        <button class="modal-close-x" id="rc">✕</button>
      </div>

      <div style="width:100%; max-height:440px; overflow-y:auto; padding:4px;">
        ${renderStandardReceiptHtml(r, settings)}
      </div>

      <!-- Send / Resend SMS Bill Row -->
      <div style="width:100%; display:flex; align-items:center; gap:8px; margin-top:12px; padding:10px 12px; border-radius:12px; background:var(--bg-card-subtle); border:1px solid var(--border-card);">
        <span style="font-size:16px;">📩</span>
        <input id="rcSmsPhone" type="tel" value="${esc(r.customerPhone || '')}" placeholder="Customer Mobile (e.g. 0771234567)" style="flex:1; height:34px; font-size:13px;">
        <button type="button" class="btn btn-sm btn-secondary" id="rcSendSmsBtn">Send SMS Bill</button>
      </div>
      ${r.smsStatus?.sent ? `<small style="color:#10b981; font-weight:700; margin-top:4px;">✓ SMS receipt already sent to ${esc(r.customerPhone)}</small>` : ''}

      <div class="modal-actions" style="margin-top:14px; width:100%;">
        <button class="btn btn-ghost" id="rcBtn">${t('close')} (Enter)</button>
        <button class="btn btn-primary" id="rpBtn">🖨️ ${t('print')}</button>
      </div>
    </div>
  `, true);

  const closeIt = () => {
    window.removeEventListener('keydown', onKey);
    m.close();
    const qEl = $('#q');
    if (qEl) qEl.focus();
  };

  m.querySelector('#rc').onclick = closeIt;
  m.querySelector('#rcBtn').onclick = closeIt;
  m.querySelector('#rpBtn').onclick = () => window.print();

  const smsBtn = m.querySelector('#rcSendSmsBtn');
  const smsInp = m.querySelector('#rcSmsPhone');
  smsBtn.onclick = async () => {
    const ph = smsInp.value.trim();
    if (!ph) return toast('Enter customer mobile number', 1);
    try {
      smsBtn.disabled = true;
      smsBtn.textContent = '⏳ Sending…';
      await call('sms:sendBill', { phone: ph, sale: r });
      toast(`📩 SMS bill sent to ${ph}!`);
      smsBtn.textContent = '✓ Sent!';
    } catch (err) {
      toast(err.message, 1);
      smsBtn.textContent = 'Send SMS Bill';
    } finally {
      smsBtn.disabled = false;
    }
  };

  const onKey = e => {
    if (document.activeElement === smsInp && e.key === 'Enter') {
      e.preventDefault();
      smsBtn.click();
      return;
    }
    if (e.key === 'Enter' || e.key === 'Escape') {
      closeIt();
    }
  };
  window.addEventListener('keydown', onKey);
}


/* ==========================================================================
   POS BATCH PICKER MODAL (When a product has multiple selling prices)
   ========================================================================== */
function showBatchPickerModal(item, batches, onPick, existingCart = []) {
  let selectedIdx = 0;
  let qty = 1;

  const getInCart = (b) => existingCart
    .filter(c => c.id === item.Id && (c.batchId || null) === b.Id)
    .reduce((s, c) => s + (+c.qty || 0), 0);

  const getMaxAddable = (b) => Math.max(0, (parseInt(b?.RemainingQty, 10) || 0) - getInCart(b));

  // Default to first batch that still has addable stock
  const firstAvail = batches.findIndex(b => getMaxAddable(b) > 0);
  if (firstAvail >= 0) selectedIdx = firstAvail;

  const initMax = getMaxAddable(batches[selectedIdx]);

  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">📦 Select Stock Price Batch &amp; Qty</h3>
        <small class="muted"><b>${esc(item.Name)}</b> has ${batches.length} active stock batches with different prices</small>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="display:flex; flex-direction:column; gap:10px; margin-top:8px;" id="batchPickerList">
      ${batches.map((b, idx) => {
        const inCart = getInCart(b);
        const left = getMaxAddable(b);
        return `
        <button type="button" class="batch-pick-card ${idx === selectedIdx ? 'active' : ''}" data-bidx="${idx}" style="${left <= 0 ? 'opacity:0.6;' : ''}">
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="batch-pick-num">${idx + 1}</span>
            <div style="text-align:left;">
              <div style="font-weight:800; font-size:14.5px; color:var(--text-main);">
                ${esc(b.BatchNo || 'Stock Batch')}
              </div>
              <small class="muted">
                ${b.Supplier ? `Supplier: ${esc(b.Supplier)} · ` : ''}Cost: ${fmt(b.CostPrice)} · Available: <b style="color:${left > 0 ? '#10b981' : '#ef4444'};">${b.RemainingQty} pcs</b>${inCart > 0 ? ` · In Cart: <b>${inCart}</b> (Left: <b>${left}</b>)` : ''}
              </small>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:18px; font-weight:900; color:var(--brand);">${fmt(b.SellingPrice)}</div>
            <small class="muted">${left > 0 ? `↑/↓ Select · Press ${idx + 1}` : 'Max in cart'}</small>
          </div>
        </button>
      `;
      }).join('')}
    </div>

    <!-- Quantity Selector & Live Total -->
    <div style="margin-top:14px; padding:12px 14px; border-radius:12px; background:var(--bg-card-subtle); border:1.5px solid var(--border-card); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <span style="font-weight:800; font-size:13.5px;">Quantity:</span>
        <div class="qty-stepper">
          <button type="button" class="qty-step-btn" id="bpQtyMinus">−</button>
          <input type="number" id="bpQtyInput" min="${initMax > 0 ? 1 : 0}" max="${initMax}" value="${initMax > 0 ? 1 : 0}" class="qty-input-box" style="width:62px; font-weight:900;">
          <button type="button" class="qty-step-btn" id="bpQtyPlus">+</button>
        </div>
        <div style="display:flex; gap:5px;">
          ${[1, 2, 5, 10].map(q => `<button type="button" class="btn btn-sm btn-ghost bp-quick-qty" data-q="${q}" style="min-width:34px; font-weight:800;">${q}</button>`).join('')}
        </div>
        <small id="bpMaxHint" class="muted" style="font-size:11.5px; font-weight:700;">Max: ${initMax} pcs</small>
      </div>
      <div style="text-align:right;">
        <div class="muted" style="font-size:11px; font-weight:700;">LINE TOTAL</div>
        <div id="bpLineTotal" style="font-size:19px; font-weight:900; color:var(--brand);">${fmt((batches[selectedIdx]?.SellingPrice || 0) * (initMax > 0 ? 1 : 0))}</div>
      </div>
    </div>

    <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
      <small class="muted" style="font-size:11.5px;">⌨️ <b>↑ / ↓</b> Batch · <b>+ / −</b> (or type) Qty · <b>Enter</b> Add to Bill · <b>Esc</b> Cancel</small>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn btn-ghost" data-x>Cancel</button>
        <button type="button" class="btn btn-primary" id="bpConfirmBtn">✓ Add to Bill (Enter)</button>
      </div>
    </div>
  `);

  const cards = Array.from(m.querySelectorAll('.batch-pick-card'));
  const qtyInput = m.querySelector('#bpQtyInput');
  const lineTotalEl = m.querySelector('#bpLineTotal');
  const maxHintEl = m.querySelector('#bpMaxHint');
  const confirmBtn = m.querySelector('#bpConfirmBtn');
  const quickBtns = Array.from(m.querySelectorAll('.bp-quick-qty'));

  const syncQtyAndTotal = (showStockWarn = false) => {
    const b = batches[selectedIdx];
    const maxQ = getMaxAddable(b);
    const raw = parseInt(qtyInput.value, 10);
    if (maxQ <= 0) {
      qty = 0;
      qtyInput.min = 0;
      qtyInput.max = 0;
      qtyInput.value = 0;
      qtyInput.disabled = true;
      confirmBtn.disabled = true;
      confirmBtn.textContent = 'Max Stock in Cart';
      maxHintEl.textContent = '0 left to add';
      maxHintEl.style.color = '#ef4444';
    } else {
      qtyInput.disabled = false;
      confirmBtn.disabled = false;
      confirmBtn.textContent = '✓ Add to Bill (Enter)';
      if (showStockWarn && raw > maxQ) {
        toast(`Only ${maxQ} pcs available in this batch!`, 1);
      }
      qty = Math.max(1, Math.min(maxQ, isNaN(raw) ? 1 : raw));
      qtyInput.min = 1;
      qtyInput.max = maxQ;
      qtyInput.value = qty;
      maxHintEl.textContent = `Max: ${maxQ} pcs`;
      maxHintEl.style.color = '';
    }
    quickBtns.forEach(qb => {
      const qv = parseInt(qb.dataset.q, 10);
      qb.disabled = qv > maxQ;
      qb.style.opacity = qv > maxQ ? '0.4' : '1';
    });
    lineTotalEl.textContent = fmt((+b?.SellingPrice || 0) * qty);
  };

  const updateSelection = (newIdx) => {
    selectedIdx = (newIdx + batches.length) % batches.length;
    cards.forEach((c, i) => {
      c.classList.toggle('active', i === selectedIdx);
      if (i === selectedIdx) c.scrollIntoView({ block: 'nearest' });
    });
    syncQtyAndTotal(false);
  };

  const cleanup = () => { document.removeEventListener('keydown', keyHandler, true); };
  const closeAndCleanup = () => {
    cleanup();
    m.close();
    $('#q')?.focus();
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = closeAndCleanup);

  const confirmPick = () => {
    const b = batches[selectedIdx];
    if (!b) return;
    syncQtyAndTotal(true);
    const maxQ = getMaxAddable(b);
    if (maxQ <= 0 || qty <= 0) {
      toast(t('notEnough'), 1);
      return;
    }
    const finalQty = Math.min(qty, maxQ);
    closeAndCleanup();
    onPick(b, finalQty);
  };

  cards.forEach(btn => {
    btn.onclick = () => {
      updateSelection(parseInt(btn.dataset.bidx, 10));
      if (!qtyInput.disabled) { qtyInput.focus(); qtyInput.select(); }
    };
    btn.ondblclick = () => {
      updateSelection(parseInt(btn.dataset.bidx, 10));
      confirmPick();
    };
  });

  m.querySelector('#bpQtyMinus').onclick = () => { qtyInput.value = Math.max(1, qty - 1); syncQtyAndTotal(false); };
  m.querySelector('#bpQtyPlus').onclick = () => { qtyInput.value = qty + 1; syncQtyAndTotal(true); };
  quickBtns.forEach(btn => {
    btn.onclick = () => { qtyInput.value = btn.dataset.q; syncQtyAndTotal(true); };
  });
  qtyInput.oninput = () => {
    const b = batches[selectedIdx];
    const maxQ = getMaxAddable(b);
    const v = parseInt(qtyInput.value, 10);
    if (!isNaN(v)) {
      if (v > maxQ) {
        qtyInput.value = maxQ;
        qty = maxQ;
        toast(`Only ${maxQ} pcs available in this batch!`, 1);
      } else if (v >= 1) {
        qty = v;
      }
      lineTotalEl.textContent = fmt((+b?.SellingPrice || 0) * Math.max(0, qty));
    }
  };
  qtyInput.onblur = () => syncQtyAndTotal(false);
  confirmBtn.onclick = confirmPick;

  const keyHandler = (e) => {
    const inQty = document.activeElement === qtyInput;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeAndCleanup();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      updateSelection(selectedIdx + 1);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      updateSelection(selectedIdx - 1);
      return;
    }
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      e.stopPropagation();
      qtyInput.value = qty + 1;
      syncQtyAndTotal(true);
      return;
    }
    if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      e.stopPropagation();
      qtyInput.value = Math.max(1, qty - 1);
      syncQtyAndTotal(false);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      confirmPick();
      return;
    }
    if (!inQty) {
      if (e.key === 'ArrowRight') {
        e.preventDefault(); e.stopPropagation();
        qtyInput.value = qty + 1; syncQtyAndTotal(true);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault(); e.stopPropagation();
        qtyInput.value = Math.max(1, qty - 1); syncQtyAndTotal(false);
        return;
      }
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= batches.length) {
        e.preventDefault();
        e.stopPropagation();
        updateSelection(num - 1);
      }
    }
  };

  setTimeout(() => {
    if (!document.body.contains(m)) return;
    document.addEventListener('keydown', keyHandler, true);
    updateSelection(selectedIdx);
    if (!qtyInput.disabled) {
      qtyInput.focus();
      qtyInput.select();
    }
  }, 10);
}

