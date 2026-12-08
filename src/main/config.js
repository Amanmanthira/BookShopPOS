const DB = {
  server: 'localhost', database: 'BookShop', user: 'sa', password: 'sapins@071',
  options: { encrypt: false, trustServerCertificate: true }
};
const C = 'Cashier', M = 'Store Manager', A = 'Super Admin';
const ALL = [C, M, A], MA = [M, A], ADMIN = [A];
const r2 = x => Math.round(x * 100) / 100;

const SCHEMA = [
`IF OBJECT_ID('Users','U') IS NULL CREATE TABLE Users(Id INT IDENTITY PRIMARY KEY, Username NVARCHAR(50) NOT NULL UNIQUE, FullName NVARCHAR(100) NOT NULL, PasswordHash NVARCHAR(100) NOT NULL, Role NVARCHAR(20) NOT NULL CHECK (Role IN ('Cashier','Store Manager','Super Admin')), Active BIT NOT NULL DEFAULT 1, Permissions NVARCHAR(500) NULL, BirthDate DATE NULL, Gender NVARCHAR(16) NULL)`,
`IF OBJECT_ID('Items','U') IS NULL CREATE TABLE Items(Id INT IDENTITY PRIMARY KEY, Name NVARCHAR(100) NOT NULL, Category NVARCHAR(50) NOT NULL, Price DECIMAL(12,2) NOT NULL, CostPrice DECIMAL(12,2) NULL DEFAULT 0, Stock INT NOT NULL DEFAULT 0, Barcode NVARCHAR(50) NULL, ImageUrl NVARCHAR(500) NULL, ItemType NVARCHAR(20) NOT NULL DEFAULT 'Product', IsService BIT NOT NULL DEFAULT 0, Active BIT NOT NULL DEFAULT 1)`,
`IF OBJECT_ID('Sales','U') IS NULL CREATE TABLE Sales(Id INT IDENTITY PRIMARY KEY, InvoiceNo NVARCHAR(30) NULL, CashierId INT NOT NULL REFERENCES Users(Id), Total DECIMAL(12,2) NOT NULL, Paid DECIMAL(12,2) NOT NULL, Balance DECIMAL(12,2) NOT NULL, PaymentMethod NVARCHAR(20) NOT NULL DEFAULT 'Cash', Discount DECIMAL(12,2) NOT NULL DEFAULT 0, CustomerPhone NVARCHAR(20) NULL, CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME())`,
`IF OBJECT_ID('SaleItems','U') IS NULL CREATE TABLE SaleItems(Id INT IDENTITY PRIMARY KEY, SaleId INT NOT NULL REFERENCES Sales(Id), ItemId INT NOT NULL REFERENCES Items(Id), ItemName NVARCHAR(100) NOT NULL, Qty INT NOT NULL, UnitPrice DECIMAL(12,2) NOT NULL, DiscountPct DECIMAL(5,2) NOT NULL DEFAULT 0, LineTotal DECIMAL(12,2) NOT NULL)`,
`IF OBJECT_ID('Settings','U') IS NULL CREATE TABLE Settings([Key] NVARCHAR(50) PRIMARY KEY, [Value] NVARCHAR(200) NOT NULL)`,
`IF OBJECT_ID('Payments','U') IS NULL CREATE TABLE Payments(Id INT IDENTITY PRIMARY KEY, Period CHAR(7) NOT NULL, Amount DECIMAL(12,2) NOT NULL, Method NVARCHAR(20) NOT NULL, Note NVARCHAR(200) NULL, PaidAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(), RecordedBy NVARCHAR(50) NOT NULL)`,
`IF OBJECT_ID('GRNs','U') IS NULL CREATE TABLE GRNs(Id INT IDENTITY PRIMARY KEY, GrnNo NVARCHAR(50) NOT NULL UNIQUE, Supplier NVARCHAR(100) NOT NULL, InvoiceRef NVARCHAR(50) NULL, TotalCost DECIMAL(12,2) NOT NULL DEFAULT 0, Notes NVARCHAR(250) NULL, ReceivedBy NVARCHAR(100) NOT NULL, CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME())`,
`IF OBJECT_ID('GRNItems','U') IS NULL CREATE TABLE GRNItems(Id INT IDENTITY PRIMARY KEY, GrnId INT NOT NULL REFERENCES GRNs(Id) ON DELETE CASCADE, ItemId INT NOT NULL REFERENCES Items(Id), ItemName NVARCHAR(100) NOT NULL, Qty INT NOT NULL, UnitCost DECIMAL(12,2) NOT NULL DEFAULT 0, LineTotal DECIMAL(12,2) NOT NULL DEFAULT 0, BatchNo NVARCHAR(50) NULL, ExpiryDate NVARCHAR(20) NULL)`,
`IF OBJECT_ID('SubscriptionCodes','U') IS NULL CREATE TABLE SubscriptionCodes(Code NVARCHAR(50) PRIMARY KEY, Months INT NOT NULL DEFAULT 1, UsedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(), Period NVARCHAR(10) NOT NULL, UsedBy NVARCHAR(100) NOT NULL, Note NVARCHAR(200) NULL)`,
`IF OBJECT_ID('Returns','U') IS NULL CREATE TABLE Returns(Id INT IDENTITY PRIMARY KEY, ReturnNo NVARCHAR(50) NOT NULL UNIQUE, SaleId INT NULL REFERENCES Sales(Id), InvoiceNo NVARCHAR(50) NULL, CashierId INT NOT NULL REFERENCES Users(Id), TotalRefund DECIMAL(12,2) NOT NULL DEFAULT 0, RefundMethod NVARCHAR(20) NOT NULL DEFAULT 'Cash', Reason NVARCHAR(250) NULL, Notes NVARCHAR(500) NULL, CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME())`,
`IF OBJECT_ID('ReturnItems','U') IS NULL CREATE TABLE ReturnItems(Id INT IDENTITY PRIMARY KEY, ReturnId INT NOT NULL REFERENCES Returns(Id) ON DELETE CASCADE, ItemId INT NOT NULL REFERENCES Items(Id), ItemName NVARCHAR(100) NOT NULL, Qty INT NOT NULL, UnitPrice DECIMAL(12,2) NOT NULL, RefundTotal DECIMAL(12,2) NOT NULL, Restock BIT NOT NULL DEFAULT 1, Reason NVARCHAR(100) NULL)`,
`IF OBJECT_ID('SupplierReturns','U') IS NULL CREATE TABLE SupplierReturns(Id INT IDENTITY PRIMARY KEY, ReturnNo NVARCHAR(50) NOT NULL UNIQUE, GrnId INT NULL REFERENCES GRNs(Id), GrnNo NVARCHAR(50) NULL, Supplier NVARCHAR(100) NOT NULL, TotalDebit DECIMAL(12,2) NOT NULL DEFAULT 0, Reason NVARCHAR(250) NULL, Notes NVARCHAR(500) NULL, ReturnedBy NVARCHAR(100) NOT NULL, CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME())`,
`IF OBJECT_ID('SupplierReturnItems','U') IS NULL CREATE TABLE SupplierReturnItems(Id INT IDENTITY PRIMARY KEY, ReturnId INT NOT NULL REFERENCES SupplierReturns(Id) ON DELETE CASCADE, ItemId INT NOT NULL REFERENCES Items(Id), ItemName NVARCHAR(100) NOT NULL, Qty INT NOT NULL, UnitCost DECIMAL(12,2) NOT NULL DEFAULT 0, LineTotal DECIMAL(12,2) NOT NULL DEFAULT 0, BatchNo NVARCHAR(50) NULL, Reason NVARCHAR(100) NULL)`,
`IF OBJECT_ID('Categories','U') IS NULL CREATE TABLE Categories(Id INT IDENTITY PRIMARY KEY, Name NVARCHAR(50) NOT NULL UNIQUE, Icon NVARCHAR(10) NULL DEFAULT '📦', CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME())`,
`IF OBJECT_ID('Discounts','U') IS NULL CREATE TABLE Discounts(Id INT IDENTITY PRIMARY KEY, Name NVARCHAR(100) NOT NULL, SeasonTag NVARCHAR(40) NULL DEFAULT 'Seasonal', Icon NVARCHAR(16) NULL DEFAULT '🏷️', DiscountPct DECIMAL(5,2) NOT NULL, Scope NVARCHAR(20) NOT NULL CHECK (Scope IN ('All','Category','Items')), TargetCategories NVARCHAR(MAX) NULL, TargetItemIds NVARCHAR(MAX) NULL, StartDate DATETIME2 NULL, EndDate DATETIME2 NULL, Active BIT NOT NULL DEFAULT 1, Notes NVARCHAR(250) NULL, CreatedBy NVARCHAR(100) NULL, CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(), UpdatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME())`,
`IF OBJECT_ID('ItemBatches','U') IS NULL CREATE TABLE ItemBatches(Id INT IDENTITY PRIMARY KEY, ItemId INT NOT NULL REFERENCES Items(Id) ON DELETE CASCADE, BatchNo NVARCHAR(60) NULL, CostPrice DECIMAL(12,2) NOT NULL DEFAULT 0, SellingPrice DECIMAL(12,2) NOT NULL, InitialQty INT NOT NULL DEFAULT 0, RemainingQty INT NOT NULL DEFAULT 0, GrnId INT NULL, Supplier NVARCHAR(100) NULL, Notes NVARCHAR(200) NULL, Active BIT NOT NULL DEFAULT 1, CreatedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME())`
];

