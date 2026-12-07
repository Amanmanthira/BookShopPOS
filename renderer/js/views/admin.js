/* ==========================================================================
   VIEW 6: USERS (RBAC & GRANULAR PERMISSIONS)
   ========================================================================== */
function userPasswordModal(u) {
  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">🔑 Reset Staff Password</h3>
        <span class="muted small">Changing password for <b>${esc(u.Username)}</b> (${esc(u.FullName)})</span>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form class="auth-form" style="margin-top:14px; display:flex; flex-direction:column; gap:14px;">
      <label class="field-wrap">
        <span class="field-label">${t('newPassword')} *</span>
        <input name="newPassword" id="usrNewPwd" type="password" minlength="6" required placeholder="Minimum 6 characters" autocomplete="new-password">
      </label>
      <label class="field-wrap">
        <span class="field-label">${t('confirmPassword')} *</span>
        <input name="confirmPassword" id="usrConfPwd" type="password" minlength="6" required placeholder="Re-type new password" autocomplete="new-password">
      </label>
      <div style="display:flex; align-items:center; gap:8px;">
        <input type="checkbox" id="showPwdToggle" style="accent-color:var(--brand); cursor:pointer;">
        <label for="showPwdToggle" class="small muted" style="cursor:pointer; user-select:none;">Show passwords</label>
      </div>
      <div class="modal-actions" style="margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">Update Password</button>
      </div>
    </form>
  `);
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  const showToggle = m.querySelector('#showPwdToggle');
  const p1 = m.querySelector('#usrNewPwd');
  const p2 = m.querySelector('#usrConfPwd');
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
      await call('users:changePassword', { id: u.Id, newPassword: data.newPassword });
      m.close();
      toast(`Password for ${u.Username} updated successfully!`);
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

function userEditModal(u = {}) {
  const isEdit = !!u.Id;
  const currentRole = u.Role || C;
  let initialPerms = [];
  if (u.Permissions) {
    initialPerms = u.Permissions.split(',').map(s => s.trim().toLowerCase());
  } else if (isEdit) {
    if (u.Role === M) initialPerms = ['dashboard', 'pos', 'items', 'grn', 'reports', 'receipts'];
    else if (u.Role === C) initialPerms = ['pos', 'dashboard'];
    else if (u.Role === A) initialPerms = SYSTEM_MODULES.map(m => m.key);
  } else {
    initialPerms = ['pos', 'dashboard'];
  }

  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">${isEdit ? 'Edit Staff User & System Permissions' : 'Create New Staff User'}</h3>
        <span class="muted small">${isEdit ? `Updating account for <b>${esc(u.Username)}</b>` : 'Add cashier, store manager or admin staff'}</span>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form class="auth-form" style="margin-top:14px; display:flex; flex-direction:column; gap:16px;">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <label class="field-wrap">
          <span class="field-label">${t('username')} *</span>
          <input name="username" type="text" value="${esc(u.Username || '')}" required placeholder="e.g. kasun" ${isEdit ? '' : 'autofocus'}>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('fullName')} *</span>
          <input name="fullName" type="text" value="${esc(u.FullName || '')}" required placeholder="e.g. Kasun Perera">
        </label>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <label class="field-wrap">
          <span class="field-label">${t('role')}</span>
          <select name="role" id="userRoleSelect">
            <option value="${C}" ${currentRole === C ? 'selected' : ''}>${t(C)}</option>
            <option value="${M}" ${currentRole === M ? 'selected' : ''}>${t(M)}</option>
            <option value="${A}" ${currentRole === A ? 'selected' : ''}>${t(A)}</option>
          </select>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('active')}</span>
          <select name="active">
            <option value="Yes" ${u.Active !== false ? 'selected' : ''}>Active</option>
            <option value="No" ${u.Active === false ? 'selected' : ''}>Disabled</option>
          </select>
        </label>
      </div>

      <label class="field-wrap">
        <span class="field-label">${t('password')} ${isEdit ? '<span class="muted small">(Leave blank to keep unchanged)</span>' : '* (min 6 characters)'}</span>
        <input name="password" type="password" minlength="${isEdit ? '0' : '6'}" ${isEdit ? '' : 'required'} placeholder="${isEdit ? 'Leave blank to keep current password' : 'Enter login password'}">
      </label>

      <!-- Granular System Permissions Section -->
      <div class="perms-container">
        <div class="perms-header">
          <div>
            <div style="font-size:13px; font-weight:800; color:var(--text-main); display:flex; align-items:center; gap:6px;">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <span>System Permissions & Feature Access</span>
            </div>
            <span class="muted small">Grant or restrict specific module access for this user</span>
          </div>
          <div class="perms-presets">
            <button type="button" class="perms-preset-btn" id="presetCashier">Cashier Default</button>
            <button type="button" class="perms-preset-btn" id="presetManager">Manager Default</button>
            <button type="button" class="perms-preset-btn" id="presetAll">All Features</button>
            <button type="button" class="perms-preset-btn" id="presetNone">Clear</button>
          </div>
        </div>

        <div id="superAdminNotice" class="hide" style="padding:10px 14px; background:rgba(124,58,237,0.08); border:1px solid rgba(124,58,237,0.2); border-radius:10px; font-size:12px; color:var(--brand); font-weight:700;">
          👑 Super Admin accounts always have master access to all features, settings and users.
        </div>

        <div class="perms-grid" id="permsGrid">
          ${SYSTEM_MODULES.map(m => `
            <label class="perm-card-label">
              <input type="checkbox" name="perms" value="${m.key}" ${initialPerms.includes(m.key) ? 'checked' : ''}>
              <div class="perm-card-info">
                <span class="perm-card-title">${m.name}</span>
                <span class="perm-card-desc">${m.desc}</span>
              </div>
            </label>
          `).join('')}
        </div>
      </div>

      <div class="modal-actions" style="margin-top:10px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Create User'}</button>
      </div>
    </form>
  `, true);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  const roleSelect = m.querySelector('#userRoleSelect');
  const notice = m.querySelector('#superAdminNotice');
  const checkBoxes = () => [...m.querySelectorAll('input[name="perms"]')];

  const updateRoleUI = () => {
    const isSA = roleSelect.value === A;
    notice.classList.toggle('hide', !isSA);
    if (isSA) {
      checkBoxes().forEach(cb => cb.checked = true);
    }
  };
  roleSelect.onchange = updateRoleUI;
  updateRoleUI();

  m.querySelector('#presetCashier').onclick = () => {
    checkBoxes().forEach(cb => cb.checked = ['pos', 'dashboard'].includes(cb.value));
  };
  m.querySelector('#presetManager').onclick = () => {
    checkBoxes().forEach(cb => cb.checked = ['pos', 'dashboard', 'items', 'grn', 'reports', 'receipts'].includes(cb.value));
  };
  m.querySelector('#presetAll').onclick = () => {
    checkBoxes().forEach(cb => cb.checked = true);
  };
  m.querySelector('#presetNone').onclick = () => {
    checkBoxes().forEach(cb => cb.checked = false);
  };

  m.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const selectedPerms = checkBoxes().filter(cb => cb.checked).map(cb => cb.value).join(',');
    const pwd = (fd.get('password') || '').trim();
    if (!isEdit && (!pwd || pwd.length < 6)) {
      toast(t('passMinLength') || 'Password must be at least 6 characters', 1);
      return;
    }
    if (isEdit && pwd && pwd.length < 6) {
      toast(t('passMinLength') || 'Password must be at least 6 characters', 1);
      return;
    }
    try {
      await call('users:save', {
        id: u.Id,
        username: fd.get('username'),
        fullName: fd.get('fullName'),
        role: fd.get('role'),
        active: fd.get('active') === 'Yes',
        password: pwd || undefined,
        permissions: selectedPerms
      });
      if (isEdit && me && me.id === u.Id) {
        me.fullName = fd.get('fullName');
        me.role = fd.get('role');
        me.permissions = selectedPerms;
        shell();
      }
      m.close();
      toast('User and permissions saved successfully!');
      vUsers();
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

async function vUsers() {
  const us = await call('users:list');
  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800; display:flex; align-items:center; gap:8px;">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2">${ICON.users}</svg>
          <span>${t('users')} & System Permissions</span>
        </h2>
        <span class="muted small">Staff accounts, granular feature permissions & password control (Super Admin Only)</span>
      </div>
      <button class="btn btn-primary" id="nu" style="display:flex; align-items:center; gap:6px;">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        <span>${t('newUser')}</span>
      </button>
    </div>

    <div class="table-card" id="userTbl">
      <table>
        <thead>
          <tr>
            <th>User Account</th>
            <th>Role</th>
            <th>Assigned System Permissions</th>
            <th>Status</th>
            <th style="text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${us.map(u => {
            const isSA = u.Role === A;
            const permsList = u.Permissions ? u.Permissions.split(',').map(s => s.trim().toLowerCase()) : (
              u.Role === M ? ['dashboard', 'pos', 'items', 'grn', 'reports', 'receipts'] :
              u.Role === C ? ['pos', 'dashboard'] : ['*']
            );
            return `
              <tr>
                <td>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <div class="user-avatar-circle" style="width:34px; height:34px; font-size:14px; background:var(--brand); color:#fff; border-radius:50%; display:grid; place-items:center; font-weight:800;">
                      ${esc(u.FullName || u.Username).charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style="font-weight:800; color:var(--text-main); font-size:13.5px;">${esc(u.Username)}</div>
                      <div class="muted small">${esc(u.FullName)}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="pill ${isSA ? 'info' : u.Role === M ? 'warn' : 'ok'}">${t(u.Role)}</span>
                </td>
                <td style="max-width:320px;">
                  ${isSA ? `
                    <span class="perm-badge-pill" style="background:rgba(124,58,237,0.12); color:var(--brand); border-color:rgba(124,58,237,0.3); font-weight:800;">
                      ★ Master Access (All Features)
                    </span>
                  ` : (
                    permsList.length ? permsList.map(p => {
                      const mod = SYSTEM_MODULES.find(m => m.key === p);
                      return `<span class="perm-badge-pill">${mod ? mod.name : p}</span>`;
                    }).join(' ') : `<span class="muted small">No permissions assigned</span>`
                  )}
                </td>
                <td>
                  <span class="pill ${u.Active ? 'ok' : 'no'}">${u.Active ? t('Yes') : t('No')}</span>
                </td>
                <td style="text-align:right;">
                  <div style="display:inline-flex; gap:6px;">
                    <button class="btn btn-sm btn-outline edit-user-btn" data-id="${u.Id}">Permissions & Edit</button>
                    <button class="btn btn-sm btn-ghost pwd-user-btn" data-id="${u.Id}" title="Reset Password" style="color:var(--brand); font-weight:700;">🔑 Password</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  $('#nu').onclick = () => userEditModal();
  $('#userTbl').onclick = e => {
    const editBtn = e.target.closest('.edit-user-btn');
    if (editBtn) {
      const u = us.find(x => x.Id === +editBtn.dataset.id);
      if (u) userEditModal(u);
      return;
    }
    const pwdBtn = e.target.closest('.pwd-user-btn');
    if (pwdBtn) {
      const u = us.find(x => x.Id === +pwdBtn.dataset.id);
      if (u) userPasswordModal(u);
      return;
    }
  };
}

/* ==========================================================================
   VIEW 7: SUBSCRIPTION & SUPER ADMIN'S BANK ACCOUNT CONFIGURATION
   ========================================================================== */
async function vSubs() {
  const [{ status: s, payments }, codesInfo] = await Promise.all([
    call('sub:overview'),
    call('sub:listCodes')
  ]);
  const isSub = s.subEnabled !== false;
  const label = !isSub 
    ? '💎 One-Time Lifetime License Active' 
    : { ok: t('stActive'), warning: t('stWarn'), locked: t('stLocked') }[s.state];
  const b = s.bankDetails || {};

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('subs')}</h2>
        <span class="muted small">Monthly software licensing, Super Admin bank account & activation codes</span>
      </div>
      <div style="display:flex; gap:10px;">
        <button class="btn btn-sm" id="btnBankCfg">${t('bankCfg')}</button>
        <button class="btn btn-sm" id="cfg">${t('feeCfg')}</button>
        <button class="btn btn-primary btn-sm" id="pay">${t('recPay')}</button>
      </div>
    </div>

    <!-- Project Licensing Model Switcher (Subscription vs One-Payment Lifetime License) -->
    <div class="panel-card" style="margin-bottom:20px; border:2px solid ${isSub ? 'var(--brand)' : 'var(--accent-lime)'}; background:radial-gradient(ellipse at top left, ${isSub ? 'rgba(91,82,249,0.08)' : 'rgba(16,185,129,0.08)'}, transparent 70%);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
        <div style="display:flex; align-items:center; gap:14px;">
          <div style="width:48px; height:48px; border-radius:14px; background:${isSub ? 'var(--brand-light)' : 'rgba(16,185,129,0.15)'}; display:grid; place-items:center; font-size:24px;">
            ${isSub ? '🔄' : '💎'}
          </div>
          <div>
            <div style="display:flex; align-items:center; gap:8px;">
              <h3 style="margin:0; font-size:16.5px; font-weight:800;">
                Project License Model: <span style="color:${isSub ? 'var(--brand)' : 'var(--accent-lime)'};">${isSub ? 'Monthly Subscription Mode (Default)' : 'One-Time Payment Lifetime License'}</span>
              </h3>
              <span class="pill ${isSub ? 'info' : 'ok'}" style="font-size:10px; font-weight:800;">
                ${isSub ? 'RECURRING MONTHLY' : 'ONE-TIME PROJECT'}
              </span>
            </div>
            <p class="muted small" style="margin:3px 0 0; font-size:12px;">
              ${isSub 
                ? 'System operates on monthly recurring billing. Vendor bank card details & renewal code boxes appear on the 25th of every month.' 
                : 'Subscription is TURNED OFF. This is a one-time payment project. Terminal will NEVER lock, and your personal bank card details are completely hidden from all other dashboards.'}
            </p>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:10px;">
          <div class="theme-switch-pill" style="padding:4px; height:auto; gap:4px;">
            <button type="button" class="theme-switch-btn ${isSub ? 'active' : ''}" id="btnModeSub" style="padding:7px 16px; font-size:12px; font-weight:700;">
              🔄 Monthly Subscription
            </button>
            <button type="button" class="theme-switch-btn ${!isSub ? 'active' : ''}" id="btnModeLifetime" style="padding:7px 16px; font-size:12px; font-weight:700; ${!isSub ? 'background:var(--accent-lime); color:#fff;' : ''}">
              💎 One-Time Lifetime License
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- License State Card -->
    <div class="fin-stat-card" style="margin-bottom:20px; border-left:5px solid ${!isSub ? 'var(--accent-lime)' : s.state === 'ok' ? 'var(--accent-lime)' : s.state === 'warning' ? 'var(--accent-amber)' : 'var(--bad)'};">
      <div>
        <div style="display:flex; align-items:center; gap:10px;">
          <h3 style="margin:0; font-size:18px;">${label}</h3>
          <span class="pill ${!isSub ? 'ok' : s.state === 'ok' ? 'ok' : s.state === 'warning' ? 'warn' : 'no'}">
            ${!isSub ? 'PERPETUAL LIFETIME' : s.state.toUpperCase()}
          </span>
          ${isSub ? `<span class="pill info">Free Month: ${s.freeMonth}</span>` : `<span class="pill ok">Zero Recurring Fees</span>`}
        </div>
        <p style="margin:8px 0 3px; font-size:13.5px;">
          📅 <b>${t('installDate')}</b>: <b style="color:var(--brand);">${s.installedOn || 'Not Set'}</b>
          ${isSub ? `· Free Installation Month: <b>${s.freeMonth}</b> (No codes or fees needed)` : `· <b>Permanent Lifetime Software Ownership Granted</b>`}
        </p>
        ${isSub ? `
          <p style="margin:3px 0 2px;">
            ${t('monthlyFee')}: <b>${fmt(s.fee)}</b> · ${t('dueDay')}: <b>${s.dueDay}</b> ${t('dayOfMonth')} · First Monthly Subscription Begins: <b style="color:var(--brand);">${s.nextDue || 'Next month'}</b>
          </p>
          <small class="muted">${t('freeMonthNote')}</small>
        ` : `
          <p style="margin:3px 0 2px; color:var(--accent-lime); font-weight:700;">
            ✓ Monthly fee collection disabled. No subscription codes or bank transfers required from client.
          </p>
          <small class="muted">You can switch this project back to Monthly Subscription mode at any time using the toggle above.</small>
        `}
      </div>
    </div>

    <!-- Database Backup Quick Summary Card -->
    <div class="panel-card" style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; background:radial-gradient(ellipse at top left, rgba(91,82,249,0.06), transparent 70%);">
      <div style="display:flex; align-items:center; gap:14px;">
        <div style="width:44px; height:44px; border-radius:12px; background:var(--brand-light); display:grid; place-items:center; font-size:22px;">
          💾
        </div>
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            <h4 style="margin:0; font-size:15px; font-weight:800;">Automated Hourly Database Backup: Active</h4>
            <span class="pill ok" style="font-size:10px; font-weight:800;">1 FILE / DAY</span>
          </div>
          <span class="muted small">Refreshes every hour into today's backup file. Safe-keeps all sales, stock & invoice data.</span>
        </div>
      </div>
      <button class="btn btn-sm btn-secondary" id="btnGoToBackup">📁 Configure Backup Settings</button>
    </div>

    <!-- Super Admin Bank Account Card (What customers see when payment is due) -->
    <div class="bank-showcase-panel" style="margin-bottom:24px;">
      <div class="panel-header-row">
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            <h3 class="panel-heading" style="margin:0;">💳 ${t('superAdminBankDetails')}</h3>
            ${!isSub ? `<span class="pill warn" style="font-size:10px; font-weight:700;">HIDDEN FROM CLIENT DASHBOARDS</span>` : ''}
          </div>
          <small class="muted">${isSub ? 'Customers and cashiers see this bank account on the 25th of every month to make payments.' : 'Because One-Time Lifetime License is active, cashiers and store owners do not see this bank card on their dashboard.'}</small>
        </div>
        <button class="btn btn-sm btn-primary" id="btnEditBank">Edit My Bank Details</button>
      </div>

      <div class="superadmin-credit-card">
        <div class="card-hologram-shine"></div>
        <div class="card-top-row">
          <span class="card-brand-label">SUPER ADMIN / VENDOR ACCOUNT</span>
          <span class="card-subscription-tag">${t('dueTag')}</span>
        </div>
        <div class="card-number-row">
          <span>${esc(b.accNumber || '8030194935')}</span>
          <button type="button" class="btn-card-copy" id="subsCopyBtn">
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
          <span class="bank-meta-val" style="font-family:monospace; color:var(--brand);">${esc(b.accNumber || '8030194935')}</span>
        </div>
        <div class="bank-meta-item">
          <span class="bank-meta-label">${t('bankBranch')}:</span>
          <span class="bank-meta-val">${esc(b.bankBranch || 'Gampaha')}</span>
        </div>
        <div class="bank-meta-item">
          <span class="bank-meta-label">${t('bankNotes')}:</span>
          <span class="bank-meta-val" style="font-size:12px; color:var(--text-muted);">${esc(b.bankNotes || 'Please send slip to WhatsApp')}</span>
        </div>
      </div>
    </div>

    <!-- Master Secret Pattern Activation System -->
    <div class="panel-card" style="margin-bottom:24px; border:1px solid rgba(91,82,249,0.3); background:radial-gradient(ellipse at top right, rgba(91,82,249,0.06), transparent 70%);">
      <div class="panel-header-row" style="flex-wrap:wrap; gap:12px;">
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            <h3 class="panel-heading" style="margin:0;">🔐 ${t('vendorCodes')}</h3>
            <span class="pill ok" style="font-size:10px; font-weight:800;">SUPER ADMIN ONLY</span>
          </div>
          <small class="muted">Instant 10-digit monthly renewal codes with anti-cheat protection & lifetime single-use tracking.</small>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="btn btn-primary btn-sm" id="btnGenSecretCode" style="font-weight:700; padding:7px 16px; gap:6px;">
            <span>⚡</span> Generate Fresh Secret Code
          </button>
        </div>
      </div>

      <!-- Secret Pattern Rule Explanation Box (Confidential to Aman) -->
      <div style="background:var(--bg-input); border-radius:12px; padding:14px 16px; margin-top:14px; border:1px dashed rgba(91,82,249,0.35);">
        <div style="font-size:12px; font-weight:800; color:var(--brand); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">
          🤫 Confidential Vendor Algorithm Rules:
        </div>
        <div style="font-size:12.5px; line-height:1.65; color:var(--text-main);">
          • <b>Code Format</b>: Exactly <b>10 alphanumeric characters</b> (letters & digits, uppercase/case-insensitive).<br>
          • <b>Secret Rule</b>: Must contain <b>exactly three '1' digits</b> and <b>exactly one 'A' letter</b> (e.g., <code style="background:var(--bg-card); padding:2px 6px; border-radius:4px; font-weight:700; color:var(--accent-lime);">B1K1P1A9X7</code>, <code style="background:var(--bg-card); padding:2px 6px; border-radius:4px; font-weight:700; color:var(--accent-lime);">19A41R7X1K</code>). You can create valid codes in your head anytime!<br>
          • <b>Anti-Cheat Fraud Lockdown</b>: If a customer attempts 3 random invalid codes, the terminal locks permanently in <b>Security Fraud Lockdown</b>.<br>
          • <b>Fraud Unlock</b>: Requires Super Admin password and full name: <b style="color:var(--brand);">Aman Manthira Hapuarachchi</b>.<br>
          • <b>Single-Use Protected</b>: When a code is redeemed, it is recorded in the SQL Server database so it can never be used again.
        </div>
      </div>

      <!-- Active Generated Code Showcase -->
      <div id="genResultCard" style="display:none; background:var(--bg-card); border-radius:12px; padding:16px 18px; margin-top:14px; border:1.5px solid var(--brand); box-shadow:0 8px 24px rgba(91,82,249,0.12);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="display:flex; align-items:center; gap:6px;">
              <span class="pill ok" style="font-size:10px; font-weight:800;">✓ FRESH CODE READY</span>
              <span class="small muted">Matches 3×'1' + 1×'A' pattern & unused in DB</span>
            </div>
            <div id="genDisplayCode" style="font-family:monospace; font-size:26px; font-weight:900; letter-spacing:3px; color:var(--brand); margin-top:6px;">
              ----------
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary" id="btnCopyGenCode" style="padding:7px 14px; font-weight:700;">
              📋 Copy Code
            </button>
            <button type="button" class="btn btn-sm" id="btnCopyWhatsAppMsg" style="padding:7px 14px; background:#25D366; color:#fff; border:none; font-weight:700; display:flex; align-items:center; gap:6px;">
              💬 Copy WhatsApp Text
            </button>
          </div>
        </div>
      </div>

      <!-- Lifetime Redeemed Codes History Section -->
      <div style="margin-top:20px; border-top:1px solid var(--border); padding-top:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
          <div>
            <h4 style="margin:0; font-size:14px; font-weight:800;">📜 Lifetime Redeemed Codes History (${codesInfo.codes ? codesInfo.codes.length : 0})</h4>
            <small class="muted">All codes successfully redeemed and permanently registered in the database.</small>
          </div>
          <input id="codeSearchInp" placeholder="Search redeemed code or period…" style="width:220px; height:32px; font-size:12px; padding:0 10px; border-radius:8px; border:1px solid var(--border); background:var(--bg-input); color:var(--text-main);">
        </div>

        <div id="codesGridContainer" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:10px; max-height:280px; overflow-y:auto; padding:4px 2px;">
        </div>
      </div>
    </div>

    <!-- Payments History Table -->
    <h3 style="margin:20px 0 12px; font-size:17px; font-weight:800;">${t('history')}</h3>
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>${t('periodC')}</th>
            <th>${t('amount')}</th>
            <th>${t('method')}</th>
            <th>${t('note')}</th>
            <th>${t('paidAt')}</th>
            <th>${t('by')}</th>
          </tr>
        </thead>
        <tbody>
          ${payments.map(p => `
            <tr>
              <td><b>${p.Period}</b></td>
              <td><b>${fmt(p.Amount)}</b></td>
              <td><span class="pill info">${esc(p.Method)}</span></td>
              <td><small class="muted">${esc(p.Note || '—')}</small></td>
              <td><small>${fd(p.PaidAt)}</small></td>
              <td><small>${esc(p.RecordedBy)}</small></td>
            </tr>
          `).join('') || `<tr><td colspan="6" class="muted" style="text-align:center; padding:24px;">${t('noData')}</td></tr>`}
        </tbody>
      </table>
    </div>
  `;

  // Secret Pattern Code Generator & Lifetime Redeemed List
  let latestGeneratedCode = '';

  const genBtn = $('#btnGenSecretCode');
  if (genBtn) {
    genBtn.onclick = async () => {
      try {
        genBtn.disabled = true;
        genBtn.innerHTML = '<span>⏳</span> Generating…';
        const res = await call('sub:generateSecretCode');
        latestGeneratedCode = res.code;
        const resultCard = $('#genResultCard');
        const display = $('#genDisplayCode');
        if (resultCard && display) {
          display.textContent = latestGeneratedCode;
          resultCard.style.display = 'block';
          resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        toast(`New Code ${latestGeneratedCode} generated!`);
      } catch (err) {
        toast('Failed to generate code: ' + err.message, 'warn');
      } finally {
        genBtn.disabled = false;
        genBtn.innerHTML = '<span>⚡</span> Generate Fresh Secret Code';
      }
    };
  }

  const btnCopyGenCode = $('#btnCopyGenCode');
  if (btnCopyGenCode) {
    btnCopyGenCode.onclick = () => {
      if (!latestGeneratedCode) return;
      navigator.clipboard.writeText(latestGeneratedCode);
      toast(`Code ${latestGeneratedCode} copied to clipboard!`);
    };
  }

  const btnCopyWhatsAppMsg = $('#btnCopyWhatsAppMsg');
  if (btnCopyWhatsAppMsg) {
    btnCopyWhatsAppMsg.onclick = () => {
      if (!latestGeneratedCode) return;
      const msg = `Hello! Thank you for your payment. Here is your 1-Month Renewal Code for BookShop POS:\n\n*${latestGeneratedCode}*\n\nPlease enter this 10-character code on your POS lock screen or go to Settings > Activate Code to unlock.\n\nThank you!\n- Aman Manthira Hapuarachchi (Super Admin)`;
      navigator.clipboard.writeText(msg);
      toast('WhatsApp message template copied!');
    };
  }

  const renderCodesGrid = () => {
    const q = ($('#codeSearchInp')?.value || '').trim().toUpperCase();
    const codesList = codesInfo.codes || [];
    const filtered = codesList.filter(c => {
      if (q && !c.code.toUpperCase().includes(q) && !(c.period || '').toUpperCase().includes(q)) return false;
      return true;
    });

    const container = $('#codesGridContainer');
    if (!container) return;
    if (!filtered.length) {
      container.innerHTML = `<div class="muted small" style="grid-column:1/-1; text-align:center; padding:20px;">${codesList.length === 0 ? 'No codes have been redeemed yet. Terminal will log every activated code here.' : 'No redeemed codes match search.'}</div>`;
      return;
    }

    container.innerHTML = filtered.map(c => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 12px; background:var(--bg-input); border-radius:10px; border:1px solid var(--border);">
        <div>
          <div style="font-family:monospace; font-weight:700; font-size:13.5px; color:var(--text-main); letter-spacing:0.8px;">
            ${esc(c.code)}
          </div>
          <div style="font-size:10.5px; color:var(--text-muted); margin-top:2px;">
            Redeemed for <b>${esc(c.period || '—')}</b> · ${fd(c.usedAt)} · ${esc(c.usedBy || 'Customer')}
          </div>
        </div>
        <div>
          <span class="pill" style="font-size:9.5px; opacity:0.8; font-weight:700;">REDEEMED</span>
        </div>
      </div>
    `).join('');
  };

  renderCodesGrid();
  const searchInp = $('#codeSearchInp');
  if (searchInp) searchInp.oninput = renderCodesGrid;

  const editBankModal = () => formModal(
    'Configure Super Admin Bank Account (For Customer Subscriptions)',
    [
      ['bankName', t('bankName')],
      ['accName', t('accName')],
      ['accNumber', t('accNumber')],
      ['bankBranch', t('bankBranch')],
      ['bankNotes', t('bankNotes')]
    ],
    {
      bankName: b.bankName || 'Commercial Bank',
      accName: b.accName || 'H.A Aman Manthira Hapuarachchi',
      accNumber: b.accNumber || '8030194935',
      bankBranch: b.bankBranch || 'Gampaha',
      bankNotes: b.bankNotes || 'Please state store name and bill invoice ID as payment reference.'
    },
    async v => {
      await call('sub:saveBank', v);
      await refreshSub();
      vSubs();
    }
  );

  const btnModeSub = $('#btnModeSub');
  if (btnModeSub) {
    btnModeSub.onclick = async () => {
      if (s.subEnabled) return;
      await call('sub:setMode', { subEnabled: true });
      await refreshSub();
      toast('Switched to Monthly Subscription Mode (Recurring)');
      vSubs();
    };
  }

  const btnModeLifetime = $('#btnModeLifetime');
  if (btnModeLifetime) {
    btnModeLifetime.onclick = async () => {
      if (!s.subEnabled) return;
      await call('sub:setMode', { subEnabled: false });
      await refreshSub();
      toast('Switched to One-Time Lifetime License! Subscriptions & bank details disabled on client dashboards.');
      vSubs();
    };
  }

  const btnGoBackup = $('#btnGoToBackup');
  if (btnGoBackup) btnGoBackup.onclick = () => go('backup');

  $('#btnBankCfg').onclick = editBankModal;
  $('#btnEditBank').onclick = editBankModal;
  $('#subsCopyBtn').onclick = () => {
    navigator.clipboard.writeText((b.accNumber || '8030194935').replace(/\s+/g, ''));
    toast(t('copied'));
  };

  $('#cfg').onclick = () => formModal(
    'License & Installation Settings',
    [
      ['installedOn', t('installDate'), 'date'],
      ['fee', t('feeLkr'), 'number'],
      ['dueDay', t('dueDayIn'), 'number']
    ],
    { installedOn: s.installedOn || today(), fee: s.fee, dueDay: s.dueDay },
    async v => {
      await call('sub:save', { fee: +v.fee, dueDay: +v.dueDay, installedOn: v.installedOn });
      await refreshSub();
      vSubs();
    }
  );

  $('#pay').onclick = () => formModal(
    t('recTitle'),
    [
      ['period', t('period')],
      ['amount', t('amount'), 'number'],
      ['method', t('method'), 'select', ['Cash', 'Bank', 'Other']],
      ['note', t('note')]
    ],
    { period: s.period || today().slice(0, 7), amount: s.fee },
    async v => {
      await call('sub:pay', { ...v, amount: +v.amount });
      await refreshSub();
      vSubs();
    }
  );
}

/* ==========================================================================
   VIEW 9: USER GUIDE & HELP (CASHIER & STORE OPERATIONS)
   ========================================================================== */
async function vHelp() {
  const isSi = lang === 'si';

  $('#view').innerHTML = `
    <div style="max-width:1100px; margin:0 auto; padding-bottom:50px;">
      <!-- Header Banner with In-Page Language Toggle Switcher -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; margin-bottom:24px; background:linear-gradient(135deg, rgba(79,70,229,0.1) 0%, rgba(124,58,237,0.12) 100%); padding:22px 26px; border-radius:16px; border:1px solid rgba(99,102,241,0.25);">
        <div>
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:32px;">📖</span>
            <div>
              <h2 style="margin:0; font-size:24px; font-weight:900; color:var(--text-main);">
                ${isSi ? 'පොත්හල් සහ සේවා POS පද්ධති මාර්ගෝපදේශය' : 'BookShop & Services POS User Guide'}
              </h2>
              <span class="muted" style="display:block; margin-top:4px; font-size:13px;">
                ${isSi ? 'අයකැමි කාර්යයන්, ෆොටෝකොපි/මුද්‍රණ ගණකය, බාර්කෝඩ් සහ තොග කළමනාකරණය' : 'Complete operational guide for cashier billing, print/copy services & stock management'}
              </span>
            </div>
          </div>
        </div>

        <!-- In-Page Language Switcher -->
        <div style="display:flex; align-items:center; gap:8px; background:var(--bg-card); padding:5px 8px; border-radius:12px; border:1.5px solid var(--border); box-shadow:0 2px 8px rgba(0,0,0,0.06);">
          <span style="font-size:12px; font-weight:800; color:var(--text-dim); margin-left:6px;">${isSi ? 'භාෂාව මාරු කරන්න:' : 'Language:'}</span>
          <button type="button" data-lang="en" class="btn btn-sm ${!isSi ? 'btn-primary' : 'btn-ghost'}" style="font-weight:800; padding:6px 14px; border-radius:8px; cursor:pointer;">
            🇬🇧 English
          </button>
          <button type="button" data-lang="si" class="btn btn-sm ${isSi ? 'btn-primary' : 'btn-ghost'}" style="font-weight:800; padding:6px 14px; border-radius:8px; cursor:pointer;">
            🇱🇰 සිංහල
          </button>
        </div>
      </div>

      <!-- Main Guide Cards Grid -->
      <div style="display:flex; flex-direction:column; gap:22px;">

        <!-- 1. Keyboard Shortcuts Cheat Sheet -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:16px;">
            <span style="font-size:22px;">⚡</span>
            <div>
              <h3 style="margin:0; font-size:18px; font-weight:800;">
                ${isSi ? 'වේගවත් අයකැමි කෙටිමං යතුරු (Keyboard Shortcuts)' : 'Fast Cashier Keyboard Shortcuts'}
              </h3>
              <small class="muted">${isSi ? 'මවුසය රහිතව සම්පූර්ණ විකුණුම් ක්‍රියාවලිය යතුරුපුවරුවෙන්ම සිදුකිරීම සඳහා' : 'Run the entire cashier workflow hands-on without touching the mouse'}</small>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:12px;">
            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'සෙවීම සහ බාර්කෝඩ්' : 'Auto Search / Barcode'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Any Letter / A-Z</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'ඕනෑම අකුරක් ඔබන්න — සෙවුම් තීරුව ස්වයංක්‍රීයව ක්‍රියාත්මක වී භාණ්ඩ පෙරා පෙන්වයි. බාර්කෝඩ් ස්කෑනරයද ක්‍රියා කරයි.' : 'Press any letter/number key — instantly searches and filters catalog without touching mouse or F-keys.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'භාණ්ඩ තෝරා බිලට එක්කිරීම' : 'Select Product & Add'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Arrow Keys + Enter</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'ඊතල යතුරු (↑ ↓ ← →) මගින් භාණ්ඩය තෝරා Enter ඔබා බිලට ඇතුළත් කරන්න.' : 'Use Arrow Keys to highlight product in grid, then press Enter to add directly to cart.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'වට්ටම සහ ගෙවීම් තේරීම' : 'Discount & Payment Choice'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Enter / Tab</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'Enter හෝ Tab ඔබා වට්ටමට යන්න ➔ Enter ඔබා ගෙවීම් ක්‍රමය (Cash, Card, Split) තෝරන්න.' : 'Press Enter on empty search (or Tab) for discount ➔ Enter to advance to payment method.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'ගෙවීම් ක්‍රමය (Cash/Card/Split)' : 'Choose Cash, Card, Split'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">← / → Arrow Keys</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'වම්/දකුණු ඊතල වලින් Cash, Card, Split මාරු කරන්න. Enter ඔබා ලැබුණු මුදලට ගොස් බිල සම්පූර්ණ කරන්න.' : 'Use Left/Right arrows to toggle Cash, Card, Split. Press Enter to tender cash and finish sale.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'ෆොටෝකොපි / මුද්‍රණ ගණකය' : 'Copy / Print Calc'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Alt + C</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'ෆොටෝකොපි, පරිගණක මුද්‍රණ, ලැමිනේට්, ටයිපින් සහ බයින්ඩින් ක්ෂණික ගණකය විවෘත වේ.' : 'Opens speed calculator for Photocopy, Print, Lamination, Typing & Binding.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'ක්ෂණික භාණ්ඩයක්' : 'Quick Custom Item'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Alt + I</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'පද්ධතියේ ලියාපදිංචි නොවූ සෙල්ලම් බඩු, කීටැග් හෝ සේවා ක්ෂණික මිලකට බිල් කරයි.' : 'Instantly bill uncatalogued toys, novelty keytags or custom repair jobs.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'භාණ්ඩ ආපසු භාරගැනීම' : 'Return & Refund'}</b>
                <span class="pill warn" style="font-weight:900; font-family:monospace; font-size:12px;">Alt + R</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'පාරිභෝගික භාණ්ඩ ආපසු භාරගැනීම, බිල්පතෙන් භාණ්ඩ ආපසු ගැනීම සහ මුදල් ආපසු ගෙවීම.' : 'Return customer items by invoice or direct return, restock items & issue refunds.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'රිසිට්පත් මුද්‍රණය' : 'Auto Print Toggle'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Alt + P</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'බිල අවසන් වූ විට ස්වයංක්‍රීයව රිසිට්පත මුද්‍රණය සක්‍රිය (ON) හෝ අක්‍රිය (OFF) කරයි.' : 'Toggle thermal receipt auto-printing ON or OFF directly from register.'}
              </small>
            </div>
          </div>
        </div>

        <!-- 2. Selling Physical Items (Books, Stationery, Toys, Keytags) -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">📚</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '1. පොත්, ලිපිද්‍රව්‍ය, සෙල්ලම් බඩු සහ කීටැග් අලෙවිය' : '1. Selling Physical Products (Books, Stationery, Toys & Keytags)'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:10px;">
            <p style="margin:0;">
              ${isSi 
                ? '<b>බාර්කෝඩ් හෝ ISBN ස්කෑන් කිරීම:</b> ස්කෑනරය මගින් ඕනෑම පොතක ඇති 13-digit ISBN බාර්කෝඩ් එකක් හෝ ඇසුරුමක ඇති බාර්කෝඩ් එකක් ස්කෑන් කළ විට, එය ක්ෂණිකව බිලට එකතු වේ. තනි පෑන්, පැන්සල් හෝ යතුරු රඳවනයක් වැනි බාර්කෝඩ් නොමැති භාණ්ඩ සඳහා නමේ ඕනෑම අකුරක් යතුරුපුවරුවෙන් ටයිප් කරන්න.' 
                : '<b>Scanning Barcodes & ISBNs:</b> Scan any book ISBN or stationery package with your barcode scanner. The item is instantly verified and added to the bill. For unboxed pens or keytags, type any letter directly on your keyboard to search.'}
            </p>
            <p style="margin:0;">
              ${isSi 
                ? '<b>ප්‍රමාණය වෙනස් කිරීම සහ වට්ටම්:</b> බිලෙහි ඇති ඕනෑම භාණ්ඩයක ප්‍රමාණය + සහ - බොත්තම් වලින් හෝ අගය කෙලින්ම ලියා වෙනස් කළ හැක. පාරිභෝගිකයාට එක් එක් භාණ්ඩය සඳහා ප්‍රතිශත (Disc %) වට්ටමක් හෝ සම්පූර්ණ බිලටම රුපියල් (LKR) වට්ටමක් (Enter/Tab යතුර) ලබා දිය හැක.' 
                : '<b>Adjusting Quantities & Discounts:</b> Adjust line quantities using + / - steppers or direct number input. You can grant a line item percentage discount (Disc %) or an overall net Bill Discount in LKR by pressing Enter or Tab.'}
            </p>
            <p style="margin:0;">
              ${isSi 
                ? '<b>ගෙවීම් ක්‍රමය (Cash, Card, Split):</b> වම්/දකුණු ඊතල වලින් Cash, Card හෝ Split තෝරන්න. මුදල් ගෙවීමේදී ලැබුණු මුදල ඇතුළත් කළ විට ඉතිරිය ස්වයංක්‍රීයව ගණනය වේ. කාඩ්පත් හෝ Split ගෙවීම් සඳහා නිවැරදි මුදල කාඩ්පත් යන්ත්‍රයෙන් අය කරන්න.' 
                : '<b>Payment Modes (Cash, Card, Split):</b> Use Left/Right Arrow keys to select Cash, Card, or Split. In Cash mode, the system calculates change. In Card or Split mode, verify the charge on your card terminal.'}
            </p>
          </div>
        </div>

        <!-- 3. Using the Print & Copy Speed Calculator -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">🖨️</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '2. ෆොටෝකොපි, මුද්‍රණ, ලැමිනේට් සහ ටයිපින් සේවා ගණකය' : '2. Print, Copy, Laminating & Typing Speed Calculator'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:12px;">
            <p style="margin:0;">
              ${isSi 
                ? 'පාරිභෝගිකයෙකු පිටු 45ක දෙපැත්ත ෆොටෝකොපි හෝ කලර් පිටපත් ලබා ගැනීමට පැමිණි විට හස්තීයව ගණනය කිරීම අවශ්‍ය නොවේ. <b>Alt+C</b> ඔබන්න හෝ POS තිරයේ ඉහළ ඇති <b>"🖨️ Copy / Print"</b> ඔබන්න.' 
                : 'When a customer brings 45 pages of double-sided photocopy or color printouts, do not calculate manually. Simply press <b>Alt+C</b> or click <b>"🖨️ Copy / Print"</b> on the POS header.'}
            </p>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:10px;">
              <div style="background:var(--bg-input); padding:12px; border-radius:10px; border:1px solid var(--border);">
                <b style="color:var(--text-main); font-size:12.5px;">📄 ${isSi ? 'ෆොටෝකොපි සහ පරිගණක ප්‍රින්ට්' : 'Photocopy & Document Print'}</b>
                <small class="muted" style="display:block; margin-top:4px; font-size:11.5px;">
                  ${isSi ? 'A4 තනි පැත්ත (රු. 10), දෙපැත්ත (රු. 15), A4 කලර් (රු. 50), A3 B/W (රු. 25), A3 කලර් (රු. 120), USB/Email ප්‍රින්ට් (රු. 15).' : 'A4 1-Side (LKR 10), 2-Sided (LKR 15), A4 Color (LKR 50), A3 B/W (LKR 25), A3 Color (LKR 120), USB/Email Print (LKR 15).'}
                </small>
              </div>
              <div style="background:var(--bg-input); padding:12px; border-radius:10px; border:1px solid var(--border);">
                <b style="color:var(--text-main); font-size:12.5px;">🛡️ ${isSi ? 'ලැමිනේට් සේවා' : 'Lamination Services'}</b>
                <small class="muted" style="display:block; margin-top:4px; font-size:11.5px;">
                  ${isSi ? 'හැඳුනුම්පත් / රියදුරු බලපත්‍ර (රු. 80), A4 සහතිකපත් (රු. 150), A3 පෝස්ටර් (රු. 300).' : 'ID Card / License (LKR 80), A4 Certificate (LKR 150), A3 Poster (LKR 300).'}
                </small>
              </div>
              <div style="background:var(--bg-input); padding:12px; border-radius:10px; border:1px solid var(--border);">
                <b style="color:var(--text-main); font-size:12.5px;">⌨️ ${isSi ? 'ටයිපින් සහ ලේඛන සේවා' : 'Typing & Document Services'}</b>
                <small class="muted" style="display:block; margin-top:4px; font-size:11.5px;">
                  ${isSi ? 'සිංහල ලිපි ටයිප් කිරීම (රු. 200), ඉංග්‍රීසි ගිවිසුම් (රු. 150), CV හැදීම (රු. 500), PDF ස්කෑන් කිරීම (රු. 30).' : 'Sinhala Letter Typing (LKR 200), English Agreement (LKR 150), CV Creation (LKR 500), PDF Scanning (LKR 30).'}
                </small>
              </div>
              <div style="background:var(--bg-input); padding:12px; border-radius:10px; border:1px solid var(--border);">
                <b style="color:var(--text-main); font-size:12.5px;">🌀 ${isSi ? 'පොත් බයින්ඩින්' : 'Book Binding'}</b>
                <small class="muted" style="display:block; margin-top:4px; font-size:11.5px;">
                  ${isSi ? 'ස්පයිරල් බයින්ඩින් කුඩා (රු. 180), ලොකු (රු. 280), ටේප් බයින්ඩින් (රු. 120).' : 'Spiral Binding Small (LKR 180), Large (LKR 280), Tape Binding (LKR 120).'}
                </small>
              </div>
            </div>
            <p style="margin:0;">
              ${isSi 
                ? '<b>තොග සීමා නොමැති වීම (Unlimited Service):</b> ෆොටෝකොපි සහ ටයිපින් වැනි සේවාවන් සඳහා තොග ගණන් (Stock counts) බලපෑමක් නොකරයි. එබැවින් තොග අවසන් වීමක් සිදු නොවන අතර ඕනෑම පිටු ගණනක් ක්ෂණිකව බිල් කළ හැක.' 
                : '<b>Unlimited Service Architecture:</b> Print and typing jobs are configured as Services (IsService = 1) and will never be blocked by zero stock at checkout.'}
            </p>
          </div>
        </div>

        <!-- 4. Quick Custom Items & Barcode Stickers -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">🏷️</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '3. ලියාපදිංචි නොවූ භාණ්ඩ (Alt+I) සහ බාර්කෝඩ් ස්ටිකර් මුද්‍රණය' : '3. Quick Custom Items (Alt+I) & Barcode Label Stickers'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:10px;">
            <p style="margin:0;">
              ${isSi 
                ? '<b>ලියාපදිංචි නොවූ භාණ්ඩ විකිණීම (Alt+I):</b> අලුතින් ගෙනා විශේෂිත යතුරු රඳවනයක් හෝ සෙල්ලම් බඩුවක් තවම ඉන්වෙන්ටරියට ඇතුළත් කර නොමැති නම්, <b>Alt+I</b> ඔබන්න හෝ POS තිරයේ ඉහළ ඇති බොත්තම ඔබා නම, මිල සහ ප්‍රමාණය ලියා එකවර බිලට එක්කරන්න.' 
                : '<b>Open Price / Unlisted Items (Alt+I):</b> When selling a specialty keytag, toy, or custom repair job that isn\'t pre-registered in inventory, press <b>Alt+I</b> or click the header button to specify description, price, and quantity directly.'}
            </p>
            <p style="margin:0;">
              ${isSi 
                ? '<b>බාර්කෝඩ් ලේබල් මුද්‍රණය:</b> තොග පිටුවට (Inventory) ගොස් <b>"🏷️ Barcode Labels"</b> ඔබන්න. අවශ්‍ය භාණ්ඩය සහ ස්ටිකර් ගණන තෝරා ලේබල් ප්‍රින්ටරයකින් හෝ සාමාන්‍ය ස්ටිකර් කොළයකින් මුද්‍රණය කර භාණ්ඩවල අලවන්න.' 
                : '<b>Printing Barcode Price Stickers:</b> Open Inventory and click <b>"🏷️ Barcode Labels"</b>. Choose the product and sticker quantity to preview and print clean barcode stickers with your store name, barcode lines, and LKR price.'}
            </p>
            <p style="margin:0;">
              ${isSi 
                ? '<b>ස්වයංක්‍රීය SKU සැකසීම:</b> අලුත් භාණ්ඩයක් ඇතුළත් කිරීමේදී බාර්කෝඩ් එකක් නොමැති නම් <b>"⚡ Auto SKU"</b> ඔබන්න. පද්ධතිය විසින්ම අද්විතීය බාර්කෝඩ් අංකයක් (උදා: BKP-948123) ස්වයංක්‍රීයව සාදයි.' 
                : '<b>Auto SKU Generator:</b> When adding a loose item without a barcode, click <b>"⚡ Auto SKU"</b> to generate a clean barcode identifier (e.g. BKP-XXXXXX).'}
            </p>
          </div>
        </div>

        <!-- 5. Goods Inward (GRN) -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">📦</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '4. බෙදාහරින්නන්ගෙන් භාණ්ඩ ලැබීම් සටහන් කිරීම (GRN)' : '4. Stock Inward Receiving (GRN)'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:10px;">
            <p style="margin:0;">
              ${isSi 
                ? 'ඇට්ලස්, රිචඩ්, සරසවි හෝ වෙනත් සැපයුම්කරුවන්ගෙන් තොග ලැබුණු විට <b>GRN Receiving</b> පිටුවට ගොස් <b>"+ Receive New GRN"</b> ඔබන්න. සැපයුම්කරුගේ නම, ලැබුණු ප්‍රමාණය සහ මිලදී ගත් ඒකක පිරිවැය (Unit Cost) සටහන් කර සුරකින්න. එමගින් තොග ප්‍රමාණයන් ක්ෂණිකව ඉහළ යයි.' 
                : 'When stock arrives from distributors (Atlas Axillia, Richard Trading, Sarasavi, etc.), navigate to <b>GRN Receiving</b> and click <b>"+ Receive New GRN"</b>. Entering received quantities and unit costs updates stock counts and stores a permanent receiving voucher.'}
            </p>
          </div>
        </div>

        <!-- 6. Daily Reports & Drawer Balancing -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">📊</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '5. දෛනික ආදායම් වාර්තා සහ ලාච්චුවේ මුදල් සමථය (Reports)' : '5. Daily Reports & Cash Drawer Balancing'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:10px;">
            <p style="margin:0;">
              ${isSi 
                ? 'දවස අවසානයේදී <b>Reports</b> පිටුවට පිවිස දවසේ මුළු ආදායම, නිකුත් කළ බිල්පත් ගණන, මුදල් (Cash) සහ කාඩ්පත් (Card) මගින් ලැබුණු එකතුව පරීක්ෂා කර මුදල් ලාච්චුවේ ඇති මුදල සමඟ සමථයකට පත්කර ගන්න. භාණ්ඩ අනුව වාර්තාවෙන් (Item Sales) වැඩිපුරම අලෙවි වූ පොත් සහ ලිපිද්‍රව්‍ය පිළිබඳ තොරතුරු ලබාගත හැක.' 
                : 'At end of shift, navigate to <b>Reports</b> to review daily revenue, total invoices, and the exact Cash vs Card split to balance against your physical register drawer. The Item Sales report shows the top-selling stationery, books, and total copy pages.'}
            </p>
          </div>
        </div>

      </div>
    </div>
  `;
}
