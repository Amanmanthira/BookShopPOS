const sql = require("mssql");
const bcrypt = require("bcryptjs");
const ctx = require("../context");
const { C, M, A, ALL, MA, ADMIN, r2 } = require("../config");
const { getSettings, setSetting, ymd, recordPayment } = require("../db");
const { handle, setSubStatusProvider } = require("../ipc");
const { sendSms } = require("../sms");

async function subStatus() {
  const s = await getSettings();
  const subEnabled = s.subEnabled !== '0'; // default true: subscription active; false: one-payment lifetime project
  const dueDay = +s.dueDay || 25, fee = +s.fee || 3000;
  const isTamperLocked = s.subTamperLocked === '1';
  const failedAttempts = +s.subFailedAttempts || 0;

  // Basic clock-rollback protection: never go behind the last date we saw.
  let now = new Date();
  const seen = s.lastSeen ? new Date(s.lastSeen) : null;
  if (seen && seen > now) now = seen; else await setSetting('lastSeen', now.toISOString());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const inst = new Date(s.installedOn || now);
  const installKey = `${inst.getFullYear()}-${String(inst.getMonth() + 1).padStart(2, '0')}`;
  const installDateStr = `${inst.getFullYear()}-${String(inst.getMonth() + 1).padStart(2, '0')}-${String(inst.getDate()).padStart(2, '0')}`;
  const paid = new Set((await ctx.pool.request().query('SELECT DISTINCT Period FROM Payments')).recordset.map(r => r.Period));
  const res = {
    state: (isTamperLocked && subEnabled) ? 'tamper_locked' : 'ok',
    subEnabled,
    isLifetime: !subEnabled,
    tamperLocked: isTamperLocked && subEnabled,
    failedAttempts,
    attemptsLeft: Math.max(0, 3 - failedAttempts),
    superAdminName: 'Aman Manthira Hapuarachchi',
    fee, dueDay, due: null, period: null, daysLeft: null, nextDue: null, 
    freeMonth: installKey,
    installedOn: installDateStr,
    bankDetails: {
      bankName: s.bankName || 'Commercial Bank',
      accName: s.accName || 'H.A Aman Manthira Hapuarachchi',
      accNumber: s.accNumber || '8030194935',
      bankBranch: s.bankBranch || 'Gampaha',
      bankNotes: s.bankNotes || 'Please state your store name and bill invoice ID as payment reference.'
    }
  };

  // If subscription is turned OFF (One-time payment project / perpetual lifetime license)
  if (!subEnabled) {
    return {
      ...res,
      state: 'ok',
      tamperLocked: false,
      isLifetime: true,
      due: null,
      period: null,
      daysLeft: null,
      nextDue: null
    };
  }

  // If locked by anti-cheat tamper protection, override any other state
  if (isTamperLocked) {
    return {
      ...res,
      state: 'tamper_locked',
      due: ymd(today),
      period: `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`,
      daysLeft: -99
    };
  }

  for (let m = -2; m <= 3; m++) {
    const dim = new Date(today.getFullYear(), today.getMonth() + m + 1, 0).getDate();
    const d = new Date(today.getFullYear(), today.getMonth() + m, Math.min(dueDay, dim));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const diff = Math.round((d - today) / 864e5);
    // Find next upcoming due date (only for months after installation month)
    if (!res.nextDue && diff >= 0 && key > installKey) res.nextDue = ymd(d);
    // Installation month and any prior months are 100% free - customer can use system with no codes needed!
    if (paid.has(key) || key <= installKey) continue;
    if (diff <= -3) return { ...res, state: 'locked', due: ymd(d), period: key, daysLeft: diff };
    if (diff <= 7 && res.state === 'ok') Object.assign(res, { state: 'warning', due: ymd(d), period: key, daysLeft: diff });
  }
  return res;
}

