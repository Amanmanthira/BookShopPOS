const { app, BrowserWindow, dialog, shell } = require("electron");
const path = require("path");
const fs = require("fs");
const https = require("https");
const http = require("http");
const ctx = require("../context");
const { DB, MA } = require("../config");
const { getSettings, setSetting } = require("../db");
const { handle } = require("../ipc");

/* ==========================================================================
   AUTOMATED DATABASE BACKUP SYSTEM (Hourly, 1 File Per Day Overwritten/Updated)
   ========================================================================== */
function getDefaultBackupPath() {
  try {
    const docs = app.getPath('documents');
    if (docs && fs.existsSync(docs)) return path.join(docs, 'BookShop_Backups');
  } catch {}
  try {
    const userD = app.getPath('userData');
    if (userD) return path.join(userD, 'Backups');
  } catch {}
  return path.join(__dirname, '..', '..', '..', 'backups');
}

async function performDatabaseBackup() {
  if (!ctx.pool || !ctx.ctx.pool.connected) {
    console.warn('[AutoBackup] Database pool not ready, skipping backup.');
    return { success: false, error: 'Database not connected' };
  }

  const s = await getSettings();
  let targetFolder = (s.backupPath || '').trim();
  if (!targetFolder) targetFolder = getDefaultBackupPath();

  try {
    if (!fs.existsSync(targetFolder)) {
      fs.mkdirSync(targetFolder, { recursive: true });
    }
  } catch (err) {
    console.error('[AutoBackup] Failed to ensure backup folder:', err.message);
    targetFolder = path.join(app.getPath('userData') || __dirname, 'Backups');
    fs.mkdirSync(targetFolder, { recursive: true });
  }

  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  
  // Strategy: Exactly ONE file per day, updated/overwritten every hour!
  const bakFileName = `BookShop_Backup_${dateStr}.bak`;
  const jsonFileName = `BookShop_Backup_${dateStr}.json`;
  
  const bakFilePath = path.join(targetFolder, bakFileName);
  const jsonFilePath = path.join(targetFolder, jsonFileName);

  let bakSuccess = false;
  let bakError = null;
  let bakSize = 0;

  // 1. Attempt Native SQL Server .bak Backup with WITH INIT, FORMAT to update the single daily file
  try {
    await ctx.pool.request()
      .input('path', sql.NVarChar, bakFilePath)
      .input('name', sql.NVarChar, `BookShopPOS-DailyBackup-${dateStr}`)
      .query(`BACKUP DATABASE [${DB.database}] TO DISK = @path WITH INIT, FORMAT, NAME = @name, SKIP, NOREWIND, NOUNLOAD, STATS = 10`);
    
    if (fs.existsSync(bakFilePath)) {
      bakSuccess = true;
      bakSize = fs.statSync(bakFilePath).size;
    }
  } catch (err) {
    bakError = err.message;
    console.warn('[AutoBackup] Native SQL Server .bak backup note:', err.message);
  }

  // 2. Comprehensive Structured JSON Database Snapshot (Guaranteed via Node.js permissions)
  let jsonSuccess = false;
  let jsonSize = 0;
  let stats = {};
  try {
    const q = () => ctx.pool.request();
    const [users, items, sales, saleItems, settings, payments, grns, grnItems, subCodes, returns, returnItems, suppReturns, suppReturnItems, categories, discounts] = await Promise.all([
      q().query('SELECT Id, Username, FullName, Role, Active, Permissions, PasswordHash FROM Users').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM Items').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM Sales').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM SaleItems').then(r => r.recordset).catch(() => []),
      q().query('SELECT [Key], [Value] FROM Settings').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM Payments').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM GRNs').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM GRNItems').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM SubscriptionCodes').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM Returns').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM ReturnItems').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM SupplierReturns').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM SupplierReturnItems').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM Categories').then(r => r.recordset).catch(() => []),
      q().query('SELECT * FROM Discounts').then(r => r.recordset).catch(() => [])
    ]);

    stats = {
      usersCount: users.length,
      itemsCount: items.length,
      categoriesCount: categories.length,
      discountsCount: discounts.length,
      salesCount: sales.length,
      saleItemsCount: saleItems.length,
      grnCount: grns.length,
      returnsCount: returns.length,
      supplierReturnsCount: suppReturns.length,
      paymentsCount: payments.length
    };

    const dump = {
      app: 'Amectar BookShop POS',
      version: '2.0',
      database: DB.database,
      backupDate: dateStr,
      lastUpdated: now.toISOString(),
      lastUpdatedFormatted: `${dateStr} ${timeStr}`,
      frequency: 'Hourly (Updated into same daily file)',
      stats,
      data: {
        Users: users,
        Categories: categories || [],
        Items: items,
        Sales: sales,
        SaleItems: saleItems,
        Settings: settings,
        Payments: payments,
        GRNs: grns,
        GRNItems: grnItems,
        SubscriptionCodes: subCodes,
        Returns: returns,
        ReturnItems: returnItems,
        SupplierReturns: suppReturns,
        SupplierReturnItems: suppReturnItems,
        Discounts: discounts || []
      }
    };

    fs.writeFileSync(jsonFilePath, JSON.stringify(dump, null, 2), 'utf-8');
    jsonSuccess = true;
    jsonSize = fs.statSync(jsonFilePath).size;
  } catch (err) {
    console.error('[AutoBackup] Error exporting JSON backup:', err.message);
  }

  const success = bakSuccess || jsonSuccess;
  const isoNow = now.toISOString();

  await setSetting('lastBackupTime', isoNow);
  await setSetting('lastBackupStatus', success ? 'Success' : 'Failed');
  await setSetting('lastBackupFile', bakSuccess ? bakFileName : jsonFileName);
  await setSetting('lastBackupSize', String(bakSuccess ? bakSize : jsonSize));

  // ☁️ Auto Cloud Upload — if Google Drive sync is enabled and JSON backup succeeded
  if (jsonSuccess && jsonFilePath) {
    try {
      const cs = await getSettings();
      if (cs.googleDriveEnabled === 'true' && cs.googleDriveToken) {
        console.log('[CloudBackup] Uploading to Google Drive...');
        await uploadBackupToGoogleDrive(jsonFilePath);
        await setSetting('lastCloudBackupTime', isoNow);
        await setSetting('lastCloudBackupStatus', 'Success');
        console.log('[CloudBackup] Upload complete.');
      }
    } catch (cloudErr) {
      console.error('[CloudBackup] Upload failed:', cloudErr.message);
      await setSetting('lastCloudBackupStatus', 'Error: ' + cloudErr.message.substring(0, 120));
    }
  }

  return {
    success,
    dateStr,
    timeStr,
    targetFolder,
    bakSuccess,
    bakFileName,
    bakSize,
    bakError,
    jsonSuccess,
    jsonFileName,
    jsonSize,
    stats,
    updatedAt: isoNow
  };
}

