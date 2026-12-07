const sql = require("mssql");
const ctx = require("../context");
const { ALL, MA, ADMIN, r2 } = require("../config");
const { seedBookshopCatalog } = require("../db");
const { handle } = require("../ipc");

handle('items:list', ALL, async () => {
  const [itemsRes, batchesRes] = await Promise.all([
    ctx.pool.request().query('SELECT Id, Name, Category, Price, ISNULL(CostPrice, 0) AS CostPrice, Stock, Barcode, ImageUrl, Active, ISNULL(IsService, 0) AS IsService, ISNULL(ItemType, \'Product\') AS ItemType FROM Items WHERE Active=1 ORDER BY Category,Name'),
    ctx.pool.request().query('SELECT Id, ItemId, BatchNo, CostPrice, SellingPrice, InitialQty, RemainingQty, Supplier, Notes, CreatedAt FROM ItemBatches WHERE Active=1 AND RemainingQty > 0 ORDER BY CreatedAt ASC, Id ASC').catch(() => ({ recordset: [] }))
  ]);
  const batchMap = new Map();
  for (const b of batchesRes.recordset) {
    if (!batchMap.has(b.ItemId)) batchMap.set(b.ItemId, []);
    batchMap.get(b.ItemId).push(b);
  }
  return itemsRes.recordset.map(it => ({
    ...it,
    batches: batchMap.get(it.Id) || []
  }));
});

/* ---------- Stock Batches (Multi-Price & Cost Tracking per Product) ---------- */
async function ensureInitialBatchForItem(txOrPool, itemId) {
  const req = () => new sql.Request(txOrPool);
  const cnt = (await req().input('iid', sql.Int, itemId).query('SELECT COUNT(*) AS c FROM ItemBatches WHERE ItemId=@iid')).recordset[0].c;
  if (cnt > 0) return;
  const it = (await req().input('iid', sql.Int, itemId).query('SELECT Id, Price, ISNULL(CostPrice, 0) AS CostPrice, Stock, ISNULL(IsService, 0) AS IsService FROM Items WHERE Id=@iid')).recordset[0];
  if (it && !it.IsService && it.Stock > 0) {
    await req()
      .input('iid', sql.Int, itemId)
      .input('bn', sql.NVarChar(60), 'Opening Stock')
      .input('cp', sql.Decimal(12, 2), +it.CostPrice || 0)
      .input('sp', sql.Decimal(12, 2), +it.Price || 0)
      .input('iq', sql.Int, it.Stock)
      .input('rq', sql.Int, it.Stock)
      .query('INSERT INTO ItemBatches(ItemId,BatchNo,CostPrice,SellingPrice,InitialQty,RemainingQty,Notes) VALUES(@iid,@bn,@cp,@sp,@iq,@rq,\'Existing stock before batch entry\')');
  }
}

async function syncItemStockFromBatches(txOrPool, itemId) {
  const req = () => new sql.Request(txOrPool);
  const sumRes = (await req().input('iid', sql.Int, itemId)
    .query('SELECT ISNULL(SUM(RemainingQty), 0) AS TotalStock FROM ItemBatches WHERE ItemId=@iid AND Active=1 AND RemainingQty > 0')).recordset[0];
  const totalStock = sumRes ? parseInt(sumRes.TotalStock) || 0 : 0;
  await req().input('iid', sql.Int, itemId).input('st', sql.Int, totalStock).query('UPDATE Items SET Stock=@st WHERE Id=@iid');
  return totalStock;
}

handle('batches:list', ALL, async ({ itemId }) => {
  if (!itemId) throw new Error('Item ID is required');
  return (await ctx.pool.request().input('iid', sql.Int, itemId)
    .query('SELECT * FROM ItemBatches WHERE ItemId=@iid ORDER BY Active DESC, CASE WHEN RemainingQty > 0 THEN 0 ELSE 1 END, CreatedAt DESC, Id DESC')).recordset;
});

