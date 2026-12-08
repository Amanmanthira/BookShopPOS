const sql = require("mssql");
const bcrypt = require("bcryptjs");
const path = require("path");
const fs = require("fs");
const ctx = require("./context");
const { DB, SCHEMA, DEFAULT_BOOKSHOP_ITEMS } = require("./config");

async function seedBookshopCatalog(txOrPool) {
  for (const it of DEFAULT_BOOKSHOP_ITEMS) {
    const itemType = it.isService ? 'Service' : 'Product';
    await txOrPool.request()
      .input('n', sql.NVarChar, it.name)
      .input('c', sql.NVarChar, it.category)
      .input('p', sql.Decimal(12, 2), it.price)
      .input('s', sql.Int, it.stock)
      .input('b', sql.NVarChar, it.barcode)
      .input('it', sql.NVarChar, itemType)
      .input('is', sql.Bit, it.isService ? 1 : 0)
      .query(`
        IF NOT EXISTS(SELECT 1 FROM Items WHERE Name=@n AND Active=1)
          INSERT INTO Items(Name,Category,Price,Stock,Barcode,ItemType,IsService,Active)
          VALUES(@n,@c,@p,@s,@b,@it,@is,1)
      `);
  }
}

async function initDb() {
  const boot = await new sql.ConnectionPool({ ...DB, database: 'master' }).connect();
  await boot.request().query(`IF DB_ID('${DB.database}') IS NULL CREATE DATABASE [${DB.database}]`);
  await boot.close();
  ctx.pool = await new sql.ConnectionPool(DB).connect();
  for (const s of SCHEMA) await ctx.pool.request().query(s);
  await ctx.pool.request().query(`
    IF COL_LENGTH('Sales', 'PaymentMethod') IS NULL
      ALTER TABLE Sales ADD PaymentMethod NVARCHAR(20) NOT NULL DEFAULT 'Cash';
    IF COL_LENGTH('Sales', 'Discount') IS NULL
      ALTER TABLE Sales ADD Discount DECIMAL(12,2) NOT NULL DEFAULT 0;
    IF COL_LENGTH('Sales', 'CustomerPhone') IS NULL
      ALTER TABLE Sales ADD CustomerPhone NVARCHAR(20) NULL;
    IF COL_LENGTH('Items', 'ImageUrl') IS NULL
      ALTER TABLE Items ADD ImageUrl NVARCHAR(500) NULL;
    IF COL_LENGTH('Items', 'ItemType') IS NULL
      ALTER TABLE Items ADD ItemType NVARCHAR(20) NOT NULL DEFAULT 'Product';
    IF COL_LENGTH('Items', 'IsService') IS NULL
      ALTER TABLE Items ADD IsService BIT NOT NULL DEFAULT 0;
    IF COL_LENGTH('Items', 'CostPrice') IS NULL
      ALTER TABLE Items ADD CostPrice DECIMAL(12,2) NULL DEFAULT 0;
    IF COL_LENGTH('SaleItems', 'BatchId') IS NULL
      ALTER TABLE SaleItems ADD BatchId INT NULL;
    IF COL_LENGTH('SaleItems', 'CostPrice') IS NULL
      ALTER TABLE SaleItems ADD CostPrice DECIMAL(12,2) NULL DEFAULT 0;
    IF COL_LENGTH('GRNItems', 'SellingPrice') IS NULL
      ALTER TABLE GRNItems ADD SellingPrice DECIMAL(12,2) NULL;
    IF COL_LENGTH('Users', 'Permissions') IS NULL
      ALTER TABLE Users ADD Permissions NVARCHAR(500) NULL;
    IF COL_LENGTH('Users', 'BirthDate') IS NULL
      ALTER TABLE Users ADD BirthDate DATE NULL;
    IF COL_LENGTH('Users', 'Gender') IS NULL
      ALTER TABLE Users ADD Gender NVARCHAR(16) NULL;
    IF OBJECT_ID('SubscriptionCodes','U') IS NULL
      CREATE TABLE SubscriptionCodes(Code NVARCHAR(50) PRIMARY KEY, Months INT NOT NULL DEFAULT 1, UsedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(), Period NVARCHAR(10) NOT NULL, UsedBy NVARCHAR(100) NOT NULL, Note NVARCHAR(200) NULL);
    UPDATE Settings SET [Value] = 'Commercial Bank' WHERE [Key] = 'bankName';
    UPDATE Settings SET [Value] = 'H.A Aman Manthira Hapuarachchi' WHERE [Key] = 'accName';
    UPDATE Settings SET [Value] = '8030194935' WHERE [Key] = 'accNumber';
    UPDATE Settings SET [Value] = 'Gampaha' WHERE [Key] = 'bankBranch';

    -- Deactivate legacy restaurant/food sample items if present
    UPDATE Items SET Active = 0 WHERE Name IN (
      'Chicken Fried Rice', 'Egg Fried Rice', 'Chicken Kottu', 'Cheese Kottu',
      'Fish Cutlet', 'Egg Roll', 'Vegetable Roti', 'Milk Tea', 'Lime Juice', 'Coca-Cola 400ml'
    );

    -- Seed Default Bookshop Categories if empty
    IF NOT EXISTS (SELECT 1 FROM Categories)
    BEGIN
      INSERT INTO Categories(Name, Icon) VALUES
      (N'Stationery', N'✏️'),
      (N'Books', N'📚'),
      (N'Toys & Keytags', N'🧸'),
      (N'Photocopy & Print', N'🖨️'),
      (N'Lamination & Binding', N'📑'),
      (N'Typing & Services', N'⌨️'),
      (N'Paper & Files', N'📁'),
      (N'Gift Items & Art', N'🎨'),
      (N'Mobile Reloads & Bills', N'📱'),
      (N'General', N'🌟');
    END;

    -- Repair any legacy non-Unicode corrupted category icons (e.g. '??', '???')
    UPDATE Categories SET Icon = N'✏️' WHERE Name = N'Stationery' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦');
    UPDATE Categories SET Icon = N'📚' WHERE Name = N'Books' AND (Icon IS NULL OR Icon LIKE '%?%');
    UPDATE Categories SET Icon = N'🧸' WHERE Name = N'Toys & Keytags' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦');
    UPDATE Categories SET Icon = N'🖨️' WHERE Name = N'Photocopy & Print' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦');
    UPDATE Categories SET Icon = N'📑' WHERE Name = N'Lamination & Binding' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦');
    UPDATE Categories SET Icon = N'⌨️' WHERE Name = N'Typing & Services' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦');
    UPDATE Categories SET Icon = N'📁' WHERE Name = N'Paper & Files' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦');
    UPDATE Categories SET Icon = N'🎨' WHERE Name = N'Gift Items & Art' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦');
    UPDATE Categories SET Icon = N'📱' WHERE Name = N'Mobile Reloads & Bills' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦');
    UPDATE Categories SET Icon = N'🌟' WHERE Name = N'General' AND (Icon IS NULL OR Icon LIKE '%?%' OR Icon = N'📦' OR Icon = N'📖');

    -- Ensure Mobile Reloads category and default service item exist
    IF NOT EXISTS (SELECT 1 FROM Categories WHERE Name = N'Mobile Reloads & Bills')
    BEGIN
      INSERT INTO Categories(Name, Icon) VALUES(N'Mobile Reloads & Bills', N'📱');
    END;

    IF NOT EXISTS (SELECT 1 FROM Items WHERE Barcode = 'SRV-RELOAD' OR Name LIKE '%Mobile Reload%')
    BEGIN
      INSERT INTO Items(Name, Category, Price, Stock, Barcode, ItemType, IsService, Active)
      VALUES('Mobile Reload & Bill Payment (Dialog, Mobitel, Airtel, Hutch)', 'Mobile Reloads & Bills', 100, 0, 'SRV-RELOAD', 'Service', 1, 1);
    END;

    -- Sync any existing distinct categories from Items table
    INSERT INTO Categories(Name, Icon)
    SELECT DISTINCT LTRIM(RTRIM(Category)), N'📦'
    FROM Items
    WHERE Category IS NOT NULL AND LTRIM(RTRIM(Category)) <> ''
      AND LTRIM(RTRIM(Category)) NOT IN (SELECT Name FROM Categories);
  `);
  const q = () => ctx.pool.request();
  if (!(await q().query('SELECT COUNT(*) c FROM Users')).recordset[0].c)
    await q().input('h', sql.NVarChar, bcrypt.hashSync('admin123', 10))
      .query(`INSERT INTO Users(Username,FullName,PasswordHash,Role,Permissions) VALUES('admin','Super Admin',@h,'Super Admin','*')`);
  
  // Seed Bookshop & Services catalog if empty or only legacy items were present
  const activeCount = (await q().query('SELECT COUNT(*) c FROM Items WHERE Active=1')).recordset[0].c;
  if (activeCount === 0) {
    await seedBookshopCatalog(ctx.pool);
  }

  const defaults = {
    fee: '3000',
    dueDay: '25',
    installedOn: new Date().toISOString(),
    bankName: 'Commercial Bank',
    accName: 'H.A Aman Manthira Hapuarachchi',
    accNumber: '8030194935',
    bankBranch: 'Gampaha',
    bankNotes: 'Please state your store name and bill invoice ID as payment reference.',
    shopName: 'Amectar Bookshop & Communication',
    shopTagline: 'Books, Stationery, Gifts & Print/Copy Services',
    shopAddress: 'No. 45, Station Road, Colombo',
    shopPhone: '071 234 5678 / 011 234 5678',
    shopTaxNo: 'BR-2024-BOOK99',
    receiptHeader: 'WELCOME TO AMECTAR BOOKSHOP',
    receiptFooter: 'Thank you for shopping with us! Photocopy, Print & Lamination Available.',
    receiptPaperWidth: '80mm',
    receiptAutoPrint: '1',
    backupPath: path.join(__dirname, '..', '..', 'backups')
  };
  try {
    const defaultBackupDir = path.join(__dirname, '..', '..', 'backups');
    if (!fs.existsSync(defaultBackupDir)) fs.mkdirSync(defaultBackupDir, { recursive: true });
  } catch {}
  for (const [k, v] of Object.entries(defaults))
    await q().input('k', sql.NVarChar, k).input('v', sql.NVarChar, v)
      .query('IF NOT EXISTS(SELECT 1 FROM Settings WHERE [Key]=@k) INSERT INTO Settings([Key],[Value]) VALUES(@k,@v)');
}


