/* ---------- Super Admin Bank Details Modal (For Customer Transfers) ---------- */
function showBankModal() {
  const b = sub?.bankDetails || {};
  const m = modal(`
    <div class="modal-header">
      <h3 class="modal-title">💳 ${t('superAdminBankDetails')}</h3>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <!-- Purple Credit Card inside Modal -->
    <div class="superadmin-credit-card" style="margin: 12px 0;">
      <div class="card-hologram-shine"></div>
      <div class="card-top-row">
        <span class="card-brand-label">SUPER ADMIN / VENDOR ACCOUNT</span>
        <span class="card-subscription-tag">${t('dueTag')}</span>
      </div>
      <div class="card-number-row">
        <span id="modalCardNo">${esc(b.accNumber || '8030194935')}</span>
        <button type="button" class="btn-card-copy" id="modalCopyBtn">
          <svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>${t('copy')}</span>
        </button>
      </div>
      <div class="card-bottom-row">
        <div>
          <div style="font-size:9.5px; opacity:0.8;">ACCOUNT HOLDER</div>
          <div class="card-holder-name">${esc(b.accName || 'H.A AMAN MANTHIRA HAPUARACHCHI')}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:9.5px; opacity:0.8;">BANK & BRANCH</div>
          <b>${esc(b.bankName || 'Commercial Bank')}</b> · <span>${esc(b.bankBranch || 'Gampaha')}</span>
        </div>
      </div>
    </div>

    <div class="bank-info-meta-list">
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('bankName')}:</span>
        <span class="bank-meta-val">${esc(b.bankName || 'Commercial Bank')}</span>
      </div>
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('accName')}:</span>
        <span class="bank-meta-val">${esc(b.accName || 'H.A Aman Manthira Hapuarachchi')}</span>
      </div>
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('accNumber')}:</span>
        <span class="bank-meta-val" style="font-family:monospace; font-size:14px; color:var(--brand);">${esc(b.accNumber || '8030194935')}</span>
      </div>
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('bankBranch')}:</span>
        <span class="bank-meta-val">${esc(b.bankBranch || 'Gampaha')}</span>
      </div>
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('bankNotes')}:</span>
        <span class="bank-meta-val" style="font-size:11.5px; color:var(--text-muted);">${esc(b.bankNotes || 'Please WhatsApp transfer slip with your store name and receipt invoice.')}</span>
      </div>
    </div>

    <div class="modal-actions">
      <button class="btn btn-primary" data-x>${t('close')}</button>
    </div>
  `);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  m.querySelector('#modalCopyBtn').onclick = () => {
    navigator.clipboard.writeText((b.accNumber || '8030194935').replace(/\s+/g, ''));
    toast(t('copied'));
  };
}

/* ---------- Activation / Renewal Code Modal ---------- */
function showCodeModal() {
  const m = modal(`
    <div class="modal-header">
      <h3 class="modal-title">🔑 ${t('enterCode')}</h3>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="padding:14px 0 6px;">
      <div style="background:var(--brand-light); border-radius:12px; padding:12px 14px; margin-bottom:14px; display:flex; align-items:center; gap:10px;">
        <span style="font-size:20px;">🛡️</span>
        <div>
          <b style="font-size:13px; color:var(--text-main);">${t('activationCode')}</b>
          <p class="small muted" style="margin:2px 0 0; font-size:11.5px;">Enter the 10-digit code from your vendor to instantly renew your monthly subscription and prevent terminal interruption.</p>
        </div>
      </div>

      <form id="modalCodeForm" style="display:flex; flex-direction:column; gap:12px;">
        <label>
          <span style="font-size:12px; font-weight:700; margin-bottom:6px; display:block;">10-Digit Renewal Code:</span>
          <input id="modalCodeInp" name="code" maxlength="12" placeholder="e.g. B1K1P1A9X7" style="font-family:monospace; font-weight:800; font-size:16px; letter-spacing:2px; text-transform:uppercase; text-align:center; padding:11px;" required autocomplete="off">
        </label>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:8px;">
          <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
          <button type="submit" class="btn btn-primary" id="modalCodeBtn">${t('activateCode')}</button>
        </div>
      </form>
    </div>
  `);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  m.querySelector('#modalCodeForm').onsubmit = async e => {
    e.preventDefault();
    const inp = m.querySelector('#modalCodeInp');
    const code = (inp.value || '').trim();
    if (!code) return;
    const btn = m.querySelector('#modalCodeBtn');
    btn.disabled = true;
    btn.textContent = 'Verifying…';
    try {
      const res = await call('sub:redeemCode', { code });
      m.close();
      toast(t('codeSuccess', { p: res.period }));
      await refreshSub();
      if (tab === 'dashboard') vDashboard();
    } catch (err) {
      toast(err.message, 1);
      btn.disabled = false;
      btn.textContent = t('activateCode');
      await refreshSub();
    }
  };
}


