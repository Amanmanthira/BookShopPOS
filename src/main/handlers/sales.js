const sql = require("mssql");
const ctx = require("../context");
const { ALL, MA, r2 } = require("../config");
const { getSettings, rng, RANGE } = require("../db");
const { handle } = require("../ipc");
const { buildBillSmsMessage, sendSms } = require("../sms");

handle('sales:checkout', ALL, async ({ lines, paid, paymentMethod, billDiscount, splitCash, splitCard, customerPhone }) => {
  if (!Array.isArray(lines) || !lines.length) throw new Error('Cart is empty');
  const tx = new sql.Transaction(ctx.pool); await tx.begin();
  try {
    let subtotal = 0; const out = [];
    for (const l of lines) {
      const qty = parseInt(l.qty), disc = Math.min(100, Math.max(0, +l.disc || 0));
      if (!(qty > 0)) throw new Error('Invalid quantity');

      const it = (await new sql.Request(tx).input('id', sql.Int, l.id)
        .query('SELECT Id, Name, Price, ISNULL(CostPrice, 0) AS CostPrice, Stock, ISNULL(IsService, 0) AS IsService, ISNULL(ItemType, \'Product\') AS ItemType FROM Items WHERE Id=@id AND Active=1')).recordset[0];
      if (!it) throw new Error(`Item unavailable (#${l.id})`);

      let unitPrice = it.Price;
      let unitCost = +it.CostPrice || 0;
      let batchId = l.batchId ? parseInt(l.batchId) : null;
      let itemName = it.Name;

      if (it.IsService) {
        // Service items: allow custom price and name overrides from Service Calculator
        if (l.customPrice !== undefined && +l.customPrice >= 0) unitPrice = +l.customPrice;
        if (l.customName && l.customName.trim()) itemName = l.customName.trim();
        batchId = null;
        // Do not deduct stock for service items
      } else {
        // Physical Product: deduct from selected batch (or FIFO if batches exist) and sync Items.Stock
        if (batchId) {
          const bRes = (await new sql.Request(tx)
            .input('bid', sql.Int, batchId)
            .input('iid', sql.Int, l.id)
            .input('q', sql.Int, qty)
            .query('UPDATE ItemBatches SET RemainingQty = RemainingQty - @q OUTPUT inserted.Id, inserted.SellingPrice, inserted.CostPrice, inserted.BatchNo WHERE Id=@bid AND ItemId=@iid AND Active=1 AND RemainingQty>=@q')).recordset[0];
          if (!bRes) throw new Error(`Insufficient stock in selected batch for "${it.Name}"`);
          unitPrice = +bRes.SellingPrice;
          unitCost = +bRes.CostPrice;
        } else {
          // Check if item uses batches; if so, deduct FIFO
          const activeBatches = (await new sql.Request(tx).input('iid', sql.Int, l.id)
            .query('SELECT Id, CostPrice, SellingPrice, RemainingQty FROM ItemBatches WHERE ItemId=@iid AND Active=1 AND RemainingQty > 0 ORDER BY CreatedAt ASC, Id ASC')).recordset;
          if (activeBatches.length > 0) {
            let need = qty;
            let totalBatchCost = 0;
            batchId = activeBatches[0].Id;
            unitPrice = +activeBatches[0].SellingPrice;
            for (const ab of activeBatches) {
              if (need <= 0) break;
              const take = Math.min(need, ab.RemainingQty);
              await new sql.Request(tx).input('bid', sql.Int, ab.Id).input('t', sql.Int, take)
                .query('UPDATE ItemBatches SET RemainingQty = RemainingQty - @t WHERE Id=@bid');
              totalBatchCost += take * (+ab.CostPrice || 0);
              need -= take;
            }
            if (need > 0) throw new Error(`Insufficient batch stock for "${it.Name}"`);
            unitCost = r2(totalBatchCost / qty);
          }
        }

        const r = (await new sql.Request(tx).input('id', sql.Int, l.id).input('q', sql.Int, qty)
          .query('UPDATE Items SET Stock=Stock-@q OUTPUT inserted.Id,inserted.Name,inserted.Price WHERE Id=@id AND Active=1 AND Stock>=@q')).recordset[0];
        if (!r) throw new Error(`Insufficient stock for "${it.Name}" (Available: ${it.Stock}, Requested: ${qty})`);
      }

      const lt = r2(unitPrice * qty * (1 - disc / 100)); subtotal += lt;
      out.push({ id: it.Id, batchId, name: itemName, price: unitPrice, costPrice: unitCost, qty, disc, total: lt, isService: !!it.IsService });
    }
    subtotal = r2(subtotal);
    const discAmount = r2(Math.max(0, Math.min(subtotal, +billDiscount || 0)));
    const total = r2(Math.max(0, subtotal - discAmount));

    const method = (paymentMethod || 'Cash').trim();
    paid = +paid || 0;
    let balance = 0;
    let finalSplitCash = 0;
    let finalSplitCard = 0;

    if (method === 'Card') {
      paid = total;
      balance = 0;
    } else if (method === 'Split') {
      finalSplitCash = r2(Math.max(0, +splitCash || 0));
      finalSplitCard = r2(Math.max(0, +splitCard || Math.max(0, total - finalSplitCash)));
      if (r2(finalSplitCash + finalSplitCard) < total) {
        throw new Error('Split Cash + Card does not cover total bill');
      }
      if (paid < finalSplitCash) {
        throw new Error('Cash received is less than the Cash portion of Split payment');
      }
      balance = r2(Math.max(0, paid - finalSplitCash));
    } else {
      if (!(paid >= total)) throw new Error('Cash received is less than the total');
      balance = r2(Math.max(0, paid - total));
    }

    const recordedPaid = method === 'Split' ? r2(paid + finalSplitCard) : paid;

    const cleanPhone = (customerPhone || '').trim() || null;

    const sale = (await new sql.Request(tx)
      .input('c', sql.Int, ctx.session.id)
      .input('t', sql.Decimal(12, 2), total)
      .input('p', sql.Decimal(12, 2), recordedPaid)
      .input('b', sql.Decimal(12, 2), balance)
      .input('m', sql.NVarChar, method)
      .input('d', sql.Decimal(12, 2), discAmount)
      .input('ph', sql.NVarChar(20), cleanPhone)
      .query('INSERT INTO Sales(CashierId,Total,Paid,Balance,PaymentMethod,Discount,CustomerPhone) OUTPUT inserted.Id VALUES(@c,@t,@p,@b,@m,@d,@ph)')).recordset[0].Id;
    
    const invoiceNo = 'INV-' + String(sale).padStart(6, '0');
    await new sql.Request(tx).input('i', sql.NVarChar, invoiceNo).input('id', sql.Int, sale).query('UPDATE Sales SET InvoiceNo=@i WHERE Id=@id');
    for (const l of out)
      await new sql.Request(tx).input('s', sql.Int, sale).input('i', sql.Int, l.id).input('bid', sql.Int, l.batchId || null)
        .input('n', sql.NVarChar, l.name).input('q', sql.Int, l.qty).input('u', sql.Decimal(12, 2), l.price)
        .input('cp', sql.Decimal(12, 2), l.costPrice || 0).input('d', sql.Decimal(5, 2), l.disc).input('t', sql.Decimal(12, 2), l.total)
        .query('INSERT INTO SaleItems(SaleId,ItemId,BatchId,ItemName,Qty,UnitPrice,CostPrice,DiscountPct,LineTotal) VALUES(@s,@i,@bid,@n,@q,@u,@cp,@d,@t)');
    await tx.commit();
    const st = await getSettings();
    const salePayload = {
      invoiceNo,
      createdAt: new Date().toISOString(),
      cashier: ctx.session.fullName,
      customerPhone: cleanPhone,
      lines: out,
      subtotal,
      discount: discAmount,
      total,
      paid,
      balance,
      paymentMethod: method,
      splitCash: finalSplitCash,
      splitCard: finalSplitCard,
      shopSettings: {
        shopName: st.shopName || 'Amectar Bookshop & Communication',
        shopTagline: st.shopTagline || 'Books, Stationery, Gifts & Print/Copy Services',
        shopAddress: st.shopAddress || 'No. 45, Station Road, Colombo',
        shopPhone: st.shopPhone || '071 234 5678 / 011 234 5678',
        shopTaxNo: st.shopTaxNo || 'BR-2024-BOOK99',
        receiptHeader: st.receiptHeader || 'WELCOME TO AMECTAR BOOKSHOP',
        receiptFooter: st.receiptFooter || 'Thank you for shopping with us! Photocopy, Print & Lamination Available.',
        receiptPaperWidth: st.receiptPaperWidth || '80mm',
        receiptAutoPrint: st.receiptAutoPrint !== '0' ? '1' : '0'
      }
    };

    // Send SMS receipt automatically if customerPhone provided & SMS gateway enabled (never blocks sale!)
    let smsStatus = null;
    if (cleanPhone && st.smsEnabled === '1') {
      try {
        const msg = buildBillSmsMessage(salePayload, salePayload.shopSettings.shopName);
        smsStatus = await sendSms(cleanPhone, msg, st);
      } catch (smsErr) {
        smsStatus = { sent: false, error: smsErr.message };
      }
    }
    salePayload.smsStatus = smsStatus;
    return salePayload;
  } catch (e) { await tx.rollback().catch(() => {}); throw e; }
});