async function getBackupInfo() {
  const s = await getSettings();
  const folder = (s.backupPath || '').trim() || getDefaultBackupPath();
  
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  
  const todayBak = `BookShop_Backup_${todayStr}.bak`;
  const todayJson = `BookShop_Backup_${todayStr}.json`;

  let todayFile = null;
  let todayFileSize = 0;
  let todayFileMtime = null;
  let todayFileType = null;

  if (fs.existsSync(folder)) {
    const bakPath = path.join(folder, todayBak);
    const jsonPath = path.join(folder, todayJson);
    if (fs.existsSync(bakPath)) {
      const st = fs.statSync(bakPath);
      todayFile = todayBak;
      todayFileSize = st.size;
      todayFileMtime = st.mtime.toISOString();
      todayFileType = 'BAK (SQL Server)';
    } else if (fs.existsSync(jsonPath)) {
      const st = fs.statSync(jsonPath);
      todayFile = todayJson;
      todayFileSize = st.size;
      todayFileMtime = st.mtime.toISOString();
      todayFileType = 'JSON (Structured DB)';
    }
  }

  // Scan folder for all daily backup files
  const backupsList = [];
  try {
    if (fs.existsSync(folder)) {
      const files = fs.readdirSync(folder);
      const seenDates = new Set();
      for (const f of files) {
        if (f.startsWith('BookShop_Backup_') && (f.endsWith('.bak') || f.endsWith('.json'))) {
          const match = f.match(/BookShop_Backup_(\d{4}-\d{2}-\d{2})\.(bak|json)/);
          if (match) {
            const date = match[1];
            const fullPath = path.join(folder, f);
            const st = fs.statSync(fullPath);
            backupsList.push({
              fileName: f,
              date,
              type: match[2].toUpperCase(),
              size: st.size,
              updatedAt: st.mtime.toISOString()
            });
          }
        }
      }
      backupsList.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }
  } catch (e) {
    console.error('Error scanning backup directory:', e);
  }

  return {
    backupPath: folder,
    isDefault: !s.backupPath,
    interval: 'Every 1 Hour',
    strategy: '1 File Per Day (Updated Hourly)',
    lastBackupTime: s.lastBackupTime || todayFileMtime || null,
    lastBackupStatus: s.lastBackupStatus || (todayFile ? 'Success' : 'Pending'),
    todayDate: todayStr,
    todayFile,
    todayFileSize,
    todayFileMtime,
    todayFileType,
    backupsList: backupsList.slice(0, 50)
  };
}

