const sql = require("mssql");
const ctx = require("../context");
const { MA, r2 } = require("../config");
const { getSettings } = require("../db");
const { handle } = require("../ipc");
const { ensureInitialBatchForItem, syncItemStockFromBatches } = require("./inventory");

handle('grn:list', MA, async () => (await ctx.pool.request().query(`
  SELECT g.Id, g.GrnNo, g.Supplier, g.InvoiceRef, g.TotalCost, g.Notes, g.ReceivedBy, g.CreatedAt,
         COUNT(gi.Id) ItemCount, ISNULL(SUM(gi.Qty), 0) TotalQty
  FROM GRNs g
  LEFT JOIN GRNItems gi ON gi.GrnId = g.Id
  GROUP BY g.Id, g.GrnNo, g.Supplier, g.InvoiceRef, g.TotalCost, g.Notes, g.ReceivedBy, g.CreatedAt
  ORDER BY g.Id DESC
`)).recordset);

handle('grn:get', MA, async ({ id }) => {
  const grn = (await ctx.pool.request().input('id', sql.Int, id)
    .query('SELECT * FROM GRNs WHERE Id=@id')).recordset[0];
  if (!grn) throw new Error('GRN not found');
  const items = (await ctx.pool.request().input('id', sql.Int, id)
    .query('SELECT * FROM GRNItems WHERE GrnId=@id ORDER BY Id ASC')).recordset;
  return { grn, items };
});