handle('sms:sendBill', ALL, async ({ phone, sale }) => {
  if (!phone || !phone.trim()) throw new Error('Customer phone number is required');
  if (!sale) throw new Error('Sale details are required');
  const st = await getSettings();
  const msg = buildBillSmsMessage(sale, st.shopName || 'Amectar Bookshop');
  return await sendSms(phone.trim(), msg, { ...st, smsEnabled: '1' });
});

/* ==========================================================================
   CUSTOMER RETURNS & REFUNDS HANDLERS
   ========================================================================== */
handle('returns:findInvoice', ALL, async ({ invoiceNo, saleId }) => {
  let sale = null;
  if (invoiceNo && invoiceNo.trim()) {
    const inv = invoiceNo.trim();
    sale = (await ctx.pool.request()
      .input('inv', sql.NVarChar, inv)
      .input('num', sql.Int, parseInt(inv.replace(/\D/g, '')) || 0)
      .query(`SELECT s.*, u.FullName CashierName 
              FROM Sales s 
              LEFT JOIN Users u ON u.Id = s.CashierId 
              WHERE s.InvoiceNo = @inv OR s.Id = @num`)).recordset[0];
  } else if (saleId) {
    sale = (await ctx.pool.request().input('id', sql.Int, saleId)
      .query(`SELECT s.*, u.FullName CashierName 
              FROM Sales s 
              LEFT JOIN Users u ON u.Id = s.CashierId 
              WHERE s.Id = @id`)).recordset[0];
  }
  if (!sale) throw new Error('Invoice not found. Please verify bill number.');

  // Get sale items along with any already returned quantities
  const items = (await ctx.pool.request().input('sid', sql.Int, sale.Id)
    .query(`
      SELECT si.Id AS SaleItemId, si.ItemId, si.ItemName, si.Qty, si.UnitPrice, si.DiscountPct, si.LineTotal,
             ISNULL(i.IsService, 0) AS IsService,
             ISNULL((
               SELECT SUM(ri.Qty) 
               FROM ReturnItems ri 
               JOIN Returns r ON r.Id = ri.ReturnId 
               WHERE r.SaleId = si.SaleId AND ri.ItemId = si.ItemId
             ), 0) AS ReturnedQty
      FROM SaleItems si
      LEFT JOIN Items i ON i.Id = si.ItemId
      WHERE si.SaleId = @sid
    `)).recordset;

  const returnable = items.map(it => ({
    ...it,
    availableReturnQty: Math.max(0, it.Qty - it.ReturnedQty)
  }));

  return { sale, items: returnable };
});