let backupTimer = null;
function startBackupSchedule() {
  if (backupTimer) clearInterval(backupTimer);
  // Auto-backup runs automatically every 1 hour (3600000 ms)
  backupTimer = setInterval(async () => {
    try {
      console.log('[AutoBackup] Hourly scheduled backup starting...');
      await performDatabaseBackup();
      console.log('[AutoBackup] Hourly scheduled backup complete.');
    } catch (e) {
      console.error('[AutoBackup] Hourly backup failed:', e.message);
    }
  }, 60 * 60 * 1000);
}

handle('backup:getInfo', MA, async () => await getBackupInfo());
handle('backup:run', MA, async () => await performDatabaseBackup());
handle('backup:chooseDirectory', MA, async () => {
  const win = BrowserWindow.getFocusedWindow();
  const res = await dialog.showOpenDialog(win, {
    title: 'Select Destination Folder for Automated Hourly Backups',
    properties: ['openDirectory', 'createDirectory']
  });
  if (res.canceled || !res.filePaths.length) return { canceled: true };
  const chosenPath = res.filePaths[0];
  await setSetting('backupPath', chosenPath);
  return { canceled: false, path: chosenPath, info: await getBackupInfo() };
});
handle('backup:setPath', MA, async ({ path: newPath }) => {
  if (!newPath || !newPath.trim()) throw new Error('Backup folder path cannot be empty');
  const clean = newPath.trim();
  if (!fs.existsSync(clean)) {
    fs.mkdirSync(clean, { recursive: true });
  }
  await setSetting('backupPath', clean);
  return await getBackupInfo();
});
handle('backup:openFolder', MA, async () => {
  const s = await getSettings();
  const bPath = (s.backupPath || '').trim() || getDefaultBackupPath();
  if (!fs.existsSync(bPath)) {
    fs.mkdirSync(bPath, { recursive: true });
  }
  await shell.openPath(bPath);
  return true;
});

/* ==========================================================================
   GOOGLE DRIVE CLOUD BACKUP SYSTEM
   Uses Google Drive REST API v3 via built-in Node.js https module (no extra deps).
   OAuth2 flow: browser → localhost callback → token exchange → refresh stored in DB.
   ========================================================================== */

// NOTE: These credentials are read from Settings so each shop owner configures their own.
// Setup: Google Cloud Console → Create Project → Enable Drive API → Create OAuth2 Desktop credentials
// Redirect URI must be: http://localhost:42813/oauth/google
const GDRIVE_REDIRECT = 'http://localhost:42813/oauth/google';
const GDRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const GDRIVE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const GDRIVE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GDRIVE_UPLOAD_URL = 'https://www.googleapis.com/upload/drive/v3/files';
const GDRIVE_FILES_URL = 'https://www.googleapis.com/drive/v3/files';
const GDRIVE_USERINFO_URL = 'https://www.googleapis.com/oauth2/v3/userinfo';