handle('batches:add', MA, async ({ itemId, batchNo, costPrice, sellingPrice, qty, supplier, notes }) => {
  if (!itemId) throw new Error('Item ID is required');
  const q = parseInt(qty);
  const cost = Math.max(0, +costPrice || 0);
  const sell = +sellingPrice;
  if (!(q > 0)) throw new Error('Quantity must be greater than 0');
  if (!(sell >= 0)) throw new Error('Selling price must be zero or more');

  const tx = new sql.Transaction(ctx.pool);
  await tx.begin();
  try {
    const it = (await new sql.Request(tx).input('iid', sql.Int, itemId).query('SELECT Id, IsService FROM Items WHERE Id=@iid AND Active=1')).recordset[0];
    if (!it) throw new Error('Product not found');
    if (it.IsService) throw new Error('Service items do not use stock batches');

    await ensureInitialBatchForItem(tx, itemId);

    const pad = n => String(n).padStart(2, '0');
    const d = new Date();
    const finalBatchNo = (batchNo || '').trim() || `BCH-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${Math.floor(100 + Math.random() * 900)}`;

    const ins = await new sql.Request(tx)
      .input('iid', sql.Int, itemId)
      .input('bn', sql.NVarChar(60), finalBatchNo)
      .input('cp', sql.Decimal(12, 2), cost)
      .input('sp', sql.Decimal(12, 2), sell)
      .input('iq', sql.Int, q)
      .input('rq', sql.Int, q)
      .input('sup', sql.NVarChar(100), (supplier || '').trim() || null)
      .input('not', sql.NVarChar(200), (notes || '').trim() || null)
      .query('INSERT INTO ItemBatches(ItemId,BatchNo,CostPrice,SellingPrice,InitialQty,RemainingQty,Supplier,Notes) OUTPUT inserted.Id VALUES(@iid,@bn,@cp,@sp,@iq,@rq,@sup,@not)');

    const totalStock = await syncItemStockFromBatches(tx, itemId);
    await tx.commit();
    return { id: ins.recordset[0].Id, totalStock };
  } catch (e) {
    try { await tx.rollback(); } catch {}
    throw e;
  }
});

handle('batches:update', MA, async ({ id, batchNo, costPrice, sellingPrice, remainingQty, active, notes }) => {
  if (!id) throw new Error('Batch ID is required');
  const rem = parseInt(remainingQty);
  const cost = Math.max(0, +costPrice || 0);
  const sell = +sellingPrice;
  if (!(rem >= 0)) throw new Error('Remaining quantity must be 0 or more');
  if (!(sell >= 0)) throw new Error('Selling price must be zero or more');

  const tx = new sql.Transaction(ctx.pool);
  await tx.begin();
  try {
    const existing = (await new sql.Request(tx).input('id', sql.Int, id).query('SELECT ItemId FROM ItemBatches WHERE Id=@id')).recordset[0];
    if (!existing) throw new Error('Batch not found');

    await new sql.Request(tx)
      .input('id', sql.Int, id)
      .input('bn', sql.NVarChar(60), (batchNo || '').trim() || 'Batch')
      .input('cp', sql.Decimal(12, 2), cost)
      .input('sp', sql.Decimal(12, 2), sell)
      .input('rq', sql.Int, rem)
      .input('act', sql.Bit, active === false ? 0 : 1)
      .input('not', sql.NVarChar(200), (notes || '').trim() || null)
      .query('UPDATE ItemBatches SET BatchNo=@bn, CostPrice=@cp, SellingPrice=@sp, RemainingQty=@rq, Active=@act, Notes=@not WHERE Id=@id');

    const totalStock = await syncItemStockFromBatches(tx, existing.ItemId);
    await tx.commit();
    return { id, totalStock };
  } catch (e) {
    try { await tx.rollback(); } catch {}
    throw e;
  }
});