handle('returns:process', ALL, async ({ saleId, invoiceNo, items, refundMethod, reason, notes }) => {
  if (!Array.isArray(items) || !items.length) throw new Error('No items selected for return');
  const tx = new sql.Transaction(ctx.pool);
  await tx.begin();
  try {
    let totalRefund = 0;
    const validated = [];
    for (const row of items) {
      const qty = parseInt(row.qty);
      if (!(qty > 0)) throw new Error('Invalid return quantity');
      const unitPrice = Math.max(0, +row.unitPrice || 0);
      const lineRefund = r2(qty * unitPrice);
      totalRefund += lineRefund;

      const it = (await new sql.Request(tx).input('id', sql.Int, row.itemId)
        .query('SELECT Id, Name, IsService, Stock FROM Items WHERE Id=@id')).recordset[0];
      if (!it) throw new Error(`Item not found (#${row.itemId})`);

      validated.push({
        itemId: it.Id,
        itemName: row.itemName || it.Name,
        qty,
        unitPrice,
        refundTotal: lineRefund,
        restock: Boolean(row.restock),
        isService: Boolean(it.IsService),
        reason: (row.reason || reason || 'Customer Return').trim()
      });
    }
    totalRefund = r2(totalRefund);

    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    const datePart = `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`;
    const rand = Math.floor(1000 + Math.random() * 9000);
    const returnNo = `RET-${datePart}-${rand}`;

    const retRes = await new sql.Request(tx)
      .input('rn', sql.NVarChar, returnNo)
      .input('sid', sql.Int, saleId || null)
      .input('inv', sql.NVarChar, invoiceNo || null)
      .input('cid', sql.Int, ctx.session.id)
      .input('tr', sql.Decimal(12, 2), totalRefund)
      .input('rm', sql.NVarChar, (refundMethod || 'Cash').trim())
      .input('rs', sql.NVarChar, (reason || 'Customer Return').trim())
      .input('nt', sql.NVarChar, (notes || '').trim() || null)
      .query(`INSERT INTO Returns(ReturnNo, SaleId, InvoiceNo, CashierId, TotalRefund, RefundMethod, Reason, Notes)
              OUTPUT inserted.Id VALUES(@rn, @sid, @inv, @cid, @tr, @rm, @rs, @nt)`);
    
    const returnId = retRes.recordset[0].Id;

    for (const v of validated) {
      await new sql.Request(tx)
        .input('rid', sql.Int, returnId)
        .input('iid', sql.Int, v.itemId)
        .input('inm', sql.NVarChar, v.itemName)
        .input('q', sql.Int, v.qty)
        .input('up', sql.Decimal(12, 2), v.unitPrice)
        .input('rt', sql.Decimal(12, 2), v.refundTotal)
        .input('rst', sql.Bit, v.restock ? 1 : 0)
        .input('rsn', sql.NVarChar, v.reason)
        .query(`INSERT INTO ReturnItems(ReturnId, ItemId, ItemName, Qty, UnitPrice, RefundTotal, Restock, Reason)
                VALUES(@rid, @iid, @inm, @q, @up, @rt, @rst, @rsn)`);

      // If restocking physical product, increment inventory stock
      if (v.restock && !v.isService) {
        await new sql.Request(tx)
          .input('iid', sql.Int, v.itemId)
          .input('q', sql.Int, v.qty)
          .query('UPDATE Items SET Stock = Stock + @q WHERE Id=@iid');
      }
    }

    await tx.commit();

    const st = await getSettings();
    return {
      returnId,
      returnNo,
      invoiceNo: invoiceNo || 'Direct Return',
      createdAt: d.toISOString(),
      cashier: ctx.session.fullName,
      items: validated,
      totalRefund,
      refundMethod: refundMethod || 'Cash',
      reason: reason || 'Customer Return',
      notes: notes || '',
      shopSettings: {
        shopName: st.shopName || 'Amectar Bookshop & Communication',
        shopTagline: st.shopTagline || 'Books, Stationery, Gifts & Print/Copy Services',
        shopAddress: st.shopAddress || 'No. 45, Station Road, Colombo',
        shopPhone: st.shopPhone || '071 234 5678 / 011 234 5678',
        receiptHeader: 'CUSTOMER RETURN & REFUND VOUCHER',
        receiptFooter: 'Item(s) processed for refund/exchange. Thank you.',
        receiptPaperWidth: st.receiptPaperWidth || '80mm'
      }
    };
  } catch (e) {
    await tx.rollback().catch(() => {});
    throw e;
  }
});

