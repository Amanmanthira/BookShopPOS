const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');
const { initDb } = require('./src/main/db');
const { getBackupInfo, performDatabaseBackup, startBackupSchedule } = require('./src/main/handlers/backup');

// Register all modular IPC handlers
require('./src/main/handlers/auth');
require('./src/main/handlers/inventory');
require('./src/main/handlers/sales');
require('./src/main/handlers/grn');

function createWindow() {
  const w = new BrowserWindow({
    width: 1366,
    height: 820,
    minWidth: 1024,
    minHeight: 640,
    title: 'Amectar BookShop & Services POS',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  w.setMenuBarVisibility(false);
  w.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

app.whenReady().then(async () => {
  try {
    await initDb();
    createWindow();
    startBackupSchedule();

    // Run an initial backup 5 seconds after startup if today's backup file doesn't exist yet
    setTimeout(async () => {
      try {
        const info = await getBackupInfo();
        if (!info.todayFile) {
          console.log('[AutoBackup] Running startup database backup...');
          await performDatabaseBackup();
        }
      } catch (err) {
        console.warn('[AutoBackup] Startup backup note:', err.message);
      }
    }, 5000);
  } catch (e) {
    dialog.showErrorBox('Database error', `Cannot connect to SQL Server:\n${e.message}`);
    app.quit();
  }
});

app.on('window-all-closed', () => app.quit());