/* ---------- Boot, Auth, Lock & Subscription ---------- */
const screen = id => ['login', 'lock', 'app'].forEach(s => $('#' + s).classList.toggle('hide', s !== id));

function populateLockBankDetails() {
  if (!sub) return;
  const isTamper = sub.state === 'tamper_locked' || sub.tamperLocked;

  // Security Fraud Lockdown Banner & Code Form toggle
  const tamperBanner = $('#tamperLockBanner');
  const codeForm = $('#lockCodeForm');
  const statusBadge = $('#lkStatusBadge');
  const mainTitle = $('#lkMainTitle');
  const descText = $('#lkDescText');
  const attemptWarning = $('#attemptWarning');

  if (isTamper) {
    if (tamperBanner) tamperBanner.classList.remove('hide');
    if (codeForm) codeForm.classList.add('hide');
    if (statusBadge) {
      statusBadge.textContent = 'SECURITY LOCKDOWN';
      statusBadge.style.color = 'var(--bad)';
    }
    if (mainTitle) mainTitle.textContent = 'Terminal Fraud Protection Active';
    if (descText) descText.textContent = 'Multiple unauthorized code attempts detected. Code entry has been permanently locked to prevent cheating. Super Admin Aman Manthira Hapuarachchi must verify identity to unlock.';
  } else {
    if (tamperBanner) tamperBanner.classList.add('hide');
    if (codeForm) codeForm.classList.remove('hide');
    if (statusBadge) {
      statusBadge.textContent = t('suspended');
      statusBadge.style.color = '';
    }
    if (mainTitle) mainTitle.textContent = 'Subscription Payment Required';
    if (descText) descText.textContent = t('suspendedMsg');

    // Show attempt warning if any failed attempts exist
    if (attemptWarning) {
      if (sub.failedAttempts > 0) {
        attemptWarning.classList.remove('hide');
        attemptWarning.textContent = `⚠️ Security Warning: ${sub.failedAttempts} of 3 invalid attempts. (${sub.attemptsLeft} attempt${sub.attemptsLeft > 1 ? 's' : ''} left before security fraud lockout)`;
      } else {
        attemptWarning.classList.add('hide');
      }
    }
  }

  const b = sub.bankDetails;
  if (!b) return;
  $('#lkBankName').textContent = b.bankName || 'Commercial Bank';
  $('#lkAccName').textContent = (b.accName || 'H.A AMAN MANTHIRA HAPUARACHCHI').toUpperCase();
  $('#lkAccNo').textContent = b.accNumber || '8030194935';
  $('#lkBankBranch').textContent = b.bankBranch || 'Gampaha';
  $('#lkCopyBtn').onclick = () => {
    navigator.clipboard.writeText((b.accNumber || '8030194935').replace(/\s+/g, ''));
    toast(t('copied'));
  };
}

async function boot() {
  document.querySelectorAll('.modal-backdrop').forEach(m => m.remove());
  try {
    sub = await call('sub:status');
  } catch (e) {
    return toast(e.message, 1);
  }
  populateLockBankDetails();
  if (sub.subEnabled && (sub.state === 'locked' || sub.state === 'tamper_locked' || sub.tamperLocked)) return screen('lock');
  me ? startApp() : screen('login');
}

$('#loginForm').onsubmit = async e => {
  e.preventDefault();
  try {
    me = await call('auth:login', Object.fromEntries(new FormData(e.target)));
    e.target.reset();
    tab = me.role === C ? 'pos' : 'dashboard';
    startApp();
  } catch (x) {
    toast(x.message, 1);
  }
};

$('#togglePass').onclick = () => {
  const inp = $('#loginPass');
  inp.type = inp.type === 'password' ? 'text' : 'password';
};

$('#lockForm').onsubmit = async e => {
  e.preventDefault();
  try {
    await call('sub:override', Object.fromEntries(new FormData(e.target)));
    e.target.reset();
    toast('Terminal unlocked by Super Admin Aman Manthira Hapuarachchi');
    await boot();
  } catch (x) {
    toast(x.message, 1);
  }
};