handle('returns:list', ALL, async () => (await ctx.pool.request().query(`
  SELECT TOP 100 r.Id, r.ReturnNo, r.InvoiceNo, r.TotalRefund, r.RefundMethod, r.Reason, r.CreatedAt,
         u.FullName AS CashierName,
         COUNT(ri.Id) AS ItemCount,
         ISNULL(SUM(ri.Qty), 0) AS TotalQty
  FROM Returns r
  LEFT JOIN Users u ON u.Id = r.CashierId
  LEFT JOIN ReturnItems ri ON ri.ReturnId = r.Id
  GROUP BY r.Id, r.ReturnNo, r.InvoiceNo, r.TotalRefund, r.RefundMethod, r.Reason, r.CreatedAt, u.FullName
  ORDER BY r.Id DESC
`)).recordset);

handle('returns:get', ALL, async ({ id }) => {
  const ret = (await ctx.pool.request().input('id', sql.Int, id)
    .query(`SELECT r.*, u.FullName CashierName 
            FROM Returns r 
            LEFT JOIN Users u ON u.Id = r.CashierId 
            WHERE r.Id = @id`)).recordset[0];
  if (!ret) throw new Error('Return voucher not found');
  const items = (await ctx.pool.request().input('id', sql.Int, id)
    .query('SELECT * FROM ReturnItems WHERE ReturnId = @id ORDER BY Id ASC')).recordset;
  return { return: ret, items };
});