const DEFAULT_BOOKSHOP_ITEMS = [
  // Stationery
  { name: 'Atlas Chooty Pen Blue', category: 'Stationery', price: 40, stock: 200, barcode: '8901234001', isService: 0 },
  { name: 'Atlas Chooty Pen Black', category: 'Stationery', price: 40, stock: 200, barcode: '8901234002', isService: 0 },
  { name: 'Atlas Chooty Pen Red', category: 'Stationery', price: 40, stock: 100, barcode: '8901234003', isService: 0 },
  { name: 'Natraj 2B Pencil', category: 'Stationery', price: 30, stock: 250, barcode: '8901234020', isService: 0 },
  { name: 'Maped Technic Eraser', category: 'Stationery', price: 25, stock: 180, barcode: '8901234025', isService: 0 },
  { name: 'Plastic Ruler 30cm', category: 'Stationery', price: 60, stock: 100, barcode: '8901234030', isService: 0 },
  { name: 'Mathematical Instrument Box', category: 'Stationery', price: 450, stock: 40, barcode: '8901234035', isService: 0 },
  { name: 'Atlas CR Book 80 Pgs Single Rule', category: 'Stationery', price: 180, stock: 120, barcode: '8901234010', isService: 0 },
  { name: 'Atlas CR Book 120 Pgs Single Rule', category: 'Stationery', price: 260, stock: 100, barcode: '8901234011', isService: 0 },
  { name: 'Atlas CR Book 200 Pgs Hard Cover', category: 'Stationery', price: 420, stock: 80, barcode: '8901234013', isService: 0 },
  { name: 'Exercise Book 80 Pgs Single Rule', category: 'Stationery', price: 110, stock: 150, barcode: '8901234015', isService: 0 },
  { name: 'Exercise Book 80 Pgs Square Rule', category: 'Stationery', price: 110, stock: 150, barcode: '8901234016', isService: 0 },
  { name: 'A4 Paper Ream 80gsm (500 Sheets)', category: 'Stationery', price: 1850, stock: 35, barcode: '8901234050', isService: 0 },
  { name: 'UHU Glue Stick 8.2g', category: 'Stationery', price: 190, stock: 70, barcode: '8901234040', isService: 0 },
  { name: 'Clear Box File A4', category: 'Stationery', price: 380, stock: 50, barcode: '8901234060', isService: 0 },
  // Books
  { name: 'Grade 5 Scholarship Model Papers', category: 'Books', price: 450, stock: 50, barcode: '9789551234011', isService: 0 },
  { name: 'O/L Mathematics Past Papers (10 Yrs)', category: 'Books', price: 650, stock: 35, barcode: '9789551234028', isService: 0 },
  { name: 'O/L Science Past Papers & Answers', category: 'Books', price: 680, stock: 35, barcode: '9789551234035', isService: 0 },
  { name: 'English-Sinhala Pocket Dictionary', category: 'Books', price: 550, stock: 25, barcode: '9789551234042', isService: 0 },
  { name: 'Children Illustrated Story Book', category: 'Books', price: 250, stock: 45, barcode: '9789551234059', isService: 0 },
  // Toys & Keytags
  { name: 'Cartoon Rubber Keytag', category: 'Toys & Keytags', price: 150, stock: 80, barcode: 'KTG-001', isService: 0 },
  { name: 'Metal Luxury Keytag', category: 'Toys & Keytags', price: 220, stock: 60, barcode: 'KTG-002', isService: 0 },
  { name: 'Die-Cast Mini Pullback Toy Car', category: 'Toys & Keytags', price: 350, stock: 40, barcode: 'TOY-001', isService: 0 },
  { name: '3x3 Speed Magic Rubik Cube', category: 'Toys & Keytags', price: 480, stock: 30, barcode: 'TOY-002', isService: 0 },
  { name: 'Bubble Wand Soap Blower', category: 'Toys & Keytags', price: 120, stock: 60, barcode: 'TOY-003', isService: 0 },
  { name: 'Decorative Gift Wrapping Sheet', category: 'Toys & Keytags', price: 50, stock: 150, barcode: 'GFT-001', isService: 0 },
  // Photocopy & Printing Services (IsService = 1, Stock = 0)
  { name: 'Photocopy A4 B/W (Single Sided)', category: 'Photocopy & Print', price: 10, stock: 0, barcode: 'SRV-PC-A4S', isService: 1 },
  { name: 'Photocopy A4 B/W (Double Sided)', category: 'Photocopy & Print', price: 15, stock: 0, barcode: 'SRV-PC-A4D', isService: 1 },
  { name: 'Photocopy A3 B/W', category: 'Photocopy & Print', price: 25, stock: 0, barcode: 'SRV-PC-A3', isService: 1 },
  { name: 'Color Photocopy / Print A4', category: 'Photocopy & Print', price: 50, stock: 0, barcode: 'SRV-PR-A4C', isService: 1 },
  { name: 'Color Photocopy / Print A3', category: 'Photocopy & Print', price: 120, stock: 0, barcode: 'SRV-PR-A3C', isService: 1 },
  { name: 'Computer Document Print A4 B/W', category: 'Photocopy & Print', price: 15, stock: 0, barcode: 'SRV-PR-A4BW', isService: 1 },
  { name: 'Passport / Photo Print (4 Copies)', category: 'Photocopy & Print', price: 200, stock: 0, barcode: 'SRV-PR-PHOTO', isService: 1 },
  // Laminating & Binding (IsService = 1, Stock = 0)
  { name: 'ID Card / License Lamination', category: 'Lamination & Binding', price: 80, stock: 0, barcode: 'SRV-LAM-ID', isService: 1 },
  { name: 'A4 Document / Certificate Lamination', category: 'Lamination & Binding', price: 150, stock: 0, barcode: 'SRV-LAM-A4', isService: 1 },
  { name: 'A3 Document / Poster Lamination', category: 'Lamination & Binding', price: 300, stock: 0, barcode: 'SRV-LAM-A3', isService: 1 },
  { name: 'Spiral Binding Small (Up to 50 pgs)', category: 'Lamination & Binding', price: 180, stock: 0, barcode: 'SRV-BND-SM', isService: 1 },
  { name: 'Spiral Binding Large (50-150 pgs)', category: 'Lamination & Binding', price: 280, stock: 0, barcode: 'SRV-BND-LG', isService: 1 },
  // Typing & Document Services (IsService = 1, Stock = 0)
  { name: 'Sinhala Letter Typing (Per Page)', category: 'Typing & Services', price: 200, stock: 0, barcode: 'SRV-TYP-SIN', isService: 1 },
  { name: 'English Letter / Agreement Typing', category: 'Typing & Services', price: 150, stock: 0, barcode: 'SRV-TYP-ENG', isService: 1 },
  { name: 'Professional CV / Resume Creation', category: 'Typing & Services', price: 500, stock: 0, barcode: 'SRV-TYP-CV', isService: 1 },
  { name: 'Document Scanning to PDF / Email', category: 'Typing & Services', price: 30, stock: 0, barcode: 'SRV-SCN-PDF', isService: 1 },
  { name: 'Exam Paper / Book Typesetting', category: 'Typing & Services', price: 180, stock: 0, barcode: 'SRV-TYP-SET', isService: 1 },
  { name: 'General Custom Service / Open Job', category: 'Typing & Services', price: 100, stock: 0, barcode: 'SRV-CUSTOM', isService: 1 },
  // Mobile Reloads & Telco Bill Payments (IsService = 1, Stock = 0)
  { name: 'Mobile Reload & Bill Payment (Dialog, Mobitel, Airtel, Hutch)', category: 'Mobile Reloads & Bills', price: 100, stock: 0, barcode: 'SRV-RELOAD', isService: 1 }
];


module.exports = {
  DB, C, M, A, ALL, MA, ADMIN, r2, SCHEMA, DEFAULT_BOOKSHOP_ITEMS
};