// Simple HTTPS request helper (returns parsed JSON)
function httpsRequest(options, postData) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ statusCode: res.statusCode, body: JSON.parse(data) });
        } catch {
          resolve({ statusCode: res.statusCode, body: data });
        }
      });
    });
    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

// Exchange authorization code for tokens
async function gdriveExchangeCode(code, clientId, clientSecret) {
  const body = new URLSearchParams({
    code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: GDRIVE_REDIRECT,
    grant_type: 'authorization_code'
  }).toString();
  const res = await httpsRequest({
    hostname: 'oauth2.googleapis.com',
    path: '/token',
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': Buffer.byteLength(body) }
  }, body);
  if (res.statusCode !== 200 || res.body.error) throw new Error(res.body.error_description || res.body.error || 'Token exchange failed');
  return res.body; // { access_token, refresh_token, token_type, expires_in }
}

// Get new access token using refresh token
async function gdriveRefreshAccessToken(refreshToken, clientId, clientSecret) {
  const body = new URLSearchParams({
    refresh_token: refreshToken,
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'refresh_token'
  }).toString();
  const res = await httpsRequest({
    hostname: 'oauth2.googleapis.com',
    path: '/token',
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': Buffer.byteLength(body) }
  }, body);
  if (res.statusCode !== 200 || res.body.error) throw new Error(res.body.error_description || res.body.error || 'Token refresh failed');
  return res.body.access_token;
}

// Get Google account email using access token
async function gdriveGetUserEmail(accessToken) {
  const res = await httpsRequest({
    hostname: 'www.googleapis.com',
    path: '/oauth2/v3/userinfo',
    method: 'GET',
    headers: { 'Authorization': `Bearer ${accessToken}` }
  });
  return res.body.email || res.body.name || 'Unknown Account';
}