/* ==========================================================================
   REPORTS & ANALYTICS HANDLERS
   ========================================================================== */
handle('reports:daily', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT CONVERT(VARCHAR(10),CreatedAt,120) Day, COUNT(*) Bills, SUM(Total) Total, ISNULL(SUM(Discount),0) Discount FROM Sales WHERE ${RANGE} GROUP BY CONVERT(VARCHAR(10),CreatedAt,120) ORDER BY Day DESC`)).recordset);

handle('reports:items', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT si.ItemName Item, ISNULL(i.Category, 'General') Category, SUM(si.Qty) Qty, SUM(si.LineTotal) Total 
   FROM SaleItems si 
   JOIN Sales ON Sales.Id=si.SaleId 
   LEFT JOIN Items i ON i.Id=si.ItemId
   WHERE ${RANGE} 
   GROUP BY si.ItemName, i.Category 
   ORDER BY Total DESC`)).recordset);

handle('reports:cashiers', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT u.FullName Cashier, COUNT(*) Bills, SUM(Sales.Total) Total,
          CASE WHEN COUNT(*) > 0 THEN ROUND(SUM(Sales.Total) / COUNT(*), 2) ELSE 0 END AOV
   FROM Sales 
   JOIN Users u ON u.Id=Sales.CashierId 
   WHERE ${RANGE} 
   GROUP BY u.FullName 
   ORDER BY Total DESC`)).recordset);

handle('reports:grn', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT g.Id, g.GrnNo, g.Supplier, ISNULL(g.InvoiceRef, '—') InvoiceRef, g.TotalCost Total, g.ReceivedBy,
          CONVERT(VARCHAR(10),g.CreatedAt,120) Day, g.CreatedAt,
          COUNT(gi.Id) ItemsCount, ISNULL(SUM(gi.Qty), 0) TotalQty
   FROM GRNs g
   LEFT JOIN GRNItems gi ON gi.GrnId = g.Id
   WHERE g.CreatedAt >= CAST(@f AS DATE) AND g.CreatedAt < DATEADD(day,1,CAST(@t AS DATE))
   GROUP BY g.Id, g.GrnNo, g.Supplier, g.InvoiceRef, g.TotalCost, g.ReceivedBy, g.CreatedAt
   ORDER BY g.Id DESC`)).recordset);

