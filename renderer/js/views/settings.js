/* ==========================================================================
   VIEW: RECEIPT CUSTOMIZATION & LIVE THERMAL PREVIEW
   ========================================================================== */
async function vReceiptSettings() {
  const s = await call('settings:getReceipt');
  cachedReceiptSettings = s;

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('receiptSettings')}</h2>
        <span class="muted small">Customize store branding, address, phone numbers & live thermal preview</span>
      </div>
      <div style="display:flex; gap:10px;">
        <button class="btn btn-ghost" id="btnTestPrint">🖨️ ${t('printTest')}</button>
        <button class="btn btn-primary" id="btnSaveReceipt">${t('saveReceiptSettings')}</button>
      </div>
    </div>

    <div class="receipt-editor-layout">
      <!-- Left: Configuration Form -->
      <div class="panel-card" style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
          <label class="field-wrap">
            <span class="field-label">${t('shopName')}</span>
            <input id="rShopName" value="${esc(s.shopName)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('shopTagline')}</span>
            <input id="rShopTagline" value="${esc(s.shopTagline)}">
          </label>
          <label class="field-wrap" style="grid-column: 1 / -1;">
            <span class="field-label">${t('shopAddress')}</span>
            <input id="rShopAddress" value="${esc(s.shopAddress)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('shopPhone')}</span>
            <input id="rShopPhone" value="${esc(s.shopPhone)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('shopTaxNo')}</span>
            <input id="rShopTaxNo" value="${esc(s.shopTaxNo)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('receiptHeader')}</span>
            <input id="rReceiptHeader" value="${esc(s.receiptHeader)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('paperWidth')}</span>
            <select id="rPaperWidth">
              <option value="80mm" ${s.receiptPaperWidth === '80mm' ? 'selected' : ''}>80mm Standard Thermal Roll</option>
              <option value="58mm" ${s.receiptPaperWidth === '58mm' ? 'selected' : ''}>58mm Compact Thermal Roll</option>
            </select>
          </label>
          <label class="field-wrap" style="grid-column: 1 / -1;">
            <span class="field-label">${t('receiptFooter')}</span>
            <textarea id="rReceiptFooter" rows="2">${esc(s.receiptFooter)}</textarea>
          </label>
        </div>

        <label style="display:flex; align-items:center; gap:10px; cursor:pointer; padding:8px 0; border-top:1px solid var(--border-card);">
          <input type="checkbox" id="rAutoPrint" ${s.receiptAutoPrint === '1' ? 'checked' : ''} style="width:18px; height:18px;">
          <span style="font-weight:700; font-size:13px;">${t('autoPrintReceipt')}</span>
        </label>
      </div>

      <!-- Right: Live Simulated Thermal Receipt Preview -->
      <div style="display:flex; flex-direction:column; align-items:center; gap:12px;">
        <span class="small muted" style="font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">${t('livePreview')}</span>
        <div id="liveThermalPreviewWrap"></div>
      </div>
    </div>
  `;

  const getFormCfg = () => ({
    shopName: $('#rShopName').value,
    shopTagline: $('#rShopTagline').value,
    shopAddress: $('#rShopAddress').value,
    shopPhone: $('#rShopPhone').value,
    shopTaxNo: $('#rShopTaxNo').value,
    receiptHeader: $('#rReceiptHeader').value,
    receiptFooter: $('#rReceiptFooter').value,
    receiptPaperWidth: $('#rPaperWidth').value,
    receiptAutoPrint: $('#rAutoPrint').checked ? '1' : '0'
  });

  const sampleReceiptData = {
    invoiceNo: 'INV-000042',
    createdAt: new Date().toISOString(),
    cashier: me?.fullName || 'Cashier User',
    lines: [
      { name: 'Atlas CR Book 120 Pgs', qty: 2, price: 260, disc: 0, total: 520 },
      { name: 'Photocopy A4 B/W (Double Sided)', qty: 30, price: 15, disc: 0, total: 450 },
      { name: 'Atlas Chooty Pen (Blue)', qty: 3, price: 40, disc: 0, total: 120 },
      { name: 'Cartoon Anime Rubber Keytag', qty: 1, price: 150, disc: 0, total: 150 }
    ],
    subtotal: 1240,
    discount: 40,
    total: 1200,
    paid: 1500,
    balance: 300,
    paymentMethod: 'Cash'
  };

  const updatePreview = () => {
    const cfg = getFormCfg();
    $('#liveThermalPreviewWrap').innerHTML = renderStandardReceiptHtml(sampleReceiptData, cfg);
  };

  updatePreview();

  $('#rShopName').oninput = updatePreview;
  $('#rShopTagline').oninput = updatePreview;
  $('#rShopAddress').oninput = updatePreview;
  $('#rShopPhone').oninput = updatePreview;
  $('#rShopTaxNo').oninput = updatePreview;
  $('#rReceiptHeader').oninput = updatePreview;
  $('#rReceiptFooter').oninput = updatePreview;
  $('#rPaperWidth').onchange = updatePreview;
  $('#rAutoPrint').onchange = updatePreview;

  $('#btnTestPrint').onclick = () => {
    const cfg = getFormCfg();
    const container = document.getElementById('printableReceiptArea');
    if (container) {
      container.innerHTML = renderStandardReceiptHtml(sampleReceiptData, cfg);
      window.print();
    }
  };

  $('#btnSaveReceipt').onclick = async () => {
    try {
      const cfg = getFormCfg();
      await call('settings:saveReceipt', cfg);
      cachedReceiptSettings = cfg;
      posAutoPrint = cfg.receiptAutoPrint === '1';
      localStorage.setItem('kade_pos_autoprint', posAutoPrint ? '1' : '0');
      toast(t('saved'));
    } catch (err) {
      toast(err.message, 1);
    }
  };
}


/* ==========================================================================
   VIEW: AUTOMATED HOURLY DATABASE BACKUP & DATA PROTECTION
   ========================================================================== */
async function vBackup() {
  const info = await call('backup:getInfo');

  function fmtBytes(bytes) {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  function fmtTime(isoStr) {
    if (!isoStr) return 'Never executed';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    const diffMin = Math.round((Date.now() - d.getTime()) / 60000);
    let rel = '';
    if (diffMin < 1) rel = 'Just now';
    else if (diffMin < 60) rel = `${diffMin}m ago`;
    else {
      const h = Math.floor(diffMin / 60);
      const m = diffMin % 60;
      rel = `${h}h ${m}m ago`;
    }
    return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} (${rel})`;
  }

  const hasToday = Boolean(info.todayFile);

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('backupTitle')}</h2>
        <span class="muted small">${t('backupSub')}</span>
      </div>
      <div style="display:flex; gap:10px;">
        <button class="btn btn-ghost" id="btnOpenFolderHead">📂 ${t('openFolder')}</button>
        <button class="btn btn-primary" id="btnBackupNowHead">⚡ ${t('backupNow')}</button>
      </div>
    </div>

    <!-- Top KPI Stat Cards -->
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:20px;">
      <div class="panel-card" style="display:flex; flex-direction:column; gap:6px;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">⏱️ Auto-Backup Schedule</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <h3 style="margin:0; font-size:18px; font-weight:800;">Every 1 Hour</h3>
          <span class="pill ok" style="font-size:10px; font-weight:800;">ACTIVE</span>
        </div>
        <small class="muted">Runs automatically in background</small>
      </div>

      <div class="panel-card" style="display:flex; flex-direction:column; gap:6px;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">📅 Retention Strategy</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <h3 style="margin:0; font-size:18px; font-weight:800;">1 File Per Day</h3>
          <span class="pill info" style="font-size:10px; font-weight:800;">HOURLY UPDATE</span>
        </div>
        <small class="muted">Updated & overwritten every hour</small>
      </div>

      <div class="panel-card" style="display:flex; flex-direction:column; gap:6px;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">🕒 Last Backup Time</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <h3 style="margin:0; font-size:14px; font-weight:800; color:var(--text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${info.lastBackupTime ? fmtTime(info.lastBackupTime) : 'Pending first hourly run'}
          </h3>
        </div>
        <small class="muted">${info.lastBackupStatus === 'Success' ? '✓ Backup successful' : 'Status: ' + (info.lastBackupStatus || 'Ready')}</small>
      </div>

      <div class="panel-card" style="display:flex; flex-direction:column; gap:6px;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">💾 Today's File Size</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <h3 style="margin:0; font-size:18px; font-weight:800; color:var(--brand);">
            ${hasToday ? fmtBytes(info.todayFileSize) : '0 B'}
          </h3>
          <span class="pill ${hasToday ? 'ok' : 'warn'}" style="font-size:10px; font-weight:800;">
            ${hasToday ? (info.todayFileType || 'Active') : 'PENDING'}
          </span>
        </div>
        <small class="muted">${hasToday ? info.todayFile : 'Will generate on next cycle'}</small>
      </div>
    </div>

    <!-- Backup Storage Directory Selector -->
    <div class="panel-card" style="margin-bottom:20px;">
      <div class="panel-header-row" style="margin-bottom:12px;">
        <div>
          <h3 class="panel-heading" style="margin:0; font-size:16px;">📁 ${t('backupPathLabel')}</h3>
          <small class="muted">Select any local partition, Documents folder, or USB drive destination</small>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-sm btn-ghost" id="btnOpenFolderRow">📂 ${t('openFolder')}</button>
          <button class="btn btn-sm btn-primary" id="btnBrowseFolderRow">${t('browseFolder')}</button>
        </div>
      </div>

      <div style="display:flex; gap:10px; align-items:center; margin-bottom:14px; flex-wrap:wrap;">
        <div style="flex:1; min-width:280px;">
          <input id="txtBackupPath" value="${esc(info.backupPath)}" style="width:100%; font-family:monospace; font-size:13px; font-weight:600; padding:10px 14px; background:var(--bg-card-subtle); border:1px solid var(--border-card); border-radius:8px;">
        </div>
        <button class="btn btn-secondary btn-sm" id="btnSavePath">${t('savePath')}</button>
      </div>

      <div style="padding:12px 16px; border-radius:10px; background:radial-gradient(ellipse at top left, rgba(91,82,249,0.08), transparent 70%); border:1px solid rgba(91,82,249,0.2); font-size:12.5px; line-height:1.6;">
        <b>💡 How Hourly Database Protection Works:</b>
        <ul style="margin:6px 0 0; padding-left:18px; color:var(--text-muted);">
          <li><b>One File Per Day:</b> Rather than creating 24 separate files every single day and consuming storage space, the system saves exactly <b>one file per day</b> (e.g., <code>BookShop_Backup_${info.todayDate}.bak</code> or <code>.json</code>).</li>
          <li><b>Updated Hourly:</b> Every hour, the system updates this exact file with your latest inventory changes, sales receipts, and user activity.</li>
          <li><b>Dual-Safe Storage:</b> Performs both native SQL Server <code>.bak</code> backups and structured JSON database exports to ensure your data is 100% portable and protected across operating systems.</li>
        </ul>
      </div>
    </div>

    <!-- Today's Active Daily Backup Card -->
    <div class="panel-card" style="margin-bottom:20px; border-left:4px solid ${hasToday ? 'var(--accent-lime)' : 'var(--accent-amber)'};">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:24px;">${hasToday ? '🟢' : '🟡'}</span>
          <div>
            <h3 style="margin:0; font-size:16px; font-weight:800;">
              ${hasToday ? "Today's Active Daily Backup Is Up To Date" : "Today's First Backup Pending"}
            </h3>
            <span class="muted small">
              ${hasToday 
                ? `Last updated ${fmtTime(info.todayFileMtime)} · Overwritten/refreshed every hour` 
                : 'No backup recorded for today yet. It will run automatically or you can trigger it now.'}
            </span>
          </div>
        </div>
        <button class="btn btn-sm btn-primary" id="btnBackupNowCard">⚡ ${hasToday ? 'Update Backup Now' : 'Create First Backup Now'}</button>
      </div>

      ${hasToday ? `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; padding:12px; background:var(--bg-card-subtle); border-radius:8px;">
          <div>
            <span class="muted small" style="display:block;">${t('fileName')}</span>
            <code style="font-size:13px; font-weight:800; color:var(--brand);">${info.todayFile}</code>
          </div>
          <div>
            <span class="muted small" style="display:block;">${t('fileSize')}</span>
            <b style="font-size:13.5px;">${fmtBytes(info.todayFileSize)}</b>
          </div>
          <div>
            <span class="muted small" style="display:block;">${t('fileType')}</span>
            <span class="pill info" style="font-size:11px;">${info.todayFileType || 'SQL Server / JSON'}</span>
          </div>
          <div>
            <span class="muted small" style="display:block;">${t('lastUpdated')}</span>
            <b style="font-size:13px;">${fmtTime(info.todayFileMtime)}</b>
          </div>
        </div>
      ` : `
        <div style="padding:14px; text-align:center; color:var(--text-muted); font-size:13px;">
          Press <b>⚡ Create First Backup Now</b> to create today's backup file immediately.
        </div>
      `}
    </div>

    <!-- Past Daily Backups Archives -->
    <div class="panel-card">
      <div class="panel-header-row" style="margin-bottom:14px;">
        <div>
          <h3 class="panel-heading" style="margin:0; font-size:16px;">📚 ${t('historyBackups')}</h3>
          <small class="muted">Daily backup files found in the selected folder (${info.backupsList.length} files found)</small>
        </div>
        <button class="btn btn-sm btn-ghost" id="btnRefreshList">🔄 Refresh List</button>
      </div>

      ${info.backupsList.length ? `
        <div class="table-card" style="margin-top:10px;">
          <table>
            <thead>
              <tr>
                <th style="width:130px;">Date</th>
                <th>${t('fileName')}</th>
                <th style="width:100px;">${t('fileType')}</th>
                <th style="width:110px;">${t('fileSize')}</th>
                <th style="width:200px;">${t('lastUpdated')}</th>
                <th style="width:120px; text-align:right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${info.backupsList.map(b => `
                <tr>
                  <td><b style="font-size:13px;">${b.date}</b></td>
                  <td><code style="font-size:12.5px; font-weight:700;">${b.fileName}</code></td>
                  <td><span class="pill ${b.type === 'BAK' ? 'info' : 'ok'}" style="font-size:10px;">${b.type}</span></td>
                  <td>${fmtBytes(b.size)}</td>
                  <td><span class="small muted">${fmtTime(b.updatedAt)}</span></td>
                  <td style="text-align:right;">
                    <button class="btn btn-xs btn-ghost btn-open-item-folder" title="Open directory">📂 Reveal</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `
        <div style="padding:32px; text-align:center; color:var(--text-muted);">
          <div style="font-size:32px; margin-bottom:8px;">📂</div>
          <p style="margin:0; font-size:13.5px;">No historical backup files in this folder yet.</p>
          <small>Automated hourly backups will record daily archives here automatically.</small>
        </div>
      `}
    </div>
  `;

  // ── Append Cloud Backup section ──────────────────────────────────────────
  let cloud = { enabled: false, connected: false, email: null, lastCloudBackupTime: null, lastCloudBackupStatus: null, folderId: '', hasCredentials: false, clientId: '' };
  try { cloud = await call('backup:getCloudStatus'); } catch {}

  const cloudSection = document.createElement('div');
  cloudSection.id = 'cloudBackupSection';
  cloudSection.innerHTML = `
    <div class="cloud-backup-card" style="margin-bottom:20px;">
      <div class="panel-header-row" style="margin-bottom:16px;">
        <div>
          <h3 style="margin:0; font-size:17px; font-weight:800; display:flex; align-items:center; gap:8px;">
            <span style="font-size:22px;">☁️</span> ${t('cloudBackupTitle')}
          </h3>
          <small class="muted">${t('cloudBackupSub')}</small>
        </div>
        <span class="pill ${cloud.connected ? 'ok' : 'warn'}" style="font-size:11px; font-weight:800; padding:4px 12px;">
          ${cloud.connected ? '● CONNECTED' : '○ NOT CONNECTED'}
        </span>
      </div>

      ${cloud.connected ? `
      <!-- Connected state -->
      <div class="cloud-account-row" style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:16px; padding:14px 16px; border-radius:10px; background:rgba(72,187,120,0.08); border:1px solid rgba(72,187,120,0.3);">
        <div style="width:38px; height:38px; border-radius:50%; background:linear-gradient(135deg,#4285F4,#34A853); display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">🔒</div>
        <div style="flex:1; min-width:140px;">
          <div style="font-weight:700; font-size:14px;">${esc(cloud.email || 'Google Account')}</div>
          <small class="muted">Google Drive connected</small>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" id="btnCloudUploadNow">⬆️ Upload Now</button>
          <button class="btn btn-sm btn-ghost" id="btnCloudDisconnect" style="color:var(--danger);">Disconnect</button>
        </div>
      </div>
      ` : `
      <!-- Not connected state -->
      <div style="padding:14px 16px; border-radius:10px; background:rgba(237,137,54,0.08); border:1px solid rgba(237,137,54,0.25); margin-bottom:16px; font-size:13px; color:var(--text-muted); line-height:1.6;">
        Connect your Google account to automatically sync backups to your Drive after every hourly backup. Your data stays safe even if this PC's hard drive fails.
      </div>
      `}

      <!-- Status row -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-bottom:16px;">
        <div style="padding:12px 14px; border-radius:9px; background:var(--bg-card-subtle); border:1px solid var(--border-card);">
          <div class="muted small" style="font-weight:700; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">☁️ Last Cloud Upload</div>
          <div style="font-weight:700; font-size:13px;">${cloud.lastCloudBackupTime ? new Date(cloud.lastCloudBackupTime).toLocaleString() : 'Never'}</div>
          <small class="muted">${cloud.lastCloudBackupStatus || 'No uploads yet'}</small>
        </div>
        <div style="padding:12px 14px; border-radius:9px; background:var(--bg-card-subtle); border:1px solid var(--border-card);">
          <div class="muted small" style="font-weight:700; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">📂 Drive Folder ID</div>
          <input id="txtDriveFolderId" value="${esc(cloud.folderId || '')}" placeholder="Leave blank = My Drive root" style="width:100%; font-size:12px; font-family:monospace; padding:6px 10px; border-radius:6px; background:var(--bg-card-subtle); border:1px solid var(--border-card); color:var(--text-main);">
          <small class="muted">Paste Google Drive folder ID (from URL)</small>
        </div>
        <div style="padding:12px 14px; border-radius:9px; background:var(--bg-card-subtle); border:1px solid var(--border-card); display:flex; flex-direction:column; gap:6px; justify-content:center;">
          <div class="muted small" style="font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">⚡ Auto-Sync</div>
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:600; font-size:13px;">
            <div class="cloud-toggle-wrap">
              <input type="checkbox" id="chkCloudAutoSync" ${cloud.enabled ? 'checked' : ''} ${!cloud.connected ? 'disabled' : ''} style="display:none;">
              <div class="cloud-toggle-track" id="cloudToggleTrack" style="width:42px;height:24px;border-radius:12px;background:${cloud.enabled ? '#38a169' : '#cbd5e0'};position:relative;cursor:pointer;transition:background 0.2s;">
                <div style="width:18px;height:18px;border-radius:50%;background:#fff;position:absolute;top:3px;left:${cloud.enabled ? '21px' : '3px'};transition:left 0.2s;box-shadow:0 1px 4px rgba(0,0,0,0.25);"></div>
              </div>
            </div>
            <span>${cloud.enabled ? 'Auto-sync ON' : 'Auto-sync OFF'}</span>
          </label>
          <small class="muted">Upload after every hourly backup</small>
        </div>
      </div>

      <!-- Google OAuth2 Credentials (collapsible setup) -->
      <details id="cloudCredDetails" ${!cloud.hasCredentials ? 'open' : ''} style="border:1px solid var(--border-card); border-radius:10px; overflow:hidden;">
        <summary style="padding:12px 16px; font-weight:700; font-size:13px; cursor:pointer; background:var(--bg-card-subtle); list-style:none; display:flex; align-items:center; gap:8px;">
          <span>⚙️</span>
          <span>${cloud.hasCredentials ? '✓ Google API Credentials Saved  (click to update)' : '🔑 Step 1 — Enter Google API Credentials'}</span>
        </summary>
        <div style="padding:16px; background:var(--bg-card);">
          <div style="padding:12px 14px; border-radius:8px; background:rgba(91,82,249,0.07); border:1px solid rgba(91,82,249,0.18); font-size:12.5px; line-height:1.7; margin-bottom:14px;">
            <b>📋 One-time setup (takes ~5 minutes):</b>
            <ol style="margin:6px 0 0; padding-left:18px; color:var(--text-muted);">
              <li>Go to <b>console.cloud.google.com</b> → Create a new project</li>
              <li>Enable the <b>Google Drive API</b> from Library</li>
              <li>Go to <b>APIs &amp; Services → Credentials → Create OAuth 2.0 Client ID</b></li>
              <li>Application type: <b>Desktop App</b> → Download the credentials</li>
              <li>Under <b>OAuth consent screen</b>, add your Gmail as a Test User</li>
              <li>Paste the <b>Client ID</b> and <b>Client Secret</b> below</li>
            </ol>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
            <div>
              <label class="form-label" style="font-size:12px; font-weight:700;">Client ID</label>
              <input id="txtGClientId" type="text" value="${esc(cloud.fullClientId || '')}" placeholder="xxxx.apps.googleusercontent.com" style="width:100%; font-size:12px; padding:8px 10px; border-radius:7px; background:var(--bg-card-subtle); border:1px solid var(--border-card); color:var(--text-main); font-family:monospace;">
            </div>
            <div>
              <label class="form-label" style="font-size:12px; font-weight:700;">Client Secret</label>
              <input id="txtGClientSecret" type="password" value="${cloud.hasClientSecret ? '••••••••••••••••' : ''}" placeholder="GOCSPX-..." style="width:100%; font-size:12px; padding:8px 10px; border-radius:7px; background:var(--bg-card-subtle); border:1px solid var(--border-card); color:var(--text-main); font-family:monospace;">
            </div>
          </div>
          <button class="btn btn-secondary btn-sm" id="btnSaveCredentials">💾 Save Credentials</button>
          ${cloud.hasCredentials ? `<span style="margin-left:10px; font-size:12px; color:#38a169; font-weight:600;">✓ Credentials saved (ID: ${esc(cloud.clientId)})</span>` : ''}
        </div>
      </details>

      ${cloud.hasCredentials && !cloud.connected ? `
      <div style="margin-top:14px; text-align:center;">
        <button class="btn btn-primary" id="btnConnectGoogle" style="font-size:15px; padding:12px 28px;">
          <span style="margin-right:8px;">🔗</span> Connect Google Account
        </button>
        <p class="muted" style="margin:8px 0 0; font-size:12px;">A browser window will open for Google sign-in. Return here after approval.</p>
      </div>
      ` : ''}
    </div>
  `;
  $('#view').appendChild(cloudSection);

  // Cloud section event handlers
  const btnSaveCreds = $('#btnSaveCredentials');
  if (btnSaveCreds) {
    btnSaveCreds.onclick = async () => {
      const cid = $('#txtGClientId').value.trim();
      const csec = $('#txtGClientSecret').value.trim();
      if (!cid || (!csec && !cloud.hasClientSecret)) { toast('Enter both Client ID and Client Secret', 1); return; }
      try {
        btnSaveCreds.disabled = true; btnSaveCreds.textContent = '⏳ Saving…';
        await call('backup:saveGoogleCredentials', { clientId: cid, clientSecret: csec });
        toast('✅ Credentials saved! Now click Connect Google Account.');
        await vBackup();
      } catch (e) { toast(e.message, 1); btnSaveCreds.disabled = false; btnSaveCreds.innerHTML = '💾 Save Credentials'; }
    };
  }

  const btnConnect = $('#btnConnectGoogle');
  if (btnConnect) {
    btnConnect.onclick = async () => {
      try {
        btnConnect.disabled = true; btnConnect.innerHTML = '⏳ Opening browser…';
        toast('Opening Google sign-in in your browser…');
        const res = await call('backup:googleConnect');
        toast(`✅ Connected as ${res.email}!`);
        await vBackup();
      } catch (e) { toast(e.message, 1); await vBackup(); }
    };
  }

  const btnDisconnect = $('#btnCloudDisconnect');
  if (btnDisconnect) {
    btnDisconnect.onclick = async () => {
      if (!confirm('Disconnect Google Drive? Auto-sync will stop.')) return;
      try {
        await call('backup:googleDisconnect');
        toast('Google Drive disconnected.');
        await vBackup();
      } catch (e) { toast(e.message, 1); }
    };
  }

  const btnUploadNow = $('#btnCloudUploadNow');
  if (btnUploadNow) {
    btnUploadNow.onclick = async () => {
      try {
        btnUploadNow.disabled = true; btnUploadNow.innerHTML = '⏳ Uploading…';
        const res = await call('backup:googleUploadNow');
        toast(`✅ Uploaded: ${res.fileName}`);
        await vBackup();
      } catch (e) { toast(e.message, 1); btnUploadNow.disabled = false; btnUploadNow.innerHTML = '⬆️ Upload Now'; }
    };
  }

  const toggleTrack = $('#cloudToggleTrack');
  const chkAutoSync = $('#chkCloudAutoSync');
  if (toggleTrack && chkAutoSync) {
    toggleTrack.onclick = async () => {
      if (chkAutoSync.disabled) return;
      const newVal = !chkAutoSync.checked;
      try {
        await call('backup:googleSetEnabled', { enabled: newVal });
        toast(newVal ? 'Auto cloud sync enabled.' : 'Auto cloud sync disabled.');
        await vBackup();
      } catch (e) { toast(e.message, 1); }
    };
  }

  const folderInput = $('#txtDriveFolderId');
  if (folderInput) {
    let folderSaveTimer = null;
    folderInput.onchange = async () => {
      clearTimeout(folderSaveTimer);
      folderSaveTimer = setTimeout(async () => {
        try {
          await call('backup:googleSetFolder', { folderId: folderInput.value.trim() });
          toast('Drive folder ID saved.');
        } catch (e) { toast(e.message, 1); }
      }, 800);
    };
  }
  const triggerBackup = async (btn) => {
    try {
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '⏳ Backing up…';
      }
      toast(t('backingUp'));
      const res = await call('backup:run');
      if (res.success) {
        toast(t('backupSuccess'));
      } else {
        toast('Backup error: ' + (res.error || 'Unknown error'), 1);
      }
      await vBackup();
    } catch (e) {
      toast(e.message, 1);
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '⚡ ' + t('backupNow');
      }
    }
  };

  const btnHead = $('#btnBackupNowHead');
  if (btnHead) btnHead.onclick = () => triggerBackup(btnHead);

  const btnCard = $('#btnBackupNowCard');
  if (btnCard) btnCard.onclick = () => triggerBackup(btnCard);

  const openFolderFn = async () => {
    try {
      await call('backup:openFolder');
    } catch (e) {
      toast(e.message, 1);
    }
  };

  const btnOpenHead = $('#btnOpenFolderHead');
  if (btnOpenHead) btnOpenHead.onclick = openFolderFn;

  const btnOpenRow = $('#btnOpenFolderRow');
  if (btnOpenRow) btnOpenRow.onclick = openFolderFn;

  document.querySelectorAll('.btn-open-item-folder').forEach(el => {
    el.onclick = openFolderFn;
  });

  const btnBrowse = $('#btnBrowseFolderRow');
  if (btnBrowse) {
    btnBrowse.onclick = async () => {
      try {
        const res = await call('backup:chooseDirectory');
        if (!res.canceled && res.path) {
          toast(`Backup folder path updated to: ${res.path}`);
          await vBackup();
        }
      } catch (e) {
        toast(e.message, 1);
      }
    };
  }

  const btnSave = $('#btnSavePath');
  if (btnSave) {
    btnSave.onclick = async () => {
      try {
        const p = $('#txtBackupPath').value;
        await call('backup:setPath', { path: p });
        toast('Backup directory updated successfully!');
        await vBackup();
      } catch (e) {
        toast(e.message, 1);
      }
    };
  }

  const btnRef = $('#btnRefreshList');
  if (btnRef) btnRef.onclick = () => vBackup();
}