// Upload file to Google Drive using multipart upload
async function gdriveUploadFile(accessToken, filePath, fileName, folderId) {
  const fileContent = fs.readFileSync(filePath);
  const mimeType = 'application/json';
  const metadata = { name: fileName, mimeType };
  if (folderId) metadata.parents = [folderId];
  const metaStr = JSON.stringify(metadata);
  const boundary = '---BookShopPOS_boundary_xyz987';
  const bodyParts = [
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metaStr}\r\n`,
    `--${boundary}\r\nContent-Type: ${mimeType}\r\n\r\n`,
    fileContent,
    `\r\n--${boundary}--`
  ];
  // Build the full body as a Buffer
  const buffers = bodyParts.map(p => Buffer.isBuffer(p) ? p : Buffer.from(p, 'utf8'));
  const fullBody = Buffer.concat(buffers);

  // Check if file already exists (to update instead of create new)
  const searchQuery = encodeURIComponent(`name='${fileName}'${folderId ? ` and '${folderId}' in parents` : ''} and trashed=false`);
  const searchRes = await httpsRequest({
    hostname: 'www.googleapis.com',
    path: `/drive/v3/files?q=${searchQuery}&fields=files(id,name)`,
    method: 'GET',
    headers: { 'Authorization': `Bearer ${accessToken}` }
  });
  const existingFiles = (searchRes.body.files || []);
  const existingId = existingFiles.length > 0 ? existingFiles[0].id : null;

  let uploadPath, uploadMethod;
  if (existingId) {
    // Update existing file (PATCH)
    uploadPath = `/upload/drive/v3/files/${existingId}?uploadType=multipart`;
    uploadMethod = 'PATCH';
  } else {
    // Create new file
    uploadPath = '/upload/drive/v3/files?uploadType=multipart';
    uploadMethod = 'POST';
  }

  const uploadRes = await httpsRequest({
    hostname: 'www.googleapis.com',
    path: uploadPath,
    method: uploadMethod,
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
      'Content-Length': fullBody.length
    }
  }, fullBody);

  if (uploadRes.statusCode !== 200 && uploadRes.statusCode !== 201) {
    throw new Error(`Drive upload failed (${uploadRes.statusCode}): ${JSON.stringify(uploadRes.body)}`);
  }
  return uploadRes.body; // { id, name, ... }
}

// Main cloud upload function — called after each local backup
async function uploadBackupToGoogleDrive(jsonFilePath) {
  const s = await getSettings();
  const clientId = (s.googleDriveClientId || '').trim();
  const clientSecret = (s.googleDriveClientSecret || '').trim();
  const refreshToken = (s.googleDriveToken || '').trim();
  const folderId = (s.googleDriveFolderId || '').trim() || null;

  if (!clientId || !clientSecret) throw new Error('Google Drive credentials not configured. Enter Client ID & Secret in Cloud Backup settings.');
  if (!refreshToken) throw new Error('Not connected to Google Drive. Please connect your Google account first.');
  if (!fs.existsSync(jsonFilePath)) throw new Error('Backup file not found: ' + jsonFilePath);

  const accessToken = await gdriveRefreshAccessToken(refreshToken, clientId, clientSecret);
  const fileName = path.basename(jsonFilePath);
  const result = await gdriveUploadFile(accessToken, jsonFilePath, fileName, folderId || null);
  return result;
}

// OAuth local callback server (one-shot, self-closing)
let oauthServer = null;
function startOAuthServer(clientId, clientSecret) {
  return new Promise((resolve, reject) => {
    if (oauthServer) { try { oauthServer.close(); } catch {} oauthServer = null; }
    oauthServer = http.createServer(async (req, res) => {
      try {
        const url = new URL('http://localhost:42813' + req.url);
        if (url.pathname !== '/oauth/google') { res.end('Not found'); return; }
        const code = url.searchParams.get('code');
        const error = url.searchParams.get('error');
        if (error) {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(`<html><body style="font-family:sans-serif;text-align:center;padding:60px;"><h2 style="color:#e53e3e">❌ Authorization Cancelled</h2><p>${error}</p><p>You can close this window.</p></body></html>`);
          oauthServer.close(); oauthServer = null;
          reject(new Error('OAuth cancelled: ' + error));
          return;
        }
        if (!code) { res.end('No code'); return; }
        // Exchange code for tokens
        const tokens = await gdriveExchangeCode(code, clientId, clientSecret);
        // Get email
        let email = 'Unknown';
        try { email = await gdriveGetUserEmail(tokens.access_token); } catch {}
        // Save tokens to settings
        await setSetting('googleDriveToken', tokens.refresh_token || '');
        await setSetting('googleDriveEmail', email);
        await setSetting('googleDriveEnabled', 'true');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`<html><body style="font-family:sans-serif;text-align:center;padding:60px;background:#f0fff4;"><h2 style="color:#276749">✅ Google Drive Connected!</h2><p>Connected as: <b>${email}</b></p><p>You can close this window and return to BookShop POS.</p><script>setTimeout(()=>window.close(),3000)</script></body></html>`);
        oauthServer.close(); oauthServer = null;
        resolve({ email, refreshToken: tokens.refresh_token });
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end(`<html><body style="font-family:sans-serif;text-align:center;padding:60px;"><h2 style="color:#e53e3e">❌ Error</h2><p>${err.message}</p></body></html>`);
        oauthServer.close(); oauthServer = null;
        reject(err);
      }
    });
    oauthServer.listen(42813, '127.0.0.1', () => {
      // Build OAuth URL and open in browser
      const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: GDRIVE_REDIRECT,
        response_type: 'code',
        scope: GDRIVE_SCOPE,
        access_type: 'offline',
        prompt: 'consent'
      });
      shell.openExternal(`${GDRIVE_AUTH_URL}?${params.toString()}`);
    });
    oauthServer.on('error', (err) => {
      reject(new Error('Could not start OAuth server: ' + err.message));
    });
    // Timeout after 5 minutes
    setTimeout(() => {
      if (oauthServer) { oauthServer.close(); oauthServer = null; }
      reject(new Error('OAuth timeout: no response within 5 minutes.'));
    }, 5 * 60 * 1000);
  });
}

// IPC: Get cloud backup status
handle('backup:getCloudStatus', MA, async () => {
  const s = await getSettings();
  return {
    enabled: s.googleDriveEnabled === 'true',
    connected: !!(s.googleDriveToken && s.googleDriveToken.trim()),
    email: s.googleDriveEmail || null,
    lastCloudBackupTime: s.lastCloudBackupTime || null,
    lastCloudBackupStatus: s.lastCloudBackupStatus || null,
    folderId: s.googleDriveFolderId || '',
    hasCredentials: !!(s.googleDriveClientId && s.googleDriveClientSecret),
    clientId: s.googleDriveClientId ? s.googleDriveClientId.substring(0, 8) + '...' : '',
    fullClientId: s.googleDriveClientId || '',
    hasClientSecret: !!s.googleDriveClientSecret
  };
});

// IPC: Save Google OAuth2 credentials (Client ID + Secret)
handle('backup:saveGoogleCredentials', MA, async ({ clientId, clientSecret }) => {
  if (!clientId) throw new Error('Client ID is required');
  const s = await getSettings();
  await setSetting('googleDriveClientId', clientId.trim());
  if (clientSecret && clientSecret !== '••••••••••••••••') {
    await setSetting('googleDriveClientSecret', clientSecret.trim());
  } else if (!s.googleDriveClientSecret) {
    throw new Error('Client Secret is required');
  }
  return { ok: true };
});

// IPC: Start OAuth2 flow → open browser → wait for callback
handle('backup:googleConnect', MA, async () => {
  const s = await getSettings();
  const clientId = (s.googleDriveClientId || '').trim();
  const clientSecret = (s.googleDriveClientSecret || '').trim();
  if (!clientId || !clientSecret) throw new Error('Please save your Google Client ID & Secret first before connecting.');
  const result = await startOAuthServer(clientId, clientSecret);
  return result;
});

// IPC: Disconnect Google Drive
handle('backup:googleDisconnect', MA, async () => {
  await setSetting('googleDriveToken', '');
  await setSetting('googleDriveEmail', '');
  await setSetting('googleDriveEnabled', 'false');
  await setSetting('lastCloudBackupStatus', '');
  return { ok: true };
});

// IPC: Toggle auto cloud sync on/off
handle('backup:googleSetEnabled', MA, async ({ enabled }) => {
  await setSetting('googleDriveEnabled', enabled ? 'true' : 'false');
  return { ok: true };
});

// IPC: Set Drive folder ID
handle('backup:googleSetFolder', MA, async ({ folderId }) => {
  await setSetting('googleDriveFolderId', (folderId || '').trim());
  return { ok: true };
});

// IPC: Manual "Upload Now"
handle('backup:googleUploadNow', MA, async () => {
  // Find today's JSON backup file
  const s = await getSettings();
  const folder = (s.backupPath || '').trim() || getDefaultBackupPath();
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const jsonFilePath = path.join(folder, `BookShop_Backup_${dateStr}.json`);
  if (!fs.existsSync(jsonFilePath)) {
    // Run a backup first to generate the JSON file
    const backupResult = await performDatabaseBackup();
    if (!backupResult.jsonSuccess) throw new Error('Could not create backup file to upload.');
  }
  const result = await uploadBackupToGoogleDrive(jsonFilePath);
  const isoNow = new Date().toISOString();
  await setSetting('lastCloudBackupTime', isoNow);
  await setSetting('lastCloudBackupStatus', 'Success');
  return { ok: true, fileId: result.id, fileName: result.name, uploadedAt: isoNow };
});


module.exports = {
  getDefaultBackupPath,
  performDatabaseBackup,
  getBackupInfo,
  startBackupSchedule
};