handle('reports:grn_items', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT gi.ItemName Item, g.Supplier, g.GrnNo, ISNULL(gi.BatchNo, '—') BatchNo,
          SUM(gi.Qty) Qty, gi.UnitCost, SUM(gi.LineTotal) Total,
          CONVERT(VARCHAR(10),g.CreatedAt,120) Day
   FROM GRNItems gi
   JOIN GRNs g ON g.Id = gi.GrnId
   WHERE g.CreatedAt >= CAST(@f AS DATE) AND g.CreatedAt < DATEADD(day,1,CAST(@t AS DATE))
   GROUP BY gi.ItemName, g.Supplier, g.GrnNo, gi.BatchNo, gi.UnitCost, CONVERT(VARCHAR(10),g.CreatedAt,120)
   ORDER BY Day DESC, Total DESC`)).recordset);

handle('reports:returns', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT r.Id, r.ReturnNo, ISNULL(r.InvoiceNo, 'Direct Return') InvoiceNo,
          u.FullName Cashier, r.RefundMethod Method, ISNULL(r.Reason, 'Customer Return') Reason,
          r.TotalRefund Total, CONVERT(VARCHAR(10),r.CreatedAt,120) Day, r.CreatedAt,
          COUNT(ri.Id) ItemsCount, ISNULL(SUM(ri.Qty), 0) TotalQty
   FROM Returns r
   LEFT JOIN Users u ON u.Id = r.CashierId
   LEFT JOIN ReturnItems ri ON ri.ReturnId = r.Id
   WHERE r.CreatedAt >= CAST(@f AS DATE) AND r.CreatedAt < DATEADD(day,1,CAST(@t AS DATE))
   GROUP BY r.Id, r.ReturnNo, r.InvoiceNo, u.FullName, r.RefundMethod, r.Reason, r.TotalRefund, r.CreatedAt
   ORDER BY r.Id DESC`)).recordset);

handle('reports:categories', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT ISNULL(i.Category, 'General') Category, COUNT(DISTINCT s.Id) Bills, SUM(si.Qty) Qty,
          ISNULL(SUM(si.LineTotal), 0) Total
   FROM SaleItems si
   JOIN Items i ON i.Id = si.ItemId
   JOIN Sales s ON s.Id = si.SaleId
   WHERE s.CreatedAt >= CAST(@f AS DATE) AND s.CreatedAt < DATEADD(day,1,CAST(@t AS DATE))
   GROUP BY i.Category
   ORDER BY Total DESC`)).recordset);

handle('reports:payments', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT ISNULL(PaymentMethod, 'Cash') Method, COUNT(*) Bills,
          ISNULL(SUM(Total), 0) Total
   FROM Sales
   WHERE CreatedAt >= CAST(@f AS DATE) AND CreatedAt < DATEADD(day,1,CAST(@t AS DATE))
   GROUP BY PaymentMethod
   ORDER BY Total DESC`)).recordset);

handle('reports:supplier_returns', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT sr.Id, sr.ReturnNo, sr.Supplier, ISNULL(sr.GrnNo, 'Direct Return') GrnNo,
          sr.TotalDebit Total, ISNULL(sr.Reason, 'Vendor Return') Reason,
          sr.ReturnedBy, CONVERT(VARCHAR(10),sr.CreatedAt,120) Day, sr.CreatedAt,
          COUNT(sri.Id) ItemsCount, ISNULL(SUM(sri.Qty), 0) TotalQty
   FROM SupplierReturns sr
   LEFT JOIN SupplierReturnItems sri ON sri.ReturnId = sr.Id
   WHERE sr.CreatedAt >= CAST(@f AS DATE) AND sr.CreatedAt < DATEADD(day,1,CAST(@t AS DATE))
   GROUP BY sr.Id, sr.ReturnNo, sr.Supplier, sr.GrnNo, sr.TotalDebit, sr.Reason, sr.ReturnedBy, sr.CreatedAt
   ORDER BY sr.Id DESC`)).recordset);

handle('reports:supplier_return_items', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT sri.ItemName Item, sr.Supplier, sr.ReturnNo, ISNULL(sri.BatchNo, '—') BatchNo,
          sri.Qty, sri.UnitCost, sri.LineTotal Total, ISNULL(sri.Reason, sr.Reason) Reason,
          CONVERT(VARCHAR(10),sr.CreatedAt,120) Day
   FROM SupplierReturnItems sri
   JOIN SupplierReturns sr ON sr.Id = sri.ReturnId
   WHERE sr.CreatedAt >= CAST(@f AS DATE) AND sr.CreatedAt < DATEADD(day,1,CAST(@t AS DATE))
   ORDER BY Day DESC, Total DESC`)).recordset);