handle('batches:delete', MA, async ({ id }) => {
  if (!id) throw new Error('Batch ID is required');
  const tx = new sql.Transaction(ctx.pool);
  await tx.begin();
  try {
    const existing = (await new sql.Request(tx).input('id', sql.Int, id).query('SELECT ItemId FROM ItemBatches WHERE Id=@id')).recordset[0];
    if (!existing) throw new Error('Batch not found');
    await new sql.Request(tx).input('id', sql.Int, id).query('DELETE FROM ItemBatches WHERE Id=@id');
    const totalStock = await syncItemStockFromBatches(tx, existing.ItemId);
    await tx.commit();
    return { deleted: true, totalStock };
  } catch (e) {
    try { await tx.rollback(); } catch {}
    throw e;
  }
});

handle('items:save', MA, async ({ id, name, category, price, costPrice, stock, barcode, imageUrl, itemType, isService }) => {
  price = +price; stock = parseInt(stock) || 0;
  const cost = (costPrice != null && costPrice !== '') ? Math.max(0, +costPrice || 0) : null;
  const isServ = (isService || itemType === 'Service') ? 1 : 0;
  const iType = isServ ? 'Service' : 'Product';
  if (!name?.trim() || !category?.trim()) throw new Error('Name and category are required');
  if (!(price >= 0)) throw new Error('Price must be zero or more');
  if (!isServ && !(stock >= 0)) throw new Error('Stock must be zero or more');
  const rq = ctx.pool.request().input('n', sql.NVarChar, name.trim()).input('c', sql.NVarChar, category.trim())
    .input('p', sql.Decimal(12, 2), price)
    .input('cp', sql.Decimal(12, 2), cost)
    .input('s', sql.Int, isServ ? 0 : stock)
    .input('b', sql.NVarChar, barcode?.trim() || null)
    .input('img', sql.NVarChar, imageUrl?.trim() || null)
    .input('it', sql.NVarChar, iType)
    .input('is', sql.Bit, isServ);
  if (id) await rq.input('id', sql.Int, id).query('UPDATE Items SET Name=@n,Category=@c,Price=@p,CostPrice=@cp,Stock=@s,Barcode=@b,ImageUrl=@img,ItemType=@it,IsService=@is WHERE Id=@id');
  else await rq.query('INSERT INTO Items(Name,Category,Price,CostPrice,Stock,Barcode,ImageUrl,ItemType,IsService) VALUES(@n,@c,@p,@cp,@s,@b,@img,@it,@is)');
});

handle('items:delete', MA, async ({ id }) => { // soft delete keeps sales history intact
  await ctx.pool.request().input('id', sql.Int, id).query('UPDATE Items SET Active=0 WHERE Id=@id');
});

handle('items:seedBookshop', ADMIN, async () => {
  await seedBookshopCatalog(ctx.pool);
  return true;
});

/* ---------- Category Management ---------- */
handle('categories:list', ALL, async () => (await ctx.pool.request().query(`
  SELECT c.Id, c.Name, ISNULL(c.Icon, '📦') AS Icon,
         COUNT(i.Id) AS ItemCount
  FROM Categories c
  LEFT JOIN Items i ON i.Category = c.Name AND i.Active = 1
  GROUP BY c.Id, c.Name, c.Icon
  ORDER BY c.Name ASC
`)).recordset);

handle('categories:save', MA, async ({ id, name, icon }) => {
  const n = name?.trim();
  if (!n) throw new Error('Category name is required');
  const ic = icon?.trim() || '📦';

  if (id) {
    const existing = (await ctx.pool.request().input('id', sql.Int, id).query('SELECT * FROM Categories WHERE Id=@id')).recordset[0];
    if (!existing) throw new Error('Category not found');

    const dup = (await ctx.pool.request().input('id', sql.Int, id).input('n', sql.NVarChar, n)
      .query('SELECT Id FROM Categories WHERE Name=@n AND Id<>@id')).recordset[0];
    if (dup) throw new Error(`Category "${n}" already exists`);

    await ctx.pool.request()
      .input('id', sql.Int, id)
      .input('n', sql.NVarChar, n)
      .input('ic', sql.NVarChar, ic)
      .query('UPDATE Categories SET Name=@n, Icon=@ic WHERE Id=@id');

    if (existing.Name !== n) {
      await ctx.pool.request()
        .input('oldN', sql.NVarChar, existing.Name)
        .input('newN', sql.NVarChar, n)
        .query('UPDATE Items SET Category=@newN WHERE Category=@oldN');
    }
    return { id, name: n, icon: ic };
  } else {
    const dup = (await ctx.pool.request().input('n', sql.NVarChar, n).query('SELECT Id FROM Categories WHERE Name=@n')).recordset[0];
    if (dup) throw new Error(`Category "${n}" already exists`);

    const ins = (await ctx.pool.request()
      .input('n', sql.NVarChar, n)
      .input('ic', sql.NVarChar, ic)
      .query('INSERT INTO Categories(Name, Icon) OUTPUT inserted.Id VALUES(@n, @ic)')).recordset[0];
    return { id: ins.Id, name: n, icon: ic };
  }
});