const lcf = $('#lockCodeForm');
if (lcf) {
  lcf.onsubmit = async e => {
    e.preventDefault();
    const inp = $('#lockActivationCode');
    const code = (inp.value || '').trim();
    if (!code) return;
    const btn = $('#lockCodeSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Verifying…';
    try {
      const res = await call('sub:redeemCode', { code });
      toast(t('codeSuccess', { p: res.period }));
      inp.value = '';
      await boot();
    } catch (x) {
      toast(x.message, 1);
      btn.disabled = false;
      btn.textContent = t('activateCode');
      await refreshSub();
    }
  };
}

$('#logout').onclick = async () => {
  await call('auth:logout');
  me = null;
  cart = [];
  clearInterval(poll);
  if (typeof clearBirthdaySystem === 'function') clearBirthdaySystem();
  screen('login');
};

/* Top Banner Notification near the 25th */
function banner() {
  const b = $('#banner');
  if (!sub || !sub.subEnabled || (sub.state !== 'warning' && sub.state !== 'locked')) return b.classList.add('hide');

  const d = sub.daysLeft;
  const when = d > 0 ? t('inDays', { n: d }) : d === 0 ? t('today') : t('agoDays', { n: -d });
  b.className = 'payment-alert-banner';
  b.innerHTML = `
    <div class="banner-left-info">
      <span>🔔</span>
      <span>${t('bannerDue', { fee: fmt(sub.fee), date: sub.due || '25th' })} (${when})</span>
    </div>
    <div style="display:flex; gap:8px; align-items:center;">
      <button class="banner-view-bank-btn" id="bannerCodeBtn" style="background:var(--brand); color:#fff; border:none; font-weight:700;">🔑 ${t('enterCode')}</button>
      <button class="banner-view-bank-btn" id="bannerBankBtn">${t('viewBankDetails')}</button>
    </div>
  `;
  b.querySelector('#bannerBankBtn').onclick = showBankModal;
  b.querySelector('#bannerCodeBtn').onclick = showCodeModal;
}

async function refreshSub() {
  try {
    sub = await call('sub:status');
    populateLockBankDetails();
    banner();
    if (sub.subEnabled && (sub.state === 'locked' || sub.state === 'tamper_locked' || sub.tamperLocked)) boot();
  } catch {}
}

const SYSTEM_MODULES = [
  { key: 'pos', name: 'POS Terminal', desc: 'Cashier checkout, rapid barcode billing, discounts & receipts', icon: ICON.pos },
  { key: 'dashboard', name: 'Dashboard Overview', desc: 'Summary metrics, sales KPIs, revenue wave charts & alerts', icon: ICON.dashboard },
  { key: 'items', name: 'Inventory & Items', desc: 'Product catalog, pricing, category management & stock levels', icon: ICON.items },
  { key: 'discounts', name: 'Seasonal Discounts', desc: 'Christmas, Sinhala Avurudu & item/category promotions with date ranges', icon: ICON.discounts },
  { key: 'grn', name: 'Goods Received Note (GRN)', desc: 'Supplier stock entry, batch tracking & purchase costs', icon: ICON.grn },
  { key: 'reports', name: 'Financial & Sales Reports', desc: 'Daily revenue, item-wise sales and cashier performance', icon: ICON.reports },
  { key: 'receipts', name: 'Receipt Settings', desc: 'Thermal printer 58mm/80mm format, header & footer design', icon: ICON.receipts },
  { key: 'backup', name: 'Database Backup', desc: 'Hourly automated backups, custom storage path & manual snapshot', icon: ICON.backup },
  { key: 'birthdays', name: 'Staff Birthdays', desc: 'Birthday wishes, 3 PM cake reminders & celebration previews', icon: ICON.birthdays },
  { key: 'help', name: 'User Guide & Help', desc: 'Step-by-step cashier tutorials, shortcuts & operations guide', icon: ICON.help }
];

function userHasPerm(k) {
  if (!me) return false;
  // User Guide & Help is open to all staff and roles
  if (k === 'help') return true;
  // Super Admin always has full master access to everything
  if (me.role === A) return true;
  // User accounts management & subscription settings are restricted to Super Admin only by default
  if (k === 'users' || k === 'subs') return me.role === A;
  if (k === 'backup') return me.role === A || me.role === M;

  if (me.permissions) {
    const list = me.permissions.split(',').map(s => s.trim().toLowerCase());
    return list.includes(k.toLowerCase());
  }
  // Role defaults when no custom permissions are set
  if (me.role === M) return ['dashboard', 'pos', 'items', 'discounts', 'grn', 'reports', 'receipts', 'backup', 'birthdays'].includes(k);
  if (me.role === C) return ['pos', 'dashboard'].includes(k);
  return false;
}


function shell() {
  $('#av').textContent = me.fullName.trim().charAt(0).toUpperCase();
  $('#uname').textContent = me.fullName;
  $('#urole').textContent = t(me.role);
  $('#userGreeting').textContent = `Hello, ${me.fullName.split(' ')[0]}!`;

  $('#nav').innerHTML = Object.entries(TABS)
    .filter(([k]) => userHasPerm(k))
    .map(([k, v]) => `
      <button data-t="${k}" class="nav-item-btn ${k === tab ? 'on' : ''}" title="${t(k)}">
        <svg viewBox="0 0 24 24">${ICON[k]}</svg>
        <span>${t(k)}</span>
        ${v[1] && k === tab ? `<span class="nav-badge-pill">${v[1]}</span>` : ''}
      </button>
    `).join('');
}

function changeSelfPasswordModal() {
  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">${t('changePassword')}</h3>
        <span class="muted small">${esc(me.fullName)} (@${esc(me.username)})</span>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form class="auth-form" style="margin-top:14px; display:flex; flex-direction:column; gap:14px;">
      <label class="field-wrap">
        <span class="field-label">${t('currentPassword')} *</span>
        <input name="currentPassword" type="password" required placeholder="Enter current password" autocomplete="current-password">
      </label>
      <label class="field-wrap">
        <span class="field-label">${t('newPassword')} *</span>
        <input name="newPassword" id="selfNewPwd" type="password" minlength="6" required placeholder="At least 6 characters" autocomplete="new-password">
      </label>
      <label class="field-wrap">
        <span class="field-label">${t('confirmPassword')} *</span>
        <input name="confirmPassword" id="selfConfPwd" type="password" minlength="6" required placeholder="Confirm new password" autocomplete="new-password">
      </label>
      <div style="display:flex; align-items:center; gap:8px;">
        <input type="checkbox" id="showSelfPwdToggle" style="accent-color:var(--brand); cursor:pointer;">
        <label for="showSelfPwdToggle" class="small muted" style="cursor:pointer; user-select:none;">Show passwords</label>
      </div>
      <div class="modal-actions" style="margin-top:14px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${t('changePassword')}</button>
      </div>
    </form>
  `);
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  const showToggle = m.querySelector('#showSelfPwdToggle');
  const p1 = m.querySelector('#selfNewPwd');
  const p2 = m.querySelector('#selfConfPwd');
  showToggle.onchange = () => {
    const ty = showToggle.checked ? 'text' : 'password';
    p1.type = ty;
    p2.type = ty;
  };
  m.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (data.newPassword !== data.confirmPassword) {
      toast(t('passMismatch') || 'Passwords do not match', 1);
      return;
    }
    if (data.newPassword.length < 6) {
      toast(t('passMinLength') || 'Password must be at least 6 characters', 1);
      return;
    }
    try {
      await call('auth:changePassword', {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword
      });
      m.close();
      toast(t('passUpdated') || 'Password changed successfully!');
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

function startApp() {
  screen('app');
  applyStatic();
  if (!userHasPerm(tab)) {
    tab = Object.keys(TABS).find(k => userHasPerm(k)) || 'pos';
  }
  shell();
  banner();
  if (typeof initBirthdaySystem === 'function') initBirthdaySystem();
  $('#nav').onclick = e => {
    const b = e.target.closest('button');
    if (b) go(b.dataset.t);
  };
  const selfPwdBtn = $('#btnChangeMyPwd');
  if (selfPwdBtn) selfPwdBtn.onclick = e => { e.stopPropagation(); changeSelfPasswordModal(); };
  const userCard = $('#userProfileCard');
  if (userCard) userCard.onclick = () => changeSelfPasswordModal();

  const btnToggleSide = $('#btnToggleSidebar');
  if (btnToggleSide) {
    btnToggleSide.onclick = () => {
      const isComp = $('#app').classList.toggle('sidebar-compact');
      localStorage.setItem('sidebar_compact', isComp ? '1' : '0');
    };
  }
  if (localStorage.getItem('sidebar_compact') === '1') {
    $('#app').classList.add('sidebar-compact');
  }

  clearInterval(poll);
  poll = setInterval(refreshSub, 6e5);
  go(tab);
}

async function go(k) {
  if (!userHasPerm(k)) {
    const firstAllowed = Object.keys(TABS).find(x => userHasPerm(x));
    if (firstAllowed && firstAllowed !== k) return go(firstAllowed);
    toast('Access denied: Insufficient permissions', 1);
    return;
  }
  tab = k;
  const viewEl = $('#view');
  if (viewEl) {
    viewEl.classList.toggle('view-pos-mode', k === 'pos');
  }
  shell();
  try {
    await TABS[k][0]();
  } catch (e) {
    toast(e.message, 1);
  }
}