handle('reports:reloads', MA, async p => (await rng(p, ctx.pool.request()).query(
  `SELECT 
     si.Id,
     ISNULL(s.InvoiceNo, 'INV-' + RIGHT('000000' + CAST(s.Id AS VARCHAR), 6)) AS InvoiceNo,
     s.CreatedAt,
     CONVERT(VARCHAR(10), s.CreatedAt, 120) AS Day,
     si.ItemName,
     si.LineTotal AS Amount,
     ISNULL(s.PaymentMethod, 'Cash') AS PaymentMethod,
     u.FullName AS Cashier
   FROM SaleItems si
   JOIN Sales s ON s.Id = si.SaleId
   LEFT JOIN Users u ON u.Id = s.CashierId
   LEFT JOIN Items i ON i.Id = si.ItemId
   WHERE (i.Category = 'Mobile Reloads & Bills' OR si.ItemName LIKE '%Reload%' OR si.ItemName LIKE '%Mobitel%' OR si.ItemName LIKE '%Dialog%' OR si.ItemName LIKE '%Airtel%' OR si.ItemName LIKE '%Hutch%')
     AND s.CreatedAt >= CAST(@f AS DATE) AND s.CreatedAt < DATEADD(day, 1, CAST(@t AS DATE))
   ORDER BY s.Id DESC`
)).recordset);