async function getSettings() {
  const o = {};
  (await ctx.pool.request().query('SELECT [Key] k, [Value] v FROM Settings')).recordset.forEach(x => (o[x.k] = x.v));
  return o;
}
const setSetting = (k, v) => ctx.pool.request().input('k', sql.NVarChar, k).input('v', sql.NVarChar, String(v))
  .query('IF EXISTS(SELECT 1 FROM Settings WHERE [Key]=@k) UPDATE Settings SET [Value]=@v WHERE [Key]=@k ELSE INSERT INTO Settings([Key],[Value]) VALUES(@k,@v)');
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;


const recordPayment = (period, amount, method, note, by) => ctx.pool.request()
  .input('p', sql.Char(7), period).input('a', sql.Decimal(12, 2), amount).input('m', sql.NVarChar, method)
  .input('n', sql.NVarChar, note || null).input('b', sql.NVarChar, by)
  .query('INSERT INTO Payments(Period,Amount,Method,Note,RecordedBy) VALUES(@p,@a,@m,@n,@b)');


const rng = (p, rq) => rq.input('f', sql.VarChar, p.from).input('t', sql.VarChar, p.to);
const RANGE = 'CreatedAt >= CAST(@f AS DATE) AND CreatedAt < DATEADD(day,1,CAST(@t AS DATE))';

module.exports = {
  seedBookshopCatalog,
  initDb,
  getSettings,
  setSetting,
  ymd,
  recordPayment,
  rng,
  RANGE
};