handle('categories:delete', MA, async ({ id, reassignTo }) => {
  const cat = (await ctx.pool.request().input('id', sql.Int, id).query('SELECT * FROM Categories WHERE Id=@id')).recordset[0];
  if (!cat) throw new Error('Category not found');

  const itemsCount = (await ctx.pool.request().input('n', sql.NVarChar, cat.Name)
    .query('SELECT COUNT(*) AS c FROM Items WHERE Category=@n AND Active=1')).recordset[0].c;

  if (itemsCount > 0) {
    const targetCat = reassignTo?.trim() || 'General';
    const targetExists = (await ctx.pool.request().input('t', sql.NVarChar, targetCat).query('SELECT Id FROM Categories WHERE Name=@t')).recordset[0];
    if (!targetExists) {
      await ctx.pool.request().input('t', sql.NVarChar, targetCat).query('INSERT INTO Categories(Name, Icon) VALUES(@t, \'🌟\')');
    }
    await ctx.pool.request().input('oldN', sql.NVarChar, cat.Name).input('newN', sql.NVarChar, targetCat)
      .query('UPDATE Items SET Category=@newN WHERE Category=@oldN');
  }

  await ctx.pool.request().input('id', sql.Int, id).query('DELETE FROM Categories WHERE Id=@id');
  return { deleted: true, reassignedItems: itemsCount };
});

/* ---------- Seasonal & Promotional Discounts ---------- */
function parseDiscountRow(r) {
  let cats = [];
  let itemIds = [];
  try { cats = r.TargetCategories ? JSON.parse(r.TargetCategories) : []; } catch {}
  try { itemIds = r.TargetItemIds ? JSON.parse(r.TargetItemIds) : []; } catch {}
  if (!Array.isArray(cats)) cats = [];
  if (!Array.isArray(itemIds)) itemIds = [];
  return {
    ...r,
    DiscountPct: +r.DiscountPct,
    Active: !!r.Active,
    targetCategories: cats,
    targetItemIds: itemIds.map(Number).filter(n => !isNaN(n))
  };
}

function isDiscountCurrentlyValid(d, now = new Date()) {
  if (!d.Active) return false;
  if (d.StartDate && new Date(d.StartDate) > now) return false;
  if (d.EndDate && new Date(d.EndDate) < now) return false;
  return true;
}

handle('discounts:list', MA, async () => {
  const rows = (await ctx.pool.request().query('SELECT * FROM Discounts ORDER BY Active DESC, CreatedAt DESC')).recordset;
  return rows.map(parseDiscountRow);
});

handle('discounts:active', ALL, async () => {
  const rows = (await ctx.pool.request().query('SELECT * FROM Discounts WHERE Active = 1 ORDER BY DiscountPct DESC')).recordset;
  const now = new Date();
  return rows.map(parseDiscountRow).filter(d => isDiscountCurrentlyValid(d, now));
});