/* ---------- Dashboard & GRN ---------- */
handle('dashboard:overview', ALL, async () => {
  const q = () => ctx.pool.request();
  
  const todayRow = (await q().query(`
    SELECT COUNT(*) bills, ISNULL(SUM(Total), 0) total, ISNULL(SUM(Discount), 0) discount
    FROM Sales
    WHERE CreatedAt >= CAST(CAST(GETDATE() AS DATE) AS DATETIME2)
  `)).recordset[0];

  const monthRow = (await q().query(`
    SELECT COUNT(*) bills, ISNULL(SUM(Total), 0) total, ISNULL(SUM(Discount), 0) discount
    FROM Sales
    WHERE CreatedAt >= DATEFROMPARTS(YEAR(GETDATE()), MONTH(GETDATE()), 1)
  `)).recordset[0];

  const stockRow = (await q().query(`
    SELECT 
      COUNT(*) totalItems,
      SUM(CASE WHEN ISNULL(IsService, 0) = 0 AND Stock <= 5 THEN 1 ELSE 0 END) lowStockCount,
      ISNULL(SUM(CASE WHEN ISNULL(IsService, 0) = 0 THEN Price * Stock ELSE 0 END), 0) totalValuation,
      ISNULL(SUM(CASE WHEN ISNULL(IsService, 0) = 0 THEN Stock ELSE 0 END), 0) totalUnits
    FROM Items
    WHERE Active = 1
  `)).recordset[0];

  const lowStockItems = (await q().query(`
    SELECT TOP 8 Id, Name, Category, Price, Stock
    FROM Items
    WHERE Active = 1 AND ISNULL(IsService, 0) = 0 AND Stock <= 10
    ORDER BY Stock ASC, Name ASC
  `)).recordset;

  const recentSales = (await q().query(`
    SELECT TOP 10 s.Id, s.InvoiceNo, s.Total, s.Paid, s.Balance, ISNULL(s.PaymentMethod, 'Cash') PaymentMethod, s.Discount, s.CreatedAt, u.FullName Cashier
    FROM Sales s
    JOIN Users u ON u.Id = s.CashierId
    ORDER BY s.Id DESC
  `)).recordset;

  // 14-day exact daily sales trend for fully dynamic SVG curves
  const last14Days = (await q().query(`
    WITH Dates AS (
      SELECT CAST(DATEADD(day, -v.n, CAST(GETDATE() AS DATE)) AS DATE) [Date]
      FROM (VALUES (0),(1),(2),(3),(4),(5),(6),(7),(8),(9),(10),(11),(12),(13)) v(n)
    )
    SELECT 
      CONVERT(VARCHAR(10), d.[Date], 120) [Day],
      DATENAME(weekday, d.[Date]) [Weekday],
      COUNT(s.Id) Bills,
      ISNULL(SUM(s.Total), 0) Total,
      ISNULL(SUM(s.Discount), 0) Discount
    FROM Dates d
    LEFT JOIN Sales s ON CAST(s.CreatedAt AS DATE) = d.[Date]
    GROUP BY d.[Date]
    ORDER BY d.[Date] ASC
  `)).recordset;

  // Sales by Category (last 30 days)
  const categorySales = (await q().query(`
    SELECT i.Category, COUNT(DISTINCT s.Id) Bills, SUM(si.Qty) Qty, ISNULL(SUM(si.LineTotal), 0) Total
    FROM SaleItems si
    JOIN Items i ON i.Id = si.ItemId
    JOIN Sales s ON s.Id = si.SaleId
    WHERE s.CreatedAt >= DATEADD(day, -30, GETDATE())
    GROUP BY i.Category
    ORDER BY Total DESC
  `)).recordset;

  // Payment methods split (Cash vs Card)
  const paymentMethods = (await q().query(`
    SELECT ISNULL(PaymentMethod, 'Cash') Method, COUNT(*) Bills, ISNULL(SUM(Total), 0) Total
    FROM Sales
    WHERE CreatedAt >= DATEADD(day, -30, GETDATE())
    GROUP BY PaymentMethod
  `)).recordset;

  // Top selling items: Today, Weekly (7 days), and Monthly (30 days)
  const topItemsToday = (await q().query(`
    SELECT TOP 6 si.ItemName Name, ISNULL(MAX(i.Category), 'General') Category, SUM(si.Qty) Qty, ISNULL(SUM(si.LineTotal), 0) Total, COUNT(DISTINCT s.Id) Bills
    FROM SaleItems si
    LEFT JOIN Items i ON i.Id = si.ItemId
    JOIN Sales s ON s.Id = si.SaleId
    WHERE CAST(s.CreatedAt AS DATE) = CAST(GETDATE() AS DATE)
    GROUP BY si.ItemName
    ORDER BY Total DESC, Qty DESC
  `)).recordset;

  const topItemsWeekly = (await q().query(`
    SELECT TOP 6 si.ItemName Name, ISNULL(MAX(i.Category), 'General') Category, SUM(si.Qty) Qty, ISNULL(SUM(si.LineTotal), 0) Total, COUNT(DISTINCT s.Id) Bills
    FROM SaleItems si
    LEFT JOIN Items i ON i.Id = si.ItemId
    JOIN Sales s ON s.Id = si.SaleId
    WHERE s.CreatedAt >= DATEADD(day, -7, GETDATE())
    GROUP BY si.ItemName
    ORDER BY Total DESC, Qty DESC
  `)).recordset;

  const topItemsMonthly = (await q().query(`
    SELECT TOP 6 si.ItemName Name, ISNULL(MAX(i.Category), 'General') Category, SUM(si.Qty) Qty, ISNULL(SUM(si.LineTotal), 0) Total, COUNT(DISTINCT s.Id) Bills
    FROM SaleItems si
    LEFT JOIN Items i ON i.Id = si.ItemId
    JOIN Sales s ON s.Id = si.SaleId
    WHERE s.CreatedAt >= DATEADD(day, -30, GETDATE())
    GROUP BY si.ItemName
    ORDER BY Total DESC, Qty DESC
  `)).recordset;

  // Cashier sales summary
  const cashiers = (await q().query(`
    SELECT TOP 5 u.FullName Cashier, COUNT(s.Id) Bills, ISNULL(SUM(s.Total), 0) Total
    FROM Users u
    LEFT JOIN Sales s ON s.CashierId = u.Id AND s.CreatedAt >= DATEADD(day, -30, GETDATE())
    WHERE u.Active = 1
    GROUP BY u.FullName
    ORDER BY Total DESC
  `)).recordset;

  const totalBillsMonth = +monthRow.bills || 0;
  const totalSalesMonth = +monthRow.total || 0;
  const aov = totalBillsMonth > 0 ? r2(totalSalesMonth / totalBillsMonth) : 0;

  return {
    todaySales: r2(+todayRow.total || 0),
    todayBills: +todayRow.bills || 0,
    todayDiscount: r2(+todayRow.discount || 0),
    monthSales: r2(totalSalesMonth),
    monthBills: totalBillsMonth,
    monthDiscount: r2(+monthRow.discount || 0),
    aov,
    totalItems: +stockRow.totalItems || 0,
    lowStockCount: +stockRow.lowStockCount || 0,
    totalValuation: r2(+stockRow.totalValuation || 0),
    totalUnits: +stockRow.totalUnits || 0,
    lowStockItems,
    recentSales,
    trendDays: last14Days,
    categorySales,
    paymentMethods,
    topItems: topItemsMonthly,
    topItemsToday,
    topItemsWeekly,
    topItemsMonthly,
    cashiers
  };
});


module.exports = {};