handle('grn:create', MA, async ({ grnNo, supplier, invoiceRef, notes, items }) => {
  if (!supplier?.trim()) throw new Error('Supplier name is required');
  if (!Array.isArray(items) || !items.length) throw new Error('At least one item is required in GRN');
  
  let finalGrnNo = grnNo?.trim();
  if (!finalGrnNo) {
    const pad = n => String(n).padStart(2, '0');
    const d = new Date();
    finalGrnNo = `GRN-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  const tx = new sql.Transaction(ctx.pool);
  await tx.begin();
  try {
    let totalCost = 0;
    const validated = [];
    for (const row of items) {
      const it = (await new sql.Request(tx).input('id', sql.Int, row.itemId)
        .query('SELECT Id, Name, Price FROM Items WHERE Id=@id AND Active=1')).recordset[0];
      if (!it) throw new Error(`Invalid item ID: ${row.itemId}`);
      const qty = parseInt(row.qty);
      const unitCost = Math.max(0, +row.unitCost || 0);
      const sellingPrice = (row.sellingPrice !== undefined && row.sellingPrice !== '' && +row.sellingPrice >= 0) ? r2(+row.sellingPrice) : +it.Price;
      if (!(qty > 0)) throw new Error(`Invalid quantity for item ${it.Name}`);
      const lineTotal = r2(qty * unitCost);
      totalCost += lineTotal;
      validated.push({
        itemId: it.Id,
        itemName: it.Name,
        qty,
        unitCost,
        sellingPrice,
        lineTotal,
        batchNo: row.batchNo?.trim() || null,
        updatePrice: Boolean(row.updatePrice),
        newPrice: +row.newPrice || 0
      });
    }
    totalCost = r2(totalCost);

    const grnInsert = await new sql.Request(tx)
      .input('gn', sql.NVarChar, finalGrnNo)
      .input('sup', sql.NVarChar, supplier.trim())
      .input('ref', sql.NVarChar, invoiceRef?.trim() || null)
      .input('tc', sql.Decimal(12, 2), totalCost)
      .input('not', sql.NVarChar, notes?.trim() || null)
      .input('rec', sql.NVarChar, ctx.session.fullName || ctx.session.username)
      .query('INSERT INTO GRNs(GrnNo,Supplier,InvoiceRef,TotalCost,Notes,ReceivedBy) OUTPUT inserted.Id VALUES(@gn,@sup,@ref,@tc,@not,@rec)');
    
    const grnId = grnInsert.recordset[0].Id;

    for (const v of validated) {
      await new sql.Request(tx)
        .input('gid', sql.Int, grnId)
        .input('iid', sql.Int, v.itemId)
        .input('inm', sql.NVarChar, v.itemName)
        .input('q', sql.Int, v.qty)
        .input('uc', sql.Decimal(12, 2), v.unitCost)
        .input('sp', sql.Decimal(12, 2), v.sellingPrice)
        .input('lt', sql.Decimal(12, 2), v.lineTotal)
        .input('bn', sql.NVarChar, v.batchNo)
        .input('ed', sql.NVarChar, null)
        .query('INSERT INTO GRNItems(GrnId,ItemId,ItemName,Qty,UnitCost,SellingPrice,LineTotal,BatchNo,ExpiryDate) VALUES(@gid,@iid,@inm,@q,@uc,@sp,@lt,@bn,@ed)');

      // Preserve any existing stock as an Opening Stock batch before adding the new GRN batch
      await ensureInitialBatchForItem(tx, v.itemId);

      await new sql.Request(tx)
        .input('iid', sql.Int, v.itemId)
        .input('bn', sql.NVarChar(60), v.batchNo || finalGrnNo)
        .input('cp', sql.Decimal(12, 2), v.unitCost)
        .input('sp', sql.Decimal(12, 2), v.sellingPrice)
        .input('iq', sql.Int, v.qty)
        .input('rq', sql.Int, v.qty)
        .input('gid', sql.Int, grnId)
        .input('sup', sql.NVarChar(100), supplier.trim())
        .query('INSERT INTO ItemBatches(ItemId,BatchNo,CostPrice,SellingPrice,InitialQty,RemainingQty,GrnId,Supplier) VALUES(@iid,@bn,@cp,@sp,@iq,@rq,@gid,@sup)');

      await syncItemStockFromBatches(tx, v.itemId);

      // Update item's latest reference cost & selling price
      await new sql.Request(tx)
        .input('iid', sql.Int, v.itemId)
        .input('cp', sql.Decimal(12, 2), v.unitCost)
        .input('sp', sql.Decimal(12, 2), v.sellingPrice)
        .query('UPDATE Items SET CostPrice=@cp, Price=@sp WHERE Id=@iid');
    }

    await tx.commit();
    return { id: grnId, grnNo: finalGrnNo, totalCost, itemsCount: validated.length };
  } catch (err) {
    await tx.rollback().catch(() => {});
    throw err;
  }
});

/* ==========================================================================
   SUPPLIER RETURNS (PURCHASE RETURNS / DEBIT NOTES)
   ========================================================================== */
handle('supplierReturns:list', MA, async () => (await ctx.pool.request().query(`
  SELECT sr.Id, sr.ReturnNo, sr.GrnId, sr.GrnNo, sr.Supplier, sr.TotalDebit, sr.Reason, sr.Notes, sr.ReturnedBy, sr.CreatedAt,
         COUNT(sri.Id) AS ItemCount, ISNULL(SUM(sri.Qty), 0) AS TotalQty
  FROM SupplierReturns sr
  LEFT JOIN SupplierReturnItems sri ON sri.ReturnId = sr.Id
  GROUP BY sr.Id, sr.ReturnNo, sr.GrnId, sr.GrnNo, sr.Supplier, sr.TotalDebit, sr.Reason, sr.Notes, sr.ReturnedBy, sr.CreatedAt
  ORDER BY sr.Id DESC
`)).recordset);

handle('supplierReturns:get', MA, async ({ id }) => {
  const ret = (await ctx.pool.request().input('id', sql.Int, id)
    .query('SELECT * FROM SupplierReturns WHERE Id=@id')).recordset[0];
  if (!ret) throw new Error('Supplier Return not found');
  const items = (await ctx.pool.request().input('id', sql.Int, id)
    .query('SELECT * FROM SupplierReturnItems WHERE ReturnId=@id ORDER BY Id ASC')).recordset;
  return { return: ret, items };
});

handle('supplierReturns:create', MA, async ({ returnNo, grnId, grnNo, supplier, reason, notes, items }) => {
  if (!supplier?.trim()) throw new Error('Supplier name is required');
  if (!Array.isArray(items) || !items.length) throw new Error('At least one item is required to return to supplier');

  let finalRetNo = returnNo?.trim();
  if (!finalRetNo) {
    const pad = n => String(n).padStart(2, '0');
    const d = new Date();
    finalRetNo = `SRT-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  const tx = new sql.Transaction(ctx.pool);
  await tx.begin();
  try {
    let totalDebit = 0;
    const validated = [];
    for (const row of items) {
      const it = (await new sql.Request(tx).input('id', sql.Int, row.itemId)
        .query('SELECT Id, Name, Price, Stock FROM Items WHERE Id=@id AND Active=1')).recordset[0];
      if (!it) throw new Error(`Invalid item ID: ${row.itemId}`);
      const qty = parseInt(row.qty);
      const unitCost = Math.max(0, +row.unitCost || 0);
      if (!(qty > 0)) throw new Error(`Invalid quantity for item ${it.Name}`);
      if (it.Stock < qty) {
        throw new Error(`Cannot return ${qty} of "${it.Name}". Current physical stock is only ${it.Stock}.`);
      }
      const lineTotal = r2(qty * unitCost);
      totalDebit += lineTotal;
      validated.push({
        itemId: it.Id,
        itemName: it.Name,
        qty,
        unitCost,
        lineTotal,
        batchNo: row.batchNo?.trim() || null,
        reason: row.reason?.trim() || reason || 'Damaged / Outdated Stock'
      });
    }
    totalDebit = r2(totalDebit);

    const d = new Date();
    const retInsert = await new sql.Request(tx)
      .input('rn', sql.NVarChar, finalRetNo)
      .input('gid', sql.Int, grnId || null)
      .input('gn', sql.NVarChar, grnNo?.trim() || null)
      .input('sup', sql.NVarChar, supplier.trim())
      .input('td', sql.Decimal(12, 2), totalDebit)
      .input('rs', sql.NVarChar, (reason || 'Damaged / Outdated Stock').trim())
      .input('not', sql.NVarChar, notes?.trim() || null)
      .input('ret', sql.NVarChar, ctx.session.fullName || ctx.session.username)
      .query(`INSERT INTO SupplierReturns(ReturnNo, GrnId, GrnNo, Supplier, TotalDebit, Reason, Notes, ReturnedBy)
              OUTPUT inserted.Id VALUES(@rn, @gid, @gn, @sup, @td, @rs, @not, @ret)`);

    const returnId = retInsert.recordset[0].Id;

    for (const v of validated) {
      await new sql.Request(tx)
        .input('rid', sql.Int, returnId)
        .input('iid', sql.Int, v.itemId)
        .input('inm', sql.NVarChar, v.itemName)
        .input('q', sql.Int, v.qty)
        .input('uc', sql.Decimal(12, 2), v.unitCost)
        .input('lt', sql.Decimal(12, 2), v.lineTotal)
        .input('bn', sql.NVarChar, v.batchNo)
        .input('rs', sql.NVarChar, v.reason)
        .query(`INSERT INTO SupplierReturnItems(ReturnId, ItemId, ItemName, Qty, UnitCost, LineTotal, BatchNo, Reason)
                VALUES(@rid, @iid, @inm, @q, @uc, @lt, @bn, @rs)`);

      // Deduct stock from inventory
      await new sql.Request(tx)
        .input('iid', sql.Int, v.itemId)
        .input('q', sql.Int, v.qty)
        .query('UPDATE Items SET Stock = Stock - @q WHERE Id=@iid');
    }

    await tx.commit();

    const st = await getSettings();
    return {
      returnId,
      returnNo: finalRetNo,
      grnNo: grnNo || 'Direct Return',
      supplier: supplier.trim(),
      totalDebit,
      itemsCount: validated.length,
      returnedBy: ctx.session.fullName || ctx.session.username,
      createdAt: d.toISOString(),
      items: validated,
      shopSettings: {
        shopName: st.shopName || 'Amectar Bookshop & Communication',
        shopAddress: st.shopAddress || 'No. 45, Station Road, Colombo',
        shopPhone: st.shopPhone || '071 234 5678',
        receiptPaperWidth: st.receiptPaperWidth || '80mm'
      }
    };
  } catch (err) {
    await tx.rollback().catch(() => {});
    throw err;
  }
});


module.exports = {};