handle('discounts:save', MA, async ({
  id, name, seasonTag, icon, discountPct, scope,
  targetCategories, targetItemIds, startDate, endDate, active, notes
}) => {
  const cleanName = (name || '').trim();
  if (!cleanName) throw new Error('Discount / Campaign name is required');
  const pct = r2(parseFloat(discountPct));
  if (!(pct > 0 && pct <= 100)) throw new Error('Discount percentage must be between 0.1% and 100%');
  if (!['All', 'Category', 'Items'].includes(scope)) throw new Error('Invalid discount scope');

  const cats = Array.isArray(targetCategories) ? targetCategories.filter(Boolean) : [];
  const itemIds = Array.isArray(targetItemIds) ? targetItemIds.map(Number).filter(n => n > 0) : [];

  if (scope === 'Category' && cats.length === 0) throw new Error('Select at least one category for this discount');
  if (scope === 'Items' && itemIds.length === 0) throw new Error('Select at least one item for this discount');

  let parsedStart = null;
  let parsedEnd = null;
  if (startDate && String(startDate).trim()) {
    const sStr = String(startDate).trim();
    parsedStart = sStr.length === 10 ? new Date(sStr + 'T00:00:00') : new Date(sStr);
    if (isNaN(parsedStart.getTime())) throw new Error('Invalid Start Date');
  }
  if (endDate && String(endDate).trim()) {
    const eStr = String(endDate).trim();
    parsedEnd = eStr.length === 10 ? new Date(eStr + 'T23:59:59') : new Date(eStr);
    if (isNaN(parsedEnd.getTime())) throw new Error('Invalid End Date');
  }
  if (parsedStart && parsedEnd && parsedEnd < parsedStart) {
    throw new Error('End Date / Time must be after Start Date / Time');
  }

  const rq = ctx.pool.request()
    .input('name', sql.NVarChar(100), cleanName)
    .input('season', sql.NVarChar(40), (seasonTag || 'Seasonal').trim())
    .input('icon', sql.NVarChar(16), (icon || '🏷️').trim())
    .input('pct', sql.Decimal(5, 2), pct)
    .input('scope', sql.NVarChar(20), scope)
    .input('cats', sql.NVarChar(sql.MAX), scope === 'Category' ? JSON.stringify(cats) : null)
    .input('items', sql.NVarChar(sql.MAX), scope === 'Items' ? JSON.stringify(itemIds) : null)
    .input('start', sql.DateTime2, parsedStart)
    .input('end', sql.DateTime2, parsedEnd)
    .input('act', sql.Bit, active === false ? 0 : 1)
    .input('notes', sql.NVarChar(250), (notes || '').trim() || null)
    .input('by', sql.NVarChar(100), ctx.session.fullName || ctx.session.username);

  if (id) {
    rq.input('id', sql.Int, id);
    await rq.query(`
      UPDATE Discounts SET
        Name=@name, SeasonTag=@season, Icon=@icon, DiscountPct=@pct, Scope=@scope,
        TargetCategories=@cats, TargetItemIds=@items, StartDate=@start, EndDate=@end,
        Active=@act, Notes=@notes, UpdatedAt=SYSDATETIME()
      WHERE Id=@id
    `);
    return { id, updated: true };
  } else {
    const res = await rq.query(`
      INSERT INTO Discounts(Name, SeasonTag, Icon, DiscountPct, Scope, TargetCategories, TargetItemIds, StartDate, EndDate, Active, Notes, CreatedBy)
      OUTPUT inserted.Id
      VALUES(@name, @season, @icon, @pct, @scope, @cats, @items, @start, @end, @act, @notes, @by)
    `);
    return { id: res.recordset[0].Id, created: true };
  }
});

handle('discounts:toggle', MA, async ({ id, active }) => {
  if (!id) throw new Error('Discount ID is required');
  await ctx.pool.request()
    .input('id', sql.Int, id)
    .input('act', sql.Bit, active ? 1 : 0)
    .query('UPDATE Discounts SET Active=@act, UpdatedAt=SYSDATETIME() WHERE Id=@id');
  return { id, active: !!active };
});

handle('discounts:delete', MA, async ({ id }) => {
  if (!id) throw new Error('Discount ID is required');
  await ctx.pool.request().input('id', sql.Int, id).query('DELETE FROM Discounts WHERE Id=@id');
  return { deleted: true };
});


module.exports = {
  ensureInitialBatchForItem,
  syncItemStockFromBatches
};
