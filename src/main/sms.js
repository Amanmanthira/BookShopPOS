const https = require('https');
const http = require('http');
const { getSettings } = require('./db');

function normalizeLkPhone(raw) {
  const digits = String(raw || '').replace(/[^\d]/g, '');
  if (!digits) return '';
  if (digits.startsWith('94') && digits.length >= 11) return digits;
  if (digits.startsWith('0') && digits.length === 10) return '94' + digits.slice(1);
  if (digits.length === 9 && digits.startsWith('7')) return '94' + digits;
  return digits;
}

function httpPostJson(urlStr, bodyObj, headers = {}) {
  return new Promise((resolve, reject) => {
    let u;
    try {
      u = new URL(urlStr);
    } catch {
      return reject(new Error('Invalid SMS API endpoint URL'));
    }
    const payload = JSON.stringify(bodyObj);
    const lib = u.protocol === 'http:' ? http : https;
    const req = lib.request({
      hostname: u.hostname,
      port: u.port || (u.protocol === 'http:' ? 80 : 443),
      path: u.pathname + u.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        ...headers
      },
      timeout: 10000
    }, (res) => {
      let data = '';
      res.on('data', c => { data += c; });
      res.on('end', () => {
        let parsed = data;
        try { parsed = JSON.parse(data); } catch {}
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ statusCode: res.statusCode, body: parsed });
        } else {
          const msg = (parsed && (parsed.message || parsed.error || parsed.status)) || `HTTP ${res.statusCode}`;
          reject(new Error(`SMS Gateway error: ${msg}`));
        }
      });
    });
    req.on('timeout', () => { req.destroy(new Error('SMS request timed out')); });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function buildBillSmsMessage(sale, shopName = 'Amectar Bookshop') {
  const f = n => Number(n || 0).toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const count = Array.isArray(sale.lines) ? sale.lines.reduce((s, l) => s + (+l.qty || 1), 0) : 0;
  const parts = [
    `${shopName}: Bill ${sale.invoiceNo || ''}`.trim(),
    count ? `Items: ${count}` : '',
    `Total: LKR ${f(sale.total)}`,
    `Paid: LKR ${f(sale.paid)}`,
    (+sale.balance > 0) ? `Bal: LKR ${f(sale.balance)}` : ''
  ].filter(Boolean);
  return `${parts.join(' | ')}. Thank you!`;
}

async function sendSms(toPhone, message, overrideCfg = null) {
  const s = overrideCfg || await getSettings();
  if (!overrideCfg && s.smsEnabled !== '1') {
    return { sent: false, skipped: true, reason: 'SMS gateway is disabled' };
  }

  const to = normalizeLkPhone(toPhone);
  if (!to || to.length < 10) {
    throw new Error('Invalid customer mobile number');
  }

  const provider = (s.smsProvider || 'notify.lk').trim().toLowerCase();
  const apiKey = (s.smsApiKey || '').trim();
  const userId = (s.smsUserId || '').trim();
  const senderId = (s.smsSenderId || 'NotifyDEMO').trim();
  const customUrl = (s.smsCustomUrl || '').trim();

  if (!apiKey) throw new Error('SMS API Key is not configured');

  if (provider === 'notify.lk') {
    if (!userId) throw new Error('Notify.lk User ID is required');
    const res = await httpPostJson('https://app.notify.lk/api/v1/send', {
      user_id: userId,
      api_key: apiKey,
      sender_id: senderId,
      to,
      message
    });
    return { sent: true, provider, to, response: res.body };
  }

  if (provider === 'text.lk') {
    const res = await httpPostJson('https://app.text.lk/api/v3/sms/send', {
      recipient: to,
      sender_id: senderId,
      type: 'plain',
      message
    }, { 'Authorization': `Bearer ${apiKey}` });
    return { sent: true, provider, to, response: res.body };
  }

  if (provider === 'custom') {
    if (!customUrl) throw new Error('Custom SMS API URL is required');
    const res = await httpPostJson(customUrl, {
      to,
      message,
      sender_id: senderId,
      user_id: userId || undefined,
      api_key: apiKey
    }, { 'Authorization': `Bearer ${apiKey}` });
    return { sent: true, provider, to, response: res.body };
  }

  throw new Error(`Unsupported SMS provider: ${provider}`);
}

module.exports = {
  normalizeLkPhone,
  buildBillSmsMessage,
  sendSms
};
