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

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <label class="field-wrap">
          <span class="field-label">🎂 Birthday (Optional)</span>
          <input name="birthDate" type="date" value="${u.BirthDate ? (u.BirthDate instanceof Date ? u.BirthDate.toISOString().slice(0, 10) : String(u.BirthDate).slice(0, 10)) : ''}">
        </label>
        <label class="field-wrap">
          <span class="field-label">🎀 Birthday Greeting Style (Optional)</span>
          <select name="gender">
            <option value="" ${!u.Gender ? 'selected' : ''}>✨ Auto / Birthday Star</option>
            <option value="Girl" ${u.Gender === 'Girl' ? 'selected' : ''}>👧 Birthday Girl</option>
            <option value="Boy" ${u.Gender === 'Boy' ? 'selected' : ''}>👦 Birthday Boy</option>
          </select>
        </label>
      </div>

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
        permissions: selectedPerms,
        birthDate: fd.get('birthDate') || null,
        gender: fd.get('gender') || null
      });
      if (isEdit && me && me.id === u.Id) {
        me.fullName = fd.get('fullName');
        me.role = fd.get('role');
        me.permissions = selectedPerms;
        me.birthDate = fd.get('birthDate') || null;
        me.gender = fd.get('gender') || null;
        shell();
        if (typeof initBirthdaySystem === 'function') initBirthdaySystem();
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
                      <div class="muted small">${esc(u.FullName)} ${u.BirthDate ? `· 🎂 ${String(u.BirthDate).slice(5, 10)}` : ''}</div>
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
   VIEW: STAFF BIRTHDAYS & CELEBRATIONS (SIDEBAR SECTION)
   ========================================================================== */
async function vBirthdays() {
  const staff = await call('users:birthdays').catch(() => []);
  const withBday = staff.filter(u => !!u.BirthDate).map(u => ({
    ...u,
    daysLeft: daysUntilBirthday(u.BirthDate),
    isToday: isTodayBirthday(u.BirthDate)
  })).sort((a, b) => (a.daysLeft ?? 999) - (b.daysLeft ?? 999));

  const todayList = withBday.filter(u => u.isToday);
  const upcomingList = withBday.filter(u => !u.isToday && u.daysLeft <= 30);
  const samplePreviewUser = todayList[0] || withBday[0] || { FullName: 'Dilani Perera', Gender: 'Girl' };

  const fmtBday = (bd) => {
    const p = parseBirthMonthDay(bd);
    if (!p) return '—';
    const d = new Date(2000, p.month - 1, p.day);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">🎂 Staff Birthdays &amp; Celebrations</h2>
        <span class="muted small">Automatic login birthday surprise wish &amp; 3:00 PM cake reminder across all screens</span>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary" id="btnPreviewBdayModal">🎁 Preview Surprise Wish</button>
        <button type="button" class="btn btn-primary" id="btnPreviewBdayBanner">🍰 Preview 3 PM Banner</button>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:14px; margin-bottom:20px;">
      <div class="panel-card" style="border-left:4px solid #ec4899;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800;">🎉 Today's Birthdays</span>
        <h3 style="margin:6px 0 2px; font-size:26px; font-weight:900; color:#ec4899;">${todayList.length}</h3>
        <small class="muted">${todayList.length ? todayList.map(u => esc(getFirstName(u))).join(', ') : 'No staff birthday today'}</small>
      </div>
      <div class="panel-card" style="border-left:4px solid #8b5cf6;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800;">📅 Next 30 Days</span>
        <h3 style="margin:6px 0 2px; font-size:26px; font-weight:900; color:#8b5cf6;">${upcomingList.length}</h3>
        <small class="muted">Upcoming celebrations</small>
      </div>
      <div class="panel-card" style="border-left:4px solid #10b981;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800;">👥 Birthdays Recorded</span>
        <h3 style="margin:6px 0 2px; font-size:26px; font-weight:900; color:#10b981;">${withBday.length} / ${staff.length}</h3>
        <small class="muted">Active staff with birthdates</small>
      </div>
    </div>

    <div class="panel-card bday-admin-preview-card" style="margin-bottom:20px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <h3 style="margin:0; font-size:16px; font-weight:800;">✨ Live Birthday Experience Preview</h3>
          <small class="muted">Test how the Login Surprise Wish and 3:00 PM Global Banner look for any staff member</small>
        </div>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <select id="bdayPreviewUserSel" style="min-width:200px;">
            ${staff.map(u => `<option value="${u.Id}">${esc(u.FullName)} (${u.Gender === 'Girl' ? 'Birthday Girl' : u.Gender === 'Boy' ? 'Birthday Boy' : 'Birthday Star'})</option>`).join('')}
            <option value="demo-girl">Sample: Dilani (Birthday Girl)</option>
            <option value="demo-boy">Sample: Kasun (Birthday Boy)</option>
          </select>
          <button type="button" class="btn btn-sm btn-secondary" id="btnTestModalSel">🎁 Test Surprise Modal</button>
          <button type="button" class="btn btn-sm btn-primary" id="btnTestBannerSel">🍰 Test 3 PM Banner</button>
        </div>
      </div>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>Staff Member</th>
            <th>Role</th>
            <th>Birthday</th>
            <th>Greeting Style</th>
            <th>Countdown</th>
            <th style="text-align:right;">Quick Preview</th>
          </tr>
        </thead>
        <tbody>
          ${staff.map(u => {
            const dLeft = u.BirthDate ? daysUntilBirthday(u.BirthDate) : null;
            const today = u.BirthDate ? isTodayBirthday(u.BirthDate) : false;
            return `
              <tr>
                <td><b>${esc(u.FullName)}</b> <small class="muted">@${esc(u.Username)}</small></td>
                <td><span class="pill info">${t(u.Role)}</span></td>
                <td>${u.BirthDate ? `<b>🎂 ${fmtBday(u.BirthDate)}</b>` : '<span class="muted">Not set</span>'}</td>
                <td>${u.Gender === 'Girl' ? '👧 Birthday Girl' : u.Gender === 'Boy' ? '👦 Birthday Boy' : '✨ Birthday Star'}</td>
                <td>
                  ${today ? `<span class="pill ok" style="background:rgba(236,72,153,0.14); color:#ec4899; font-weight:800;">🎉 TODAY!</span>` :
                    (dLeft !== null ? `<span class="muted" style="font-weight:700;">In ${dLeft} day${dLeft === 1 ? '' : 's'}</span>` : '<span class="muted">—</span>')}
                </td>
                <td style="text-align:right;">
                  <button type="button" class="btn btn-sm btn-ghost btn-row-bday-wish" data-uid="${u.Id}">🎁 Wish</button>
                  <button type="button" class="btn btn-sm btn-ghost btn-row-bday-banner" data-uid="${u.Id}">🍰 Banner</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  const getSelectedPreviewUser = () => {
    const val = $('#bdayPreviewUserSel')?.value;
    if (val === 'demo-girl') return { FullName: 'Dilani Perera', Gender: 'Girl' };
    if (val === 'demo-boy') return { FullName: 'Kasun Silva', Gender: 'Boy' };
    return staff.find(x => String(x.Id) === String(val)) || samplePreviewUser;
  };

  $('#btnPreviewBdayModal').onclick = () => showBirthdaySurpriseModal(samplePreviewUser, true);
  $('#btnPreviewBdayBanner').onclick = () => showBirthdayAfternoonBanner(samplePreviewUser, true);
  $('#btnTestModalSel').onclick = () => showBirthdaySurpriseModal(getSelectedPreviewUser(), true);
  $('#btnTestBannerSel').onclick = () => showBirthdayAfternoonBanner(getSelectedPreviewUser(), true);

  document.querySelectorAll('.btn-row-bday-wish').forEach(b => {
    b.onclick = () => {
      const u = staff.find(x => x.Id === +b.dataset.uid);
      if (u) showBirthdaySurpriseModal(u, true);
    };
  });
  document.querySelectorAll('.btn-row-bday-banner').forEach(b => {
    b.onclick = () => {
      const u = staff.find(x => x.Id === +b.dataset.uid);
      if (u) showBirthdayAfternoonBanner(u, true);
    };
  });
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

  const card = (emoji, titleEn, titleSi, bodyHtml, accent = 'var(--brand)') => `
    <div class="table-card" style="padding:20px 22px; border-left:4px solid ${accent};">
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
        <span style="font-size:26px; line-height:1;">${emoji}</span>
        <h3 style="margin:0; font-size:17.5px; font-weight:900; color:var(--text-main);">${isSi ? titleSi : titleEn}</h3>
      </div>
      ${bodyHtml}
    </div>
  `;

  $('#view').innerHTML = `
    <div style="max-width:1080px; margin:0 auto; padding-bottom:50px;">
      <!-- Friendly Header Banner with Working Language Toggle -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; margin-bottom:22px; background:linear-gradient(135deg, rgba(79,70,229,0.12) 0%, rgba(236,72,153,0.10) 100%); padding:22px 26px; border-radius:18px; border:1.5px solid rgba(99,102,241,0.25);">
        <div style="display:flex; align-items:center; gap:14px;">
          <span style="font-size:38px;">📖</span>
          <div>
            <h2 style="margin:0; font-size:24px; font-weight:900; color:var(--text-main);">
              ${isSi ? 'සරල POS භාවිත උපදෙස් (ඕනෑම කෙනෙකුට පහසුවෙන්!)' : 'Super Easy BookShop POS Guide'}
            </h2>
            <span class="muted" style="display:block; margin-top:4px; font-size:13.5px;">
              ${isSi ? 'පියවරෙන් පියවර සරලව ඉගෙන ගන්න — කුඩා දරුවෙකුට පවා තේරුම් ගත හැකි ලෙස!' : 'Simple step-by-step guide — easy enough for anyone to learn in 2 minutes!'}
            </span>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:8px; background:var(--bg-card); padding:5px 8px; border-radius:12px; border:1.5px solid var(--border-card);">
          <span style="font-size:12px; font-weight:800; color:var(--text-dim); margin-left:6px;">${isSi ? 'භාෂාව:' : 'Language:'}</span>
          <button type="button" data-help-lang="en" class="btn btn-sm ${!isSi ? 'btn-primary' : 'btn-ghost'}">🇬🇧 English</button>
          <button type="button" data-help-lang="si" class="btn btn-sm ${isSi ? 'btn-primary' : 'btn-ghost'}">🇱🇰 සිංහල</button>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:18px;">

        <!-- 1. 3-Step Billing -->
        ${card('🛒', 'How to Make a Bill in 3 Easy Steps', 'පියවර 3කින් පහසුවෙන් බිලක් හදන හැටි', `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
            <div style="background:var(--bg-card-subtle); padding:14px; border-radius:12px; border:1px solid var(--border-card);">
              <div style="font-size:15px; font-weight:900; color:var(--brand); margin-bottom:6px;">1️⃣ ${isSi ? 'භාණ්ඩය තෝරන්න' : 'Pick Items'}</div>
              <p class="muted" style="margin:0; font-size:13px; line-height:1.55;">
                ${isSi
                  ? 'තිරයේ ඇති භාණ්ඩය උඩ <b>ටච් / ක්ලික්</b> කරන්න, නැත්නම් බාර්කෝඩ් එක ස්කෑන් කරන්න, නැත්නම් නමේ අකුරක් ටයිප් කරන්න!'
                  : '<b>Tap or click</b> any product box, <b>scan</b> its barcode, or just type its name to add it to the bill!'}
              </p>
            </div>
            <div style="background:var(--bg-card-subtle); padding:14px; border-radius:12px; border:1px solid var(--border-card);">
              <div style="font-size:15px; font-weight:900; color:#10b981; margin-bottom:6px;">2️⃣ ${isSi ? 'ගණන සහ මුදල බලන්න' : 'Check Qty & Cash'}</div>
              <p class="muted" style="margin:0; font-size:13px; line-height:1.55;">
                ${isSi
                  ? 'ප්‍රමාණය වෙනස් කිරීමට <b>+</b> හෝ <b>−</b> ඔබන්න. පාරිභෝගිකයා දුන් මුදල (උදා: +500, +1,000 හෝ Exact) ඔබන්න.'
                  : 'Tap <b>+</b> or <b>−</b> to change quantity. Choose <b>Cash</b>, <b>Card</b>, or <b>Split</b>, then tap <b>+500 / +1,000 / Exact</b> or type the cash given.'}
              </p>
            </div>
            <div style="background:var(--bg-card-subtle); padding:14px; border-radius:12px; border:1px solid var(--border-card);">
              <div style="font-size:15px; font-weight:900; color:#f59e0b; margin-bottom:6px;">3️⃣ ${isSi ? 'බිල අවසන් කරන්න!' : 'Finish & Print!'}</div>
              <p class="muted" style="margin:0; font-size:13px; line-height:1.55;">
                ${isSi
                  ? '<b>Complete Sale</b> ඔබන්න (හෝ Enter ඔබන්න). ඉතිරි මුදල පෙන්වන අතර රිසිට්පත ඉබේම ප්‍රින්ට් වේ!'
                  : 'Tap <b>Complete Sale</b> (or press <b>Enter</b>). Your change is shown automatically and the receipt prints right away!'}
              </p>
            </div>
          </div>
        `, '#6366f1')}

        <!-- 2. Touch Screen + Keyboard & Mouse -->
        ${card('🖐️', 'Using Touch Screen OR Keyboard & Mouse', 'ටච් තිරයෙන් හෝ කීබෝඩ්/මවුස් එකෙන් භාවිතා කරන හැටි', `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:12px; font-size:13px; line-height:1.6;">
            <div style="background:var(--bg-card-subtle); padding:13px; border-radius:12px; border:1px solid var(--border-card);">
              <b>🖐️ ${isSi ? 'ටච් තිරය (Touch POS Mode)' : 'Touch Screen Mode'}</b>
              <ul style="margin:6px 0 0; padding-left:18px; color:var(--text-muted);">
                <li>${isSi ? 'බිලේ ඉහළ ඇති <b>🖐️ Touch</b> බොත්තම ඔබා තිරයේම අංක යතුරු (Numpad) ගන්න.' : 'Tap <b>🖐️ Touch</b> at the top of Current Bill to open the big on-screen Numpad.'}</li>
                <li>${isSi ? 'සෙවීමට කීබෝඩ් එකක් නැත්නම් <b>⌨️</b> ඔබා Touch Keyboard ගන්න.' : 'Tap <b>⌨️</b> inside the search bar to type using the on-screen QWERTY keyboard.'}</li>
                <li>${isSi ? 'මැද ඇති ඉරෙන් අල්ලා Current Bill කොටස ලොකු/කුඩා කළ හැක!' : 'Drag the center handle left/right to make Current Bill wider or narrower (it remembers your size!).'}</li>
              </ul>
            </div>
            <div style="background:var(--bg-card-subtle); padding:13px; border-radius:12px; border:1px solid var(--border-card);">
              <b>⌨️ ${isSi ? 'වේගවත් කීබෝඩ් කෙටිමං' : 'Fast Keyboard Shortcuts'}</b>
              <ul style="margin:6px 0 0; padding-left:18px; color:var(--text-muted);">
                <li><b>Any Letter:</b> ${isSi ? 'කෙලින්ම භාණ්ඩ සොයයි' : 'Instant search without clicking'}</li>
                <li><b>Arrow Keys + Enter:</b> ${isSi ? 'භාණ්ඩ තෝරා බිලට දමයි' : 'Pick product &amp; add to bill'}</li>
                <li><b>Alt + L:</b> ${isSi ? 'මොබයිල් රීලෝඩ් (Reload)' : 'Mobile Reload'} &nbsp;|&nbsp; <b>Alt + C:</b> ${isSi ? 'කොපි/ප්‍රින්ට්' : 'Copy / Print'}</li>
                <li><b>Alt + I:</b> ${isSi ? 'ක්ෂණික භාණ්ඩ' : 'Custom Item'} &nbsp;|&nbsp; <b>Alt + R:</b> ${isSi ? 'ආපසු භාරගැනීම' : 'Return'} &nbsp;|&nbsp; <b>Alt + P:</b> ${isSi ? 'ප්‍රින්ට් ON/OFF' : 'Print ON/OFF'}</li>
              </ul>
            </div>
          </div>
        `, '#10b981')}

        <!-- 3. Special Bookshop Features -->
        ${card('✨', 'Special Buttons in POS (Reload, Print, Custom & Returns)', 'POS හි ඇති විශේෂ පහසුකම්', `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; font-size:12.5px; line-height:1.55;">
            <div style="background:var(--bg-card-subtle); padding:12px; border-radius:10px; border:1px solid var(--border-card);">
              <b>📱 ${isSi ? 'මොබයිල් රීලෝඩ් (Reload)' : 'Mobile Reload'}</b>
              <p class="muted" style="margin:4px 0 0;">${isSi ? 'Dialog, Mobitel, Airtel හෝ Hutch ලාංඡනය තෝරා, දුරකථන අංකය, Call/Data සහ මුදල ලියා බිල් කරන්න.' : 'Pick Dialog, Mobitel, Airtel, or Hutch logo, type phone number, choose Call/Data, enter amount &amp; bill!'}</p>
            </div>
            <div style="background:var(--bg-card-subtle); padding:12px; border-radius:10px; border:1px solid var(--border-card);">
              <b>🖨️ ${isSi ? 'කොපි සහ ප්‍රින්ට් ගණකය' : 'Copy &amp; Print Calculator'}</b>
              <p class="muted" style="margin:4px 0 0;">${isSi ? 'ෆොටෝකොපි, කලර් ප්‍රින්ට්, ලැමිනේට්, ටයිපින් හෝ බයින්ඩින් පිටු ගණන දුන් විට ගාණ ඉබේම හැදේ!' : 'Pick Photocopy, Print, Lamination, Typing, or Binding and enter pages — total is calculated for you!'}</p>
            </div>
            <div style="background:var(--bg-card-subtle); padding:12px; border-radius:10px; border:1px solid var(--border-card);">
              <b>⚡ ${isSi ? 'ක්ෂණික භාණ්ඩ (Custom Item)' : 'Quick Custom Item'}</b>
              <p class="muted" style="margin:4px 0 0;">${isSi ? 'ලැයිස්තුවේ නැති ඕනෑම දෙයක් (උදා: තෑගි බඩුවක්) නම සහ මිල ලියා ක්ෂණිකව බිල් කරන්න.' : 'Sell something not saved in Inventory yet by typing its name, price, and quantity on the spot.'}</p>
            </div>
            <div style="background:var(--bg-card-subtle); padding:12px; border-radius:10px; border:1px solid var(--border-card);">
              <b>↩️ ${isSi ? 'ආපසු භාරගැනීම (Return)' : 'Returns &amp; Refunds'}</b>
              <p class="muted" style="margin:4px 0 0;">${isSi ? 'පාරිභෝගිකයෙක් භාණ්ඩයක් ආපසු ගෙනාවොත් බිල් අංකයෙන් සොයා මුදල් ආපසු දී තොගයට එකතු කරන්න.' : 'Find an old invoice, pick the returned item, refund the customer, and restock it cleanly.'}</p>
            </div>
          </div>
        `, '#f59e0b')}

        <!-- 4. Inventory, Different Prices (Batches) & Discounts -->
        ${card('📦', 'Inventory, Different Stock Prices & Seasonal Discounts', 'භාණ්ඩ, මිල වෙනස් තොග (Batches) සහ සෘතුමය වට්ටම්', `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px; font-size:13px; line-height:1.6;">
            <div style="background:var(--bg-card-subtle); padding:13px; border-radius:12px; border:1px solid var(--border-card);">
              <b>📦 ${isSi ? 'එකම භාණ්ඩයට මිල දෙකක්? (Batches)' : 'Same Item, Different Prices? (Batches)'}</b>
              <p class="muted" style="margin:4px 0 0;">
                ${isSi
                  ? 'පරණ පොත රු. 220ට තියෙද්දී අලුත් තොගය රු. 260ට ආවා නම්, <b>Inventory</b> හි <b>📦 Batches</b> ඔබා අලුත් තොගය සහ Cost/Selling මිල එකතු කරන්න! විකුණන විට කැමති මිල තෝරාගත හැක.'
                  : 'Old stock @ LKR 220 and new stock arrived @ LKR 260? Click <b>📦 Batches</b> in Inventory (or enter both Cost &amp; Selling Price in GRN). POS will let you pick which price batch to sell!'}
              </p>
            </div>
            <div style="background:var(--bg-card-subtle); padding:13px; border-radius:12px; border:1px solid var(--border-card);">
              <b>🏷️ ${isSi ? 'සෘතුමය වට්ටම් (Discounts)' : 'Seasonal Discounts (Christmas / Avurudu)'}</b>
              <p class="muted" style="margin:4px 0 0;">
                ${isSi
                  ? '<b>Discounts</b> පිටුවෙන් නත්තල්, අවුරුදු හෝ පාසල් වට්ටම් භාණ්ඩ අනුව හෝ කාණ්ඩ අනුව සාදන්න. අවශ්‍ය නම් දින සීමාවක් දමා ඕනෑම වෙලාවක ON/OFF කළ හැක!'
                  : 'Open <b>Discounts</b> in the sidebar to create offers for specific items, categories, or the whole shop. Add optional start/end dates and switch them ON or OFF anytime!'}
              </p>
            </div>
          </div>
        `, '#8b5cf6')}

        <!-- 5. Safe Backups & Birthdays -->
        ${card('☁️', 'Safe Backups (Google Drive), Reports & Staff Birthdays', 'ආරක්ෂිත බැකප් (Google Drive), වාර්තා සහ උපන්දින', `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px; font-size:13px; line-height:1.55;">
            <div style="background:var(--bg-card-subtle); padding:12px; border-radius:10px; border:1px solid var(--border-card);">
              <b>☁️ ${isSi ? 'ස්වයංක්‍රීය සහ Cloud බැකප්' : 'Auto &amp; Google Drive Backup'}</b>
              <p class="muted" style="margin:4px 0 0;">${isSi ? 'සෑම පැයකම දත්ත ඉබේම සුරැකේ. <b>Database Backup</b> හි ඔබගේ Google Drive සම්බන්ධ කළොත් පරිගණකය කැඩුණත් දත්ත ආරක්ෂිතයි!' : 'Your database saves every hour automatically. Connect your Google Drive in <b>Database Backup</b> so your data is safe even if the hard drive breaks!'}</p>
            </div>
            <div style="background:var(--bg-card-subtle); padding:12px; border-radius:10px; border:1px solid var(--border-card);">
              <b>📊 ${isSi ? 'දෛනික වාර්තා (Reports)' : 'Daily Reports'}</b>
              <p class="muted" style="margin:4px 0 0;">${isSi ? 'දවසේ මුළු විකුණුම්, Cash/Card එකතුව, GRN සහ රීලෝඩ් ආදායම එකම තැනින් බලන්න.' : 'Check today\'s total sales, Cash vs Card drawer balance, top items, and reload commission.'}</p>
            </div>
            <div style="background:var(--bg-card-subtle); padding:12px; border-radius:10px; border:1px solid var(--border-card);">
              <b>🎂 ${isSi ? 'කාර්ය මණ්ඩල උපන්දින' : 'Staff Birthdays'}</b>
              <p class="muted" style="margin:4px 0 0;">${isSi ? '<b>Users</b> හි උපන්දිනය එක් කළ විට එදිනට ලස්සන උපන්දින සුභපැතුමක් සහ සවස 3ට කේක් පණිවිඩයක් පෙන්වයි!' : 'Add a staff birthday in <b>Users</b> — they get an animated Birthday Surprise on login plus a cute 3:00 PM cake reminder!'}</p>
            </div>
          </div>
        `, '#ec4899')}

      </div>
    </div>
  `;

  document.querySelectorAll('[data-help-lang]').forEach(btn => {
    btn.onclick = () => {
      lang = btn.dataset.helpLang;
      localStorage.setItem('kade_lang', lang);
      applyStatic();
      shell();
      vHelp();
    };
  });
}