handle('auth:login', null, async ({ username, password }) => {
  const u = (await ctx.pool.request().input('u', sql.NVarChar, username || '')
    .query('SELECT * FROM Users WHERE Username=@u AND Active=1')).recordset[0];
  if (!u || !bcrypt.compareSync(password || '', u.PasswordHash)) throw new Error('Invalid username or password');
  ctx.session = {
    id: u.Id,
    username: u.Username,
    fullName: u.FullName,
    role: u.Role,
    permissions: u.Permissions || null,
    birthDate: u.BirthDate ? (u.BirthDate instanceof Date ? u.BirthDate.toISOString().slice(0, 10) : String(u.BirthDate).slice(0, 10)) : null,
    gender: u.Gender || null
  };
  return ctx.session;
});
handle('auth:changePassword', null, async ({ currentPassword, newPassword }) => {
  if (!ctx.session) throw new Error('Not logged in');
  if (!newPassword || newPassword.trim().length < 6) throw new Error('New password must be at least 6 characters');
  const u = (await ctx.pool.request().input('id', sql.Int, ctx.session.id).query('SELECT * FROM Users WHERE Id=@id AND Active=1')).recordset[0];
  if (!u) throw new Error('User not found');
  if (!bcrypt.compareSync(currentPassword || '', u.PasswordHash)) throw new Error('Current password is incorrect');
  await ctx.pool.request()
    .input('id', sql.Int, ctx.session.id)
    .input('h', sql.NVarChar, bcrypt.hashSync(newPassword.trim(), 10))
    .query('UPDATE Users SET PasswordHash=@h WHERE Id=@id');
  return true;
});
handle('auth:logout', null, async () => { ctx.session = null; });
handle('sub:status', null, subStatus);
handle('sub:override', null, async ({ username, password, fullName }) => {
  const u = (await ctx.pool.request().input('u', sql.NVarChar, username || '')
    .query(`SELECT * FROM Users WHERE Username=@u AND Active=1 AND Role='Super Admin'`)).recordset[0];
  if (!u || !bcrypt.compareSync(password || '', u.PasswordHash)) {
    throw new Error('Super Admin username and password verification failed.');
  }

  // Super Admin Full Name Verification (Must be Aman Manthira Hapuarachchi)
  const normInput = (fullName || '').trim().toLowerCase().replace(/[^a-z]/g, '');
  const target1 = 'amanmanthirahapuarachchi';
  const target2 = 'haamanmanthirahapuarachchi';
  const dbTarget = (u.FullName || '').trim().toLowerCase().replace(/[^a-z]/g, '');

  if (!normInput || (normInput !== target1 && normInput !== target2 && normInput !== dbTarget)) {
    throw new Error('Verification failed: Super Admin Full Name must match "Aman Manthira Hapuarachchi".');
  }

  // Reset tamper lock & failed attempts
  await setSetting('subTamperLocked', '0');
  await setSetting('subFailedAttempts', '0');

  const st = await subStatus();
  if (st.state === 'locked' || st.state === 'tamper_locked') {
    const period = st.period || `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
    await recordPayment(period, 0, 'OVERRIDE', 'Manual Super Admin unlock by Aman Manthira Hapuarachchi', u.Username);
  }
  return true;
});
handle('sub:overview', ADMIN, async () => ({
  status: await subStatus(),
  payments: (await ctx.pool.request().query('SELECT TOP 36 * FROM Payments ORDER BY Id DESC')).recordset
}));
handle('sub:save', ADMIN, async ({ fee, dueDay, installedOn, subEnabled }) => {
  if (subEnabled !== undefined) {
    await setSetting('subEnabled', subEnabled ? '1' : '0');
  }
  if (fee !== undefined && fee >= 0) await setSetting('fee', fee);
  if (dueDay !== undefined && dueDay >= 1 && dueDay <= 28) await setSetting('dueDay', Math.floor(dueDay));
  if (installedOn) {
    const d = new Date(installedOn);
    if (!isNaN(d.getTime())) {
      await setSetting('installedOn', d.toISOString());
    }
  }
  return true;
});
handle('sub:setMode', ADMIN, async ({ subEnabled }) => {
  const isEnabled = Boolean(subEnabled);
  await setSetting('subEnabled', isEnabled ? '1' : '0');
  if (!isEnabled) {
    await setSetting('subTamperLocked', '0');
    await setSetting('subFailedAttempts', '0');
  }
  return await subStatus();
});
handle('sub:saveBank', ADMIN, async ({ bankName, accName, accNumber, bankBranch, bankNotes }) => {
  await setSetting('bankName', (bankName || '').trim());
  await setSetting('accName', (accName || '').trim());
  await setSetting('accNumber', (accNumber || '').trim());
  await setSetting('bankBranch', (bankBranch || '').trim());
  await setSetting('bankNotes', (bankNotes || '').trim());
  return true;
});
handle('sub:pay', ADMIN, async ({ period, amount, method, note }) => {
  if (!/^\d{4}-\d{2}$/.test(period)) throw new Error('Period must be YYYY-MM');
  await recordPayment(period, +amount || 0, method || 'Cash', note, ctx.session.username);
});


/* ---------- Secret 10-Digit Alphanumeric Pattern Subscription System ----------
   The Secret Rule:
   1. Exactly 10 alphanumeric characters (letters and digits, case-insensitive).
   2. Contains EXACTLY THREE '1' digits.
   3. Contains EXACTLY ONE 'A' letter.
   4. Stored in DB table `SubscriptionCodes` so each code can only ever be redeemed ONCE.
   5. Anti-Cheat: 3 invalid attempts trigger permanent Security Tamper Lockdown!
   ------------------------------------------------------------------------------- */
function validateSecretSubscriptionCode(raw) {
  if (!raw || typeof raw !== 'string') return { valid: false, reason: 'Please enter a 10-digit renewal code.' };
  const clean = raw.trim().toUpperCase().replace(/[\s-_]/g, '');
  if (clean.length !== 10) return { valid: false, reason: 'Renewal code must be exactly 10 characters.' };
  if (!/^[A-Z0-9]{10}$/.test(clean)) return { valid: false, reason: 'Renewal code must contain only letters and numbers.' };
  const ones = (clean.match(/1/g) || []).length;
  const as = (clean.match(/A/g) || []).length;
  if (ones === 3 && as === 1) {
    return { valid: true, code: clean };
  }
  return { valid: false, reason: 'Invalid activation code.' };
}

handle('sub:redeemCode', null, async ({ code }) => {
  const s = await getSettings();
  if (s.subTamperLocked === '1') {
    throw new Error('SECURITY FRAUD LOCKDOWN: Terminal is locked due to multiple invalid code attempts. Super Admin Aman Manthira Hapuarachchi must verify identity to unlock.');
  }

  const cleanInput = (code || '').trim().toUpperCase();
  if (!cleanInput) throw new Error('Please enter a 10-character renewal code.');

  // Validate Secret Pattern (10 chars, exactly three '1's, one 'A')
  const validation = validateSecretSubscriptionCode(cleanInput);

  if (!validation.valid) {
    // Increment failed attempts for anti-cheat
    const currentAttempts = (+s.subFailedAttempts || 0) + 1;
    await setSetting('subFailedAttempts', currentAttempts);

    if (currentAttempts >= 3) {
      await setSetting('subTamperLocked', '1');
      throw new Error('SECURITY ALERT: 3 invalid activation code attempts! Terminal is now locked in Security Fraud Mode. Super Admin (Aman Manthira Hapuarachchi) verification required.');
    } else {
      const left = 3 - currentAttempts;
      throw new Error(`Invalid activation code. Attempt ${currentAttempts} of 3. (${left} attempt${left > 1 ? 's' : ''} remaining before terminal locks against fraud)`);
    }
  }

  const validCode = validation.code;

  // Check if this specific code has already been redeemed in the lifetime database
  let isUsedInDb = false;
  try {
    const checkDb = await ctx.pool.request()
      .input('c', sql.NVarChar, validCode)
      .query('SELECT 1 FROM SubscriptionCodes WHERE Code=@c');
    if (checkDb.recordset.length > 0) isUsedInDb = true;
  } catch {}

  if (isUsedInDb) {
    throw new Error('This renewal code has already been redeemed previously. Please request a new code from your vendor.');
  }

  // Determine target period to unlock
  const st = await subStatus();
  let targetPeriod = st.period;

  if (!targetPeriod) {
    const paid = new Set((await ctx.pool.request().query('SELECT DISTINCT Period FROM Payments')).recordset.map(r => r.Period));
    const now = new Date();
    for (let m = 0; m <= 24; m++) {
      const d = new Date(now.getFullYear(), now.getMonth() + m, 1);
      const pKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (!paid.has(pKey)) {
        targetPeriod = pKey;
        break;
      }
    }
  }

  if (!targetPeriod) {
    const now = new Date();
    targetPeriod = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  const user = session ? ctx.session.username : 'Customer';

  // Record into SubscriptionCodes so this code can NEVER be reused
  try {
    await ctx.pool.request()
      .input('c', sql.NVarChar, validCode)
      .input('m', sql.Int, 1)
      .input('p', sql.NVarChar, targetPeriod)
      .input('u', sql.NVarChar, user)
      .input('n', sql.NVarChar, 'Secret pattern verified code')
      .query('INSERT INTO SubscriptionCodes(Code,Months,Period,UsedBy,Note) VALUES(@c,@m,@p,@u,@n)');
  } catch (err) {
    console.error('DB insert into SubscriptionCodes error:', err.message);
  }

  // Record payment
  await recordPayment(targetPeriod, st.fee || 3000, 'SECRET_CODE', `Activated via secret code ${validCode}`, user);

  // Reset failed attempts on success!
  await setSetting('subFailedAttempts', '0');
  await setSetting('subTamperLocked', '0');

  const updatedStatus = await subStatus();
  return {
    success: true,
    code: validCode,
    period: targetPeriod,
    months: 1,
    status: updatedStatus
  };
});

handle('sub:generateSecretCode', ADMIN, async () => {
  const poolChars = 'BCDEFGHIJKLMNOPQRSTUVWXYZ023456789'; // excluding '1' and 'A'
  let code = '';
  let attempts = 0;
  while (attempts < 100) {
    attempts++;
    const others = Array.from({ length: 6 }, () => poolChars[Math.floor(Math.random() * poolChars.length)]);
    const all = ['1', '1', '1', 'A', ...others];
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    const candidate = all.join('');
    // Check if candidate is already in DB
    const checkDb = await ctx.pool.request().input('c', sql.NVarChar, candidate).query('SELECT 1 FROM SubscriptionCodes WHERE Code=@c');
    if (checkDb.recordset.length === 0) {
      code = candidate;
      break;
    }
  }
  return { code, pattern: "10-digit alphanumeric with exactly three '1's and one 'A'" };
});

handle('sub:listCodes', ADMIN, async () => {
  try {
    const dbCodes = (await ctx.pool.request().query('SELECT Code, Months, Period, UsedBy, UsedAt, Note FROM SubscriptionCodes ORDER BY UsedAt DESC')).recordset;
    return {
      total: dbCodes.length,
      used: dbCodes.length,
      available: '∞ (Infinite secret pattern)',
      codes: dbCodes.map(c => ({
        code: c.Code,
        used: true,
        usedAt: c.UsedAt,
        period: c.Period,
        usedBy: c.UsedBy,
        note: c.Note
      }))
    };
  } catch (e) {
    return { total: 0, used: 0, available: '∞', codes: [] };
  }
});

/* ---------- Receipt & Store Profile Settings ---------- */
handle('settings:getReceipt', ALL, async () => {
  const s = await getSettings();
  return {
    shopName: s.shopName || 'Kade POS Supermarket & Cafe',
    shopTagline: s.shopTagline || 'Fresh Quality Groceries & Food',
    shopAddress: s.shopAddress || 'No 124, High Level Road, Colombo 03',
    shopPhone: s.shopPhone || '071 234 5678 / 011 234 5678',
    shopTaxNo: s.shopTaxNo || 'BR-2024-99881',
    receiptHeader: s.receiptHeader || 'WELCOME TO KADE POS',
    receiptFooter: s.receiptFooter || 'Thank you for shopping with us! Please come again.',
    receiptPaperWidth: s.receiptPaperWidth || '80mm',
    receiptAutoPrint: s.receiptAutoPrint !== '0' ? '1' : '0'
  };
});

handle('settings:saveReceipt', MA, async (settings = {}) => {
  if (settings.shopName !== undefined) await setSetting('shopName', (settings.shopName || '').trim());
  if (settings.shopTagline !== undefined) await setSetting('shopTagline', (settings.shopTagline || '').trim());
  if (settings.shopAddress !== undefined) await setSetting('shopAddress', (settings.shopAddress || '').trim());
  if (settings.shopPhone !== undefined) await setSetting('shopPhone', (settings.shopPhone || '').trim());
  if (settings.shopTaxNo !== undefined) await setSetting('shopTaxNo', (settings.shopTaxNo || '').trim());
  if (settings.receiptHeader !== undefined) await setSetting('receiptHeader', (settings.receiptHeader || '').trim());
  if (settings.receiptFooter !== undefined) await setSetting('receiptFooter', (settings.receiptFooter || '').trim());
  if (settings.receiptPaperWidth !== undefined) await setSetting('receiptPaperWidth', settings.receiptPaperWidth === '58mm' ? '58mm' : '80mm');
  if (settings.receiptAutoPrint !== undefined) await setSetting('receiptAutoPrint', settings.receiptAutoPrint ? '1' : '0');
  return true;
});

/* ---------- SMS Gateway API Settings (Super Admin Only) ---------- */
handle('settings:getSms', ADMIN, async () => {
  const s = await getSettings();
  return {
    smsEnabled: s.smsEnabled === '1',
    smsProvider: s.smsProvider || 'notify.lk',
    smsUserId: s.smsUserId || '',
    smsApiKey: s.smsApiKey || '',
    smsSenderId: s.smsSenderId || 'NotifyDEMO',
    smsCustomUrl: s.smsCustomUrl || ''
  };
});

handle('settings:saveSms', ADMIN, async (cfg = {}) => {
  await setSetting('smsEnabled', cfg.smsEnabled ? '1' : '0');
  await setSetting('smsProvider', (cfg.smsProvider || 'notify.lk').trim());
  await setSetting('smsUserId', (cfg.smsUserId || '').trim());
  await setSetting('smsApiKey', (cfg.smsApiKey || '').trim());
  await setSetting('smsSenderId', (cfg.smsSenderId || 'NotifyDEMO').trim());
  await setSetting('smsCustomUrl', (cfg.smsCustomUrl || '').trim());
  return true;
});

handle('sms:test', ADMIN, async ({ phone }) => {
  if (!phone || !phone.trim()) throw new Error('Enter a test mobile number (e.g. 0771234567)');
  const s = await getSettings();
  const shop = s.shopName || 'Amectar Bookshop';
  return await sendSms(phone.trim(), `${shop}: Test SMS from BookShop POS! Your SMS Gateway API is working.`, {
    ...s,
    smsEnabled: '1'
  });
});


handle('users:list', ADMIN, async () => (await ctx.pool.request().query('SELECT Id,Username,FullName,Role,Active,Permissions,BirthDate,Gender FROM Users ORDER BY Id')).recordset);
handle('users:birthdays', MA, async () => (await ctx.pool.request().query('SELECT Id,Username,FullName,Role,Active,BirthDate,Gender FROM Users WHERE Active=1 ORDER BY FullName')).recordset);
handle('users:save', ADMIN, async ({ id, username, fullName, password, role, active, permissions, birthDate, gender }) => {
  if (![C, M, A].includes(role)) throw new Error('Invalid role');
  if (!username?.trim() || !fullName?.trim()) throw new Error('Username and name are required');
  if (id === ctx.session.id && (role !== A || !active)) throw new Error('You cannot demote or disable yourself');
  const bday = birthDate && String(birthDate).trim() ? String(birthDate).trim().slice(0, 10) : null;
  const gndr = (gender && ['Boy', 'Girl', 'Neutral'].includes(gender)) ? gender : null;
  const rq = ctx.pool.request().input('u', sql.NVarChar, username.trim()).input('n', sql.NVarChar, fullName.trim())
    .input('r', sql.NVarChar, role).input('a', sql.Bit, active ? 1 : 0)
    .input('perm', sql.NVarChar, permissions !== undefined ? permissions : null)
    .input('bday', sql.Date, bday)
    .input('gndr', sql.NVarChar(16), gndr);
  if (id) {
    rq.input('id', sql.Int, id);
    if (password && password.trim()) {
      if (password.trim().length < 6) throw new Error('Password must be at least 6 characters');
      rq.input('h', sql.NVarChar, bcrypt.hashSync(password.trim(), 10));
      await rq.query('UPDATE Users SET Username=@u,FullName=@n,Role=@r,Active=@a,PasswordHash=@h,Permissions=@perm,BirthDate=@bday,Gender=@gndr WHERE Id=@id');
    } else {
      await rq.query('UPDATE Users SET Username=@u,FullName=@n,Role=@r,Active=@a,Permissions=@perm,BirthDate=@bday,Gender=@gndr WHERE Id=@id');
    }
  } else {
    if (!password || password.trim().length < 6) throw new Error('Password must be at least 6 characters');
    rq.input('h', sql.NVarChar, bcrypt.hashSync(password.trim(), 10));
    await rq.query('INSERT INTO Users(Username,FullName,PasswordHash,Role,Active,Permissions,BirthDate,Gender) VALUES(@u,@n,@h,@r,@a,@perm,@bday,@gndr)');
  }
  return true;
});
handle('users:changePassword', ADMIN, async ({ id, newPassword }) => {
  if (!newPassword || newPassword.trim().length < 6) throw new Error('Password must be at least 6 characters');
  await ctx.pool.request()
    .input('id', sql.Int, id)
    .input('h', sql.NVarChar, bcrypt.hashSync(newPassword.trim(), 10))
    .query('UPDATE Users SET PasswordHash=@h WHERE Id=@id');
  return true;
});


setSubStatusProvider(subStatus);

module.exports = { subStatus };
