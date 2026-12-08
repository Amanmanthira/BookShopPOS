const { ipcMain } = require("electron");
const ctx = require("./context");
const { C, M, A } = require("./config");

let _subStatusFn = async () => ({ subEnabled: false, state: "active" });
function setSubStatusProvider(fn) { _subStatusFn = fn; }
async function subStatus() { return _subStatusFn(); }

/* ---------- IPC plumbing: auth + RBAC + subscription lock enforced here ---------- */
function hasAccess(ch, session, roles) {
  if (!session) return false;
  // Super Admin always has full access to everything
  if (session.role === A) return true;

  // users:birthdays is allowed for Store Manager / birthdays permission
  if (ch === 'users:birthdays') {
    const perms = session.permissions ? session.permissions.split(',').map(s => s.trim().toLowerCase()) : [];
    return session.role === M || perms.includes('birthdays') || perms.includes('dashboard');
  }

  // users:* and sub:* are strictly restricted to Super Admin by default
  if (ch.startsWith('users:') || ch.startsWith('sub:')) {
    return false;
  }

  // Determine user permissions list
  let userPerms = [];
  if (session.permissions) {
    userPerms = session.permissions.split(',').map(s => s.trim().toLowerCase());
  } else {
    // Default fallback by role
    if (session.role === M) userPerms = ['pos', 'dashboard', 'items', 'discounts', 'grn', 'reports', 'receipts'];
    else if (session.role === C) userPerms = ['pos', 'dashboard'];
  }

  // Channel to permission mapping
  if (ch.startsWith('sales:') || ch === 'sms:sendBill') return userPerms.includes('pos');
  if (ch.startsWith('dashboard:')) return userPerms.includes('dashboard');
  if (ch.startsWith('discounts:')) {
    if (ch === 'discounts:active') return userPerms.includes('pos') || userPerms.includes('discounts') || userPerms.includes('items');
    return userPerms.includes('discounts');
  }
  if (ch.startsWith('items:') || ch.startsWith('categories:') || ch.startsWith('batches:')) {
    if (ch === 'items:list' || ch === 'categories:list' || ch === 'batches:list') return userPerms.includes('pos') || userPerms.includes('items') || userPerms.includes('grn');
    return userPerms.includes('items') || userPerms.includes('grn');
  }
  if (ch.startsWith('grn:') || ch.startsWith('supplierReturns:')) return userPerms.includes('grn');
  if (ch.startsWith('returns:')) return userPerms.includes('pos') || userPerms.includes('reports');
  if (ch.startsWith('reports:')) return userPerms.includes('reports');
  if (ch.startsWith('settings:')) {
    if (ch === 'settings:getReceipt') return true;
    return userPerms.includes('receipts');
  }

  return roles ? roles.includes(session.role) : true;
}

function handle(ch, roles, fn) {
  ipcMain.handle(ch, async (_e, p = {}) => {
    try {
      if (roles) {
        if (!ctx.session) throw new Error('Not logged in');
        if (!hasAccess(ch, ctx.session, roles)) throw new Error('Permission denied');
        const curSt = await subStatus();
        if (curSt.subEnabled && !ch.startsWith('sub:') && (curSt.state === 'locked' || curSt.state === 'tamper_locked')) throw new Error('SYSTEM_LOCKED');
      }
      return { ok: true, data: await fn(p) };
    } catch (e) { return { ok: false, error: e.message }; }
  });
}

module.exports = { hasAccess, handle, setSubStatusProvider };
