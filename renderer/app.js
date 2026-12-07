const SHOP = 'MY SHOP';

/* ---------- i18n Dictionary: [English, Sinhala] ---------- */
const D = {
  // Common & Auth
  signInSub: ['Sign in to access your point of sale terminal', 'ඔබගේ විකුණුම් පර්යන්තයට පිවිසෙන්න'],
  username: ['Username', 'පරිශීලක නාමය'],
  password: ['Password', 'මුරපදය'],
  signIn: ['Sign In', 'පිවිසෙන්න'],
  logout: ['Log out', 'ඉවත් වන්න'],
  suspended: ['TERMINAL SUSPENDED', 'පද්ධතිය අත්හිටුවා ඇත'],
  suspendedMsg: ['Monthly software license is pending payment. Please transfer the subscription fee to the Super Admin bank account below.', 'මාසික දායකත්ව ගාස්තුව ගෙවීම ප්‍රමාද වී ඇත. කරුණාකර පහත සුපිරි පරිපාලකගේ බැංකු ගිණුමට මුදල් බැර කරන්න.'],
  overrideNote: ['Super Admin manual unlock credentials:', 'සුපිරි පරිපාලක අගුළු හැරීම:'],
  unlock: ['Verify & Unlock Terminal', 'පද්ධතිය අගුළු හරින්න'],
  unlocked: ['Terminal unlocked successfully', 'පද්ධතිය අගුළු හරින ලදී'],

  // Nav Menu
  dashboard: ['Dashboard', 'උපකරණ පුවරුව'],
  pos: ['POS Terminal', 'විකුණුම් (POS)'],
  items: ['Inventory', 'භාණ්ඩ'],
  discounts: ['Discounts', 'වට්ටම්'],
  grn: ['GRN Receiving', 'භාණ්ඩ ලැබීම් (GRN)'],
  reports: ['Reports', 'වාර්තා'],
  receipts: ['Receipt & Print', 'රිසිට්පත් සහ මුද්‍රණය'],
  users: ['Users', 'පරිශීලකයින්'],
  subs: ['Subscription', 'දායකත්වය'],
  backup: ['Database Backup', 'දත්ත සමුදාය බැකප්'],
  help: ['User Guide & Help', 'භාවිතා කිරීමේ උපදෙස්'],

  // Discounts
  discountsTitle: ['Seasonal & Promotional Discounts', 'සෘතුමය සහ ප්‍රවර්ධන වට්ටම්'],
  discountsSub: ['Manage Christmas, Sinhala Avurudu & custom offers by item or category with optional validity dates', 'නත්තල්, සිංහල අවුරුදු වැනි සෘතුමය වට්ටම් භාණ්ඩ හෝ කාණ්ඩ අනුව සකසන්න'],
  addDiscount: ['+ New Discount', '+ නව වට්ටමක්'],
  // Backup & Data Protection
  backupTitle: ['Database Backup & Data Protection', 'දත්ත සමුදාය බැකප් සහ දත්ත ආරක්ෂණය'],
  backupSub: ['Automated hourly database backups saved to your chosen drive / folder · 1 file per day refreshed every hour', 'තෝරාගත් මාර්ගයට සෑම පැයකටම ස්වයංක්‍රීයව දත්ත සුරැකේ · දිනකට එක් ගොනුවක් බැගින් සෑම පැයකදීම යාවත්කාලීන වේ'],
  autoBackupActive: ['Hourly Backup Active', 'පැයක බැකප් සක්‍රියයි'],
  everyHour: ['Every 1 Hour', 'සෑම පැය 1කට වරක්'],
  retentionDaily: ['1 File Per Day', 'දිනකට එක් ගොනුවක්'],
  retentionSub: ['Overwritten hourly with fresh data', 'සෑම පැයකදීම නවතම දත්ත වලින් යාවත්කාලීන වේ'],
  lastBackup: ['Last Backup Time', 'අවසාන බැකප් කළ වේලාව'],
  backupPathLabel: ['Backup Storage Directory (Selected Path)', 'බැකප් ගබඩා කරන ෆෝල්ඩරය'],
  browseFolder: ['📁 Browse Folder…', '📁 ෆෝල්ඩරය තෝරන්න…'],
  savePath: ['Save Path', 'සුරකින්න'],
  openFolder: ['📂 Open Folder', '📂 ෆෝල්ඩරය විවෘත කරන්න'],
  backupNow: ['⚡ Backup Now', '⚡ දැන් බැකප් කරන්න'],
  backingUp: ['Backing up database…', 'දත්ත බැකප් වෙමින් පවතී…'],
  backupSuccess: ['Database backup completed successfully!', 'දත්ත සමුදාය සාර්ථකව බැකප් කරන ලදී!'],
  todayBackupCard: ["Today's Active Daily Backup", 'අද දින ක්‍රියාකාරී බැකප් ගොනුව'],
  historyBackups: ['Backup Archives & Daily Snapshots', 'පෙර දිනවල බැකප් ගොනු ලේඛනාගාරය'],
  // Cloud Backup strings
  cloudBackupTitle: ['☁️ Cloud Backup — Google Drive Sync', '☁️ Cloud Backup — Google Drive සමමුහුර්ත'],
  cloudBackupSub: ['Automatically upload each daily backup to your Google Drive for off-site protection', 'ඔබගේ Google Drive ට ස්වයංක්‍රීයව දෛනික බැකප් සමකාලීන කරන්න'],
  connectGoogle: ['🔗 Connect Google Account', 'Google ගිණුම සම්බන්ධ කරන්න'],
  googleConnected: ['✅ Google Drive Connected', '✅ Google Drive සම්බන්ධ වී ඇත'],
  disconnectCloud: ['Disconnect', 'විසන්ධි කරන්න'],
  uploadNow: ['⬆️ Upload Now', '⬆️ දැන් Upload කරන්න'],
  autoSyncLabel: ['Auto-sync after every backup', 'සෑම බැකප්එකකට පසු ස්වයංක්‍රීය sync'],
  cloudLastUpload: ['Last Cloud Upload', 'අවසාන Cloud Upload'],
  cloudStatus: ['Cloud Status', 'Cloud තත්ත්වය'],
  howToSetup: ['How to set up Google Drive Backup', 'Google Drive Backup සකසන ආකාරය'],
  fileName: ['File Name', 'ගොනු නම'],
  fileSize: ['File Size', 'ගොනු ප්‍රමාණය'],
  lastUpdated: ['Last Updated', 'අවසන් වරට යාවත්කාලීන කළ වේලාව'],
  fileType: ['Format', 'ආකෘතිය'],

  // Receipt & Print Settings
  receiptSettings: ['Receipt Customization & Thermal Print', 'රිසිට්පත් සැකසුම් සහ මුද්‍රණය'],
  livePreview: ['Live Thermal Preview', 'සජීවී රිසිට්පත් පෙරදසුන'],
  printTest: ['Print Test Receipt', 'පරීක්ෂණ රිසිට්පත මුද්‍රණය'],
  saveReceiptSettings: ['Save Receipt Settings', 'රිසිට්පත් සැකසුම් සුරකින්න'],
  shopName: ['Store / Business Name', 'වෙළඳසැලේ නම'],
  shopTagline: ['Tagline / Header Slogan', 'පාඨය / සටහන'],
  shopAddress: ['Store Address', 'ලිපිනය'],
  shopPhone: ['Phone / WhatsApp', 'දුරකථන අංක'],
  shopTaxNo: ['Business Reg / Tax No', 'ව්‍යාපාර ලියාපදිංචි / බදු අංකය'],
  receiptHeader: ['Receipt Top Header Note', 'රිසිට්පත් ඉහළ සටහන'],
  receiptFooter: ['Receipt Bottom Footer Note', 'රිසිට්පත් පහළ සටහන'],
  paperWidth: ['Paper Width (80mm / 58mm)', 'කඩදාසි පළල (80mm / 58mm)'],
  autoPrintReceipt: ['Auto Print on Checkout', 'ගෙවීම අවසන් වූ විට ස්වයංක්‍රීයව මුද්‍රණය'],
  printOn: ['Print: ON', 'මුද්‍රණය: සක්‍රියයි'],
  printOff: ['Print: OFF', 'මුද්‍රණය: අක්‍රියයි'],
  cashRequiredAlert: ['Please enter cash received amount (Numbers only, minimum total)!', 'කරුණාකර ලැබුණු මුදල ඇතුළත් කරන්න (අවම එකතුවට සමාන හෝ වැඩි විය යුතුය)!'],
  selectProduct: ['Search product to add (All categories)…', 'එක් කිරීමට භාණ්ඩය සොයන්න (සියලු කාණ්ඩ)…'],
  allCategories: ['All Categories', 'සියලු වර්ග'],
  qty: ['Quantity', 'ප්‍රමාණය'],
  f1Hint: ['Type to Search', 'සෙවීමට ටයිප් කරන්න'],
  arrowKeysHint: ['Arrow Keys Select', 'ඊතල යතුරු තෝරන්න'],
  enterAddHint: ['Enter Add', 'Enter එකතු කරන්න'],
  enterPayHint: ['Enter Payment', 'Enter ගෙවීම'],
  mobileReload: ['Mobile Reload & Bills', 'ජංගම දුරකථන රීලෝඩ් සහ බිල්පත්'],
  reloadsReport: ['Mobile Reloads & Telco Bill Summary', 'රීලෝඩ් සහ බිල්පත් වාර්තාව'],

  // Dashboard & Charts
  currentBalance: ['Current Balance (Today)', 'වත්මන් ශේෂය (අද)'],
  latestIncome: ['Monthly Gross Sales', 'මාසික මුළු ආදායම'],
  inventoryValuation: ['Inventory Valuation', 'තොගයේ මුළු වටිනාකම'],
  dueCalendar: ['Billing Schedule', 'බිල්පත් දින දර්ශනය'],
  revenueChartTitle: ['Revenue & Sales Overview (14-Day Live Trend)', 'දින 14ක සජීවී විකුණුම් විශ්ලේෂණය'],
  salesLegend: ['Sales Revenue (LKR)', 'විකුණුම් ආදායම (රු.)'],
  billsLegend: ['Bills Volume', 'බිල්පත් ගණන'],
  myCardsTitle: ['Super Admin Bank Card', 'සුපිරි පරිපාලකගේ බැංකු කාඩ්පත'],
  superAdminAcc: ['SUPER ADMIN BANK ACCOUNT', 'සුපිරි පරිපාලකගේ බැංකු ගිණුම'],
  dueTag: ['DUE: 25th OF MONTH', 'නියමිත දිනය: සෑම මසකම 25'],
  historyTitle: ['History', 'ඉතිහාසය'],
  upcomingPayments: ['Upcoming Subscription Payment', 'ඉදිරි දායකත්ව ගෙවීම'],
  softwareSubDue: ['POS Terminal Subscription · Due: 25th', 'මෘදුකාංග දායකත්වය · නියමිත දිනය: 25'],
  categorySales: ['Sales by Category (Last 30 Days)', 'කාණ්ඩ අනුව විකුණුම් (දින 30)'],
  paymentBreakdown: ['Payment Method Breakdown (Cash vs Card)', 'මුදල් සහ කාඩ්පත් ගෙවීම් බෙදීම'],
  staffLeaderboard: ['Cashier Sales Ranking', 'අයකැමි කාර්යසාධනය'],
  inventoryAlerts: ['Low Stock Inventory Alerts', 'අඩු තොග භාණ්ඩ'],
  copyPrintCalc: ['Copy, Print & Service Calculator', 'ෆොටෝකොපි සහ මුද්‍රණ ගණකය'],
  quickItem: ['Quick Custom Item', 'ක්ෂණික භාණ්ඩයක්'],
  itemType: ['Item Type', 'භාණ්ඩ වර්ගය'],
  typeProduct: ['Physical Product (Track Stock)', 'භාණ්ඩය (තොග ගණනය වේ)'],
  typeService: ['Service / Print Job (No Stock Limit)', 'සේවාව (තොග සීමා රහිත)'],
  serviceBadge: ['⚙️ Service', '⚙️ සේවාව'],
  genBarcode: ['Generate Barcode', 'බාර්කෝඩ් සාදන්න'],
  printBarcodeLabels: ['Print Barcode Labels', 'බාර්කෝඩ් ලේබල් මුද්‍රණය'],
  loadBookshopDefaults: ['Load Default Bookshop Catalog', 'පොත්හල් පෙරනිමි භාණ්ඩ ඇතුළත් කරන්න'],
  today: ['Today', 'අද'],
  aov: ['Avg Order Value (AOV)', 'සාමාන්‍ය බිල්පත් අගය'],
  totalUnits: ['Total Units in Stock', 'මුළු තොග ඒකක'],
  discountsGiven: ['Discounts Given', 'ලබා දුන් වට්ටම්'],

  // POS
  searchPos: ['Type any letter to search products or scan barcode…', 'භාණ්ඩය සොයන්න ඕනෑම අකුරක් ටයිප් කරන්න…'],
  all: ['All', 'සියල්ල'],
  stock: ['Stock', 'තොගය'],
  currentBill: ['Current Bill', 'වත්මන් බිල'],
  tapToAdd: ['Tap or scan an item to add to register.', 'එක් කිරීමට භාණ්ඩයක් ඔබන්න.'],
  subtotal: ['Subtotal', 'අනු එකතුව'],
  billDiscount: ['Bill Discount (LKR)', 'බිල්පත් වට්ටම (රු.)'],
  total: ['Total Payable', 'ගෙවිය යුතු මුළු මුදල'],
  paymentMethod: ['Payment Method', 'ගෙවීම් ක්‍රමය'],
  cash: ['Cash', 'මුදල්'],
  card: ['Card', 'කාඩ්පත්'],
  split: ['Split (Cash + Card)', 'වෙන් කළ ගෙවීම (මුදල් + කාඩ්පත)'],
  cashPortion: ['Cash Portion', 'මුදල් කොටස'],
  cardPortion: ['Card Portion', 'කාඩ්පත් කොටස'],
  cashReceived: ['Cash Received', 'ලැබුණු මුදල'],
  balance: ['Balance / Change', 'ඉතිරිය'],
  shortBy: ['Short by', 'අඩුව'],
  cardReady: ['Ready for POS Card Swipe / Tap', 'කාඩ්පත් ගෙවීම් යන්ත්‍රය සූදානම්'],
  checkout: ['Complete Sale (Enter)', 'බිල් කරන්න (Enter)'],
  clearBill: ['Clear Bill', 'බිල හිස් කරන්න'],
  notEnough: ['Insufficient stock available', 'තොගය ප්‍රමාණවත් නොවේ'],
  cartEmpty: ['Cart is currently empty', 'බිල හිස් ය'],
  thanks: ['Thank you! Come again.', 'ස්තූතියි! නැවත එන්න.'],
  close: ['Close', 'වසන්න'],
  print: ['🖨 Print Receipt', '🖨 මුද්‍රණය'],
  cancel: ['Cancel', 'අවලංගු'],
  save: ['Save Changes', 'සුරකින්න'],
  saved: ['Successfully saved', 'සුරැකිණි'],
  deleted: ['Deleted successfully', 'මකා දමන ලදී'],
  exact: ['Exact', 'හරියටම'],

  // Items
  addItem: ['+ New Product', '+ නව භාණ්ඩයක්'],
  editItem: ['Edit Product', 'භාණ්ඩය සංස්කරණය'],
  newItem: ['Add Product', 'භාණ්ඩයක් එක් කරන්න'],
  name: ['Product Name', 'භාණ්ඩයේ නම'],
  category: ['Category', 'කාණ්ඩය'],
  manageCategories: ['Manage Categories', 'කාණ්ඩ කළමනාකරණය'],
  categoryName: ['Category Name', 'කාණ්ඩයේ නම'],
  categoryIcon: ['Category Icon / Emoji', 'කාණ්ඩයේ අයිකනය'],
  newCategory: ['+ New Category', '+ නව කාණ්ඩයක්'],
  editCategory: ['Edit Category', 'කාණ්ඩය සංස්කරණය'],
  deleteCategory: ['Delete Category', 'කාණ්ඩය මකන්න'],
  categories: ['Categories', 'කාණ්ඩ'],
  categorySaved: ['Category saved successfully', 'කාණ්ඩය සාර්ථකව සුරකින ලදි'],
  categoryDeleted: ['Category deleted successfully', 'කාණ්ඩය සාර්ථකව මකා දමන ලදි'],
  price: ['Price (LKR)', 'මිල (රු.)'],
  priceLkr: ['Price (LKR)', 'මිල (රු.)'],
  stockQty: ['Stock Quantity', 'තොග ප්‍රමාණය'],
  barcode: ['Barcode / SKU', 'බාර්කෝඩ් / SKU'],
  edit: ['Edit', 'සංස්කරණය'],
  del: ['Delete', 'මකන්න'],
  confirmDel: ['Are you sure you want to delete this product?', 'මෙම භාණ්ඩය මකා දැමීමට අවශ්‍යද?'],
  searchItems: ['Search products by name, category or barcode…', 'නම, කාණ්ඩය හෝ බාර්කෝඩ් මගින් සොයන්න…'],

  // GRN (Goods Received Note)
  newGrn: ['+ Receive New GRN', '+ නව GRN එකක්'],
  grnNo: ['GRN Number', 'GRN අංකය'],
  supplier: ['Supplier / Vendor', 'සැපයුම්කරු'],
  invoiceRef: ['Invoice / Ref No', 'ඉන්වොයිස් අංකය'],
  unitCost: ['Unit Cost (LKR)', 'ඒකක පිරිවැය (රු.)'],
  batchNo: ['Batch No / Lot No', 'කාණ්ඩ අංකය (Batch No)'],
  updatePrice: ['Update Selling Price?', 'විකුණුම් මිල යාවත්කාලීන කරන්නද?'],
  totalCost: ['Total Goods Value', 'මුළු පිරිවැය'],
  receivedBy: ['Received By', 'ලැබූ පුද්ගලයා'],
  createdAt: ['Date & Time', 'දිනය සහ වේලාව'],
  itemsCount: ['Items Count', 'භාණ්ඩ ගණන'],
  notes: ['Notes / Vehicle No', 'සටහන් / වාහන අංකය'],
  addItemRow: ['+ Add Product Row', '+ තවත් භාණ්ඩයක් එක් කරන්න'],
  saveGrn: ['Approve & Update Stock', 'තහවුරු කර තොග යාවත්කාලීන කරන්න'],
  grnSaved: ['GRN received and stock updated successfully', 'GRN එක සටහන් කර තොග යාවත්කාලීන විය'],
  viewGrn: ['View Details', 'විස්තර බලන්න'],

  // Bank & Subscription
  superAdminBankDetails: ['Super Admin Bank Details (Customer Subscription Transfer)', 'සුපිරි පරිපාලකගේ බැංකු විස්තර (දායකත්ව ගාස්තු ගෙවීමට)'],
  bankName: ['Bank Name', 'බැංකුවේ නම'],
  accName: ['Account Name', 'ගිණුමේ නම'],
  accNumber: ['Account Number', 'ගිණුම් අංකය'],
  bankBranch: ['Branch', 'ශාඛාව'],
  bankNotes: ['Transfer Reference Notes', 'ගෙවීම් උපදෙස්'],
  copy: ['Copy', 'පිටපත්'],
  copied: ['Account Number copied to clipboard!', 'ගිණුම් අංකය පිටපත් කරන ලදී!'],
  viewBankDetails: ['View Bank Details', 'බැංකු විස්තර බලන්න'],
  feeCfg: ['⚙ Fee & Due Day', '⚙ ගාස්තුව සහ දිනය'],
  bankCfg: ['💳 Super Admin Bank Account', '💳 සුපිරි පරිපාලකගේ බැංකු ගිණුම'],
  recPay: ['+ Record Payment', '+ ගෙවීමක් සටහන් කරන්න'],
  history: ['Payment History', 'ගෙවීම් ඉතිහාසය'],
  monthlyFee: ['Monthly License Fee', 'මාසික ගාස්තුව'],
  dueDay: ['Due Day', 'නියමිත දිනය'],
  dayOfMonth: ['of each month', 'සෑම මසකම'],
  nextDue: ['Next Due Date', 'ඊළඟ නියමිත දිනය'],
  outstanding: ['Outstanding Period', 'ගෙවීමට ඇති මාසය'],
  freeNote: ['Installation month ({m}) is free — billing begins the following month.', 'පළමු මාසය ({m}) නොමිලේ — ගෙවීම ඊළඟ මාසයෙන් ආරම්භ වේ.'],
  cfgTitle: ['Subscription Settings', 'දායකත්ව සැකසුම්'],
  feeLkr: ['Monthly Fee (LKR)', 'මාසික ගාස්තුව (රු.)'],
  dueDayIn: ['Due Day of Month (1-28)', 'මාසයේ නියමිත දිනය (1-28)'],
  recTitle: ['Record License Payment', 'ගෙවීම සටහන් කරන්න'],
  period: ['Period (YYYY-MM)', 'කාලය (YYYY-MM)'],
  amount: ['Amount (LKR)', 'මුදල (රු.)'],
  method: ['Method', 'ක්‍රමය'],
  note: ['Note', 'සටහන'],
  paidAt: ['Paid At', 'ගෙවූ වේලාව'],
  by: ['Recorded By', 'සටහන් කළේ'],
  periodC: ['Period', 'කාලය'],
  inDays: ['in {n} day(s)', 'දින {n} කින්'],
  bannerDue: ['🔔 Monthly Subscription Payment: Due on the 25th ({date}). Settle fee ({fee}) to maintain terminal access.', '🔔 මාසික දායකත්ව ගාස්තුව ({fee}): සෑම මසකම 25 වන දිනට ({date}) ගෙවිය යුතුය.'],
  stActive: ['Active & Compliant', 'සක්‍රියයි'],
  stWarn: ['Payment Due Soon (25th of Month)', 'ගෙවීම ආසන්නයි (25 වන දිනට)'],
  stLocked: ['SUSPENDED — Unpaid License', 'අත්හිටුවා ඇත — ගෙවා නැත'],

  // Activation & Renewal Codes
  activationCode: ['Monthly Activation / Renewal Code', 'මාසික සක්‍රිය / අලුත් කිරීමේ කේතය'],
  enterCode: ['Enter Monthly Renewal Code', 'මාසික අලුත් කිරීමේ කේතය ඇතුළත් කරන්න'],
  activateCode: ['Activate Code', 'කේතය සක්‍රිය කරන්න'],
  codePlaceholder: ['e.g. B1K1P1A9X7', 'උදා: B1K1P1A9X7'],
  subActive: ['Subscription Active & Unlocked', 'දායකත්වය සක්‍රියයි'],
  subDueSoon: ['Subscription Payment Due Soon', 'දායකත්ව ගෙවීම ඉක්මනින් සම්පූර්ණ කරන්න'],
  subLocked: ['Terminal Suspended — Payment Required', 'පර්යන්තය අත්හිටුවා ඇත — ගෙවීමක් අවශ්‍යයි'],
  codeSuccess: ['Code activated successfully! Subscription extended for {p}.', 'කේතය සාර්ථකව සක්‍රිය විය! {p} සඳහා දායකත්වය දීර්ඝ කරන ලදී.'],
  codeInvalid: ['Invalid or already used activation code. Please contact vendor.', 'වලංගු නොවන හෝ භාවිතා කළ කේතයකි. කරුණාකර විකුණුම්කරු අමතන්න.'],
  vendorCodes: ['Secret Pattern Code Generator & History', 'රහස් රටා කේත ජනකය සහ ඉතිහාසය'],
  copyCode: ['Copy Code', 'කේතය පිටපත්'],
  allCodes: ['All Codes', 'සියලු කේත'],
  availCodes: ['Available', 'භාවිතා නොකළ'],
  usedCodes: ['Redeemed', 'භාවිතා කළ'],
  installDate: ['Software Installation Date', 'මෘදුකාංගය ස්ථාපනය කළ දිනය'],
  freeInstallMonth: ['Free Installation Month', 'නොමිලේ හිමිවන ස්ථාපන මාසය'],
  freeMonthNote: ['The installation month is completely free. No codes or payments required. Subscription starts next month.', 'ස්ථාපනය කළ මාසය සම්පූර්ණයෙන්ම නොමිලේ. කේත හෝ ගෙවීම් අවශ්‍ය නොවේ. දායකත්වය ඊළඟ මස සිට ආරම්භ වේ.'],

  // Reports & Users
  daily: ['Daily Sales Breakdown', 'දෛනික විකුණුම්'],
  itemwise: ['Item-wise Sales Breakdown', 'භාණ්ඩ අනුව විකුණුම්'],
  cashierwise: ['Cashier-wise Sales Summary', 'අයකැමි අනුව සාරාංශය'],
  grnReport: ['GRN Supplier Purchases Report', 'GRN සැපයුම්කරු මිලදී ගැනීම් වාර්තාව'],
  grnItemsReport: ['GRN Item Receiving Details', 'GRN භාණ්ඩ ලැබීම් විස්තර වාර්තාව'],
  returnsReport: ['Customer Returns & Refunds Report', 'පාරිභෝගික භාණ්ඩ ආපසු භාරගැනීම් සහ මුදල් ගෙවීම් වාර්තාව'],
  categoryReport: ['Sales by Category & Service', 'කාණ්ඩ සහ සේවා අනුව විකුණුම්'],
  paymentReport: ['Payment Methods Split (Cash vs Card)', 'ගෙවීම් ක්‍රම අනුව විකුණුම්'],
  printReport: ['Print Report', 'වාර්තාව මුද්‍රණය'],
  exportCsv: ['Export CSV', 'CSV ලබාගන්න'],
  quickRange: ['Quick Range', 'කාල සීමාව'],
  from: ['From', 'සිට'],
  to: ['To', 'දක්වා'],
  run: ['Generate Report', 'වාර්තාව බලන්න'],
  grand: ['Grand Total', 'මුළු එකතුව'],
  date: ['Date', 'දිනය'],
  bills: ['Bills', 'බිල් ගණන'],
  item: ['Item', 'භාණ්ඩය'],
  qtySold: ['Qty Sold', 'විකුණූ ප්‍රමාණය'],
  cashier: ['Cashier', 'අයකැමි'],
  noData: ['No records found', 'දත්ත නැත'],

  // Returns & Refunds
  returnItem: ['Customer Return / Refund', 'භාණ්ඩ ආපසු භාරගැනීම සහ මුදල් ආපසු ගෙවීම'],
  returnVoucher: ['Customer Return & Refund Voucher', 'පාරිභෝගික ආපසු භාරගැනීමේ වවුචරය'],
  findInvoice: ['Find Invoice / Bill', 'බිල්පත සොයන්න'],
  invPlaceholder: ['Enter Invoice No (e.g. INV-000042) or Bill ID…', 'ඉන්වොයිස් අංකය ඇතුළත් කරන්න (උදා: INV-000042)…'],
  searchInvoiceBtn: ['Find Invoice', 'සොයන්න'],
  directReturn: ['Direct Return (No Receipt)', 'කුවිතාන්සියක් රහිතව ආපසු භාරගැනීම'],
  returnQty: ['Return Qty', 'ආපසු ලබාදෙන ප්‍රමාණය'],
  restockItem: ['Restock to Inventory', 'නැවත තොගයට එක් කරන්න'],
  refundMethod: ['Refund Method', 'මුදල් ආපසු ලබාදෙන ක්‍රමය'],
  returnReason: ['Return Reason', 'ආපසු ලබාදීමට හේතුව'],
  totalRefund: ['Total Refund Amount', 'මුළු ආපසු ගෙවන මුදල'],
  processRefund: ['Process Refund & Print Voucher', 'මුදල් ආපසු ගෙවා වවුචරය මුද්‍රණය කරන්න'],
  returnSuccess: ['Return processed successfully!', 'භාණ්ඩ ආපසු භාරගැනීම සාර්ථකයි!'],
  purchasedQty: ['Purchased Qty', 'මිලදී ගත් ප්‍රමාණය'],
  alreadyReturned: ['Already Returned', 'දැනටමත් ආපසු දී ඇති'],

  // Supplier Returns (Debit Notes)
  supplierReturns: ['Supplier Returns (Debit Notes)', 'සැපයුම්කරුට ආපසු යැවීම් (ඩෙබිට් නෝට්)'],
  newSupplierReturn: ['+ Return to Supplier (Debit Note)', '+ සැපයුම්කරුට ආපසු යැවීම'],
  debitNote: ['Debit Note / Supplier Return Note', 'ඩෙබිට් නෝට්ටුව / සැපයුම්කරුට ආපසු යැවීම'],
  totalDebit: ['Total Debit Value', 'මුළු හර වටිනාකම'],
  returnedBy: ['Returned By', 'ආපසු යැවූ පුද්ගලයා'],
  supplierReturnSuccess: ['Supplier return recorded & stock deducted successfully!', 'සැපයුම්කරුට ආපසු යැවීම සාර්ථකයි, තොගයෙන් අඩු කරන ලදී!'],
  reportSupplierReturns: ['Supplier Returns & Debit Notes', 'සැපයුම්කරු ආපසු යැවීම් සහ ඩෙබිට් නෝට් වාර්තාව'],
  reportSupplierReturnItems: ['Supplier Return Item Details', 'සැපයුම්කරු ආපසු යැවූ භාණ්ඩ විස්තර'],
  newUser: ['+ New User', '+ නව පරිශීලකයෙක්'],
  editUser: ['Edit User & Permissions', 'පරිශීලක සහ අවසර සංස්කරණය'],
  addUser: ['New User & Permissions', 'නව පරිශීලකයා'],
  fullName: ['Full Name', 'සම්පූර්ණ නම'],
  role: ['Role', 'තනතුර'],
  active: ['Active', 'සක්‍රිය'],
  passBlank: ['(leave blank to keep unchanged)', '(නොවෙනස් නම් හිස්ව තබන්න)'],
  changePassword: ['Change Password', 'මුරපදය වෙනස් කරන්න'],
  newPassword: ['New Password', 'නව මුරපදය'],
  confirmPassword: ['Confirm Password', 'මුරපදය තහවුරු කරන්න'],
  currentPassword: ['Current Password', 'වත්මන් මුරපදය'],
  permissions: ['Permissions', 'අවසර'],
  passMinLength: ['Password must be at least 6 characters', 'මුරපදය අවම වශයෙන් අකුරු 6ක් විය යුතුය'],
  passMismatch: ['Passwords do not match', 'මුරපද නොගැලපේ'],
  passUpdated: ['Password updated successfully!', 'මුරපදය සාර්ථකව වෙනස් කරන ලදී!'],
  Yes: ['Active', 'ඔව්'],
  No: ['Disabled', 'නැත'],
  Cashier: ['Cashier', 'අයකැමි'],
  'Store Manager': ['Store Manager', 'වෙළඳසැල් කළමනාකරු'],
  'Super Admin': ['Super Admin', 'සුපිරි පරිපාලක'],
  Cash: ['Cash', 'මුදල්'],
  Card: ['Card', 'කාඩ්පත්'],
  Bank: ['Bank Transfer', 'බැංකු හුවමාරු'],
  Other: ['Other', 'වෙනත්'],

  // Dashboard & Best Selling Items
  bestSelling: ['Best Selling Items', 'වැඩිම අලෙවියක් ඇති භාණ්ඩ'],
  bestSellingSub: ['Top revenue & volume performers', 'වැඩිම ආදායමක් සහ ඉල්ලුමක් ඇති භාණ්ඩ'],
  timeToday: ['Today', 'අද'],
  timeWeek: ['This Week (7D)', 'මෙම සතිය (දින 7)'],
  timeMonth: ['This Month (30D)', 'මෙම මාසය (දින 30)'],
  noTopSales: ['No sales recorded for this timeframe yet', 'මෙම කාලසීමාව තුළ විකුණුම් වාර්තා වී නොමැත'],
  themeStudio: ['Theme Studio & Aesthetics', 'තේමා මැදිරිය'],
  unitsSold: ['units sold', 'අලෙවි වූ ප්‍රමාණය']
};

let lang = 'en';
try { lang = localStorage.getItem('lang') || 'en'; } catch {}
const t = (k, o) => {
  const v = D[k] ? D[k][lang === 'si' ? 1 : 0] : k;
  return o ? v.replace(/\{(\w+)\}/g, (_, x) => o[x]) : v;
};
const fd = d => new Date(d).toLocaleString(lang === 'si' ? 'si-LK' : 'en-GB');

/* ---------- Modern 6-Theme Design System ---------- */
const THEMES = [
  { id: 'light', name: 'Aurora Modern', nameSi: 'ඕරෝරා ආලෝකය', desc: 'Clean Minimalist Light · SaaS & Apple Inspired', icon: '☀️', swatch: 'theme-swatch-light', bg: '#f4f6fc', brand: '#4f46e5' },
  { id: 'dark', name: 'Cyber Obsidian', nameSi: 'සයිබර් අඳුරු', desc: 'Titanium Dark & Neon Indigo Glow', icon: '🌙', swatch: 'theme-swatch-dark', bg: '#090d16', brand: '#6366f1' },
  { id: 'emerald', name: 'Midnight Emerald', nameSi: 'මිඩ්නයිට් එමරල්ඩ්', desc: 'Luxury Forest Green & Champagne Gold · Private Banking Style', icon: '🌲', swatch: 'theme-swatch-emerald', bg: '#041411', brand: '#10b981' },
  { id: 'purple', name: 'Velvet Nebula', nameSi: 'වෙල්වට් නෙබියුලා', desc: 'Cosmic Violet & Radiant Neon Magenta Glow', icon: '🔮', swatch: 'theme-swatch-purple', bg: '#0c0617', brand: '#a855f7' },
  { id: 'bookstore', name: 'Artisan Bookshop', nameSi: 'පොත්හල් තේමාව', desc: 'Warm Roasted Espresso Leather & Antique Amber · Cozy Library', icon: '📖', swatch: 'theme-swatch-bookstore', bg: '#16110d', brand: '#d97706' },
  { id: 'ocean', name: 'Nordic Arctic', nameSi: 'නෝර්ඩික් ආක්ටික්', desc: 'Deep Naval Marine & Glacier Cyan · High Contrast Precision', icon: '🌊', swatch: 'theme-swatch-ocean', bg: '#061220', brand: '#0ea5e9' }
];

function initTheme() {
  const saved = localStorage.getItem('kade_theme') || 'light';
  setTheme(saved);
}

function setTheme(theme) {
  const valid = THEMES.some(x => x.id === theme) ? theme : 'light';
  document.documentElement.setAttribute('data-theme', valid);
  try { localStorage.setItem('kade_theme', valid); } catch {}
  document.querySelectorAll('.theme-swatch-btn, .theme-switch-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === valid);
  });
}

function showThemeStudioModal() {
  const current = localStorage.getItem('kade_theme') || 'light';
  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">🎨</span>
        <div>
          <h3 class="modal-title" style="margin:0;">${t('themeStudio')}</h3>
          <small class="muted">Select from 6 distinct modern themes with completely customized sidebar styles, gradients & aesthetics.</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div class="theme-gallery-grid">
      ${THEMES.map(th => {
        const isActive = th.id === current;
        return `
          <div class="theme-card-option ${isActive ? 'active' : ''}" data-theme-id="${th.id}">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:20px;">${th.icon}</span>
                <b style="font-size:14.5px; color:var(--text-main);">${lang === 'si' ? th.nameSi : th.name}</b>
              </div>
              <span class="pill ${isActive ? 'ok' : 'info'}" style="font-size:9.5px; padding:2px 7px;">
                ${isActive ? 'CURRENT ACTIVE' : 'APPLY THEME'}
              </span>
            </div>

            <p style="font-size:11.5px; color:var(--text-muted); margin:0; line-height:1.4;">${th.desc}</p>

            <!-- Mini Visual Preview Pill showing theme colors -->
            <div class="theme-preview-pill" style="background:${th.bg}; border:1.5px solid ${th.brand};">
              <span style="color:${th.brand}; font-weight:800; font-size:12px;">BookShop POS</span>
              <span style="background:${th.brand}; color:#fff; padding:2px 8px; border-radius:6px; font-size:10px; font-weight:800;">PREVIEW</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `);

  m.querySelectorAll('.theme-card-option').forEach(card => {
    card.onclick = () => {
      const mode = card.dataset.themeId;
      setTheme(mode);
      const chosen = THEMES.find(x => x.id === mode);
      toast(`Theme applied: ${chosen?.name || mode}`);
      m.close();
    };
  });
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

document.addEventListener('click', e => {
  const swatch = e.target.closest('.theme-swatch-btn, .theme-switch-btn');
  if (swatch && swatch.dataset.mode) {
    setTheme(swatch.dataset.mode);
    const chosen = THEMES.find(x => x.id === swatch.dataset.mode);
    if (chosen) toast(`Theme: ${chosen.name}`);
    return;
  }
  const btnStudio = e.target.closest('#btnThemeStudio, .btn-open-themes');
  if (btnStudio) {
    showThemeStudioModal();
    return;
  }
});

initTheme();

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => 'LKR ' + Number(n || 0).toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const hue = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);

let categoriesList = [];
async function loadCategories() {
  try {
    categoriesList = await call('categories:list');
  } catch (e) {
    categoriesList = [];
  }
  return categoriesList;
}

const catIcon = c => {
  if (!c) return '📦';
  if (Array.isArray(categoriesList) && categoriesList.length) {
    const found = categoriesList.find(cat => cat.Name && cat.Name.toLowerCase() === String(c).toLowerCase());
    if (found && found.Icon) return found.Icon;
  }
  const l = String(c).toLowerCase();
  if (l.includes('stationery') || l.includes('pen') || l.includes('pencil') || l.includes('office') || l.includes('paper')) return '✏️';
  if (l.includes('book') || l.includes('novel') || l.includes('past paper') || l.includes('education')) return '📚';
  if (l.includes('toy') || l.includes('keytag') || l.includes('gift')) return '🎁';
  if (l.includes('photo') || l.includes('copy') || l.includes('print')) return '🖨️';
  if (l.includes('laminat') || l.includes('bind')) return '🛡️';
  if (l.includes('typ') || l.includes('doc') || l.includes('cv') || l.includes('scan') || l.includes('sting')) return '⌨️';
  return '📦';
};
const C = 'Cashier', M = 'Store Manager', A = 'Super Admin';

/* SVG Icons */
const ICON = {
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  pos: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M7 8h10M7 12h5"/>',
  items: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  discounts: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
  grn: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/>',
  reports: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  receipts: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  subs: '<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  backup: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
};

let me = null, sub = null, items = [], cart = [], cat = 'All', tab = 'dashboard', poll;
let posPaymentMethod = 'Cash';
let posBillDiscount = 0;
let posAutoPrint = localStorage.getItem('kade_pos_autoprint') !== '0';
let cachedReceiptSettings = null;

/* API Bridge */
async function call(ch, p) {
  const r = await api.call(ch, p);
  if (!r.ok) {
    if (r.error === 'SYSTEM_LOCKED') boot();
    throw new Error(r.error);
  }
  return r.data;
}

function toast(m, err) {
  const e = document.createElement('div');
  e.className = 'toast-msg' + (err ? ' err' : '');
  e.innerHTML = `<span>${err ? '⚠' : '✓'}</span><span>${esc(m)}</span>`;
  document.body.appendChild(e);
  setTimeout(() => e.remove(), 3500);
}

function modal(html, isLg = false) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<div class="modal-card ${isLg ? 'modal-lg' : ''}">${html}</div>`;
  document.body.appendChild(backdrop);
  backdrop.close = () => backdrop.remove();
  backdrop.onclick = e => { if (e.target === backdrop) backdrop.close(); };
  return backdrop;
}

function formModal(title, fields, init, onSubmit) {
  const m = modal(`
    <div class="modal-header">
      <h3 class="modal-title">${title}</h3>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form class="auth-form">
      ${fields.map(([n, l, ty = 'text', x]) => `
        <label class="field-wrap">
          <span class="field-label">${l}</span>
          ${ty === 'select' ? `
            <select name="${n}">
              ${x.map(o => `<option value="${esc(o)}" ${o === init[n] ? 'selected' : ''}>${esc(t(o))}</option>`).join('')}
            </select>
          ` : `
            <input name="${n}" type="${ty}" step="any" value="${esc(init[n] ?? '')}" ${Array.isArray(x) ? `list="dl_${n}"` : ''} required>
            ${Array.isArray(x) ? `<datalist id="dl_${n}">${x.map(o => `<option value="${esc(o)}">`).join('')}</datalist>` : ''}
          `}
        </label>
      `).join('')}
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${t('save')}</button>
      </div>
    </form>
  `);
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  m.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    try {
      await onSubmit(Object.fromEntries(new FormData(e.target)));
      m.close();
      toast(t('saved'));
    } catch (x) {
      toast(x.message, 1);
    }
  };
}

/* ---------- Super Admin Bank Details Modal (For Customer Transfers) ---------- */
function showBankModal() {
  const b = sub?.bankDetails || {};
  const m = modal(`
    <div class="modal-header">
      <h3 class="modal-title">💳 ${t('superAdminBankDetails')}</h3>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <!-- Purple Credit Card inside Modal -->
    <div class="superadmin-credit-card" style="margin: 12px 0;">
      <div class="card-hologram-shine"></div>
      <div class="card-top-row">
        <span class="card-brand-label">SUPER ADMIN / VENDOR ACCOUNT</span>
        <span class="card-subscription-tag">${t('dueTag')}</span>
      </div>
      <div class="card-number-row">
        <span id="modalCardNo">${esc(b.accNumber || '8030194935')}</span>
        <button type="button" class="btn-card-copy" id="modalCopyBtn">
          <svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>${t('copy')}</span>
        </button>
      </div>
      <div class="card-bottom-row">
        <div>
          <div style="font-size:9.5px; opacity:0.8;">ACCOUNT HOLDER</div>
          <div class="card-holder-name">${esc(b.accName || 'H.A AMAN MANTHIRA HAPUARACHCHI')}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:9.5px; opacity:0.8;">BANK & BRANCH</div>
          <b>${esc(b.bankName || 'Commercial Bank')}</b> · <span>${esc(b.bankBranch || 'Gampaha')}</span>
        </div>
      </div>
    </div>

    <div class="bank-info-meta-list">
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('bankName')}:</span>
        <span class="bank-meta-val">${esc(b.bankName || 'Commercial Bank')}</span>
      </div>
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('accName')}:</span>
        <span class="bank-meta-val">${esc(b.accName || 'H.A Aman Manthira Hapuarachchi')}</span>
      </div>
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('accNumber')}:</span>
        <span class="bank-meta-val" style="font-family:monospace; font-size:14px; color:var(--brand);">${esc(b.accNumber || '8030194935')}</span>
      </div>
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('bankBranch')}:</span>
        <span class="bank-meta-val">${esc(b.bankBranch || 'Gampaha')}</span>
      </div>
      <div class="bank-meta-item">
        <span class="bank-meta-label">${t('bankNotes')}:</span>
        <span class="bank-meta-val" style="font-size:11.5px; color:var(--text-muted);">${esc(b.bankNotes || 'Please WhatsApp transfer slip with your store name and receipt invoice.')}</span>
      </div>
    </div>

    <div class="modal-actions">
      <button class="btn btn-primary" data-x>${t('close')}</button>
    </div>
  `);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  m.querySelector('#modalCopyBtn').onclick = () => {
    navigator.clipboard.writeText((b.accNumber || '8030194935').replace(/\s+/g, ''));
    toast(t('copied'));
  };
}

/* ---------- Activation / Renewal Code Modal ---------- */
function showCodeModal() {
  const m = modal(`
    <div class="modal-header">
      <h3 class="modal-title">🔑 ${t('enterCode')}</h3>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="padding:14px 0 6px;">
      <div style="background:var(--brand-light); border-radius:12px; padding:12px 14px; margin-bottom:14px; display:flex; align-items:center; gap:10px;">
        <span style="font-size:20px;">🛡️</span>
        <div>
          <b style="font-size:13px; color:var(--text-main);">${t('activationCode')}</b>
          <p class="small muted" style="margin:2px 0 0; font-size:11.5px;">Enter the 10-digit code from your vendor to instantly renew your monthly subscription and prevent terminal interruption.</p>
        </div>
      </div>

      <form id="modalCodeForm" style="display:flex; flex-direction:column; gap:12px;">
        <label>
          <span style="font-size:12px; font-weight:700; margin-bottom:6px; display:block;">10-Digit Renewal Code:</span>
          <input id="modalCodeInp" name="code" maxlength="12" placeholder="e.g. B1K1P1A9X7" style="font-family:monospace; font-weight:800; font-size:16px; letter-spacing:2px; text-transform:uppercase; text-align:center; padding:11px;" required autocomplete="off">
        </label>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:8px;">
          <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
          <button type="submit" class="btn btn-primary" id="modalCodeBtn">${t('activateCode')}</button>
        </div>
      </form>
    </div>
  `);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  m.querySelector('#modalCodeForm').onsubmit = async e => {
    e.preventDefault();
    const inp = m.querySelector('#modalCodeInp');
    const code = (inp.value || '').trim();
    if (!code) return;
    const btn = m.querySelector('#modalCodeBtn');
    btn.disabled = true;
    btn.textContent = 'Verifying…';
    try {
      const res = await call('sub:redeemCode', { code });
      m.close();
      toast(t('codeSuccess', { p: res.period }));
      await refreshSub();
      if (tab === 'dashboard') vDashboard();
    } catch (err) {
      toast(err.message, 1);
      btn.disabled = false;
      btn.textContent = t('activateCode');
      await refreshSub();
    }
  };
}

/* ---------- Static Language Application ---------- */
function applyStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(e => {
    e.textContent = t(e.dataset.i18n);
  });
  document.querySelectorAll('.langsw').forEach(s => {
    s.innerHTML = `
      <button data-lang="en" class="${lang === 'en' ? 'on' : ''}">English</button>
      <button data-lang="si" class="${lang === 'si' ? 'on' : ''}">සිංහල</button>
    `;
  });
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (!b) return;
  lang = b.dataset.lang;
  try { localStorage.setItem('lang', lang); } catch {}
  applyStatic();
  if (me && !$('#app').classList.contains('hide')) {
    shell();
    banner();
    go(tab);
  }
});

/* ---------- Boot, Auth, Lock & Subscription ---------- */
const screen = id => ['login', 'lock', 'app'].forEach(s => $('#' + s).classList.toggle('hide', s !== id));

function populateLockBankDetails() {
  if (!sub) return;
  const isTamper = sub.state === 'tamper_locked' || sub.tamperLocked;

  // Security Fraud Lockdown Banner & Code Form toggle
  const tamperBanner = $('#tamperLockBanner');
  const codeForm = $('#lockCodeForm');
  const statusBadge = $('#lkStatusBadge');
  const mainTitle = $('#lkMainTitle');
  const descText = $('#lkDescText');
  const attemptWarning = $('#attemptWarning');

  if (isTamper) {
    if (tamperBanner) tamperBanner.classList.remove('hide');
    if (codeForm) codeForm.classList.add('hide');
    if (statusBadge) {
      statusBadge.textContent = 'SECURITY LOCKDOWN';
      statusBadge.style.color = 'var(--bad)';
    }
    if (mainTitle) mainTitle.textContent = 'Terminal Fraud Protection Active';
    if (descText) descText.textContent = 'Multiple unauthorized code attempts detected. Code entry has been permanently locked to prevent cheating. Super Admin Aman Manthira Hapuarachchi must verify identity to unlock.';
  } else {
    if (tamperBanner) tamperBanner.classList.add('hide');
    if (codeForm) codeForm.classList.remove('hide');
    if (statusBadge) {
      statusBadge.textContent = t('suspended');
      statusBadge.style.color = '';
    }
    if (mainTitle) mainTitle.textContent = 'Subscription Payment Required';
    if (descText) descText.textContent = t('suspendedMsg');

    // Show attempt warning if any failed attempts exist
    if (attemptWarning) {
      if (sub.failedAttempts > 0) {
        attemptWarning.classList.remove('hide');
        attemptWarning.textContent = `⚠️ Security Warning: ${sub.failedAttempts} of 3 invalid attempts. (${sub.attemptsLeft} attempt${sub.attemptsLeft > 1 ? 's' : ''} left before security fraud lockout)`;
      } else {
        attemptWarning.classList.add('hide');
      }
    }
  }

  const b = sub.bankDetails;
  if (!b) return;
  $('#lkBankName').textContent = b.bankName || 'Commercial Bank';
  $('#lkAccName').textContent = (b.accName || 'H.A AMAN MANTHIRA HAPUARACHCHI').toUpperCase();
  $('#lkAccNo').textContent = b.accNumber || '8030194935';
  $('#lkBankBranch').textContent = b.bankBranch || 'Gampaha';
  $('#lkCopyBtn').onclick = () => {
    navigator.clipboard.writeText((b.accNumber || '8030194935').replace(/\s+/g, ''));
    toast(t('copied'));
  };
}

async function boot() {
  document.querySelectorAll('.modal-backdrop').forEach(m => m.remove());
  try {
    sub = await call('sub:status');
  } catch (e) {
    return toast(e.message, 1);
  }
  populateLockBankDetails();
  if (sub.subEnabled && (sub.state === 'locked' || sub.state === 'tamper_locked' || sub.tamperLocked)) return screen('lock');
  me ? startApp() : screen('login');
}

$('#loginForm').onsubmit = async e => {
  e.preventDefault();
  try {
    me = await call('auth:login', Object.fromEntries(new FormData(e.target)));
    e.target.reset();
    tab = me.role === C ? 'pos' : 'dashboard';
    startApp();
  } catch (x) {
    toast(x.message, 1);
  }
};

$('#togglePass').onclick = () => {
  const inp = $('#loginPass');
  inp.type = inp.type === 'password' ? 'text' : 'password';
};

$('#lockForm').onsubmit = async e => {
  e.preventDefault();
  try {
    await call('sub:override', Object.fromEntries(new FormData(e.target)));
    e.target.reset();
    toast('Terminal unlocked by Super Admin Aman Manthira Hapuarachchi');
    await boot();
  } catch (x) {
    toast(x.message, 1);
  }
};

const lcf = $('#lockCodeForm');
if (lcf) {
  lcf.onsubmit = async e => {
    e.preventDefault();
    const inp = $('#lockActivationCode');
    const code = (inp.value || '').trim();
    if (!code) return;
    const btn = $('#lockCodeSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Verifying…';
    try {
      const res = await call('sub:redeemCode', { code });
      toast(t('codeSuccess', { p: res.period }));
      inp.value = '';
      await boot();
    } catch (x) {
      toast(x.message, 1);
      btn.disabled = false;
      btn.textContent = t('activateCode');
      await refreshSub();
    }
  };
}

$('#logout').onclick = async () => {
  await call('auth:logout');
  me = null;
  cart = [];
  clearInterval(poll);
  screen('login');
};

/* Top Banner Notification near the 25th */
function banner() {
  const b = $('#banner');
  if (!sub || !sub.subEnabled || (sub.state !== 'warning' && sub.state !== 'locked')) return b.classList.add('hide');

  const d = sub.daysLeft;
  const when = d > 0 ? t('inDays', { n: d }) : d === 0 ? t('today') : t('agoDays', { n: -d });
  b.className = 'payment-alert-banner';
  b.innerHTML = `
    <div class="banner-left-info">
      <span>🔔</span>
      <span>${t('bannerDue', { fee: fmt(sub.fee), date: sub.due || '25th' })} (${when})</span>
    </div>
    <div style="display:flex; gap:8px; align-items:center;">
      <button class="banner-view-bank-btn" id="bannerCodeBtn" style="background:var(--brand); color:#fff; border:none; font-weight:700;">🔑 ${t('enterCode')}</button>
      <button class="banner-view-bank-btn" id="bannerBankBtn">${t('viewBankDetails')}</button>
    </div>
  `;
  b.querySelector('#bannerBankBtn').onclick = showBankModal;
  b.querySelector('#bannerCodeBtn').onclick = showCodeModal;
}

async function refreshSub() {
  try {
    sub = await call('sub:status');
    populateLockBankDetails();
    banner();
    if (sub.subEnabled && (sub.state === 'locked' || sub.state === 'tamper_locked' || sub.tamperLocked)) boot();
  } catch {}
}

const SYSTEM_MODULES = [
  { key: 'pos', name: 'POS Terminal', desc: 'Cashier checkout, rapid barcode billing, discounts & receipts', icon: ICON.pos },
  { key: 'dashboard', name: 'Dashboard Overview', desc: 'Summary metrics, sales KPIs, revenue wave charts & alerts', icon: ICON.dashboard },
  { key: 'items', name: 'Inventory & Items', desc: 'Product catalog, pricing, category management & stock levels', icon: ICON.items },
  { key: 'discounts', name: 'Seasonal Discounts', desc: 'Christmas, Sinhala Avurudu & item/category promotions with date ranges', icon: ICON.discounts },
  { key: 'grn', name: 'Goods Received Note (GRN)', desc: 'Supplier stock entry, batch tracking & purchase costs', icon: ICON.grn },
  { key: 'reports', name: 'Financial & Sales Reports', desc: 'Daily revenue, item-wise sales and cashier performance', icon: ICON.reports },
  { key: 'receipts', name: 'Receipt Settings', desc: 'Thermal printer 58mm/80mm format, header & footer design', icon: ICON.receipts },
  { key: 'backup', name: 'Database Backup', desc: 'Hourly automated backups, custom storage path & manual snapshot', icon: ICON.backup },
  { key: 'help', name: 'User Guide & Help', desc: 'Step-by-step cashier tutorials, shortcuts & operations guide', icon: ICON.help }
];

function userHasPerm(k) {
  if (!me) return false;
  // User Guide & Help is open to all staff and roles
  if (k === 'help') return true;
  // Super Admin always has full master access to everything
  if (me.role === A) return true;
  // User accounts management & subscription settings are restricted to Super Admin only by default
  if (k === 'users' || k === 'subs') return me.role === A;
  if (k === 'backup') return me.role === A || me.role === M;

  if (me.permissions) {
    const list = me.permissions.split(',').map(s => s.trim().toLowerCase());
    return list.includes(k.toLowerCase());
  }
  // Role defaults when no custom permissions are set
  if (me.role === M) return ['dashboard', 'pos', 'items', 'discounts', 'grn', 'reports', 'receipts', 'backup'].includes(k);
  if (me.role === C) return ['pos', 'dashboard'].includes(k);
  return false;
}

/* Tabs: Role and Permission based access */
const TABS = {
  dashboard: [vDashboard, 2],
  pos: [vPos, null],
  items: [vItems, null],
  discounts: [vDiscounts, null],
  grn: [vGrn, null],
  reports: [vReports, null],
  receipts: [vReceiptSettings, null],
  backup: [vBackup, null],
  users: [vUsers, null],
  subs: [vSubs, null],
  help: [vHelp, null]
};

function shell() {
  $('#av').textContent = me.fullName.trim().charAt(0).toUpperCase();
  $('#uname').textContent = me.fullName;
  $('#urole').textContent = t(me.role);
  $('#userGreeting').textContent = `Hello, ${me.fullName.split(' ')[0]}!`;

  $('#nav').innerHTML = Object.entries(TABS)
    .filter(([k]) => userHasPerm(k))
    .map(([k, v]) => `
      <button data-t="${k}" class="nav-item-btn ${k === tab ? 'on' : ''}" title="${t(k)}">
        <svg viewBox="0 0 24 24">${ICON[k]}</svg>
        <span>${t(k)}</span>
        ${v[1] && k === tab ? `<span class="nav-badge-pill">${v[1]}</span>` : ''}
      </button>
    `).join('');
}

function changeSelfPasswordModal() {
  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">${t('changePassword')}</h3>
        <span class="muted small">${esc(me.fullName)} (@${esc(me.username)})</span>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form class="auth-form" style="margin-top:14px; display:flex; flex-direction:column; gap:14px;">
      <label class="field-wrap">
        <span class="field-label">${t('currentPassword')} *</span>
        <input name="currentPassword" type="password" required placeholder="Enter current password" autocomplete="current-password">
      </label>
      <label class="field-wrap">
        <span class="field-label">${t('newPassword')} *</span>
        <input name="newPassword" id="selfNewPwd" type="password" minlength="6" required placeholder="At least 6 characters" autocomplete="new-password">
      </label>
      <label class="field-wrap">
        <span class="field-label">${t('confirmPassword')} *</span>
        <input name="confirmPassword" id="selfConfPwd" type="password" minlength="6" required placeholder="Confirm new password" autocomplete="new-password">
      </label>
      <div style="display:flex; align-items:center; gap:8px;">
        <input type="checkbox" id="showSelfPwdToggle" style="accent-color:var(--brand); cursor:pointer;">
        <label for="showSelfPwdToggle" class="small muted" style="cursor:pointer; user-select:none;">Show passwords</label>
      </div>
      <div class="modal-actions" style="margin-top:14px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${t('changePassword')}</button>
      </div>
    </form>
  `);
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  const showToggle = m.querySelector('#showSelfPwdToggle');
  const p1 = m.querySelector('#selfNewPwd');
  const p2 = m.querySelector('#selfConfPwd');
  showToggle.onchange = () => {
    const ty = showToggle.checked ? 'text' : 'password';
    p1.type = ty;
    p2.type = ty;
  };
  m.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (data.newPassword !== data.confirmPassword) {
      toast(t('passMismatch') || 'Passwords do not match', 1);
      return;
    }
    if (data.newPassword.length < 6) {
      toast(t('passMinLength') || 'Password must be at least 6 characters', 1);
      return;
    }
    try {
      await call('auth:changePassword', {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword
      });
      m.close();
      toast(t('passUpdated') || 'Password changed successfully!');
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

function startApp() {
  screen('app');
  applyStatic();
  if (!userHasPerm(tab)) {
    tab = Object.keys(TABS).find(k => userHasPerm(k)) || 'pos';
  }
  shell();
  banner();
  $('#nav').onclick = e => {
    const b = e.target.closest('button');
    if (b) go(b.dataset.t);
  };
  const selfPwdBtn = $('#btnChangeMyPwd');
  if (selfPwdBtn) selfPwdBtn.onclick = e => { e.stopPropagation(); changeSelfPasswordModal(); };
  const userCard = $('#userProfileCard');
  if (userCard) userCard.onclick = () => changeSelfPasswordModal();

  const btnToggleSide = $('#btnToggleSidebar');
  if (btnToggleSide) {
    btnToggleSide.onclick = () => {
      const isComp = $('#app').classList.toggle('sidebar-compact');
      localStorage.setItem('sidebar_compact', isComp ? '1' : '0');
    };
  }
  if (localStorage.getItem('sidebar_compact') === '1') {
    $('#app').classList.add('sidebar-compact');
  }

  clearInterval(poll);
  poll = setInterval(refreshSub, 6e5);
  go(tab);
}

async function go(k) {
  if (!userHasPerm(k)) {
    const firstAllowed = Object.keys(TABS).find(x => userHasPerm(x));
    if (firstAllowed && firstAllowed !== k) return go(firstAllowed);
    toast('Access denied: Insufficient permissions', 1);
    return;
  }
  tab = k;
  const viewEl = $('#view');
  if (viewEl) {
    viewEl.classList.toggle('view-pos-mode', k === 'pos');
  }
  shell();
  try {
    await TABS[k][0]();
  } catch (e) {
    toast(e.message, 1);
  }
}

/* ==========================================================================
   DYNAMIC REAL DATA SVG CHART GENERATOR
   ========================================================================== */
function renderDynamicWaveChart(days, width = 650, height = 210) {
  if (!days || !days.length) {
    return `<div class="muted small" style="text-align:center; padding:50px;">No sales recorded in the past 14 days</div>`;
  }

  const maxSales = Math.max(...days.map(d => +d.Total || 0), 100);
  const maxBills = Math.max(...days.map(d => +d.Bills || 0), 5);
  const padX = 20;
  const padY = 25;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;
  const step = plotW / (days.length - 1);

  // Compute exact coordinate points for Sales curve
  const salesPoints = days.map((d, i) => {
    const x = padX + i * step;
    const y = padY + plotH - ((+d.Total || 0) / maxSales) * plotH;
    return { x, y, val: +d.Total || 0, date: d.Day, label: d.Weekday.slice(0, 3) };
  });

  // Compute exact coordinate points for Bills curve
  const billsPoints = days.map((d, i) => {
    const x = padX + i * step;
    const y = padY + plotH - ((+d.Bills || 0) / maxBills) * (plotH * 0.75);
    return { x, y, val: +d.Bills || 0 };
  });

  function smoothPath(pts) {
    if (pts.length < 2) return '';
    let path = `M ${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx1 = p0.x + (p1.x - p0.x) / 2;
      const cy1 = p0.y;
      const cx2 = p0.x + (p1.x - p0.x) / 2;
      const cy2 = p1.y;
      path += ` C ${cx1},${cy1} ${cx2},${cy2} ${p1.x},${p1.y}`;
    }
    return path;
  }

  const salesLine = smoothPath(salesPoints);
  const salesArea = `${salesLine} L ${salesPoints[salesPoints.length - 1].x},${height} L ${salesPoints[0].x},${height} Z`;

  const billsLine = smoothPath(billsPoints);
  const billsArea = `${billsLine} L ${billsPoints[billsPoints.length - 1].x},${height} L ${billsPoints[0].x},${height} Z`;

  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="width:100%; height:100%;">
      <defs>
        <linearGradient id="dynSalesGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5b52f9" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#5b52f9" stop-opacity="0.0"/>
        </linearGradient>
        <linearGradient id="dynBillsGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f43f72" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#f43f72" stop-opacity="0.0"/>
        </linearGradient>
      </defs>

      <!-- Background Grid lines -->
      <line x1="0" y1="${padY}" x2="${width}" y2="${padY}" stroke="rgba(140,160,190,0.12)" stroke-dasharray="4"/>
      <line x1="0" y1="${padY + plotH / 2}" x2="${width}" y2="${padY + plotH / 2}" stroke="rgba(140,160,190,0.12)" stroke-dasharray="4"/>
      <line x1="0" y1="${height - padY}" x2="${width}" y2="${height - padY}" stroke="rgba(140,160,190,0.12)"/>

      <!-- Area Fills -->
      <path d="${salesArea}" fill="url(#dynSalesGrad)"/>
      <path d="${billsArea}" fill="url(#dynBillsGrad)"/>

      <!-- Smooth Line Strokes -->
      <path d="${billsLine}" fill="none" stroke="#f43f72" stroke-width="2.5" stroke-linecap="round"/>
      <path d="${salesLine}" fill="none" stroke="#5b52f9" stroke-width="3.5" stroke-linecap="round"/>

      <!-- Dynamic Data Nodes with Native Tooltip -->
      ${salesPoints.map(p => `
        <circle cx="${p.x}" cy="${p.y}" r="4" fill="#ffffff" stroke="#5b52f9" stroke-width="2.5" class="chart-interactive-dot">
          <title>${p.date} (${p.label}): LKR ${p.val.toFixed(2)}</title>
        </circle>
      `).join('')}
    </svg>
  `;
}

/* ==========================================================================
   VIEW 1: EXECUTIVE DASHBOARD (COMPREHENSIVE & DYNAMIC REAL DATA)
   ========================================================================== */
async function vDashboard() {
  const data = await call('dashboard:overview');
  const isSub = sub?.subEnabled !== false;
  const b = sub?.bankDetails || {};
  const currentDueDay = sub?.dueDay || 25;
  const curPeriod = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
  const isFreeMonth = sub?.freeMonth && curPeriod <= sub.freeMonth;

  const totalCatRevenue = data.categorySales?.reduce((s, c) => s + (+c.Total || 0), 0) || 1;
  const catColors = ['#5b52f9', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#8b5cf6'];

  const cashMethod = data.paymentMethods?.find(m => m.Method === 'Cash') || { Bills: 0, Total: 0 };
  const cardMethod = data.paymentMethods?.find(m => m.Method === 'Card') || { Bills: 0, Total: 0 };
  const totalPayMethodRevenue = (+cashMethod.Total || 0) + (+cardMethod.Total || 0) || 1;
  const cashShare = Math.round(((+cashMethod.Total || 0) / totalPayMethodRevenue) * 100);
  const cardShare = 100 - cashShare;

  $('#view').innerHTML = `
    <div class="dash-layout-grid">
      <!-- Row 1: Top 4 Executive KPI Cards -->
      <div class="top-stats-row">
        <!-- Card 1: Today's Revenue -->
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">${t('currentBalance')}</span>
            <div class="stat-main-number coral">${fmt(data.todaySales)}</div>
            <span class="stat-trend-sub">${data.todayBills} ${t('bills')} · Disc: ${fmt(data.todayDiscount)}</span>
          </div>
          <div class="stat-sparkline-box">
            <svg viewBox="0 0 90 48">
              <path d="M 0,40 Q 20,38 35,28 T 65,15 T 90,8 L 90,48 L 0,48 Z" fill="rgba(244,63,114,0.15)"/>
              <path d="M 0,40 Q 20,38 35,28 T 65,15 T 90,8" fill="none" stroke="#f43f72" stroke-width="2.5"/>
            </svg>
          </div>
        </div>

        <!-- Card 2: Monthly Sales & Average Order Value -->
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">${t('latestIncome')}</span>
            <div class="stat-main-number green">+ ${fmt(data.monthSales)}</div>
            <span class="stat-trend-sub">AOV: ${fmt(data.aov)} (${data.monthBills} bills)</span>
          </div>
          <div class="stat-sparkline-box">
            <svg viewBox="0 0 90 48">
              <path d="M 0,42 Q 25,40 45,22 T 70,18 T 90,6 L 90,48 L 0,48 Z" fill="rgba(16,185,129,0.15)"/>
              <path d="M 0,42 Q 25,40 45,22 T 70,18 T 90,6" fill="none" stroke="#10b981" stroke-width="2.5"/>
            </svg>
          </div>
        </div>

        <!-- Card 3: Inventory Valuation & Stock Units -->
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">${t('inventoryValuation')}</span>
            <div class="stat-main-number purple">${fmt(data.totalValuation)}</div>
            <span class="stat-trend-sub">${data.totalUnits} units across ${data.totalItems} items</span>
          </div>
          <div class="stat-sparkline-box">
            <svg viewBox="0 0 90 48">
              <path d="M 0,38 Q 20,40 40,25 T 65,30 T 90,10 L 90,48 L 0,48 Z" fill="rgba(91,82,249,0.15)"/>
              <path d="M 0,38 Q 20,40 40,25 T 65,30 T 90,10" fill="none" stroke="#5b52f9" stroke-width="2.5"/>
            </svg>
          </div>
        </div>

        <!-- Card 4: Due Calendar (Subscription Mode) OR Lifetime Ownership Badge (One-Payment Mode) -->
        ${isSub ? `
        <div class="due-calendar-card">
          <div class="due-cal-header">
            <span>${new Date().toLocaleDateString(lang === 'si' ? 'si-LK' : 'en-US', { weekday: 'long' })}</span>
            <span class="muted">${t('dueTag')}</span>
          </div>
          <div style="font-size:10.5px; color:var(--text-muted); margin:4px 0 6px; display:flex; justify-content:space-between; align-items:center;">
            <span>📅 Installed: <b>${sub?.installedOn || '—'}</b></span>
            <span class="pill ${isFreeMonth ? 'ok' : 'info'}" style="font-size:9px; padding:1px 6px;">${isFreeMonth ? 'FREE MONTH' : 'ACTIVE'}</span>
          </div>
          <div class="due-cal-days">
            <div class="cal-day-cell"><span>22</span><span>Thu</span></div>
            <div class="cal-day-cell"><span>23</span><span>Fri</span></div>
            <div class="cal-day-cell"><span>24</span><span>Sat</span></div>
            <div class="cal-day-cell active-due"><span>25</span><span>DUE</span></div>
            <div class="cal-day-cell"><span>26</span><span>Mon</span></div>
            <div class="cal-day-cell"><span>27</span><span>Tue</span></div>
            <div class="cal-day-cell"><span>28</span><span>Wed</span></div>
          </div>
        </div>
        ` : `
        <div class="fin-stat-card" style="border-left: 5px solid var(--accent-lime); background: radial-gradient(ellipse at top right, rgba(16,185,129,0.08), transparent 70%);">
          <div class="stat-text-col" style="width:100%;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="stat-label-title">License Status</span>
              <span class="pill ok" style="font-size:9.5px; font-weight:800;">PERPETUAL</span>
            </div>
            <div class="stat-main-number" style="color:var(--accent-lime); font-size:19px; margin:4px 0;">💎 Lifetime License</div>
            <span class="stat-trend-sub" style="color:var(--text-main); font-weight:700;">One-Time Project · Full Access</span>
            <div style="font-size:10.5px; color:var(--text-dim); margin-top:4px;">Installed: <b>${sub?.installedOn || 'Active'}</b> · Zero Recurring Fees</div>
          </div>
        </div>
        `}
      </div>

      <!-- Row 2: 3 Columns (Dynamic Real-Data Wave Chart + Center Column + History) -->
      <div class="dash-middle-row">
        <!-- 1. Revenue Real-Data Dynamic Waves Chart -->
        <div class="chart-panel-card">
          <div class="chart-panel-header">
            <div>
              <h3 class="chart-title">${t('revenueChartTitle')}</h3>
              <div class="chart-legends" style="margin-top:4px;">
                <span><span class="legend-dot sales"></span> ${t('salesLegend')}</span>
                <span><span class="legend-dot bills"></span> ${t('billsLegend')}</span>
              </div>
            </div>
            <span class="small muted" style="background:var(--bg-input); padding:4px 10px; border-radius:8px;">
              Live Database Stream · ${data.trendDays?.length || 14} Days
            </span>
          </div>

          <!-- Dynamic SVG Wave generated with exact SQL coordinates -->
          <div class="svg-wave-chart-wrap">
            ${renderDynamicWaveChart(data.trendDays)}
          </div>

          <!-- Real Dates on X-Axis -->
          <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-dim); padding-top:4px;">
            ${data.trendDays?.slice(-7).map(d => `<span>${d.Day.slice(5)}</span>`).join('')}
          </div>
        </div>

        <!-- 2. Middle Panel: Super Admin Bank Card (Subscription Mode) OR Perpetual Ownership Shield (Lifetime Mode) -->
        ${isSub ? `
        <div class="bank-showcase-panel">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('myCardsTitle')}</h3>
            <button class="btn btn-sm btn-ghost" id="dashViewBankBtn">Details</button>
          </div>

          <!-- Purple Credit Card Element -->
          <div class="superadmin-credit-card">
            <div class="card-hologram-shine"></div>
            <div class="card-top-row">
              <span class="card-brand-label">SUPER ADMIN / VENDOR</span>
              <span class="card-subscription-tag">${t('dueTag')}</span>
            </div>
            <div class="card-number-row">
              <span id="dashCardAccNo">${esc(b.accNumber || '8030194935')}</span>
              <button type="button" class="btn-card-copy" id="dashCardCopyBtn">
                <svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                <span>${t('copy')}</span>
              </button>
            </div>
            <div class="card-bottom-row">
              <div>
                <div style="font-size:9.5px; opacity:0.8;">CARD HOLDER</div>
                <div class="card-holder-name">${esc(b.accName || 'H.A AMAN MANTHIRA HAPUARACHCHI')}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:9.5px; opacity:0.8;">BANK & BRANCH</div>
                <b>${esc(b.bankName || 'Commercial Bank')}</b> · <span>${esc(b.bankBranch || 'Gampaha')}</span>
              </div>
            </div>
          </div>

          <!-- Meta rows below credit card -->
          <div class="bank-info-meta-list">
            <div class="bank-meta-item">
              <span class="bank-meta-label">Bank:</span>
              <span class="bank-meta-val">${esc(b.bankName || 'Commercial Bank')}</span>
            </div>
            <div class="bank-meta-item">
              <span class="bank-meta-label">Account Name:</span>
              <span class="bank-meta-val">${esc(b.accName || 'H.A Aman Manthira Hapuarachchi')}</span>
            </div>
            <div class="bank-meta-item">
              <span class="bank-meta-label">Branch:</span>
              <span class="bank-meta-val">${esc(b.bankBranch || 'Gampaha')}</span>
            </div>
          </div>

          <!-- Activation / Renewal Code Section -->
          <div class="dash-code-box ${isFreeMonth ? 'free-month-box' : sub?.state === 'warning' ? 'warn-box' : sub?.state === 'locked' ? 'lock-box' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <div style="display:flex; align-items:center; gap:6px;">
                <span style="font-size:14px;">${isFreeMonth ? '🎉' : '🔑'}</span>
                <b style="font-size:12px; font-weight:700;">${isFreeMonth ? t('freeInstallMonth') : t('enterCode')}</b>
              </div>
              <span class="pill ${isFreeMonth ? 'ok' : sub?.state === 'warning' ? 'warn' : sub?.state === 'locked' ? 'bad' : 'ok'}" style="font-size:9.5px; padding:1px 6px;">
                ${isFreeMonth ? 'FREE PERIOD' : sub?.state === 'warning' ? 'PAYMENT DUE' : sub?.state === 'locked' ? 'LOCKED' : 'ACTIVE'}
              </span>
            </div>
            <p class="small muted" style="margin:0 0 10px; font-size:11px; line-height:1.4;">
              ${isFreeMonth 
                ? `System installed on <b>${sub.installedOn}</b>. This installation month (${sub.freeMonth}) is completely free — no codes or payments required! First monthly subscription begins on <b>${sub.nextDue || 'next month'}</b>.`
                : sub?.state === 'warning'
                ? `Pay fee (${fmt(sub.fee)}) to the bank above, then enter the code from your vendor to clear warning.`
                : `Enter vendor activation code after monthly transfer to extend subscription and keep terminal active.`}
            </p>
            <form id="dashActivationForm" style="display:flex; gap:6px;">
              <input 
                id="dashCodeInput" 
                class="dash-code-inp" 
                placeholder="${isFreeMonth ? 'Optional advance code' : t('codePlaceholder')}" 
                maxlength="24" 
                autocomplete="off"
                ${isFreeMonth ? '' : 'required'}
              >
              <button type="submit" class="btn btn-primary btn-sm" id="dashCodeSubmitBtn" style="white-space:nowrap; padding:0 12px; font-weight:700;">
                ${t('activateCode')}
              </button>
            </form>
          </div>
        </div>
        ` : `
        <div class="panel-card" style="display:flex; flex-direction:column; justify-content:space-between; border:1px solid rgba(16,185,129,0.25); background:radial-gradient(ellipse at top left, rgba(16,185,129,0.06), transparent 70%);">
          <div>
            <div class="panel-header-row" style="margin-bottom:12px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:22px;">💎</span>
                <div>
                  <h3 class="panel-heading" style="margin:0;">Lifetime Software License</h3>
                  <small class="muted">Perpetual Standalone Edition</small>
                </div>
              </div>
              <span class="pill ok" style="font-size:10px; font-weight:800;">VERIFIED</span>
            </div>

            <div style="background:var(--bg-input); border-radius:14px; padding:14px; border:1px solid var(--border-light); margin-bottom:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <span style="font-size:11px; font-weight:800; color:var(--accent-lime); text-transform:uppercase; letter-spacing:0.5px;">✓ One-Payment Project</span>
                <span class="small muted">Installed: ${sub?.installedOn || 'Active'}</span>
              </div>
              <div style="font-size:13.5px; font-weight:800; color:var(--text-main); margin-bottom:3px;">
                Permanent Station Ownership
              </div>
              <small class="muted" style="display:block; font-size:11.5px; line-height:1.45;">
                This POS software is licensed as a one-time payment project. Monthly renewals and recurring subscription requirements are completely disabled.
              </small>
            </div>

            <div style="display:flex; flex-direction:column; gap:8px; font-size:12px;">
              <div style="display:flex; justify-content:space-between; padding:5px 0; border-bottom:1px solid var(--border-light);">
                <span class="muted">License Type:</span>
                <b style="color:var(--accent-lime);">Perpetual Lifetime Ownership</b>
              </div>
              <div style="display:flex; justify-content:space-between; padding:5px 0; border-bottom:1px solid var(--border-light);">
                <span class="muted">Recurring Fees:</span>
                <b>None (0.00 LKR / Free forever)</b>
              </div>
              <div style="display:flex; justify-content:space-between; padding:5px 0;">
                <span class="muted">System Access:</span>
                <span style="color:var(--accent-lime); font-weight:700;">● 100% Unlocked</span>
              </div>
            </div>
          </div>

          <div style="margin-top:14px; padding:10px 12px; background:rgba(16,185,129,0.08); border-radius:10px; border:1px solid rgba(16,185,129,0.2); font-size:11px; color:var(--text-muted); display:flex; align-items:center; gap:8px;">
            <span>🛡️</span>
            <span>All cashier POS billing, inventory, GRN, barcode sticker printing and reporting are permanently active.</span>
          </div>
        </div>
        `}

        <!-- 3. History / Recent Transactions Column with Payment Badges -->
        <div class="history-panel-card">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('historyTitle')}</h3>
            <span class="small muted">${t('today')}</span>
          </div>

          <input class="history-search-input" id="histSearch" placeholder="Search invoices…">

          ${isSub ? `
          <!-- Upcoming Subscription Payment Notice on 25th (Subscription Mode Only) -->
          <div style="background:var(--brand-light); border-radius:12px; padding:10px 12px; display:flex; flex-direction:column; gap:2px;">
            <span style="font-size:10.5px; font-weight:800; color:var(--brand); text-transform:uppercase;">${t('upcomingPayments')}</span>
            <b style="font-size:12px; color:var(--text-main);">${t('softwareSubDue')}</b>
          </div>
          ` : ''}

          <div class="history-list-stream" id="histStream">
            ${data.recentSales.length ? data.recentSales.map(s => `
              <div class="history-item-row">
                <div>
                  <h5 class="history-item-title">${esc(s.InvoiceNo)}</h5>
                  <p class="history-item-time">${esc(s.Cashier)} · ${new Date(s.CreatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div style="text-align:right;">
                  <span class="pill ${s.PaymentMethod === 'Card' ? 'info' : 'ok'}" style="font-size:9.5px; padding:1px 6px;">${esc(s.PaymentMethod || 'Cash')}</span>
                  <div class="history-amount-badge">+${fmt(s.Total).replace('LKR ', '')}</div>
                </div>
              </div>
            `).join('') : `<div class="muted small" style="text-align:center; padding:20px;">${t('noData')}</div>`}
          </div>
        </div>
      </div>

      <!-- Row 3: Best Selling Items (Today / Weekly / Monthly Switcher) & Category Breakdown -->
      <div class="dash-bottom-row" style="grid-template-columns: 1.35fr 1fr; margin-bottom: 20px;">
        <!-- 1. Best Selling Items Panel -->
        <div class="best-selling-panel">
          <div class="best-selling-header">
            <div>
              <div style="display:flex; align-items:center; gap:8px;">
                <h3 class="panel-heading" style="margin:0;">🏆 ${t('bestSelling')}</h3>
                <span class="pill ok" style="font-size:10px; font-weight:800;">TOP REVENUE</span>
              </div>
              <small class="muted">${t('bestSellingSub')}</small>
            </div>

            <!-- Timeframe Pill Switcher -->
            <div class="timeframe-pill" id="bestSellingTimeframe">
              <button type="button" class="timeframe-btn active" data-timeframe="today">⚡ ${t('timeToday')}</button>
              <button type="button" class="timeframe-btn" data-timeframe="weekly">📅 ${t('timeWeek')}</button>
              <button type="button" class="timeframe-btn" data-timeframe="monthly">📊 ${t('timeMonth')}</button>
            </div>
          </div>

          <!-- Dynamic Best Selling Stream Container -->
          <div id="bestSellingContainer" class="best-selling-list">
          </div>
        </div>

        <!-- 2. Category Sales Multi-color Breakdown -->
        <div class="panel-card" style="display:flex; flex-direction:column; gap:14px;">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('categorySales')}</h3>
            <span class="small muted">${data.categorySales?.length || 0} Categories</span>
          </div>

          ${data.categorySales?.length ? `
            <div style="display:flex; flex-direction:column; gap:12px;">
              <!-- Multi-color Progress Strip -->
              <div style="display:flex; height:12px; border-radius:99px; overflow:hidden; background:var(--bg-input);">
                ${data.categorySales.map((c, i) => {
                  const pct = Math.max(2, Math.round(((+c.Total || 0) / totalCatRevenue) * 100));
                  return `<div style="width:${pct}%; background:${catColors[i % catColors.length]};" title="${c.Category}: ${pct}% (${fmt(c.Total)})"></div>`;
                }).join('')}
              </div>

              <!-- Category Grid -->
              <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:10px;">
                ${data.categorySales.map((c, i) => {
                  const pct = Math.round(((+c.Total || 0) / totalCatRevenue) * 100);
                  return `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:var(--bg-input); border-radius:10px;">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="width:8px; height:8px; border-radius:50%; background:${catColors[i % catColors.length]}; flex-shrink:0;"></span>
                        <b style="font-size:12.5px;">${esc(c.Category)}</b>
                      </div>
                      <div style="text-align:right;">
                        <b style="font-size:12px; color:var(--brand);">${fmt(c.Total)}</b>
                        <span class="muted small" style="display:block;">${pct}% (${c.Qty} items)</span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : `<div class="muted small" style="text-align:center; padding:20px;">No category sales records in past 30 days</div>`}
        </div>
      </div>

      <!-- Row 4: Cash vs Card Payment Split & Staff Leaderboard -->
      <div class="dash-bottom-row" style="grid-template-columns: 1fr 1fr;">
        <!-- Cash vs Card Payment Split -->
        <div class="panel-card" style="display:flex; flex-direction:column; gap:14px;">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('paymentBreakdown')}</h3>
          </div>

          <div style="display:flex; gap:12px;">
            <div style="flex:1; padding:14px; background:var(--bg-input); border-radius:14px; border:1px solid var(--border-card);">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <b style="font-size:12px; color:var(--accent-lime);">💵 CASH</b>
                <span class="pill ok" style="font-size:10px;">${cashShare}%</span>
              </div>
              <div style="font-size:18px; font-weight:800; margin:6px 0;">${fmt(cashMethod.Total)}</div>
              <small class="muted">${cashMethod.Bills} transactions</small>
            </div>

            <div style="flex:1; padding:14px; background:var(--bg-input); border-radius:14px; border:1px solid var(--border-card);">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <b style="font-size:12px; color:var(--brand);">💳 CARD</b>
                <span class="pill info" style="font-size:10px;">${cardShare}%</span>
              </div>
              <div style="font-size:18px; font-weight:800; margin:6px 0;">${fmt(cardMethod.Total)}</div>
              <small class="muted">${cardMethod.Bills} transactions</small>
            </div>
          </div>
        </div>

        <!-- Staff Performance Leaderboard -->
        <div class="panel-card" style="display:flex; flex-direction:column; gap:12px;">
          <div class="panel-header-row">
            <h3 class="panel-heading">${t('staffLeaderboard')}</h3>
            <span class="small muted">${data.cashiers?.length || 0} Staff</span>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            ${data.cashiers?.length ? data.cashiers.map(c => `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:var(--bg-input); border-radius:10px; font-size:12px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span style="font-size:16px;">👤</span>
                  <b>${esc(c.Cashier)}</b>
                </div>
                <div>
                  <b style="color:var(--brand);">${fmt(c.Total)}</b> <span class="muted small">(${c.Bills} bills)</span>
                </div>
              </div>
            `).join('') : '<div class="muted small" style="text-align:center; padding:18px;">No staff sales yet</div>'}
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach Dashboard events & Best Selling Items interactive switcher
  let activeTimeframe = 'today';
  if (!data.topItemsToday?.length && (data.topItemsWeekly?.length || data.topItemsMonthly?.length)) {
    activeTimeframe = data.topItemsWeekly?.length ? 'weekly' : 'monthly';
  }

  const renderBestSellingList = (tf) => {
    const list = tf === 'today' ? (data.topItemsToday || []) 
               : tf === 'weekly' ? (data.topItemsWeekly || []) 
               : (data.topItemsMonthly || []);
    const container = $('#bestSellingContainer');
    if (!container) return;

    // Toggle active timeframe pill button
    document.querySelectorAll('.timeframe-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.timeframe === tf);
    });

    if (!list.length) {
      container.innerHTML = `
        <div style="text-align:center; padding:34px 16px; background:var(--bg-input); border-radius:14px; border:1px dashed var(--border-light);">
          <div style="font-size:32px; margin-bottom:8px;">🛍️</div>
          <b style="font-size:13.5px; color:var(--text-main);">${t('noTopSales')}</b>
          <p class="small muted" style="margin:5px 0 0; font-size:11.5px;">New sales transactions completed at the POS terminal will automatically rank here in real time.</p>
        </div>
      `;
      return;
    }

    const maxTotal = Math.max(...list.map(x => +x.Total || 0), 1);

    container.innerHTML = list.map((item, idx) => {
      const rank = idx + 1;
      const rankCls = rank === 1 ? 'rank-gold' : rank === 2 ? 'rank-silver' : rank === 3 ? 'rank-bronze' : 'rank-other';
      const rankLabel = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
      const icon = catIcon(item.Category);
      const pct = Math.max(10, Math.round(((+item.Total || 0) / maxTotal) * 100));

      return `
        <div class="best-selling-row">
          <div style="display:flex; align-items:center; gap:10px; min-width:0; flex:1;">
            <div class="rank-medal-badge ${rankCls}">${rankLabel}</div>
            <div class="best-item-icon">${icon}</div>
            <div class="best-item-details">
              <span class="best-item-name" title="${esc(item.Name)}">${esc(item.Name)}</span>
              <div class="best-item-meta">
                <span class="pill info" style="font-size:9.5px; padding:1px 6px;">${esc(item.Category || 'General')}</span>
                <span><b>${item.Qty}</b> ${t('unitsSold')}</span>
                ${item.Bills ? `<span>· ${item.Bills} ${t('bills')}</span>` : ''}
              </div>
            </div>
          </div>

          <div class="best-item-rev-col">
            <span class="best-item-rev">${fmt(item.Total)}</span>
            <div class="best-progress-track" title="${pct}% of top seller volume">
              <div class="best-progress-fill" style="width:${pct}%;"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  };

  renderBestSellingList(activeTimeframe);

  document.querySelectorAll('.timeframe-btn').forEach(btn => {
    btn.onclick = () => {
      activeTimeframe = btn.dataset.timeframe;
      renderBestSellingList(activeTimeframe);
    };
  });

  if ($('#dashViewBankBtn')) $('#dashViewBankBtn').onclick = showBankModal;
  if ($('#dashCardCopyBtn')) {
    $('#dashCardCopyBtn').onclick = () => {
      navigator.clipboard.writeText((b.accNumber || '8030194935').replace(/\s+/g, ''));
      toast(t('copied'));
    };
  }

  const dashCodeForm = $('#dashActivationForm');
  if (dashCodeForm) {
    dashCodeForm.onsubmit = async e => {
      e.preventDefault();
      const inp = $('#dashCodeInput');
      const code = (inp.value || '').trim();
      if (!code) return;
      const btn = $('#dashCodeSubmitBtn');
      btn.disabled = true;
      btn.textContent = 'Verifying…';
      try {
        const res = await call('sub:redeemCode', { code });
        toast(t('codeSuccess', { p: res.period }));
        inp.value = '';
        await refreshSub();
        vDashboard();
      } catch (err) {
        toast(err.message, 1);
        btn.disabled = false;
        btn.textContent = t('activateCode');
        await refreshSub();
      }
    };
  }

  $('#histSearch').oninput = e => {
    const q = e.target.value.toLowerCase();
    const rows = data.recentSales.filter(s => (s.InvoiceNo + s.Cashier).toLowerCase().includes(q));
    $('#histStream').innerHTML = rows.map(s => `
      <div class="history-item-row">
        <div>
          <h5 class="history-item-title">${esc(s.InvoiceNo)}</h5>
          <p class="history-item-time">${esc(s.Cashier)} · ${new Date(s.CreatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
        <div style="text-align:right;">
          <span class="pill ${s.PaymentMethod === 'Card' ? 'info' : 'ok'}" style="font-size:9.5px; padding:1px 6px;">${esc(s.PaymentMethod || 'Cash')}</span>
          <div class="history-amount-badge">+${fmt(s.Total).replace('LKR ', '')}</div>
        </div>
      </div>
    `).join('') || `<div class="muted small" style="text-align:center; padding:16px;">${t('noData')}</div>`;
  };
}

/* ==========================================================================
   STANDARD THERMAL RECEIPT GENERATOR & LIVE PREVIEW SYSTEM
   ========================================================================== */
function renderStandardReceiptHtml(r, cfg = {}) {
  const shopName = cfg.shopName || 'KADE POS SUPERMARKET & CAFE';
  const shopTagline = cfg.shopTagline || 'Quality Groceries & Dining';
  const shopAddress = cfg.shopAddress || 'No 124, High Level Road, Colombo 03';
  const shopPhone = cfg.shopPhone || 'Tel: 071 234 5678 / 011 234 5678';
  const shopTaxNo = cfg.shopTaxNo ? `BR/VAT: ${cfg.shopTaxNo}` : '';
  const headerNote = cfg.receiptHeader || 'TAX INVOICE / OFFICIAL RECEIPT';
  const footerNote = cfg.receiptFooter || 'Thank you for shopping with us! Please come again.';
  const paperWidth = cfg.receiptPaperWidth === '58mm' ? '280px' : '320px';

  const sub = +(r.subtotal || r.total || 0);
  const disc = +(r.discount || 0);
  const tot = +(r.total || 0);
  const paid = +(r.paid || 0);
  const bal = +(r.balance || 0);
  const lines = Array.isArray(r.lines) ? r.lines : [];

  return `
    <div class="thermal-receipt-paper" style="width:${paperWidth};">
      <div class="tr-header">
        <h2 class="tr-shop-name">${esc(shopName)}</h2>
        ${shopTagline ? `<div class="tr-tagline">${esc(shopTagline)}</div>` : ''}
        ${shopAddress ? `<div class="tr-contact">${esc(shopAddress)}</div>` : ''}
        ${shopPhone ? `<div class="tr-contact">${esc(shopPhone)}</div>` : ''}
        ${shopTaxNo ? `<div class="tr-tax">${esc(shopTaxNo)}</div>` : ''}
        <div style="font-weight:800; font-size:11px; margin-top:5px; letter-spacing:0.8px;">${esc(headerNote)}</div>
      </div>

      <hr class="tr-divider-double">

      <div class="tr-meta-row">
        <span><b>INV:</b> ${esc(r.invoiceNo || 'INV-000000')}</span>
        <span><b>METH:</b> ${esc(r.paymentMethod || 'Cash').toUpperCase()}</span>
      </div>
      <div class="tr-meta-row">
        <span><b>DATE:</b> ${new Date(r.createdAt || Date.now()).toLocaleDateString()}</span>
        <span><b>TIME:</b> ${new Date(r.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div class="tr-meta-row">
        <span><b>CASHIER:</b> ${esc(r.cashier || me?.fullName || 'Cashier')}</span>
      </div>

      <hr class="tr-divider-dashed">

      <table class="tr-table">
        <thead>
          <tr>
            <th style="width:48%;">ITEM</th>
            <th style="text-align:center; width:14%;">QTY</th>
            <th style="text-align:right; width:18%;">PRICE</th>
            <th style="text-align:right; width:20%;">TOTAL</th>
          </tr>
        </thead>
        <tbody>
          ${lines.map(l => `
            <tr>
              <td>
                <b>${esc(l.name)}</b>
                ${l.disc ? `<br><small style="color:#000000;">Disc -${l.disc}%</small>` : ''}
              </td>
              <td style="text-align:center;">${l.qty}</td>
              <td style="text-align:right;">${(+l.price).toFixed(2)}</td>
              <td style="text-align:right;"><b>${(+l.total).toFixed(2)}</b></td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <hr class="tr-divider-dashed">

      <div class="tr-sum-row">
        <span>SUBTOTAL:</span>
        <b>LKR ${sub.toFixed(2)}</b>
      </div>
      ${disc > 0 ? `
        <div class="tr-sum-row" style="color:#000000;">
          <span>BILL DISCOUNT:</span>
          <b>- LKR ${disc.toFixed(2)}</b>
        </div>
      ` : ''}

      <div class="tr-sum-row tr-total-row">
        <span>NET TOTAL PAYABLE:</span>
        <span>LKR ${tot.toFixed(2)}</span>
      </div>

      ${r.paymentMethod === 'Split' ? `
        <div class="tr-sum-row" style="font-size:11px;">
          <span>• CASH PORTION:</span>
          <b>LKR ${Number(r.splitCash || 0).toFixed(2)}</b>
        </div>
        <div class="tr-sum-row" style="font-size:11px;">
          <span>• CARD PORTION:</span>
          <b>LKR ${Number(r.splitCard || 0).toFixed(2)}</b>
        </div>
        <div class="tr-sum-row">
          <span>CASH TENDERED:</span>
          <b>LKR ${paid.toFixed(2)}</b>
        </div>
        <div class="tr-sum-row">
          <span>CHANGE / BALANCE:</span>
          <b>LKR ${bal.toFixed(2)}</b>
        </div>
      ` : `
        <div class="tr-sum-row">
          <span>PAYMENT (${esc(r.paymentMethod || 'Cash').toUpperCase()}):</span>
          <b>LKR ${paid.toFixed(2)}</b>
        </div>
        <div class="tr-sum-row">
          <span>CHANGE / BALANCE:</span>
          <b>LKR ${bal.toFixed(2)}</b>
        </div>
      `}

      <hr class="tr-divider-dashed">

      <div class="tr-meta-row" style="justify-content:center; gap:16px; font-weight:700;">
        <span>ITEMS: ${lines.length}</span>
        <span>TOTAL QTY: ${lines.reduce((s, l) => s + (+l.qty || 0), 0)}</span>
      </div>

      <div class="tr-footer">
        <p style="margin:6px 0 3px;">${esc(footerNote)}</p>
        <p style="margin:2px 0 0; font-size:10px; font-weight:700; color:#000000;">Powered by amectar</p>
        <p style="margin:1px 0 3px; font-size:9.5px; color:#000000; font-family:monospace; letter-spacing:0.5px;">0741800901</p>
        <div style="letter-spacing:3px; font-weight:800; margin-top:6px; font-size:11px;">*${esc(r.invoiceNo || 'INV-000000')}*</div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PHOTOCOPY, PRINTING, LAMINATION & TYPING SPEED CALCULATOR
   ========================================================================== */
function showPrintServiceCalculator(onAdd) {
  let activeTab = 'copy';

  const COPY_PRESETS = [
    { id: 'A4_BW_1', name: 'Photocopy A4 B/W (1-Side)', rate: 10, icon: '📄' },
    { id: 'A4_BW_2', name: 'Photocopy A4 B/W (Double Sided)', rate: 15, icon: '📑' },
    { id: 'A4_COL', name: 'Color Photocopy / Print A4', rate: 50, icon: '🌈' },
    { id: 'A4_DOC_BW', name: 'Computer Document Print A4 B/W', rate: 15, icon: '🖨️' },
    { id: 'A3_BW', name: 'Photocopy A3 B/W (Large Sheet)', rate: 25, icon: '📰' },
    { id: 'A3_COL', name: 'Color Photocopy / Print A3', rate: 120, icon: '🎨' },
    { id: 'PHOTO_4X6', name: 'Photo Print 4x6 / Passport (4 Photos)', rate: 200, icon: '📷' }
  ];

  const LAM_PRESETS = [
    { id: 'ID', name: 'ID Card / License Lamination', rate: 80, icon: '🪪' },
    { id: 'A4', name: 'A4 Document / Certificate Lamination', rate: 150, icon: '📜' },
    { id: 'A3', name: 'A3 Document / Poster Lamination', rate: 300, icon: '🖼️' }
  ];

  const TYP_PRESETS = [
    { id: 'sin_ltr', name: 'Sinhala Letter / Document Typing (Per Page)', rate: 200, icon: '⌨️' },
    { id: 'eng_ltr', name: 'English Letter / Agreement Typing (Per Page)', rate: 150, icon: '💻' },
    { id: 'cv', name: 'Professional CV / Resume Creation', rate: 500, icon: '👔' },
    { id: 'scan', name: 'Document Scanning to PDF / Email (Per Page)', rate: 30, icon: '📥' },
    { id: 'typeset', name: 'Exam Paper / Book Typesetting (Per Page)', rate: 180, icon: '📖' }
  ];

  const BND_PRESETS = [
    { id: 'sp_sm', name: 'Spiral / Comb Binding Small (Up to 50 pgs)', rate: 180, icon: '🌀' },
    { id: 'sp_lg', name: 'Spiral / Comb Binding Large (50-150 pgs)', rate: 280, icon: '📚' },
    { id: 'tape', name: 'Tape / Strip Document Binding', rate: 120, icon: '📑' }
  ];

  let curPreset = COPY_PRESETS[0];
  let curCount = 1;
  let curRate = curPreset.rate;

  const m = modal(`
    <div class="modal-header" style="border-bottom:1px solid var(--border); padding-bottom:12px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:26px;">🖨️</span>
        <div>
          <h3 class="modal-title" style="margin:0; font-size:18px;">Print, Copy & Services Calculator</h3>
          <small class="muted">Instant billing for Photocopy, Printouts, Laminating, Typing & Binding (Alt+C)</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <!-- Mode Tabs -->
    <div class="calc-nav-tabs" style="display:flex; gap:6px; margin:14px 0 16px; border-bottom:1px solid var(--border); padding-bottom:10px;">
      <button type="button" class="btn btn-sm btn-calc-tab active" data-tab="copy" style="font-weight:700;">📄 Copy & Print</button>
      <button type="button" class="btn btn-sm btn-calc-tab" data-tab="lam" style="font-weight:700;">🛡️ Lamination</button>
      <button type="button" class="btn btn-sm btn-calc-tab" data-tab="typ" style="font-weight:700;">⌨️ Typing & Doc</button>
      <button type="button" class="btn btn-sm btn-calc-tab" data-tab="bnd" style="font-weight:700;">🌀 Binding</button>
    </div>

    <div id="calcBody"></div>
  `, true);

  const renderCalcBody = () => {
    let presets = COPY_PRESETS;
    let unitLabel = 'Pages / Copies';
    let stepBtns = [1, 5, 10, 25, 50, 100];

    if (activeTab === 'lam') {
      presets = LAM_PRESETS;
      unitLabel = 'Lamination Count';
      stepBtns = [1, 2, 5, 10, 20];
    } else if (activeTab === 'typ') {
      presets = TYP_PRESETS;
      unitLabel = 'Pages / Documents';
      stepBtns = [1, 2, 5, 10, 20];
    } else if (activeTab === 'bnd') {
      presets = BND_PRESETS;
      unitLabel = 'Book / Binding Count';
      stepBtns = [1, 2, 5, 10];
    }

    if (!presets.find(p => p.id === curPreset.id)) {
      curPreset = presets[0];
      curRate = curPreset.rate;
    }

    const subtotal = Math.round(curCount * curRate * 100) / 100;

    m.querySelector('#calcBody').innerHTML = `
      <div style="display:flex; flex-direction:column; gap:16px;">
        <!-- Preset Cards Grid -->
        <div>
          <span style="display:block; font-size:12px; font-weight:700; margin-bottom:8px; text-transform:uppercase; letter-spacing:0.5px; color:var(--text-dim);">Select Service Type</span>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:8px;">
            ${presets.map(p => `
              <button type="button" class="calc-preset-card ${p.id === curPreset.id ? 'active' : ''}" data-pid="${p.id}" style="
                display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border-radius:10px;
                border:1.5px solid ${p.id === curPreset.id ? 'var(--brand)' : 'var(--border)'};
                background:${p.id === curPreset.id ? 'rgba(99,102,241,0.08)' : 'var(--bg-card)'};
                cursor:pointer; text-align:left; transition:all 0.15s;
              ">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span style="font-size:18px;">${p.icon}</span>
                  <div>
                    <b style="display:block; font-size:12px; color:var(--text-main);">${esc(p.name)}</b>
                    <small class="muted" style="font-size:10.5px;">Default: LKR ${p.rate.toFixed(2)}</small>
                  </div>
                </div>
                ${p.id === curPreset.id ? '<span style="color:var(--brand); font-weight:800; font-size:16px;">✓</span>' : ''}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Quantity Steppers & Rate Inputs -->
        <div style="display:grid; grid-template-columns:1.4fr 1fr; gap:14px; background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span class="field-label" style="font-size:12px; font-weight:800;">${unitLabel}</span>
              <small class="muted" style="font-size:11px;">Quick Add:</small>
            </div>
            <div style="display:flex; gap:8px; margin-bottom:8px;">
              <input id="calcCountInput" type="number" min="1" step="1" value="${curCount}" style="width:100px; font-size:18px; font-weight:800; text-align:center;">
              <div style="display:flex; gap:4px; flex-wrap:wrap; align-items:center;">
                ${stepBtns.map(n => `<button type="button" class="btn btn-sm btn-ghost btn-step-pill" data-n="${n}" style="padding:4px 8px; font-size:11px; font-weight:700;">+${n}</button>`).join('')}
                <button type="button" class="btn btn-sm btn-ghost btn-step-set" data-s="1" style="padding:4px 8px; font-size:11px; font-weight:700; color:var(--brand);">Reset</button>
              </div>
            </div>
          </div>

          <div>
            <span class="field-label" style="display:block; font-size:12px; font-weight:800; margin-bottom:6px;">Unit Rate (LKR)</span>
            <input id="calcRateInput" type="number" min="0" step="0.5" value="${curRate}" style="font-size:16px; font-weight:700;">
            <small class="muted" style="font-size:10px; display:block; margin-top:4px;">You can override the unit price anytime.</small>
          </div>
        </div>

        <!-- Summary & Add to Bill -->
        <div style="display:flex; justify-content:space-between; align-items:center; background:linear-gradient(135deg, rgba(79,70,229,0.12) 0%, rgba(124,58,237,0.12) 100%); padding:14px 18px; border-radius:12px; border:1px solid rgba(99,102,241,0.3);">
          <div>
            <div style="font-size:11px; text-transform:uppercase; font-weight:800; color:var(--brand); letter-spacing:0.5px;">Calculated Bill Line</div>
            <b style="font-size:14px; display:block; margin:2px 0;">${esc(curPreset.name)}</b>
            <span style="font-size:12px; color:var(--text-dim);">${curCount} units × LKR ${Number(curRate).toFixed(2)}</span>
          </div>
          <div style="text-align:right;">
            <div style="font-size:22px; font-weight:900; color:var(--text-main);">${fmt(subtotal)}</div>
            <button type="button" class="btn btn-primary" id="btnCalcAddToBill" style="margin-top:6px; padding:10px 22px; font-weight:800; border-radius:10px; box-shadow:0 4px 12px rgba(99,102,241,0.35);">
              ➕ Add to Bill
            </button>
          </div>
        </div>
      </div>
    `;

    m.querySelectorAll('.calc-preset-card').forEach(btn => {
      btn.onclick = () => {
        const pid = btn.dataset.pid;
        const found = presets.find(p => p.id === pid);
        if (found) {
          curPreset = found;
          curRate = found.rate;
          renderCalcBody();
        }
      };
    });

    m.querySelectorAll('.btn-step-pill').forEach(btn => {
      btn.onclick = () => {
        curCount += +btn.dataset.n;
        renderCalcBody();
      };
    });

    m.querySelectorAll('.btn-step-set').forEach(btn => {
      btn.onclick = () => {
        curCount = +btn.dataset.s;
        renderCalcBody();
      };
    });

    const cntInput = m.querySelector('#calcCountInput');
    if (cntInput) {
      cntInput.onchange = () => {
        curCount = Math.max(1, parseInt(cntInput.value) || 1);
        renderCalcBody();
      };
    }

    const rtInput = m.querySelector('#calcRateInput');
    if (rtInput) {
      rtInput.onchange = () => {
        curRate = Math.max(0, parseFloat(rtInput.value) || 0);
        renderCalcBody();
      };
    }

    const addBtn = m.querySelector('#btnCalcAddToBill');
    if (addBtn) {
      addBtn.onclick = () => {
        onAdd({
          name: curPreset.name,
          price: curRate,
          qty: curCount,
          isService: true
        });
        m.close();
        toast(`Added "${curPreset.name}" (${curCount} pcs) to bill!`);
      };
    }
  };

  m.querySelectorAll('.btn-calc-tab').forEach(btn => {
    btn.onclick = () => {
      m.querySelectorAll('.btn-calc-tab').forEach(b => {
        b.classList.remove('active', 'btn-primary');
        b.classList.add('btn-ghost');
      });
      btn.classList.add('active', 'btn-primary');
      btn.classList.remove('btn-ghost');
      activeTab = btn.dataset.tab;
      renderCalcBody();
    };
  });

  renderCalcBody();
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

/* ==========================================================================
   MOBILE RELOAD & TELCO BILL PAYMENT MODAL (Alt+L)
   Dialog, Mobitel, Airtel, Hutch (Fast Telco, Number, Call/Data Type & Amount)
   ========================================================================== */
function showReloadModal(onAdd) {
  const TELCO_OPERATORS = [
    {
      id: 'Dialog',
      name: 'Dialog',
      logo: 'assets/telco/dialog.png',
      dot: '#e11d48',
      bg: '#ffe4e6',
      text: '#be123c',
      border: '#f43f5e',
      glow: 'rgba(225, 29, 72, 0.25)',
      prefixes: ['077', '076', '074'],
      icon: '🔴'
    },
    {
      id: 'Mobitel',
      name: 'Mobitel',
      logo: 'assets/telco/mobitel.png',
      dot: '#0284c7',
      bg: '#e0f2fe',
      text: '#0369a1',
      border: '#0284c7',
      glow: 'rgba(2, 132, 199, 0.25)',
      prefixes: ['071', '070'],
      icon: '🔵'
    },
    {
      id: 'Airtel',
      name: 'Airtel',
      logo: 'assets/telco/airtel.png',
      dot: '#dc2626',
      bg: '#fee2e2',
      text: '#b91c1c',
      border: '#dc2626',
      glow: 'rgba(220, 38, 38, 0.25)',
      prefixes: ['075'],
      icon: '🔴'
    },
    {
      id: 'Hutch',
      name: 'Hutch',
      logo: 'assets/telco/hutch.png',
      dot: '#ea580c',
      bg: '#ffedd5',
      text: '#c2410c',
      border: '#ea580c',
      glow: 'rgba(234, 88, 12, 0.25)',
      prefixes: ['078', '072'],
      icon: '🟠'
    },
    {
      id: 'Other',
      name: 'Other / Utility',
      logo: null,
      dot: '#8b5cf6',
      bg: '#ede9fe',
      text: '#6d28d9',
      border: '#8b5cf6',
      glow: 'rgba(139, 92, 246, 0.25)',
      prefixes: [],
      icon: '⚡'
    }
  ];

  const QUICK_AMOUNTS = [50, 100, 200, 350, 500, 1000, 2000];
  const commissionRate = 0.04; // 4% default shop commission

  let curOp = 'Dialog';
  let curType = 'Call'; // 'Call' | 'Data' | 'Bill'
  let curPhone = '';
  let curAmount = 100;

  const m = modal(`
    <div class="modal-header" style="border-bottom:1px solid var(--border); padding-bottom:12px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:26px;">📱</span>
        <div>
          <h3 class="modal-title" style="margin:0; font-size:18px;">Mobile Reload & Bill Payment</h3>
          <small class="muted">Fast Airtime & Data Reload for Dialog, Mobitel, Airtel & Hutch (Alt+L)</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <!-- 1. Select Telco Operator -->
    <div style="margin:14px 0 12px;">
      <span class="field-label" style="display:block; margin-bottom:8px; font-size:11px; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">1. Select Telco Operator</span>
      <div id="reloadOpBar" style="display:grid; grid-template-columns:repeat(5, 1fr); gap:10px;">
        ${TELCO_OPERATORS.map(op => `
          <button type="button" class="reload-op-btn ${op.id === curOp ? 'active' : ''}" data-op="${op.id}" style="--op-color:${op.dot}; --op-bg:${op.bg}; --op-text:${op.text}; --op-border:${op.border}; --op-glow:${op.glow}; --op-dot:${op.dot};">
            <div class="reload-op-logo-box">
              ${op.logo 
                ? `<img src="${op.logo}" alt="${op.name}" class="reload-op-logo-img">`
                : `<span class="reload-op-util-icon">⚡</span>`
              }
            </div>
            <div class="reload-op-label-wrap">
              <span class="reload-badge-dot"></span>
              <span class="reload-op-name">${op.name}</span>
            </div>
          </button>
        `).join('')}
      </div>
    </div>

    <!-- 2. Customer Mobile Number -->
    <div style="margin-bottom:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
        <span class="field-label" id="phoneFieldLabel" style="font-size:11.5px; font-weight:800;">2. Customer Mobile Number (10 Digits) *</span>
        <span id="detectedOpBadge" class="pill" style="font-size:11px; font-weight:800; background:#ffe4e6; color:#be123c; display:inline-flex; align-items:center; gap:5px;">
          <img src="assets/telco/dialog.png" style="height:14px; width:auto; max-width:40px; object-fit:contain; vertical-align:middle; background:#fff; padding:1px 4px; border-radius:3px;"> Dialog Detected
        </span>
      </div>
      <input id="reloadPhone" type="tel" maxlength="15" placeholder="077 123 4567" autofocus autocomplete="off"
             style="width:100%; height:44px; font-size:18px; font-weight:800; padding:8px 14px; border-radius:10px;">
      <small class="muted" style="font-size:10.5px; margin-top:3px; display:block;">Typing 077/076/074 auto-selects Dialog, 071/070 Mobitel, 075 Airtel, 078/072 Hutch.</small>
    </div>

    <!-- 3. Select Type: Call vs Data vs Bill -->
    <div style="margin-bottom:14px;">
      <span class="field-label" style="display:block; margin-bottom:6px; font-size:11px; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">3. Select Reload / Service Type</span>
      <div class="calc-nav-tabs" style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
        <button type="button" class="btn btn-sm btn-reload-type active" data-type="Call" style="font-weight:800; padding:10px 6px; font-size:13px;">
          📞 Call / Voice Reload
        </button>
        <button type="button" class="btn btn-sm btn-reload-type btn-ghost" data-type="Data" style="font-weight:800; padding:10px 6px; font-size:13px;">
          🌐 Data Reload
        </button>
        <button type="button" class="btn btn-sm btn-reload-type btn-ghost" data-type="Bill" style="font-weight:800; padding:10px 6px; font-size:13px;">
          ⚡ Bill Payment
        </button>
      </div>
    </div>

    <!-- 4. Enter Amount & Quick Amount Chips -->
    <div style="margin-bottom:12px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
        <span class="field-label" style="font-size:11.5px; font-weight:800;">4. Reload Amount (LKR) *</span>
        <small class="muted" style="font-size:10.5px;">Type any amount or click below</small>
      </div>
      <input id="reloadAmountInput" type="number" min="10" step="1" value="${curAmount}" autocomplete="off"
             style="width:100%; height:44px; font-size:20px; font-weight:900; padding:8px 14px; border-radius:10px; color:var(--brand);">
      
      <!-- Quick Chips -->
      <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:6px; margin-top:8px;">
        ${QUICK_AMOUNTS.map(a => `
          <button type="button" class="reload-quick-chip ${curAmount === a ? 'active' : ''}" data-val="${a}">
            ${a}
          </button>
        `).join('')}
      </div>
    </div>

    <!-- Live Profit & Float Preview Banner -->
    <div class="reload-profit-banner">
      <div>
        <div style="font-size:10.5px; text-transform:uppercase; font-weight:800; color:#a5b4fc; letter-spacing:0.5px;">Charge to Customer</div>
        <div id="reloadDisplayTotal" style="font-size:24px; font-weight:900; color:#ffffff;">LKR 100.00</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:11.5px; color:#34d399; font-weight:800;">
          Est. Shop Profit (4%): <span id="reloadDisplayProfit">+LKR 4.00</span>
        </div>
        <small style="color:#94a3b8; font-size:10px;">Merchant SIM Cost: <span id="reloadDisplayCost">LKR 96.00</span></small>
      </div>
    </div>

    <!-- Footer Actions -->
    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px;">
      <button type="button" class="btn btn-ghost" data-x style="font-weight:700;">Cancel (Esc)</button>
      <button type="button" class="btn btn-primary" id="btnAddReloadToBill" style="padding:11px 26px; font-size:15px; font-weight:800; border-radius:10px; background:linear-gradient(135deg, #10b981 0%, #059669 100%); border:none; box-shadow:0 4px 14px rgba(16,185,129,0.35);">
        ✓ Add to Current Bill (Enter)
      </button>
    </div>
  `, true);

  const phoneEl = m.querySelector('#reloadPhone');
  const amountEl = m.querySelector('#reloadAmountInput');
  const badgeEl = m.querySelector('#detectedOpBadge');

  const updatePreview = () => {
    const tot = Math.max(0, +curAmount || 0);
    const profit = tot * commissionRate;
    const cost = Math.max(0, tot - profit);
    m.querySelector('#reloadDisplayTotal').textContent = fmt(tot);
    m.querySelector('#reloadDisplayProfit').textContent = `+${fmt(profit)}`;
    m.querySelector('#reloadDisplayCost').textContent = fmt(cost);
    
    m.querySelectorAll('.reload-quick-chip').forEach(chip => {
      chip.classList.toggle('active', +chip.dataset.val === curAmount);
    });
  };

  const updateOperatorVisual = () => {
    const opDef = TELCO_OPERATORS.find(o => o.id === curOp) || TELCO_OPERATORS[0];
    m.querySelectorAll('.reload-op-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.op === curOp);
    });
    if (opDef.logo) {
      badgeEl.innerHTML = `<img src="${opDef.logo}" style="height:14px; width:auto; max-width:40px; object-fit:contain; vertical-align:middle; background:#fff; padding:1px 4px; border-radius:3px;"> ${opDef.name} Detected`;
    } else {
      badgeEl.innerHTML = `<span style="font-size:12px;">⚡</span> ${opDef.name} Detected`;
    }
    badgeEl.style.background = opDef.bg;
    badgeEl.style.color = opDef.text;
  };

  // Auto-Operator Detection as customer types phone number
  phoneEl.oninput = () => {
    const raw = phoneEl.value.replace(/\D/g, '');
    curPhone = phoneEl.value;

    if (raw.length >= 3) {
      const prefix = raw.slice(0, 3);
      for (const op of TELCO_OPERATORS) {
        if (op.prefixes.includes(prefix)) {
          if (curOp !== op.id) {
            curOp = op.id;
            updateOperatorVisual();
          }
          break;
        }
      }
    }
  };

  phoneEl.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!curAmount) {
        amountEl.focus();
        amountEl.select();
      } else {
        submitReload();
      }
    }
  };

  // Manual Operator Buttons
  m.querySelectorAll('.reload-op-btn').forEach(btn => {
    btn.onclick = () => {
      curOp = btn.dataset.op;
      if (curOp === 'Other') {
        curType = 'Bill';
        m.querySelectorAll('.btn-reload-type').forEach(tBtn => {
          tBtn.classList.toggle('active', tBtn.dataset.type === 'Bill');
          tBtn.classList.toggle('btn-ghost', tBtn.dataset.type !== 'Bill');
        });
        m.querySelector('#phoneFieldLabel').textContent = '2. Account / Connection Number *';
        phoneEl.placeholder = 'e.g. 12345678 or 0112123456';
      } else {
        m.querySelector('#phoneFieldLabel').textContent = '2. Customer Mobile Number (10 Digits) *';
        phoneEl.placeholder = '077 123 4567';
      }
      updateOperatorVisual();
    };
  });

  // Reload Type Buttons (Call vs Data vs Bill)
  m.querySelectorAll('.btn-reload-type').forEach(btn => {
    btn.onclick = () => {
      m.querySelectorAll('.btn-reload-type').forEach(b => {
        b.classList.remove('active');
        b.classList.add('btn-ghost');
      });
      btn.classList.add('active');
      btn.classList.remove('btn-ghost');
      curType = btn.dataset.type;

      if (curType === 'Bill') {
        m.querySelector('#phoneFieldLabel').textContent = '2. Account / Connection Number *';
        phoneEl.placeholder = 'e.g. 12345678 or 0112123456';
      } else {
        m.querySelector('#phoneFieldLabel').textContent = '2. Customer Mobile Number (10 Digits) *';
        phoneEl.placeholder = '077 123 4567';
      }
    };
  });

  // Amount input
  amountEl.oninput = () => {
    curAmount = Math.max(0, +amountEl.value || 0);
    updatePreview();
  };
  amountEl.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitReload();
    }
  };

  // Quick Amount Chips
  m.querySelectorAll('.reload-quick-chip').forEach(btn => {
    btn.onclick = () => {
      curAmount = +btn.dataset.val;
      amountEl.value = curAmount;
      updatePreview();
      amountEl.focus();
      amountEl.select();
    };
  });

  const submitReload = () => {
    const amt = parseFloat(curAmount);
    if (!amt || amt <= 0) {
      toast('Please enter a valid reload amount', 1);
      amountEl.focus();
      return;
    }
    const phone = curPhone.trim() || 'Prepaid';
    const lineName = `${curOp} (${curType}) - ${phone}`;

    onAdd({
      name: lineName,
      price: amt,
      qty: 1,
      isService: true
    });
    m.close();
    toast(`✓ Added ${lineName} (LKR ${amt.toFixed(2)}) to Current Bill`, 0);
  };

  m.querySelector('#btnAddReloadToBill').onclick = submitReload;
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  updateOperatorVisual();
  updatePreview();
  setTimeout(() => phoneEl?.focus(), 60);
}


/* ==========================================================================
   QUICK CUSTOM ITEM MODAL (OPEN PRICE ITEM - F3)
   ========================================================================== */
function showQuickCustomItemModal(onAdd) {
  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-size:22px;">⚡</span>
        <div>
          <h3 class="modal-title" style="margin:0;">Quick Custom Item / Open Price</h3>
          <small class="muted">Add unique keytags, toys, or custom services directly to bill (Alt+I)</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form id="quickCustomForm" class="auth-form" style="gap:14px; margin-top:10px;">
      <!-- Quick Bookshop Presets -->
      <div>
        <span class="field-label" style="display:block; margin-bottom:6px;">1-Click Bookshop Presets</span>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          <button type="button" class="quick-preset-pill" data-pname="Cartoon Rubber Keytag" data-pprice="150">🏷️ Rubber Keytag (150)</button>
          <button type="button" class="quick-preset-pill" data-pname="Small Toy Car / Figurine" data-pprice="250">🧸 Small Toy (250)</button>
          <button type="button" class="quick-preset-pill" data-pname="ID Card Lamination" data-pprice="80">🪪 ID Lamination (80)</button>
          <button type="button" class="quick-preset-pill" data-pname="WhatsApp / Phone Print" data-pprice="25">📱 WhatsApp Print (25)</button>
          <button type="button" class="quick-preset-pill" data-pname="Scan Document to USB / Email" data-pprice="50">💾 Scan to USB (50)</button>
          <button type="button" class="quick-preset-pill" data-pname="Gift Wrapping Service" data-pprice="100">🎁 Gift Wrap (100)</button>
        </div>
      </div>

      <label class="field-wrap">
        <span class="field-label">Item / Service Description *</span>
        <input id="qcName" placeholder="e.g. Spider-Man Keychain, Custom Toy, Laminate Poster" required autofocus autocomplete="off">
      </label>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">Price (LKR) *</span>
          <input id="qcPrice" type="number" min="0" step="0.5" placeholder="0.00" required>
        </label>
        <label class="field-wrap">
          <span class="field-label">Quantity *</span>
          <input id="qcQty" type="number" min="1" step="1" value="1" required>
        </label>
      </div>
      <div class="modal-actions" style="margin-top:8px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary" style="padding:10px 24px; font-weight:800;">➕ Add to Bill</button>
      </div>
    </form>
  `);
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  m.querySelectorAll('.quick-preset-pill').forEach(btn => {
    btn.onclick = () => {
      m.querySelector('#qcName').value = btn.dataset.pname;
      m.querySelector('#qcPrice').value = btn.dataset.pprice;
      m.querySelector('#qcQty').focus();
    };
  });
  m.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const name = m.querySelector('#qcName').value.trim();
    const price = Math.max(0, parseFloat(m.querySelector('#qcPrice').value) || 0);
    const qty = Math.max(1, parseInt(m.querySelector('#qcQty').value) || 1);
    if (!name) return toast('Please enter an item description', 1);
    onAdd({
      name,
      price,
      qty,
      isService: true
    });
    m.close();
    toast(`Added "${name}" to bill`);
  };
}

/* ==========================================================================
   BARCODE LABELS GENERATOR FOR STICKERS & LABELS
   ========================================================================== */
function showBarcodeLabelsModal() {
  const products = items.filter(i => !i.IsService);
  if (!products.length) return toast('No physical products available for barcode labels', 1);

  let selectedId = products[0].Id;
  let labelQty = 12;

  const m = modal(`
    <div class="modal-header" style="border-bottom:1px solid var(--border); padding-bottom:12px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">🏷️</span>
        <div>
          <h3 class="modal-title" style="margin:0;">Barcode Sticker Labels Generator</h3>
          <small class="muted">Generate and print price barcode stickers for keytags, toys & stationery</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="display:grid; grid-template-columns: 2fr 1fr; gap:12px; margin:14px 0;">
      <label class="field-wrap">
        <span class="field-label">Select Product to Print Stickers</span>
        <select id="lblProduct">
          ${products.map(p => `<option value="${p.Id}" ${p.Id === selectedId ? 'selected' : ''}>${esc(p.Name)} (LKR ${p.Price.toFixed(2)}) · ${p.Barcode || 'No SKU'}</option>`).join('')}
        </select>
      </label>
      <label class="field-wrap">
        <span class="field-label">Number of Stickers</span>
        <input id="lblQty" type="number" min="1" max="100" value="${labelQty}">
      </label>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <b style="font-size:13px;">Sticker Sheet Live Preview</b>
      <button type="button" class="btn btn-primary btn-sm" id="btnPrintLabels" style="display:flex; align-items:center; gap:6px;">
        <span>🖨️ Print Labels</span>
      </button>
    </div>

    <div id="labelsPreviewWrap" class="labels-sheet-preview" style="max-height:360px; overflow-y:auto; background:var(--bg-card); border:1px solid var(--border); padding:16px; border-radius:12px; display:grid; grid-template-columns:repeat(auto-fill, minmax(140px, 1fr)); gap:10px;">
    </div>
  `, true);

  const drawPreview = () => {
    const it = products.find(p => p.Id === +m.querySelector('#lblProduct').value);
    const count = Math.min(100, Math.max(1, parseInt(m.querySelector('#lblQty').value) || 12));
    if (!it) return;

    const bc = it.Barcode || ('SKU-' + String(it.Id).padStart(6, '0'));
    const stickersHtml = Array.from({ length: count }).map(() => `
      <div class="barcode-sticker" style="background:#ffffff; color:#000000; border:1px dashed #cccccc; padding:8px 6px; border-radius:6px; text-align:center; font-family:sans-serif; box-shadow:0 1px 3px rgba(0,0,0,0.06);">
        <div style="font-size:8px; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;">AMECTAR BOOKSHOP</div>
        <div style="font-size:9.5px; font-weight:700; margin:2px 0; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;">${esc(it.Name)}</div>
        <div style="background:#000; height:24px; margin:3px 4px; display:flex; align-items:stretch; justify-content:center; gap:1.5px; padding:0 3px;">
          ${Array.from({ length: 22 }).map((_, idx) => `<span style="background:${(idx * 7 + bc.length) % 2 === 0 ? '#fff' : '#000'}; flex:${(idx % 3 === 0) ? '2' : '1'};"></span>`).join('')}
        </div>
        <div style="font-family:monospace; font-size:8px; letter-spacing:1px; font-weight:700;">*${esc(bc)}*</div>
        <div style="font-size:11px; font-weight:800; color:#000000; margin-top:2px;">LKR ${it.Price.toFixed(2)}</div>
      </div>
    `).join('');

    m.querySelector('#labelsPreviewWrap').innerHTML = stickersHtml;
  };

  m.querySelector('#lblProduct').onchange = drawPreview;
  m.querySelector('#lblQty').oninput = drawPreview;
  drawPreview();

  m.querySelector('#btnPrintLabels').onclick = () => {
    const previewContent = m.querySelector('#labelsPreviewWrap').innerHTML;
    const printWin = window.open('', '_blank', 'width=800,height=600');
    if (!printWin) return toast('Pop-up blocked. Please allow popups.', 1);
    printWin.document.write(`
      <html>
        <head>
          <title>Barcode Labels</title>
          <style>
            @page { size: auto; margin: 10mm; }
            body { margin: 0; font-family: sans-serif; background: #fff; color: #000; }
            .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8mm; }
            .barcode-sticker { border: 1px dashed #bbb; padding: 6px; border-radius: 4px; text-align: center; page-break-inside: avoid; }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          <div class="grid">\${previewContent}</div>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

/* ==========================================================================
   CUSTOMER RETURN & REFUND RECEIPT GENERATOR
   ========================================================================== */
function renderReturnReceiptHtml(ret, cfg = {}) {
  const shopName = cfg.shopName || 'AMECTAR BOOKSHOP & COMMUNICATION';
  const shopAddress = cfg.shopAddress || 'No. 45, Station Road, Colombo';
  const shopPhone = cfg.shopPhone || 'Tel: 071 234 5678 / 011 234 5678';
  const paperWidth = cfg.receiptPaperWidth === '58mm' ? '280px' : '320px';

  const items = Array.isArray(ret.items) ? ret.items : [];
  const tot = +(ret.totalRefund || 0);

  return `
    <div class="thermal-receipt-paper" style="width:${paperWidth}; font-family:'Courier New', monospace; padding:10px; color:#000;">
      <div class="tr-header" style="text-align:center;">
        <h2 class="tr-shop-name" style="margin:0; font-size:16px; font-weight:900;">${esc(shopName)}</h2>
        ${shopAddress ? `<div class="tr-contact" style="font-size:10px; margin-top:2px;">${esc(shopAddress)}</div>` : ''}
        ${shopPhone ? `<div class="tr-contact" style="font-size:10px;">${esc(shopPhone)}</div>` : ''}
        <div style="font-weight:900; font-size:11.5px; margin-top:6px; letter-spacing:0.8px; border:1px solid #000; padding:2px 4px; display:inline-block;">
          *** RETURN & REFUND VOUCHER ***
        </div>
      </div>

      <hr class="tr-divider-double" style="border-top:2px dashed #000; margin:8px 0;">

      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px;">
        <span><b>RET NO:</b> ${esc(ret.returnNo)}</span>
        <span><b>REF INV:</b> ${esc(ret.invoiceNo || 'DIRECT')}</span>
      </div>
      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px; margin-top:2px;">
        <span><b>DATE:</b> ${new Date(ret.createdAt || Date.now()).toLocaleDateString()}</span>
        <span><b>TIME:</b> ${new Date(ret.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px; margin-top:2px;">
        <span><b>CASHIER:</b> ${esc(ret.cashier || me?.fullName || 'Cashier')}</span>
        <span><b>METHOD:</b> ${esc(ret.refundMethod || 'Cash').toUpperCase()}</span>
      </div>
      <div class="tr-meta-row" style="font-size:11px; margin-top:2px;">
        <span><b>REASON:</b> ${esc(ret.reason || 'Customer Return')}</span>
      </div>

      <hr class="tr-divider-dashed" style="border-top:1px dashed #000; margin:8px 0;">

      <table class="tr-table" style="width:100%; border-collapse:collapse; font-size:11px;">
        <thead>
          <tr style="border-bottom:1px solid #000;">
            <th style="text-align:left; width:48%; padding:3px 0;">ITEM</th>
            <th style="text-align:center; width:14%; padding:3px 0;">QTY</th>
            <th style="text-align:right; width:18%; padding:3px 0;">PRICE</th>
            <th style="text-align:right; width:20%; padding:3px 0;">REFUND</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr>
              <td style="padding:4px 0;">
                <div style="font-weight:700;">${esc(it.itemName)}</div>
                <div style="font-size:9.5px; opacity:0.8;">${it.restock ? '[Restocked]' : '[No Restock]'}</div>
              </td>
              <td style="text-align:center; padding:4px 0;">${it.qty}</td>
              <td style="text-align:right; padding:4px 0;">${Number(it.unitPrice).toFixed(2)}</td>
              <td style="text-align:right; font-weight:800; padding:4px 0;">${Number(it.refundTotal).toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <hr class="tr-divider-dashed" style="border-top:1px dashed #000; margin:8px 0;">

      <div style="display:flex; justify-content:space-between; align-items:center; font-size:14px; font-weight:900; padding:4px 0;">
        <span>TOTAL REFUND:</span>
        <span>LKR ${tot.toFixed(2)}</span>
      </div>

      <hr class="tr-divider-double" style="border-top:2px dashed #000; margin:8px 0;">

      <div class="tr-footer" style="text-align:center; font-size:10.5px; margin-top:6px;">
        <div>Items accepted for refund / exchange.</div>
        <div style="font-weight:700; margin-top:2px;">Thank you for shopping at Amectar!</div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   CUSTOMER RETURN & REFUND MODAL WORKFLOW (F4)
   ========================================================================== */
function openReturnRefundModal() {
  let invoiceData = null;
  let itemsToReturn = [];
  let isManual = false;

  const m = modal(`
    <div class="modal-header" style="border-bottom:1px solid var(--border); padding-bottom:12px;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">↩️</span>
        <div>
          <h3 class="modal-title" style="margin:0; font-size:18px;">${t('returnVoucher')}</h3>
          <small class="muted">Search original bill by invoice number or perform a direct item return (Alt+R)</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="margin-top:14px; display:flex; flex-direction:column; gap:12px;">
      <!-- Search Invoice Row -->
      <div id="retSearchRow" style="display:flex; gap:10px; align-items:center;">
        <div style="flex:1;">
          <input id="retInvInput" placeholder="${t('invPlaceholder')}" style="width:100%; font-size:13.5px; font-weight:700; padding:10px 14px; border-radius:10px; border:1px solid var(--border); background:var(--bg-input); color:var(--text-main);">
        </div>
        <button type="button" class="btn btn-primary" id="btnFindInvoice" style="white-space:nowrap; padding:10px 16px;">
          🔍 ${t('searchInvoiceBtn')}
        </button>
        <button type="button" class="btn btn-secondary" id="btnToggleManual" style="white-space:nowrap; padding:10px 14px;">
          📋 ${t('directReturn')}
        </button>
      </div>

      <!-- Manual Item Picker Row (Direct Return Mode) -->
      <div id="retManualPickerRow" style="display:none; padding:12px; border-radius:10px; background:var(--bg-card-subtle); border:1px solid var(--border); flex-direction:column; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <b style="font-size:13px; color:var(--text-main);">Direct Return: Pick Product from Store Inventory</b>
          <button type="button" class="btn btn-xs btn-ghost" id="btnBackToSearch">← Switch to Invoice Search</button>
        </div>
        <div style="display:grid; grid-template-columns:2fr 1fr 1fr auto; gap:10px; align-items:end;">
          <label class="field-wrap" style="margin:0;">
            <span class="field-label">Select Product</span>
            <select id="retManualItemSelect" style="width:100%;">
              ${items.filter(it => it.Active).map(it => `<option value="${it.Id}">${esc(it.Name)} · LKR ${it.Price.toFixed(2)} (${it.IsService ? 'Service' : 'Stock: ' + it.Stock})</option>`).join('')}
            </select>
          </label>
          <label class="field-wrap" style="margin:0;">
            <span class="field-label">Return Qty</span>
            <input id="retManualQty" type="number" min="1" value="1">
          </label>
          <label class="field-wrap" style="margin:0;">
            <span class="field-label">Refund Unit Price</span>
            <input id="retManualPrice" type="number" step="0.5" value="0">
          </label>
          <button type="button" class="btn btn-primary btn-sm" id="btnAddManualItem" style="height:38px;">
            + Add Item
          </button>
        </div>
      </div>

      <!-- Invoice Info Banner -->
      <div id="retInvBanner" style="display:none; padding:12px 14px; border-radius:10px; background:radial-gradient(ellipse at top left, rgba(91,82,249,0.08), transparent 70%); border:1px solid rgba(91,82,249,0.2);"></div>

      <!-- Items Table Area -->
      <div id="retItemsArea" style="max-height:280px; overflow-y:auto; border:1px solid var(--border); border-radius:10px; padding:4px; background:var(--bg-card);">
        <div style="padding:32px; text-align:center; color:var(--text-muted); font-size:13px;" id="retEmptyPrompt">
          Type an Invoice Number above (e.g. <code>INV-000042</code> or <code>42</code>) and click <b>Find Invoice</b>, or click <b>Direct Return</b>.
        </div>
      </div>

      <!-- Refund Details Bar -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">${t('refundMethod')}</span>
          <select id="retRefundMethod">
            <option value="Cash">Cash Refund (මුදල්)</option>
            <option value="Card">Card Reversal (කාඩ්පත්)</option>
            <option value="Credit">Store Credit / Exchange (මාරු කිරීම)</option>
          </select>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('returnReason')}</span>
          <select id="retGeneralReason">
            <option value="Customer Change of Mind">Customer Change of Mind (අදහස වෙනස් වීම)</option>
            <option value="Wrong Item Purchased">Wrong Item Purchased (වැරදි භාණ්ඩයක් රැගෙන යාම)</option>
            <option value="Defective / Damaged Item">Defective / Damaged Item (දෝෂ සහිත / හානි වූ භාණ්ඩය)</option>
            <option value="Exchange for Other Product">Exchange for Other Product (වෙනත් භාණ්ඩයකට මාරු කිරීම)</option>
            <option value="Other">Other Reason (වෙනත්)</option>
          </select>
        </label>
      </div>

      <label class="field-wrap">
        <span class="field-label">Additional Notes / Remarks</span>
        <input id="retNotes" placeholder="Optional notes regarding returned items condition or replacement bill…">
      </label>

      <!-- Total Refund Banner & Actions -->
      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 18px; border-radius:12px; background:radial-gradient(ellipse at top left, rgba(239,68,68,0.1), transparent 70%); border:1px solid rgba(239,68,68,0.3);">
        <div>
          <span class="muted small" style="display:block; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">${t('totalRefund')}</span>
          <h2 id="retTotalDisplay" style="margin:2px 0 0; color:var(--bad); font-size:22px; font-weight:900;">LKR 0.00</h2>
        </div>
        <div style="display:flex; gap:10px;">
          <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
          <button type="button" class="btn btn-primary" id="btnSubmitRefund" style="background:var(--bad); border:none; box-shadow:0 4px 12px rgba(239,68,68,0.3); font-weight:800;">
            ↩️ ${t('processRefund')}
          </button>
        </div>
      </div>
    </div>
  `, true);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  const updateTotalRefundDisplay = () => {
    let tot = 0;
    if (isManual) {
      tot = itemsToReturn.reduce((s, it) => s + (it.qty * it.unitPrice), 0);
    } else {
      m.querySelectorAll('.ret-item-row').forEach(tr => {
        const chk = tr.querySelector('.ret-item-check');
        const qtyInp = tr.querySelector('.ret-qty-inp');
        const price = +tr.dataset.price || 0;
        if (chk && chk.checked && qtyInp) {
          const q = parseInt(qtyInp.value) || 0;
          tot += (q * price);
        }
      });
    }
    m.querySelector('#retTotalDisplay').textContent = fmt(tot);
    return tot;
  };

  const renderInvoiceItemsTable = (itemsList) => {
    if (!itemsList || !itemsList.length) {
      m.querySelector('#retItemsArea').innerHTML = `
        <div style="padding:24px; text-align:center; color:var(--text-muted);">
          No returnable items found on this bill.
        </div>
      `;
      return;
    }
    m.querySelector('#retItemsArea').innerHTML = `
      <table class="data-table" style="width:100%; font-size:12.5px;">
        <thead>
          <tr>
            <th style="width:40px; text-align:center;">Return</th>
            <th>Item Name</th>
            <th style="width:90px;">Price</th>
            <th style="width:75px;">Bought</th>
            <th style="width:80px;">Returned</th>
            <th style="width:85px;">Return Qty</th>
            <th style="width:110px;">Restock?</th>
            <th style="width:90px; text-align:right;">Refund</th>
          </tr>
        </thead>
        <tbody>
          ${itemsList.map(it => {
            const avail = it.availableReturnQty;
            const disabled = avail <= 0;
            return `
              <tr class="ret-item-row" data-id="${it.ItemId}" data-name="${esc(it.ItemName)}" data-price="${it.UnitPrice}" data-avail="${avail}" style="${disabled ? 'opacity:0.5;' : ''}">
                <td style="text-align:center;">
                  <input type="checkbox" class="ret-item-check" ${disabled ? 'disabled' : ''} style="cursor:pointer; accent-color:var(--bad);">
                </td>
                <td>
                  <b>${esc(it.ItemName)}</b>
                  ${it.IsService ? '<span class="pill info" style="font-size:9px; margin-left:4px;">Service</span>' : ''}
                </td>
                <td>${fmt(it.UnitPrice)}</td>
                <td>${it.Qty}</td>
                <td>${it.ReturnedQty > 0 ? `<span class="pill warn" style="font-size:10px;">${it.ReturnedQty} ret</span>` : '0'}</td>
                <td>
                  <input type="number" class="ret-qty-inp" min="1" max="${avail}" value="1" ${disabled ? 'disabled' : ''} style="width:65px; padding:4px 6px; font-size:12px; font-weight:700;">
                </td>
                <td>
                  <label style="display:flex; align-items:center; gap:6px; font-size:11.5px; cursor:pointer; user-select:none;">
                    <input type="checkbox" class="ret-restock-check" ${it.IsService ? 'disabled' : 'checked'} style="accent-color:var(--brand);">
                    <span>${it.IsService ? 'No Stock' : 'Restock'}</span>
                  </label>
                </td>
                <td style="text-align:right; font-weight:800; color:var(--bad);" class="ret-line-total">
                  ${disabled ? '0.00' : fmt(it.UnitPrice)}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    m.querySelectorAll('.ret-item-check, .ret-qty-inp').forEach(el => {
      el.onchange = () => {
        const tr = el.closest('tr');
        const chk = tr.querySelector('.ret-item-check');
        const qtyInp = tr.querySelector('.ret-qty-inp');
        const price = +tr.dataset.price || 0;
        const avail = +tr.dataset.avail || 0;
        let q = parseInt(qtyInp.value) || 1;
        if (q > avail) { q = avail; qtyInp.value = q; }
        if (q < 1) { q = 1; qtyInp.value = 1; }
        const lineTot = chk.checked ? (q * price) : 0;
        tr.querySelector('.ret-line-total').textContent = fmt(lineTot);
        updateTotalRefundDisplay();
      };
      if (el.classList.contains('ret-qty-inp')) {
        el.oninput = el.onchange;
      }
    });

    updateTotalRefundDisplay();
  };

  const renderManualItemsTable = () => {
    if (!itemsToReturn.length) {
      m.querySelector('#retItemsArea').innerHTML = `
        <div style="padding:24px; text-align:center; color:var(--text-muted);">
          No items added to return list yet. Pick a product above and click <b>+ Add Item</b>.
        </div>
      `;
      updateTotalRefundDisplay();
      return;
    }
    m.querySelector('#retItemsArea').innerHTML = `
      <table class="data-table" style="width:100%; font-size:12.5px;">
        <thead>
          <tr>
            <th>Item Name</th>
            <th style="width:90px;">Unit Price</th>
            <th style="width:85px;">Return Qty</th>
            <th style="width:110px;">Restock?</th>
            <th style="width:100px; text-align:right;">Refund</th>
            <th style="width:40px;"></th>
          </tr>
        </thead>
        <tbody>
          ${itemsToReturn.map((it, idx) => `
            <tr>
              <td><b>${esc(it.itemName)}</b></td>
              <td>${fmt(it.unitPrice)}</td>
              <td>${it.qty}</td>
              <td><span class="pill ${it.restock ? 'ok' : 'info'}" style="font-size:10px;">${it.restock ? 'Restock' : 'No Restock'}</span></td>
              <td style="text-align:right; font-weight:800; color:var(--bad);">${fmt(it.qty * it.unitPrice)}</td>
              <td>
                <button type="button" class="btn btn-xs btn-ghost btn-del-manual" data-idx="${idx}" style="color:var(--bad);">✕</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    m.querySelectorAll('.btn-del-manual').forEach(btn => {
      btn.onclick = () => {
        itemsToReturn.splice(+btn.dataset.idx, 1);
        renderManualItemsTable();
      };
    });

    updateTotalRefundDisplay();
  };

  const findInvoiceAction = async () => {
    const raw = (m.querySelector('#retInvInput')?.value || '').trim();
    if (!raw) return toast('Please enter an invoice number to search', 1);

    const btn = m.querySelector('#btnFindInvoice');
    btn.disabled = true;
    btn.textContent = 'Searching…';

    try {
      const res = await call('returns:findInvoice', { invoiceNo: raw });
      invoiceData = res.sale;
      isManual = false;
      m.querySelector('#retManualPickerRow').style.display = 'none';
      m.querySelector('#retSearchRow').style.display = 'flex';

      const banner = m.querySelector('#retInvBanner');
      banner.style.display = 'block';
      banner.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <b style="font-size:14px; color:var(--brand);">Bill ${res.sale.InvoiceNo}</b>
            <span class="muted small" style="margin-left:8px;">Cashier: <b>${esc(res.sale.CashierName || 'Cashier')}</b> · Date: <b>${new Date(res.sale.CreatedAt).toLocaleDateString()}</b></span>
          </div>
          <div>
            <span class="muted small">Original Paid: <b>${fmt(res.sale.Total)}</b> (${esc(res.sale.PaymentMethod)})</span>
          </div>
        </div>
      `;

      renderInvoiceItemsTable(res.items);
    } catch (err) {
      toast(err.message, 1);
    } finally {
      btn.disabled = false;
      btn.textContent = '🔍 ' + t('searchInvoiceBtn');
    }
  };

  m.querySelector('#btnFindInvoice').onclick = findInvoiceAction;
  m.querySelector('#retInvInput').onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      findInvoiceAction();
    }
  };

  // Toggle Direct Manual Return Mode
  m.querySelector('#btnToggleManual').onclick = () => {
    isManual = true;
    invoiceData = null;
    itemsToReturn = [];
    m.querySelector('#retSearchRow').style.display = 'none';
    m.querySelector('#retInvBanner').style.display = 'none';
    m.querySelector('#retManualPickerRow').style.display = 'flex';

    // Set initial price for selected item in picker
    const sel = m.querySelector('#retManualItemSelect');
    if (sel) {
      const firstIt = items.find(it => it.Id === +sel.value);
      if (firstIt) m.querySelector('#retManualPrice').value = firstIt.Price;
      sel.onchange = () => {
        const it = items.find(x => x.Id === +sel.value);
        if (it) m.querySelector('#retManualPrice').value = it.Price;
      };
    }

    renderManualItemsTable();
  };

  m.querySelector('#btnBackToSearch').onclick = () => {
    isManual = false;
    itemsToReturn = [];
    m.querySelector('#retManualPickerRow').style.display = 'none';
    m.querySelector('#retSearchRow').style.display = 'flex';
    m.querySelector('#retItemsArea').innerHTML = `
      <div style="padding:32px; text-align:center; color:var(--text-muted); font-size:13px;">
        Type an Invoice Number above (e.g. <code>INV-000042</code> or <code>42</code>) and click <b>Find Invoice</b>.
      </div>
    `;
    updateTotalRefundDisplay();
  };

  m.querySelector('#btnAddManualItem').onclick = () => {
    const sel = m.querySelector('#retManualItemSelect');
    const it = items.find(x => x.Id === +sel.value);
    if (!it) return;
    const qty = parseInt(m.querySelector('#retManualQty').value) || 1;
    const unitPrice = parseFloat(m.querySelector('#retManualPrice').value) || it.Price;
    if (qty < 1) return toast('Quantity must be at least 1', 1);

    itemsToReturn.push({
      itemId: it.Id,
      itemName: it.Name,
      qty,
      unitPrice,
      restock: !it.IsService
    });

    renderManualItemsTable();
  };

  // Submit Refund
  m.querySelector('#btnSubmitRefund').onclick = async () => {
    try {
      const refundMethod = m.querySelector('#retRefundMethod').value;
      const generalReason = m.querySelector('#retGeneralReason').value;
      const notes = m.querySelector('#retNotes').value;

      let payloadItems = [];
      let saleId = invoiceData ? invoiceData.Id : null;
      let invoiceNo = invoiceData ? invoiceData.InvoiceNo : null;

      if (isManual) {
        if (!itemsToReturn.length) {
          return toast('Please add at least one item to return list', 1);
        }
        payloadItems = itemsToReturn.map(it => ({
          itemId: it.itemId,
          itemName: it.itemName,
          qty: it.qty,
          unitPrice: it.unitPrice,
          restock: it.restock,
          reason: generalReason
        }));
      } else {
        m.querySelectorAll('.ret-item-row').forEach(tr => {
          const chk = tr.querySelector('.ret-item-check');
          if (chk && chk.checked) {
            const qty = parseInt(tr.querySelector('.ret-qty-inp').value) || 0;
            if (qty > 0) {
              payloadItems.push({
                itemId: +tr.dataset.id,
                itemName: tr.dataset.name,
                qty,
                unitPrice: +tr.dataset.price,
                restock: tr.querySelector('.ret-restock-check').checked,
                reason: generalReason
              });
            }
          }
        });
        if (!payloadItems.length) {
          return toast('Please check at least one item to return', 1);
        }
      }

      const submitBtn = m.querySelector('#btnSubmitRefund');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Processing…';

      const res = await call('returns:process', {
        saleId,
        invoiceNo,
        items: payloadItems,
        refundMethod,
        reason: generalReason,
        notes
      });

      m.close();
      toast(t('returnSuccess') + ` (Voucher: ${res.returnNo})`);

      // Refresh inventory items
      try {
        items = await call('items:list');
        if (tab === 'pos') drawGrid();
      } catch {}

      // Print Return Voucher
      const printArea = document.getElementById('printableReceiptArea');
      if (printArea) {
        printArea.innerHTML = renderReturnReceiptHtml(res, res.shopSettings);
        window.print();
      }
    } catch (err) {
      toast(err.message, 1);
      const submitBtn = m.querySelector('#btnSubmitRefund');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '↩️ ' + t('processRefund');
      }
    }
  };
}

/* ==========================================================================
   VIEW 2: POS TERMINAL (RAPID KEYBOARD WORKFLOW & ENTERPRISE REGISTER)
   ========================================================================== */
function getItemActiveDiscount(item, activeDiscounts) {
  if (!item || !Array.isArray(activeDiscounts) || !activeDiscounts.length) return null;
  let best = null;
  for (const d of activeDiscounts) {
    if (!d || !(d.DiscountPct > 0)) continue;
    let matches = false;
    if (d.Scope === 'All') matches = true;
    else if (d.Scope === 'Category' && Array.isArray(d.targetCategories) && d.targetCategories.includes(item.Category)) matches = true;
    else if (d.Scope === 'Items' && Array.isArray(d.targetItemIds) && d.targetItemIds.includes(item.Id)) matches = true;
    if (matches && (!best || d.DiscountPct > best.pct)) {
      best = { pct: d.DiscountPct, name: d.Name, icon: d.Icon || '🏷️', seasonTag: d.SeasonTag || 'Promo' };
    }
  }
  return best;
}

async function vPos() {
  let activeDiscounts = [];
  [items, , activeDiscounts] = await Promise.all([
    call('items:list'),
    loadCategories(),
    call('discounts:active').catch(() => [])
  ]);
  if (!Array.isArray(activeDiscounts)) activeDiscounts = [];
  try {
    cachedReceiptSettings = await call('settings:getReceipt');
  } catch {}

  posPaymentMethod = 'Cash';
  posBillDiscount = 0;

  let selectedTileIndex = 0;
  let isNavigatingGrid = false;
  let isNavigatingPayMethod = false;

  const getSubtotal = () => Math.round(cart.reduce((s, l) => s + l.price * l.qty * (1 - (l.disc || 0) / 100), 0) * 100) / 100;
  const getDiscount = () => Math.max(0, parseFloat($('#posDiscount')?.value) || 0);
  const getTotal = () => Math.max(0, Math.round((getSubtotal() - getDiscount()) * 100) / 100);

  $('#view').innerHTML = `
    <div class="pos-layout">
      <!-- Left: Fast Catalog & Search Section -->
      <section class="pos-catalog">
        <!-- Search Bar with Auto-Type Hint and Shortcuts -->
        <div class="pos-search-bar">
          <div class="pos-search-bar-wrap">
            <svg class="pos-search-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="q" placeholder="${t('searchPos')}" autofocus autocomplete="off">
            <span class="pos-shortcut-hint-pill">Type to search</span>
          </div>

          <div class="pos-action-btn-group">
            <button type="button" class="btn btn-primary pos-quick-action-btn pos-btn-reload" id="btnPosReload" title="Mobile Reload & Bill Payment (Alt+L)">
              <span>📱 Reload</span>
            </button>
            <button type="button" class="btn btn-primary pos-quick-action-btn" id="btnPosCalc" title="Photocopy & Printing Calculator (Alt+C)">
              <span>🖨️ Copy / Print</span>
            </button>
            <button type="button" class="btn btn-secondary pos-quick-action-btn" id="btnPosCustom" title="Quick Custom Item (Alt+I)">
              <span>⚡ Custom Item</span>
            </button>
            <button type="button" class="btn btn-secondary pos-quick-action-btn pos-btn-return" id="btnPosReturn" title="Customer Return & Refund (Alt+R)">
              <span>↩️ Return</span>
            </button>
          </div>
        </div>

        <!-- Active Seasonal Discounts Banner -->
        ${activeDiscounts.length ? `
          <div class="pos-promo-bar">
            <span class="pos-promo-bar-label">🎉 Active Offers:</span>
            <div class="pos-promo-bar-chips">
              ${activeDiscounts.map(d => `
                <span class="pos-promo-chip" title="${esc(d.Name)} (${d.DiscountPct}% OFF)">
                  ${esc(d.Icon || '🏷️')} <b>${esc(d.Name)}</b> · <span>-${d.DiscountPct}%</span>
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Category Chips -->
        <div id="cats" class="category-chips"></div>

        <!-- Product Grid with Arrow Key Navigation -->
        <div id="grid" class="pos-grid"></div>
      </section>

      <!-- Right: Enterprise Cart & Cash Register Panel -->
      <aside class="pos-cart-panel">
        <div class="cart-header">
          <div class="cart-title-wrap">
            <h3 class="cart-title">${t('currentBill')}</h3>
            <span class="cart-count-pill" id="cartCountPill">0 items</span>
          </div>

          <div class="cart-header-actions">
            <!-- Print Receipt ON/OFF Toggle -->
            <button type="button" class="print-toggle-btn ${posAutoPrint ? 'active' : ''}" id="posPrintToggle" title="Toggle Auto Receipt Printing (Alt+P)">
              <span>🖨️</span>
              <span id="posPrintToggleText">${posAutoPrint ? t('printOn') : t('printOff')}</span>
            </button>

            <!-- Clear Bill -->
            <button id="clr" class="cart-clear-btn" title="Clear Bill">${t('clearBill')}</button>
          </div>
        </div>

        <!-- Cart Lines Stream -->
        <div id="lines" class="cart-lines"></div>

        <!-- Checkout Summary -->
        <div class="cart-summary">
          <!-- Subtotal -->
          <div class="cart-sum-row">
            <span class="muted" style="font-size:13.5px; font-weight:700;">${t('subtotal')}</span>
            <b id="posSubtot" style="font-size:17px; font-weight:900;">LKR 0.00</b>
          </div>

          <!-- Bill Discount Input Field -->
          <div class="discount-field-row" id="discountFieldRow">
            <div style="display:flex; flex-direction:column;">
              <span style="font-size:13.5px; font-weight:800;">${t('billDiscount')}</span>
              <small class="muted" style="font-size:10.5px;">Enter moves to Payment Method ↵</small>
            </div>
            <input id="posDiscount" type="number" min="0" step="1" value="0" placeholder="0">
          </div>

          <!-- High-Contrast Grand Total Banner -->
          <div class="total-payable-banner">
            <div>
              <div class="total-banner-label">${t('total')}</div>
              <small style="font-size:11px; color:#a5b4fc;">Net Payable Amount</small>
            </div>
            <div class="total-banner-amount" id="tot">LKR 0.00</div>
          </div>

          <!-- Payment Method Selector: Cash vs Card vs Split -->
          <div style="display:flex; flex-direction:column; gap:5px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="field-label" style="font-size:11.5px; text-transform:uppercase; font-weight:800;">${t('paymentMethod')}</span>
              <small class="muted" style="font-size:10.5px;">Use ← / → Arrow keys · Enter to confirm</small>
            </div>
            <div class="pay-method-toggle" id="payMethodToggle" tabindex="0">
              <button type="button" class="pay-method-btn active" data-meth="Cash">
                💵 ${t('cash')}
              </button>
              <button type="button" class="pay-method-btn" data-meth="Card">
                💳 ${t('card')}
              </button>
              <button type="button" class="pay-method-btn" data-meth="Split">
                ⚡ Split
              </button>
            </div>
          </div>

          <!-- Split Payment Breakdown (Only visible in Split mode) -->
          <div id="splitFieldsWrap" class="hide" style="display:flex; flex-direction:column; gap:6px; padding:10px 12px; background:var(--bg-card-subtle); border-radius:10px; border:1px solid var(--border-card); margin-bottom:2px;">
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px;">
              <div>
                <span class="field-label" style="font-size:11px; font-weight:800; display:block; margin-bottom:4px;">💵 Cash Portion (LKR) *</span>
                <input id="splitCash" type="number" min="0" step="10" placeholder="0.00" style="width:100%; font-weight:800; height:36px;">
              </div>
              <div>
                <span class="field-label" style="font-size:11px; font-weight:800; display:block; margin-bottom:4px;">💳 Card Portion (LKR)</span>
                <input id="splitCard" type="text" readonly placeholder="0.00" style="width:100%; font-weight:800; height:36px; background:var(--bg-input); color:var(--brand); border-color:var(--brand);">
              </div>
            </div>
            <small class="muted" style="font-size:10.5px;">Enter cash portion. Remainder will be charged to card terminal.</small>
          </div>

          <!-- Cash Received Inputs (Visible in Cash and Split mode) -->
          <div id="cashFieldsWrap" style="display:flex; flex-direction:column; gap:6px;">
            <div class="cash-received-box">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <span class="field-label" id="cashReceivedLabel" style="font-weight:800; font-size:12.5px;">${t('cashReceived')} (LKR) *</span>
                <small class="muted" style="font-size:10.5px;">Press Enter to Complete ↵</small>
              </div>
              <input id="paid" type="text" inputmode="decimal" placeholder="0.00" autocomplete="off">
            </div>

            <div class="quick-cash-row">
              <button type="button" class="quick-cash-btn" data-add="500">+500</button>
              <button type="button" class="quick-cash-btn" data-add="1000">+1,000</button>
              <button type="button" class="quick-cash-btn" data-add="5000">+5,000</button>
              <button type="button" class="quick-cash-btn" id="qcExact">${t('exact')}</button>
            </div>

            <!-- Dynamic Balance / Change Status -->
            <div id="balanceBadge" class="balance-status-badge exact-or-change">
              <span id="balLabel">${t('balance')}</span>
              <b id="bal" style="font-size:16px;">LKR 0.00</b>
            </div>
          </div>

          <!-- Card Ready Notification (Only visible in Card mode) -->
          <div id="cardFieldWrap" class="pay-card-indicator hide">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            <div>
              <div style="font-weight:800;">${t('cardReady')}</div>
              <small style="font-size:11px; opacity:0.85;">Charge <b id="cardChargeAmount">LKR 0.00</b> on card terminal and press Enter to Complete Sale.</small>
            </div>
          </div>

          <!-- Complete Sale Button -->
          <button id="pay" class="btn btn-primary btn-block">
            ✓ ${t('checkout')}
          </button>
        </div>
      </aside>
    </div>
  `;

  const getVisibleItems = () => {
    const q = ($('#q')?.value || '').toLowerCase().trim();
    return items.filter(i => (cat === 'All' || i.Category === cat) && (i.Name + ' ' + (i.Barcode || '') + ' ' + i.Category).toLowerCase().includes(q));
  };

  const updateTileFocus = () => {
    const tiles = document.querySelectorAll('.item-tile');
    tiles.forEach((el, idx) => {
      if (isNavigatingGrid && idx === selectedTileIndex) {
        el.classList.add('active-keyboard-tile');
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        el.classList.remove('active-keyboard-tile');
      }
    });
  };

  const updatePayMethodVisual = () => {
    const toggleEl = $('#payMethodToggle');
    if (!toggleEl) return;
    if (isNavigatingPayMethod) {
      toggleEl.classList.add('keyboard-nav-active');
    } else {
      toggleEl.classList.remove('keyboard-nav-active');
    }
    document.querySelectorAll('.pay-method-btn').forEach(btn => {
      const isCurrent = btn.dataset.meth === posPaymentMethod;
      btn.classList.toggle('active', isCurrent);
      if (isNavigatingPayMethod && isCurrent) {
        btn.classList.add('keyboard-selected');
        btn.focus();
      } else {
        btn.classList.remove('keyboard-selected');
      }
    });
  };

  const setPaymentMethod = (meth) => {
    posPaymentMethod = meth;
    document.querySelectorAll('.pay-method-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.meth === meth);
    });

    const cashWrap = $('#cashFieldsWrap');
    const cardWrap = $('#cardFieldWrap');
    const splitWrap = $('#splitFieldsWrap');
    const label = $('#cashReceivedLabel');
    const tot = getTotal();

    if (meth === 'Cash') {
      cashWrap?.classList.remove('hide');
      cardWrap?.classList.add('hide');
      splitWrap?.classList.add('hide');
      if (label) label.textContent = t('cashReceived') + ' (LKR) *';
      if ($('#paid')) $('#paid').placeholder = tot.toFixed(2);
    } else if (meth === 'Card') {
      cashWrap?.classList.add('hide');
      cardWrap?.classList.remove('hide');
      splitWrap?.classList.add('hide');
      if ($('#cardChargeAmount')) $('#cardChargeAmount').textContent = fmt(tot);
    } else if (meth === 'Split') {
      cashWrap?.classList.remove('hide');
      cardWrap?.classList.add('hide');
      splitWrap?.classList.remove('hide');
      if (label) label.textContent = 'Cash Tendered for Cash Portion (LKR) *';

      const splitCashInp = $('#splitCash');
      const splitCardInp = $('#splitCard');
      if (splitCashInp && (!splitCashInp.value || +splitCashInp.value <= 0)) {
        splitCashInp.value = Math.round(tot / 2).toFixed(2);
      }
      const cPort = parseFloat(splitCashInp?.value) || 0;
      if (splitCardInp) splitCardInp.value = Math.max(0, tot - cPort).toFixed(2);
      if ($('#paid')) $('#paid').placeholder = (splitCashInp?.value || '0.00');
    }
    calcBal();
  };

  const drawGrid = () => {
    const cats = ['All', ...new Set([...categoriesList.map(c => c.Name), ...items.map(i => i.Category)].filter(Boolean))];
    $('#cats').innerHTML = cats.map(c => `
      <button class="cat-chip ${c === cat ? 'on' : ''}" data-c="${esc(c)}">
        <span>${c === 'All' ? '🌟' : catIcon(c)}</span> ${c === 'All' ? t('all') : esc(c)}
      </button>
    `).join('');

    const visible = getVisibleItems();
    if (selectedTileIndex >= visible.length) selectedTileIndex = Math.max(0, visible.length - 1);

    $('#grid').innerHTML = visible.map((i, idx) => {
      const isServ = !!(i.IsService || i.ItemType === 'Service');
      const batches = Array.isArray(i.batches) ? i.batches : [];
      const distinctPrices = Array.from(new Set(batches.map(b => +b.SellingPrice))).sort((a, b) => a - b);
      const hasMultiPrices = distinctPrices.length > 1;
      const basePrice = batches.length === 1 ? +batches[0].SellingPrice : +i.Price;
      const promo = getItemActiveDiscount(i, activeDiscounts);
      const promoPrice = promo ? Math.round(basePrice * (1 - promo.pct / 100) * 100) / 100 : basePrice;
      return `
      <div class="item-tile ${!isServ && i.Stock <= 0 ? 'out-of-stock' : ''} ${isNavigatingGrid && idx === selectedTileIndex ? 'active-keyboard-tile' : ''} ${promo ? 'has-promo' : ''}" 
           style="--cat-hue:${hue(i.Category)}" 
           data-id="${i.Id}" 
           data-idx="${idx}">
        ${promo ? `<span class="tile-promo-badge" title="${esc(promo.name)}">${esc(promo.icon)} -${promo.pct}%</span>` : ''}
        ${hasMultiPrices ? `<span class="tile-multi-batch-badge" title="Multiple stock prices available">📦 ${distinctPrices.length} Prices</span>` : ''}
        <span class="tile-enter-badge">↵ Add</span>

        <div class="tile-img-box">
          ${i.ImageUrl ? `
            <img src="${esc(i.ImageUrl)}" class="tile-food-img" alt="${esc(i.Name)}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="tile-img-fallback hide" style="background:hsl(${hue(i.Category)}, 70%, 93%); color:hsl(${hue(i.Category)}, 80%, 40%);">
              <span style="font-size:26px;">${catIcon(i.Category)}</span>
            </div>
          ` : `
            <div class="tile-img-fallback" style="background:hsl(${hue(i.Category)}, 70%, 93%); color:hsl(${hue(i.Category)}, 80%, 40%);">
              <span style="font-size:26px;">${catIcon(i.Category)}</span>
            </div>
          `}
        </div>

        <div>
          <div class="tile-name">${esc(i.Name)}</div>
          <div class="tile-cat-badge">${catIcon(i.Category)} ${esc(i.Category || 'General')}</div>
        </div>
        <div class="tile-bottom">
          ${hasMultiPrices ? `
            <span class="tile-price" style="font-size:12px;">LKR ${distinctPrices[0].toFixed(0)}–${distinctPrices[distinctPrices.length - 1].toFixed(0)}</span>
          ` : (promo ? `
            <div class="tile-price-promo-wrap">
              <span class="tile-price promo">${fmt(promoPrice)}</span>
              <span class="tile-price-old">${fmt(basePrice)}</span>
            </div>
          ` : `<span class="tile-price">${fmt(basePrice)}</span>`)}
          ${isServ 
            ? `<span class="tile-stock" style="background:rgba(99,102,241,0.12); color:#4f46e5; font-weight:800; border:1px solid rgba(99,102,241,0.25);">⚙️ Service</span>`
            : `<span class="tile-stock ${i.Stock <= 5 ? 'low' : ''}">${t('stock')}: ${i.Stock}</span>`
          }
        </div>
      </div>
    `;
    }).join('') || `
      <div class="muted" style="grid-column:1/-1; text-align:center; padding:40px;">
        No products or services found matching your search.
      </div>
    `;
  };

  const calcBal = () => {
    const tot = getTotal();
    const paidInput = $('#paid');
    const badge = $('#balanceBadge');
    if (!paidInput || !badge) return;

    if (posPaymentMethod === 'Card') {
      paidInput.value = tot.toFixed(2);
      $('#bal').textContent = 'LKR 0.00';
      badge.className = 'balance-status-badge exact-or-change';
      return;
    }

    if (posPaymentMethod === 'Split') {
      const splitCashInp = $('#splitCash');
      const splitCardDisp = $('#splitCard');
      let cPort = parseFloat(splitCashInp?.value) || 0;
      cPort = Math.min(tot, Math.max(0, cPort));
      const cardPort = Math.max(0, tot - cPort);
      if (splitCardDisp) splitCardDisp.value = cardPort.toFixed(2);

      const p = parseFloat(paidInput.value);
      if (isNaN(p) || !paidInput.value.trim()) {
        $('#bal').textContent = '—';
        badge.className = 'balance-status-badge exact-or-change';
        return;
      }
      const bal = p - cPort;
      if (bal < 0) {
        $('#bal').textContent = t('shortBy') + ' LKR ' + Math.abs(bal).toFixed(2);
        badge.className = 'balance-status-badge short';
      } else {
        $('#bal').textContent = fmt(bal);
        badge.className = 'balance-status-badge exact-or-change';
      }
      return;
    }

    // Cash mode
    const p = parseFloat(paidInput.value);
    if (isNaN(p) || !paidInput.value.trim()) {
      $('#bal').textContent = '—';
      badge.className = 'balance-status-badge exact-or-change';
    } else if (p >= tot) {
      $('#bal').textContent = fmt(p - tot);
      badge.className = 'balance-status-badge exact-or-change';
    } else {
      $('#bal').textContent = t('shortBy') + ' ' + fmt(tot - p);
      badge.className = 'balance-status-badge short';
    }
  };

  const drawCart = (lastAddedId = null) => {
    const sub = getSubtotal();
    const tot = getTotal();

    $('#cartCountPill').textContent = `${cart.length} items (${cart.reduce((s, l) => s + l.qty, 0)} pcs)`;

    $('#lines').innerHTML = cart.map((l, i) => `
      <div class="cart-line-card ${l.id === lastAddedId ? 'newly-added' : ''}" data-idx="${i}">
        <div class="cart-line-top">
          <div>
            <div class="cart-line-name">${esc(l.name)}</div>
            <div class="cart-line-meta">@ LKR ${l.price.toFixed(2)} ${l.batchNo ? `· <span style="color:var(--brand); font-weight:700;">📦 ${esc(l.batchNo)}</span>` : ''} ${l.isService ? '· <span style="color:#6366f1; font-weight:700;">⚙️ Service</span>' : `· In Stock: ${l.stock}`}</div>
            ${l.promoName && l.disc > 0 ? `<div class="cart-promo-tag">${esc(l.promoName)} · ${l.disc}% OFF</div>` : ''}
          </div>
          <button type="button" class="cart-line-del" data-rm="${i}" title="Remove item">✕</button>
        </div>

        <div class="cart-line-controls">
          <div class="qty-stepper">
            <button type="button" class="qty-step-btn" data-step="-1" data-i="${i}">−</button>
            <input type="number" min="1" max="${l.isService ? 99999 : l.stock}" value="${l.qty}" class="qty-input-box" data-i="${i}" data-f="qty">
            <button type="button" class="qty-step-btn" data-step="1" data-i="${i}">+</button>
          </div>

          <div class="cart-line-disc-wrap">
            <span>Disc %:</span>
            <input type="number" min="0" max="100" value="${l.disc || 0}" class="cart-line-disc-input" data-i="${i}" data-f="disc">
          </div>

          <div class="cart-line-total">LKR ${(l.price * l.qty * (1 - (l.disc || 0) / 100)).toFixed(2)}</div>
        </div>
      </div>
    `).join('') || `
      <div class="cart-empty-state">
        <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" fill="none"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
        <span style="font-size:14px; font-weight:800;">Bill is currently empty</span>
        <small style="color:var(--text-muted);">Type any letter to search · Use Arrow Keys & Enter to add items</small>
      </div>
    `;

    $('#posSubtot').textContent = fmt(sub);
    $('#tot').textContent = fmt(tot);
    calcBal();

    if (lastAddedId) {
      const addedEl = $('#lines .cart-line-card.newly-added');
      if (addedEl) addedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  };

  const add = (id, customLine = null) => {
    if (customLine) {
      const servItem = items.find(i => i.IsService || i.ItemType === 'Service') || items[0] || { Id: 1 };
      cart.push({
        id: servItem.Id,
        name: customLine.name,
        price: +customLine.price,
        qty: customLine.qty || 1,
        disc: 0,
        stock: 99999,
        isService: true,
        customPrice: +customLine.price,
        customName: customLine.name
      });
      drawCart(servItem.Id);
      return;
    }

    const it = items.find(i => i.Id === id);
    if (!it) return;
    const isService = !!(it.IsService || it.ItemType === 'Service');

    const pushBatchToCart = (chosenBatch) => {
      const batchId = chosenBatch ? chosenBatch.Id : null;
      const batchNo = chosenBatch ? chosenBatch.BatchNo : null;
      const unitPrice = chosenBatch ? +chosenBatch.SellingPrice : +it.Price;
      const availStock = chosenBatch ? chosenBatch.RemainingQty : it.Stock;

      const l = cart.find(c => c.id === id && (c.batchId || null) === batchId);
      if (!isService && (l ? l.qty : 0) + 1 > availStock) return toast(t('notEnough'), 1);

      if (l) {
        l.qty++;
      } else {
        const promo = getItemActiveDiscount(it, activeDiscounts);
        cart.push({
          id,
          batchId,
          batchNo,
          name: it.Name,
          price: unitPrice,
          qty: 1,
          disc: promo ? promo.pct : 0,
          promoName: promo ? `${promo.icon} ${promo.name}` : null,
          stock: availStock,
          isService: isService
        });
      }
      drawCart(id);
    };

    const batches = (!isService && Array.isArray(it.batches)) ? it.batches : [];
    const distinctPrices = new Set(batches.map(b => +b.SellingPrice));
    if (batches.length > 1 && distinctPrices.size > 1) {
      showBatchPickerModal(it, batches, pushBatchToCart);
      return;
    }
    pushBatchToCart(batches.length >= 1 ? batches[0] : null);
  };

  const togglePrint = () => {
    posAutoPrint = !posAutoPrint;
    localStorage.setItem('kade_pos_autoprint', posAutoPrint ? '1' : '0');
    const btn = $('#posPrintToggle');
    const txt = $('#posPrintToggleText');
    if (btn && txt) {
      btn.className = `print-toggle-btn ${posAutoPrint ? 'active' : ''}`;
      txt.textContent = posAutoPrint ? t('printOn') : t('printOff');
    }
    toast(posAutoPrint ? 'Receipt Auto-Print Enabled' : 'Receipt Auto-Print Disabled');
  };

  $('#posPrintToggle').onclick = togglePrint;

  // Payment Method Switcher (Cash vs Card vs Split)
  document.querySelectorAll('.pay-method-btn').forEach(btn => {
    btn.onclick = () => {
      setPaymentMethod(btn.dataset.meth);
      isNavigatingPayMethod = false;
      updatePayMethodVisual();
    };
  });

  // Filter numeric cash input
  $('#paid').oninput = e => {
    e.target.value = e.target.value.replace(/[^0-9.]/g, '');
    const parts = e.target.value.split('.');
    if (parts.length > 2) e.target.value = parts[0] + '.' + parts.slice(1).join('');
    calcBal();
  };

  if ($('#splitCash')) {
    $('#splitCash').oninput = () => {
      const tot = getTotal();
      let cPort = parseFloat($('#splitCash').value) || 0;
      cPort = Math.min(tot, Math.max(0, cPort));
      $('#splitCard').value = Math.max(0, tot - cPort).toFixed(2);
      calcBal();
    };
  }

  $('#posDiscount').oninput = () => {
    $('#tot').textContent = fmt(getTotal());
    calcBal();
  };

  const checkout = async () => {
    if (!cart.length) return toast(t('cartEmpty'), 1);
    const tot = getTotal();
    const paidInput = $('#paid');
    const rawPaid = paidInput.value.trim();

    let paid = tot;
    let splitCashVal = 0;
    let splitCardVal = 0;

    if (posPaymentMethod === 'Cash') {
      const p = parseFloat(rawPaid);
      if (!rawPaid || isNaN(p) || p < tot) {
        paidInput.classList.remove('input-shake-error');
        void paidInput.offsetWidth;
        paidInput.classList.add('input-shake-error');
        paidInput.focus();
        paidInput.select();
        toast(t('cashRequiredAlert') + ` (LKR ${tot.toFixed(2)})`, 1);
        return;
      }
      paid = p;
    } else if (posPaymentMethod === 'Split') {
      splitCashVal = Math.max(0, parseFloat($('#splitCash')?.value) || 0);
      splitCardVal = Math.max(0, tot - splitCashVal);
      const p = parseFloat(rawPaid);
      if (!rawPaid || isNaN(p) || p < splitCashVal) {
        paidInput.classList.remove('input-shake-error');
        void paidInput.offsetWidth;
        paidInput.classList.add('input-shake-error');
        paidInput.focus();
        paidInput.select();
        toast(`Cash received must be at least the cash portion (LKR ${splitCashVal.toFixed(2)})`, 1);
        return;
      }
      paid = p;
    } else {
      paid = tot;
    }

    const disc = getDiscount();

    try {
      const r = await call('sales:checkout', {
        lines: cart.map(l => ({
          id: l.id,
          batchId: l.batchId || null,
          qty: l.qty,
          disc: l.disc,
          customPrice: l.customPrice,
          customName: l.customName
        })),
        paid,
        paymentMethod: posPaymentMethod,
        billDiscount: disc,
        splitCash: splitCashVal,
        splitCard: splitCardVal
      });
      cart = [];
      receipt(r);
      vPos();
    } catch (e) {
      toast(e.message, 1);
    }
  };

  $('#q').oninput = () => {
    selectedTileIndex = 0;
    drawGrid();
  };

  $('#btnPosReload').onclick = () => showReloadModal(customLine => add(null, customLine));
  $('#btnPosCalc').onclick = () => showPrintServiceCalculator(customLine => add(null, customLine));
  $('#btnPosCustom').onclick = () => showQuickCustomItemModal(customLine => add(null, customLine));
  $('#btnPosReturn').onclick = () => openReturnRefundModal();

  $('#cats').onclick = e => {
    const b = e.target.closest('button');
    if (b) {
      cat = b.dataset.c;
      selectedTileIndex = 0;
      drawGrid();
    }
  };

  $('#grid').onclick = e => {
    const b = e.target.closest('.item-tile');
    if (b) add(+b.dataset.id);
  };

  // Cart event delegation (Steppers, quantity input, discount, deletion)
  $('#lines').onclick = e => {
    const stepBtn = e.target.closest('[data-step]');
    if (stepBtn) {
      const idx = +stepBtn.dataset.i;
      const step = +stepBtn.dataset.step;
      const l = cart[idx];
      if (l) {
        const nextQty = l.qty + step;
        if (nextQty <= 0) {
          cart.splice(idx, 1);
        } else if (l.isService || nextQty <= l.stock) {
          l.qty = nextQty;
        } else {
          toast(t('notEnough'), 1);
        }
        drawCart();
      }
      return;
    }

    const delBtn = e.target.closest('[data-rm]');
    if (delBtn) {
      cart.splice(+delBtn.dataset.rm, 1);
      drawCart();
    }
  };

  $('#lines').onchange = e => {
    const { i, f } = e.target.dataset;
    if (i == null) return;
    const l = cart[i];
    if (!l) return;
    const v = Math.max(f === 'qty' ? 1 : 0, parseFloat(e.target.value) || 0);
    if (f === 'qty') l.qty = l.isService ? Math.floor(v) : Math.min(Math.floor(v), l.stock);
    else l.disc = Math.min(v, 100);
    drawCart();
  };

  $('#pay').onclick = checkout;
  $('#clr').onclick = () => { cart = []; drawCart(); };

  document.querySelectorAll('.quick-cash-btn[data-add]').forEach(btn => {
    btn.onclick = () => {
      const addVal = +btn.dataset.add;
      const curr = parseFloat($('#paid').value) || 0;
      $('#paid').value = (curr + addVal).toFixed(2);
      calcBal();
    };
  });

  $('#qcExact').onclick = () => {
    if (posPaymentMethod === 'Split') {
      $('#paid').value = ($('#splitCash')?.value || '0.00');
    } else {
      $('#paid').value = getTotal().toFixed(2);
    }
    calcBal();
  };

  // Rapid Keyboard Navigation Workflow (Zero F-Keys Required)
  window.onkeydown = e => {
    // Guard: Only run POS keyboard logic when on POS tab and NO modal is open.
    // Also guard against any focused input/textarea inside a modal backdrop.
    const activeEl = document.activeElement;
    const hasModalOpen = !!$('.modal-backdrop');
    const activeInModal = activeEl && activeEl.closest('.modal-backdrop');

    if (tab !== 'pos' || hasModalOpen || activeInModal) return;

    const isOtherInput = activeEl && ['INPUT', 'TEXTAREA'].includes(activeEl.tagName) && activeEl.id !== 'q';

    // 1. NON-F SHORTCUTS (Alt Key Combos for tools)
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
      const k = e.key.toLowerCase();
      if (k === 'l' || k === 'm') {
        e.preventDefault();
        showReloadModal(customLine => add(null, customLine));
        return;
      }
      if (k === 'c') {
        e.preventDefault();
        showPrintServiceCalculator(customLine => add(null, customLine));
        return;
      }
      if (k === 'i' || k === 'k') {
        e.preventDefault();
        showQuickCustomItemModal(customLine => add(null, customLine));
        return;
      }
      if (k === 'r') {
        e.preventDefault();
        openReturnRefundModal();
        return;
      }
      if (k === 'p') {
        e.preventDefault();
        togglePrint();
        return;
      }
    }

    // Fallback F-keys for users whose hardware supports them
    if (e.key === 'F1') {
      e.preventDefault();
      $('#q')?.focus();
      $('#q')?.select();
      isNavigatingGrid = false;
      isNavigatingPayMethod = false;
      updateTileFocus();
      updatePayMethodVisual();
      return;
    }
    if (e.key === 'F2') {
      e.preventDefault();
      showPrintServiceCalculator(customLine => add(null, customLine));
      return;
    }
    if (e.key === 'F3') {
      e.preventDefault();
      showQuickCustomItemModal(customLine => add(null, customLine));
      return;
    }
    if (e.key === 'F4') {
      e.preventDefault();
      openReturnRefundModal();
      return;
    }
    if (e.key === 'F6') {
      e.preventDefault();
      showReloadModal(customLine => add(null, customLine));
      return;
    }
    if (e.key === 'F8') {
      e.preventDefault();
      togglePrint();
      return;
    }

    // 2. TAB KEY: Advance from search/grid to Bill Discount
    if (e.key === 'Tab' && !e.shiftKey) {
      if (!isOtherInput) {
        if (cart.length > 0) {
          e.preventDefault();
          isNavigatingGrid = false;
          isNavigatingPayMethod = false;
          updateTileFocus();
          updatePayMethodVisual();
          const discEl = $('#posDiscount');
          if (discEl) {
            discEl.focus();
            discEl.select();
          }
          return;
        }
      }
    }

    // 3. IF FOCUS IS IN CASH RECEIVED (#paid):
    if (activeEl === $('#paid')) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!$('#paid').value.trim()) {
          if (posPaymentMethod === 'Split') {
            $('#paid').value = ($('#splitCash')?.value || getTotal().toFixed(2));
          } else {
            $('#paid').value = getTotal().toFixed(2);
          }
          calcBal();
        }
        checkout();
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (posPaymentMethod === 'Split') {
          $('#splitCash')?.focus();
          $('#splitCash')?.select();
        } else {
          isNavigatingPayMethod = true;
          $('#payMethodToggle')?.focus();
          updatePayMethodVisual();
        }
        return;
      }
      return; // allow numeric typing in #paid
    }

    // 4. IF FOCUS IS IN SPLIT CASH PORTION (#splitCash):
    if (activeEl === $('#splitCash')) {
      if (e.key === 'Enter') {
        e.preventDefault();
        const paidEl = $('#paid');
        if (paidEl) {
          if (!paidEl.value.trim()) {
            paidEl.value = $('#splitCash').value || '0.00';
          }
          paidEl.focus();
          paidEl.select();
        }
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        isNavigatingPayMethod = true;
        $('#payMethodToggle')?.focus();
        updatePayMethodVisual();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        $('#paid')?.focus();
        $('#paid')?.select();
        return;
      }
      return; // allow numeric typing in #splitCash
    }

    // 5. IF FOCUS IS IN BILL DISCOUNT (#posDiscount):
    if (activeEl === $('#posDiscount')) {
      if (e.key === 'Enter' || e.key === 'ArrowDown') {
        e.preventDefault();
        isNavigatingPayMethod = true;
        isNavigatingGrid = false;
        $('#payMethodToggle')?.focus();
        updatePayMethodVisual();
        return;
      }
      return; // allow numeric typing in #posDiscount
    }

    // 6. IF IN PAYMENT METHOD SELECTION (isNavigatingPayMethod or activeEl is payment button/toggle):
    if (isNavigatingPayMethod || activeEl === $('#payMethodToggle') || activeEl?.classList.contains('pay-method-btn')) {
      const payMethods = ['Cash', 'Card', 'Split'];

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        let idx = payMethods.indexOf(posPaymentMethod);
        idx = (idx - 1 + payMethods.length) % payMethods.length;
        setPaymentMethod(payMethods[idx]);
        isNavigatingPayMethod = true;
        updatePayMethodVisual();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        let idx = payMethods.indexOf(posPaymentMethod);
        idx = (idx + 1) % payMethods.length;
        setPaymentMethod(payMethods[idx]);
        isNavigatingPayMethod = true;
        updatePayMethodVisual();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        isNavigatingPayMethod = false;
        updatePayMethodVisual();

        if (posPaymentMethod === 'Cash') {
          const paidEl = $('#paid');
          if (paidEl) {
            paidEl.focus();
            paidEl.select();
          }
        } else if (posPaymentMethod === 'Card') {
          checkout();
        } else if (posPaymentMethod === 'Split') {
          const spCashEl = $('#splitCash');
          if (spCashEl) {
            spCashEl.focus();
            spCashEl.select();
          }
        }
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        isNavigatingPayMethod = false;
        updatePayMethodVisual();
        const discEl = $('#posDiscount');
        if (discEl) {
          discEl.focus();
          discEl.select();
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        isNavigatingPayMethod = false;
        updatePayMethodVisual();
        if (posPaymentMethod === 'Cash') {
          $('#paid')?.focus();
          $('#paid')?.select();
        } else if (posPaymentMethod === 'Split') {
          $('#splitCash')?.focus();
          $('#splitCash')?.select();
        } else {
          checkout();
        }
        return;
      }
    }

    // 7. IF FOCUS IS IN SEARCH BOX (#q):
    if (activeEl === $('#q')) {
      const qVal = $('#q').value.trim();

      if (e.key === 'Enter') {
        e.preventDefault();
        // Exact barcode match
        const exactBarcode = items.find(it => it.Barcode && it.Barcode === qVal);
        if (exactBarcode) {
          add(exactBarcode.Id);
          $('#q').value = '';
          drawGrid();
          return;
        }

        // First matching item
        const visible = getVisibleItems();
        if (qVal && visible.length) {
          add(visible[0].Id);
          $('#q').value = '';
          drawGrid();
          return;
        }

        // Empty search -> Advance directly to Bill Discount
        if (!qVal) {
          if (cart.length > 0) {
            isNavigatingGrid = false;
            isNavigatingPayMethod = false;
            updateTileFocus();
            updatePayMethodVisual();
            const discEl = $('#posDiscount');
            if (discEl) {
              discEl.focus();
              discEl.select();
            }
          } else {
            toast(t('cartEmpty'), 1);
          }
          return;
        }
      }

      // Arrow Down/Right moves focus into products grid
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        const visible = getVisibleItems();
        if (visible.length) {
          e.preventDefault();
          $('#q').blur();
          isNavigatingGrid = true;
          isNavigatingPayMethod = false;
          selectedTileIndex = 0;
          updateTileFocus();
          updatePayMethodVisual();
        }
        return;
      }
    }

    // 8. IF NAVIGATING PRODUCTS GRID WITH ARROW KEYS:
    if (isNavigatingGrid && !isOtherInput) {
      const visible = getVisibleItems();
      if (!visible.length) return;

      const gridEl = $('#grid');
      const cols = (window.innerWidth <= 1100 ? 4 : 5);

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectedTileIndex = Math.min(selectedTileIndex + 1, visible.length - 1);
        updateTileFocus();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectedTileIndex = Math.max(selectedTileIndex - 1, 0);
        updateTileFocus();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedTileIndex = Math.min(selectedTileIndex + cols, visible.length - 1);
        updateTileFocus();
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (selectedTileIndex < cols) {
          isNavigatingGrid = false;
          const qEl = $('#q');
          if (qEl) { qEl.focus(); qEl.select(); }
          updateTileFocus();
        } else {
          selectedTileIndex = Math.max(selectedTileIndex - cols, 0);
          updateTileFocus();
        }
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        const it = visible[selectedTileIndex];
        if (it) {
          add(it.Id);
        }
        return;
      }

      if (e.key === 'Escape') {
        isNavigatingGrid = false;
        const qEl = $('#q');
        if (qEl) qEl.focus();
        updateTileFocus();
        return;
      }
    }

    // 9. GLOBAL AUTO-TYPE TO SEARCH:
    // Any letter/number key typed outside other inputs instantly focuses #q and searches!
    if (!isOtherInput && !e.ctrlKey && !e.altKey && !e.metaKey) {
      if (e.key.length === 1) { // Single printable character
        const qEl = $('#q');
        if (qEl && activeEl !== qEl) {
          e.preventDefault();
          isNavigatingGrid = false;
          isNavigatingPayMethod = false;
          updateTileFocus();
          updatePayMethodVisual();
          qEl.focus();
          qEl.value = qEl.value + e.key;
          qEl.dispatchEvent(new Event('input'));
        }
      } else if (e.key === 'Backspace') {
        const qEl = $('#q');
        if (qEl && activeEl !== qEl) {
          e.preventDefault();
          isNavigatingGrid = false;
          isNavigatingPayMethod = false;
          updateTileFocus();
          updatePayMethodVisual();
          qEl.focus();
          qEl.value = qEl.value.slice(0, -1);
          qEl.dispatchEvent(new Event('input'));
        }
      }
    }
  };

  drawGrid();
  drawCart();
}

function receipt(r) {
  const settings = r.shopSettings || cachedReceiptSettings || {};

  // Update dedicated thermal print container
  const printArea = document.getElementById('printableReceiptArea');
  if (printArea) {
    printArea.innerHTML = renderStandardReceiptHtml(r, settings);
  }

  // If Auto-Print is enabled, trigger printer immediately
  if (posAutoPrint) {
    window.print();
  }

  // Display receipt modal with live thermal layout
  const m = modal(`
    <div style="display:flex; flex-direction:column; align-items:center;">
      <div style="display:flex; justify-content:space-between; align-items:center; width:100%; margin-bottom:12px;">
        <h3 class="modal-title" style="margin:0;">🧾 ${t('checkout')} Completed</h3>
        <button class="modal-close-x" id="rc">✕</button>
      </div>

      <div style="width:100%; max-height:480px; overflow-y:auto; padding:4px;">
        ${renderStandardReceiptHtml(r, settings)}
      </div>

      <div class="modal-actions" style="margin-top:16px; width:100%;">
        <button class="btn btn-ghost" id="rcBtn">${t('close')} (Enter)</button>
        <button class="btn btn-primary" id="rpBtn">🖨️ ${t('print')}</button>
      </div>
    </div>
  `, true);

  const closeIt = () => {
    m.close();
    const qEl = $('#q');
    if (qEl) qEl.focus();
  };

  m.querySelector('#rc').onclick = closeIt;
  m.querySelector('#rcBtn').onclick = closeIt;
  m.querySelector('#rpBtn').onclick = () => window.print();

  const onKey = e => {
    if (e.key === 'Enter' || e.key === 'Escape') {
      window.removeEventListener('keydown', onKey);
      closeIt();
    }
  };
  window.addEventListener('keydown', onKey);
}

/* ==========================================================================
   VIEW: RECEIPT CUSTOMIZATION & LIVE THERMAL PREVIEW
   ========================================================================== */
async function vReceiptSettings() {
  const s = await call('settings:getReceipt');
  cachedReceiptSettings = s;

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('receiptSettings')}</h2>
        <span class="muted small">Customize store branding, address, phone numbers & live thermal preview</span>
      </div>
      <div style="display:flex; gap:10px;">
        <button class="btn btn-ghost" id="btnTestPrint">🖨️ ${t('printTest')}</button>
        <button class="btn btn-primary" id="btnSaveReceipt">${t('saveReceiptSettings')}</button>
      </div>
    </div>

    <div class="receipt-editor-layout">
      <!-- Left: Configuration Form -->
      <div class="panel-card" style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
          <label class="field-wrap">
            <span class="field-label">${t('shopName')}</span>
            <input id="rShopName" value="${esc(s.shopName)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('shopTagline')}</span>
            <input id="rShopTagline" value="${esc(s.shopTagline)}">
          </label>
          <label class="field-wrap" style="grid-column: 1 / -1;">
            <span class="field-label">${t('shopAddress')}</span>
            <input id="rShopAddress" value="${esc(s.shopAddress)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('shopPhone')}</span>
            <input id="rShopPhone" value="${esc(s.shopPhone)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('shopTaxNo')}</span>
            <input id="rShopTaxNo" value="${esc(s.shopTaxNo)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('receiptHeader')}</span>
            <input id="rReceiptHeader" value="${esc(s.receiptHeader)}">
          </label>
          <label class="field-wrap">
            <span class="field-label">${t('paperWidth')}</span>
            <select id="rPaperWidth">
              <option value="80mm" ${s.receiptPaperWidth === '80mm' ? 'selected' : ''}>80mm Standard Thermal Roll</option>
              <option value="58mm" ${s.receiptPaperWidth === '58mm' ? 'selected' : ''}>58mm Compact Thermal Roll</option>
            </select>
          </label>
          <label class="field-wrap" style="grid-column: 1 / -1;">
            <span class="field-label">${t('receiptFooter')}</span>
            <textarea id="rReceiptFooter" rows="2">${esc(s.receiptFooter)}</textarea>
          </label>
        </div>

        <label style="display:flex; align-items:center; gap:10px; cursor:pointer; padding:8px 0; border-top:1px solid var(--border-card);">
          <input type="checkbox" id="rAutoPrint" ${s.receiptAutoPrint === '1' ? 'checked' : ''} style="width:18px; height:18px;">
          <span style="font-weight:700; font-size:13px;">${t('autoPrintReceipt')}</span>
        </label>
      </div>

      <!-- Right: Live Simulated Thermal Receipt Preview -->
      <div style="display:flex; flex-direction:column; align-items:center; gap:12px;">
        <span class="small muted" style="font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">${t('livePreview')}</span>
        <div id="liveThermalPreviewWrap"></div>
      </div>
    </div>
  `;

  const getFormCfg = () => ({
    shopName: $('#rShopName').value,
    shopTagline: $('#rShopTagline').value,
    shopAddress: $('#rShopAddress').value,
    shopPhone: $('#rShopPhone').value,
    shopTaxNo: $('#rShopTaxNo').value,
    receiptHeader: $('#rReceiptHeader').value,
    receiptFooter: $('#rReceiptFooter').value,
    receiptPaperWidth: $('#rPaperWidth').value,
    receiptAutoPrint: $('#rAutoPrint').checked ? '1' : '0'
  });

  const sampleReceiptData = {
    invoiceNo: 'INV-000042',
    createdAt: new Date().toISOString(),
    cashier: me?.fullName || 'Cashier User',
    lines: [
      { name: 'Atlas CR Book 120 Pgs', qty: 2, price: 260, disc: 0, total: 520 },
      { name: 'Photocopy A4 B/W (Double Sided)', qty: 30, price: 15, disc: 0, total: 450 },
      { name: 'Atlas Chooty Pen (Blue)', qty: 3, price: 40, disc: 0, total: 120 },
      { name: 'Cartoon Anime Rubber Keytag', qty: 1, price: 150, disc: 0, total: 150 }
    ],
    subtotal: 1240,
    discount: 40,
    total: 1200,
    paid: 1500,
    balance: 300,
    paymentMethod: 'Cash'
  };

  const updatePreview = () => {
    const cfg = getFormCfg();
    $('#liveThermalPreviewWrap').innerHTML = renderStandardReceiptHtml(sampleReceiptData, cfg);
  };

  updatePreview();

  $('#rShopName').oninput = updatePreview;
  $('#rShopTagline').oninput = updatePreview;
  $('#rShopAddress').oninput = updatePreview;
  $('#rShopPhone').oninput = updatePreview;
  $('#rShopTaxNo').oninput = updatePreview;
  $('#rReceiptHeader').oninput = updatePreview;
  $('#rReceiptFooter').oninput = updatePreview;
  $('#rPaperWidth').onchange = updatePreview;
  $('#rAutoPrint').onchange = updatePreview;

  $('#btnTestPrint').onclick = () => {
    const cfg = getFormCfg();
    const container = document.getElementById('printableReceiptArea');
    if (container) {
      container.innerHTML = renderStandardReceiptHtml(sampleReceiptData, cfg);
      window.print();
    }
  };

  $('#btnSaveReceipt').onclick = async () => {
    try {
      const cfg = getFormCfg();
      await call('settings:saveReceipt', cfg);
      cachedReceiptSettings = cfg;
      posAutoPrint = cfg.receiptAutoPrint === '1';
      localStorage.setItem('kade_pos_autoprint', posAutoPrint ? '1' : '0');
      toast(t('saved'));
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

/* ==========================================================================
   VIEW: SEASONAL & PROMOTIONAL DISCOUNTS
   ========================================================================== */
const SEASON_PRESETS = [
  { tag: 'Christmas', icon: '🎄', name: 'Christmas Season Sale', pct: 15, notes: 'Holiday & Gift Season Discount' },
  { tag: 'Avurudu', icon: '☀️', name: 'Sinhala & Tamil New Year Offer', pct: 10, notes: 'Avurudu Festive Season Sale' },
  { tag: 'Back to School', icon: '🎒', name: 'Back to School Promo', pct: 12, notes: 'School Books & Stationery Offer' },
  { tag: 'Vesak', icon: '🏮', name: 'Vesak & Poson Special', pct: 10, notes: 'Vesak Season Special Discount' },
  { tag: 'Clearance', icon: '🏷️', name: 'Stock Clearance Sale', pct: 25, notes: 'End of Season Clearance' },
  { tag: 'Custom', icon: '✨', name: '', pct: 10, notes: '' }
];

function getDiscountStatus(d, now = new Date()) {
  if (!d.Active) return { key: 'paused', label: 'PAUSED / OFF', cls: 'warn', dot: '⏸️' };
  if (d.StartDate && new Date(d.StartDate) > now) return { key: 'scheduled', label: 'SCHEDULED', cls: 'info', dot: '🕒' };
  if (d.EndDate && new Date(d.EndDate) < now) return { key: 'expired', label: 'EXPIRED', cls: 'bad', dot: '⌛' };
  return { key: 'active', label: 'ACTIVE NOW', cls: 'ok', dot: '🟢' };
}

function fmtDiscountDateRange(d) {
  const f = (v) => {
    if (!v) return '';
    const dt = new Date(v);
    if (isNaN(dt.getTime())) return '';
    return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };
  const s = f(d.StartDate);
  const e = f(d.EndDate);
  if (!s && !e) return '♾️ Always valid while ON';
  if (s && e) return `📅 ${s} → ${e}`;
  if (s) return `📅 From ${s} onwards`;
  return `📅 Until ${e}`;
}

async function vDiscounts() {
  const [discountsList, allItems, allCats] = await Promise.all([
    call('discounts:list'),
    call('items:list'),
    call('categories:list').catch(() => [])
  ]);

  let filterStatus = 'all';
  let searchQ = '';

  const renderPage = () => {
    const now = new Date();
    const withStatus = discountsList.map(d => ({ ...d, _st: getDiscountStatus(d, now) }));
    const counts = {
      all: withStatus.length,
      active: withStatus.filter(d => d._st.key === 'active').length,
      scheduled: withStatus.filter(d => d._st.key === 'scheduled').length,
      paused: withStatus.filter(d => d._st.key === 'paused').length,
      expired: withStatus.filter(d => d._st.key === 'expired').length
    };

    const filtered = withStatus.filter(d => {
      if (filterStatus !== 'all' && d._st.key !== filterStatus) return false;
      if (searchQ.trim()) {
        const q = searchQ.trim().toLowerCase();
        const hay = `${d.Name} ${d.SeasonTag || ''} ${d.Notes || ''} ${(d.targetCategories || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const itemMap = new Map(allItems.map(i => [i.Id, i]));

    $('#view').innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
        <div>
          <h2 style="margin:0; font-size:22px; font-weight:800;">🏷️ ${t('discountsTitle')}</h2>
          <span class="muted small">${t('discountsSub')}</span>
        </div>
        <button class="btn btn-primary" id="btnNewDiscount">${t('addDiscount')}</button>
      </div>

      <!-- KPI Cards -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:14px; margin-bottom:20px;">
        <div class="panel-card" style="display:flex; flex-direction:column; gap:6px; border-left:4px solid #10b981;">
          <span class="muted small" style="text-transform:uppercase; font-weight:800;">🟢 Active Right Now</span>
          <h3 style="margin:0; font-size:24px; font-weight:900; color:#10b981;">${counts.active}</h3>
          <small class="muted">Auto-applying in POS</small>
        </div>
        <div class="panel-card" style="display:flex; flex-direction:column; gap:6px; border-left:4px solid #6366f1;">
          <span class="muted small" style="text-transform:uppercase; font-weight:800;">🕒 Scheduled</span>
          <h3 style="margin:0; font-size:24px; font-weight:900; color:#6366f1;">${counts.scheduled}</h3>
          <small class="muted">Starts on future date</small>
        </div>
        <div class="panel-card" style="display:flex; flex-direction:column; gap:6px; border-left:4px solid #f59e0b;">
          <span class="muted small" style="text-transform:uppercase; font-weight:800;">⏸️ Paused (OFF)</span>
          <h3 style="margin:0; font-size:24px; font-weight:900; color:#f59e0b;">${counts.paused}</h3>
          <small class="muted">Saved for next season</small>
        </div>
        <div class="panel-card" style="display:flex; flex-direction:column; gap:6px; border-left:4px solid var(--brand);">
          <span class="muted small" style="text-transform:uppercase; font-weight:800;">🏷️ Total Campaigns</span>
          <h3 style="margin:0; font-size:24px; font-weight:900;">${counts.all}</h3>
          <small class="muted">All saved discount rules</small>
        </div>
      </div>

      <!-- Quick Seasonal Templates Bar -->
      <div class="panel-card" style="margin-bottom:20px; padding:16px 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <strong style="font-size:13.5px;">✨ Quick Create Seasonal Campaign</strong>
          <small class="muted">Click a season template to pre-fill and customize</small>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${SEASON_PRESETS.map((p, idx) => `
            <button type="button" class="btn btn-sm btn-ghost season-preset-btn" data-preset="${idx}" style="border-radius:99px;">
              <span>${p.icon}</span>
              <span>${p.tag === 'Custom' ? 'Custom Campaign' : p.name}</span>
              ${p.tag !== 'Custom' ? `<span class="pill info" style="font-size:10px; padding:2px 7px;">${p.pct}%</span>` : ''}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Filter Tabs & Search -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
        <div class="discount-filter-tabs">
          <button type="button" class="disc-tab-btn ${filterStatus === 'all' ? 'active' : ''}" data-st="all">All (${counts.all})</button>
          <button type="button" class="disc-tab-btn ${filterStatus === 'active' ? 'active' : ''}" data-st="active">🟢 Active (${counts.active})</button>
          <button type="button" class="disc-tab-btn ${filterStatus === 'scheduled' ? 'active' : ''}" data-st="scheduled">🕒 Scheduled (${counts.scheduled})</button>
          <button type="button" class="disc-tab-btn ${filterStatus === 'paused' ? 'active' : ''}" data-st="paused">⏸️ Paused (${counts.paused})</button>
          <button type="button" class="disc-tab-btn ${filterStatus === 'expired' ? 'active' : ''}" data-st="expired">⌛ Expired (${counts.expired})</button>
        </div>
        <div style="min-width:240px; flex:0 1 320px;">
          <input id="txtDiscSearch" value="${esc(searchQ)}" placeholder="Search campaigns, seasons, categories..." style="width:100%; padding:9px 14px; border-radius:10px; border:1.5px solid var(--border-card); background:var(--bg-card); color:var(--text-main);">
        </div>
      </div>

      <!-- Discounts List Grid -->
      ${filtered.length ? `
        <div class="discounts-grid">
          ${filtered.map(d => {
            const st = d._st;
            let scopeHtml = '';
            if (d.Scope === 'All') {
              scopeHtml = `<span class="disc-scope-pill all">🌐 Entire Store (All Items)</span>`;
            } else if (d.Scope === 'Category') {
              const cats = d.targetCategories || [];
              scopeHtml = `
                <div class="disc-target-list">
                  <span class="disc-scope-pill cat">📁 Categories (${cats.length}):</span>
                  ${cats.slice(0, 5).map(c => `<span class="disc-mini-chip">${catIcon(c)} ${esc(c)}</span>`).join('')}
                  ${cats.length > 5 ? `<span class="disc-mini-chip">+${cats.length - 5} more</span>` : ''}
                </div>
              `;
            } else {
              const ids = d.targetItemIds || [];
              const names = ids.map(id => itemMap.get(id)?.Name).filter(Boolean);
              scopeHtml = `
                <div class="disc-target-list">
                  <span class="disc-scope-pill items">📦 Specific Items (${ids.length}):</span>
                  ${names.slice(0, 4).map(n => `<span class="disc-mini-chip">${esc(n)}</span>`).join('')}
                  ${names.length > 4 ? `<span class="disc-mini-chip">+${names.length - 4} more</span>` : ''}
                </div>
              `;
            }

            return `
              <div class="discount-card ${st.key === 'paused' ? 'is-paused' : ''} ${st.key === 'active' ? 'is-active' : ''}">
                <div class="discount-card-head">
                  <div style="display:flex; align-items:center; gap:12px; min-width:0;">
                    <div class="discount-icon-badge">${esc(d.Icon || '🏷️')}</div>
                    <div style="min-width:0;">
                      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <h3 style="margin:0; font-size:16px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(d.Name)}</h3>
                        <span class="pill ${st.cls}" style="font-size:10px; font-weight:800;">${st.dot} ${st.label}</span>
                      </div>
                      <small class="muted">${esc(d.SeasonTag || 'Seasonal')} ${d.Notes ? `· ${esc(d.Notes)}` : ''}</small>
                    </div>
                  </div>
                  <div class="discount-pct-badge">-${d.DiscountPct}%</div>
                </div>

                <div class="discount-card-body">
                  ${scopeHtml}
                  <div class="discount-date-row">
                    <span>${fmtDiscountDateRange(d)}</span>
                  </div>
                </div>

                <div class="discount-card-foot">
                  <label class="disc-switch-label" title="${d.Active ? 'Turn OFF (keep saved)' : 'Turn ON'}">
                    <input type="checkbox" class="disc-toggle-chk" data-id="${d.Id}" ${d.Active ? 'checked' : ''} style="display:none;">
                    <span class="disc-switch-track ${d.Active ? 'on' : ''}">
                      <span class="disc-switch-thumb"></span>
                    </span>
                    <span style="font-size:12.5px; font-weight:700;">${d.Active ? 'ON' : 'OFF'}</span>
                  </label>

                  <div style="display:flex; gap:8px;">
                    <button type="button" class="btn btn-sm btn-ghost btn-edit-disc" data-id="${d.Id}">✏️ Edit</button>
                    <button type="button" class="btn btn-sm btn-ghost btn-del-disc" data-id="${d.Id}" style="color:var(--danger);">🗑️ Delete</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="panel-card" style="text-align:center; padding:48px 24px;">
          <div style="font-size:40px; margin-bottom:10px;">🏷️</div>
          <h3 style="margin:0 0 6px;">No discounts found</h3>
          <p class="muted" style="margin:0 0 16px;">Create a seasonal discount for Christmas, Sinhala & Tamil Avurudu, Back to School, or specific items & categories.</p>
          <button class="btn btn-primary" id="btnEmptyNewDisc">${t('addDiscount')}</button>
        </div>
      `}
    `;

    // Wire events
    const openCreate = (preset = null) => openDiscountModal(null, preset, allItems, allCats, vDiscounts);
    const btnNew = $('#btnNewDiscount');
    if (btnNew) btnNew.onclick = () => openCreate(null);
    const btnEmptyNew = $('#btnEmptyNewDisc');
    if (btnEmptyNew) btnEmptyNew.onclick = () => openCreate(null);

    document.querySelectorAll('.season-preset-btn').forEach(btn => {
      btn.onclick = () => openCreate(SEASON_PRESETS[parseInt(btn.dataset.preset, 10)]);
    });

    document.querySelectorAll('.disc-tab-btn').forEach(btn => {
      btn.onclick = () => { filterStatus = btn.dataset.st; renderPage(); };
    });

    const searchInp = $('#txtDiscSearch');
    if (searchInp) {
      searchInp.oninput = (e) => {
        searchQ = e.target.value;
        const pos = searchInp.selectionStart;
        renderPage();
        const nextInp = $('#txtDiscSearch');
        if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(pos, pos); }
      };
    }

    document.querySelectorAll('.disc-toggle-chk').forEach(chk => {
      chk.onchange = async () => {
        const id = parseInt(chk.dataset.id, 10);
        try {
          await call('discounts:toggle', { id, active: chk.checked });
          toast(chk.checked ? 'Discount turned ON!' : 'Discount turned OFF (saved for later).');
          await vDiscounts();
        } catch (err) {
          toast(err.message, 1);
          await vDiscounts();
        }
      };
    });

    document.querySelectorAll('.btn-edit-disc').forEach(btn => {
      btn.onclick = () => {
        const id = parseInt(btn.dataset.id, 10);
        const found = discountsList.find(x => x.Id === id);
        if (found) openDiscountModal(found, null, allItems, allCats, vDiscounts);
      };
    });

    document.querySelectorAll('.btn-del-disc').forEach(btn => {
      btn.onclick = async () => {
        const id = parseInt(btn.dataset.id, 10);
        const found = discountsList.find(x => x.Id === id);
        if (!confirm(`Delete discount "${found?.Name || ''}" permanently? (Tip: You can also just switch it OFF to keep it for next year.)`)) return;
        try {
          await call('discounts:delete', { id });
          toast('Discount deleted.');
          await vDiscounts();
        } catch (err) {
          toast(err.message, 1);
        }
      };
    });
  };

  renderPage();
}

function openDiscountModal(existing = null, preset = null, allItems = [], allCats = [], onSaved = null) {
  const isEdit = !!existing;
  const initName = existing ? existing.Name : (preset?.name || '');
  const initTag = existing ? (existing.SeasonTag || 'Seasonal') : (preset?.tag || 'Seasonal');
  const initIcon = existing ? (existing.Icon || '🏷️') : (preset?.icon || '🏷️');
  const initPct = existing ? existing.DiscountPct : (preset?.pct || 10);
  const initScope = existing ? existing.Scope : 'Items';
  const initNotes = existing ? (existing.Notes || '') : (preset?.notes || '');
  const initActive = existing ? !!existing.Active : true;

  const toDateInput = (val) => {
    if (!val) return '';
    const d = new Date(val);
    if (isNaN(d.getTime())) return '';
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };

  const initStart = existing ? toDateInput(existing.StartDate) : '';
  const initEnd = existing ? toDateInput(existing.EndDate) : '';

  const selectedCats = new Set(existing?.targetCategories || []);
  const selectedItemIds = new Set(existing?.targetItemIds || []);

  // Unique category list from Categories table + Items
  const catNames = Array.from(new Set([
    ...allCats.map(c => c.Name),
    ...allItems.map(i => i.Category).filter(Boolean)
  ])).sort();

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal-card" id="discountFormModal" style="max-width:740px; width:95vw; max-height:90vh; overflow-y:auto;">
      <div class="modal-head">
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:24px;" id="discModalEmojiPreview">${esc(initIcon)}</span>
          <div>
            <h3 style="margin:0;">${isEdit ? 'Edit Seasonal / Promotional Discount' : 'Create Seasonal / Promotional Discount'}</h3>
            <small class="muted">Apply percentage discount by item, category, or entire store</small>
          </div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" id="btnCloseDiscModal">✕</button>
      </div>

      <form id="discountForm" style="display:flex; flex-direction:column; gap:14px; margin-top:14px;">
        <!-- Season Presets Strip -->
        <div>
          <label class="form-label" style="font-size:11.5px; font-weight:800; text-transform:uppercase;">Season / Occasion Preset</label>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:4px;">
            ${SEASON_PRESETS.map((p, idx) => `
              <button type="button" class="btn btn-sm btn-ghost modal-season-chip" data-idx="${idx}" style="border-radius:99px; font-size:12px;">
                ${p.icon} ${p.tag}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Name, Icon, Discount % -->
        <div style="display:grid; grid-template-columns: 76px 1fr 130px; gap:10px;">
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Badge</label>
            <select id="discIcon" style="width:100%; height:40px; font-size:18px; text-align:center;">
              ${['🎄', '☀️', '🎒', '🏮', '🏷️', '🎉', '🎁', '🛍️', '⚡', '✨', '📚', '✏️'].map(em =>
                `<option value="${em}" ${em === initIcon ? 'selected' : ''}>${em}</option>`
              ).join('')}
            </select>
          </div>
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Campaign / Discount Name *</label>
            <input id="discName" type="text" required value="${esc(initName)}" placeholder="e.g. Christmas Sale 2026, Avurudu Offer">
          </div>
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Discount (%) *</label>
            <input id="discPct" type="number" min="0.1" max="100" step="0.1" required value="${initPct}" style="font-weight:800; color:var(--brand);">
          </div>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Season Tag</label>
            <input id="discSeasonTag" type="text" value="${esc(initTag)}" placeholder="e.g. Christmas, Avurudu, Clearance">
          </div>
          <div>
            <label class="form-label" style="font-size:12px; font-weight:700;">Notes (Optional)</label>
            <input id="discNotes" type="text" value="${esc(initNotes)}" placeholder="Short description for staff">
          </div>
        </div>

        <!-- Scope Selector -->
        <div>
          <label class="form-label" style="font-size:12px; font-weight:700;">Applies To *</label>
          <div class="disc-scope-selector">
            <label class="disc-scope-opt ${initScope === 'Items' ? 'active' : ''}">
              <input type="radio" name="discScope" value="Items" ${initScope === 'Items' ? 'checked' : ''}>
              <span>📦 Specific Items (Item by Item)</span>
            </label>
            <label class="disc-scope-opt ${initScope === 'Category' ? 'active' : ''}">
              <input type="radio" name="discScope" value="Category" ${initScope === 'Category' ? 'checked' : ''}>
              <span>📁 By Category</span>
            </label>
            <label class="disc-scope-opt ${initScope === 'All' ? 'active' : ''}">
              <input type="radio" name="discScope" value="All" ${initScope === 'All' ? 'checked' : ''}>
              <span>🌐 Entire Store</span>
            </label>
          </div>
        </div>

        <!-- Item-by-Item Picker -->
        <div id="discItemsPanel" class="${initScope === 'Items' ? '' : 'hide'}" style="border:1.5px solid var(--border-card); border-radius:12px; padding:12px; background:var(--bg-card-subtle);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <strong style="font-size:13px;">Select Products / Services (<span id="discSelItemCount">${selectedItemIds.size}</span> selected)</strong>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscSelectAllItems">Select Visible</button>
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscClearItems">Clear All</button>
            </div>
          </div>
          <div style="display:grid; grid-template-columns: 1fr 170px; gap:8px; margin-bottom:10px;">
            <input id="discItemSearch" type="text" placeholder="Search item name or barcode...">
            <select id="discItemCatFilter">
              <option value="All">All Categories</option>
              ${catNames.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div id="discItemsList" style="max-height:220px; overflow-y:auto; display:flex; flex-direction:column; gap:5px;"></div>
        </div>

        <!-- Category Picker -->
        <div id="discCatsPanel" class="${initScope === 'Category' ? '' : 'hide'}" style="border:1.5px solid var(--border-card); border-radius:12px; padding:12px; background:var(--bg-card-subtle);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="font-size:13px;">Select Categories (<span id="discSelCatCount">${selectedCats.size}</span> selected)</strong>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscSelectAllCats">Select All</button>
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscClearCats">Clear</button>
            </div>
          </div>
          <div id="discCatsGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(180px, 1fr)); gap:8px;">
            ${catNames.map(c => {
              const cnt = allItems.filter(i => i.Category === c).length;
              const checked = selectedCats.has(c);
              return `
                <label class="disc-cat-check-card ${checked ? 'checked' : ''}">
                  <input type="checkbox" class="disc-cat-cb" value="${esc(c)}" ${checked ? 'checked' : ''}>
                  <span>${catIcon(c)} <b>${esc(c)}</b></span>
                  <small class="muted">(${cnt})</small>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Optional Time Range -->
        <div style="border:1.5px solid var(--border-card); border-radius:12px; padding:12px; background:var(--bg-card-subtle);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <div>
              <strong style="font-size:13px;">📅 Valid Time Range (Optional)</strong>
              <div class="muted" style="font-size:11.5px;">Leave empty if you want this discount valid whenever turned ON</div>
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-ghost disc-date-quick" data-days="7">7 Days</button>
              <button type="button" class="btn btn-sm btn-ghost disc-date-quick" data-days="14">14 Days</button>
              <button type="button" class="btn btn-sm btn-ghost disc-date-quick" data-days="30">30 Days</button>
              <button type="button" class="btn btn-sm btn-ghost" id="btnDiscClearDates">Clear (Always Valid)</button>
            </div>
          </div>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
            <div>
              <label class="form-label" style="font-size:12px;">Valid From (Start Date)</label>
              <input id="discStartDate" type="date" value="${initStart}">
            </div>
            <div>
              <label class="form-label" style="font-size:12px;">Valid Until (End Date)</label>
              <input id="discEndDate" type="date" value="${initEnd}">
            </div>
          </div>
        </div>

        <!-- Active Toggle & Actions -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-top:6px;">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:700; font-size:13.5px;">
            <input type="checkbox" id="discActive" ${initActive ? 'checked' : ''} style="width:18px; height:18px; accent-color:var(--brand);">
            <span>Discount is ON (Active)</span>
          </label>
          <div style="display:flex; gap:10px;">
            <button type="button" class="btn btn-ghost" id="btnCancelDiscModal">Cancel</button>
            <button type="submit" class="btn btn-primary" id="btnSaveDisc">${isEdit ? '💾 Update Discount' : '✅ Save Discount'}</button>
          </div>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(backdrop);

  const closeModal = () => backdrop.remove();
  $('#btnCloseDiscModal').onclick = closeModal;
  $('#btnCancelDiscModal').onclick = closeModal;
  backdrop.onclick = (e) => { if (e.target === backdrop) closeModal(); };

  // Icon preview sync
  $('#discIcon').onchange = (e) => { $('#discModalEmojiPreview').textContent = e.target.value; };

  // Season preset chips inside modal
  backdrop.querySelectorAll('.modal-season-chip').forEach(btn => {
    btn.onclick = () => {
      const p = SEASON_PRESETS[parseInt(btn.dataset.idx, 10)];
      if (!p) return;
      $('#discIcon').value = p.icon;
      $('#discModalEmojiPreview').textContent = p.icon;
      $('#discSeasonTag').value = p.tag;
      if (p.name) $('#discName').value = p.name;
      if (p.pct) $('#discPct').value = p.pct;
      if (p.notes) $('#discNotes').value = p.notes;
      renderItemsList();
    };
  });

  // Scope switching
  const getScope = () => backdrop.querySelector('input[name="discScope"]:checked')?.value || 'Items';
  backdrop.querySelectorAll('input[name="discScope"]').forEach(r => {
    r.onchange = () => {
      const sc = getScope();
      backdrop.querySelectorAll('.disc-scope-opt').forEach(el => {
        el.classList.toggle('active', el.querySelector('input').value === sc);
      });
      $('#discItemsPanel').classList.toggle('hide', sc !== 'Items');
      $('#discCatsPanel').classList.toggle('hide', sc !== 'Category');
    };
  });

  // Render item-by-item list with live discounted price preview
  const getFilteredPickerItems = () => {
    const q = ($('#discItemSearch')?.value || '').trim().toLowerCase();
    const cf = $('#discItemCatFilter')?.value || 'All';
    return allItems.filter(it => {
      if (cf !== 'All' && it.Category !== cf) return false;
      if (q && !it.Name.toLowerCase().includes(q) && !(it.Barcode || '').toLowerCase().includes(q)) return false;
      return true;
    });
  };

  const renderItemsList = () => {
    const pct = Math.min(100, Math.max(0, parseFloat($('#discPct')?.value) || 0));
    const list = getFilteredPickerItems();
    $('#discSelItemCount').textContent = selectedItemIds.size;
    $('#discItemsList').innerHTML = list.slice(0, 120).map(it => {
      const checked = selectedItemIds.has(it.Id);
      const discPrice = Math.round(it.Price * (1 - pct / 100) * 100) / 100;
      return `
        <label class="disc-item-pick-row ${checked ? 'checked' : ''}">
          <input type="checkbox" class="disc-item-cb" value="${it.Id}" ${checked ? 'checked' : ''}>
          <div style="flex:1; min-width:0;">
            <div style="font-weight:700; font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(it.Name)}</div>
            <small class="muted">${esc(it.Category)}</small>
          </div>
          <div style="text-align:right; font-size:12px;">
            <span class="muted" style="text-decoration:line-through; margin-right:5px;">${fmt(it.Price)}</span>
            <b style="color:#10b981;">${fmt(discPrice)}</b>
          </div>
        </label>
      `;
    }).join('') || `<div class="muted" style="padding:16px; text-align:center;">No matching items found.</div>`;

    backdrop.querySelectorAll('.disc-item-cb').forEach(cb => {
      cb.onchange = () => {
        const id = parseInt(cb.value, 10);
        if (cb.checked) selectedItemIds.add(id);
        else selectedItemIds.delete(id);
        cb.closest('.disc-item-pick-row').classList.toggle('checked', cb.checked);
        $('#discSelItemCount').textContent = selectedItemIds.size;
      };
    });
  };

  renderItemsList();
  $('#discItemSearch').oninput = renderItemsList;
  $('#discItemCatFilter').onchange = renderItemsList;
  $('#discPct').oninput = renderItemsList;

  $('#btnDiscSelectAllItems').onclick = () => {
    getFilteredPickerItems().forEach(it => selectedItemIds.add(it.Id));
    renderItemsList();
  };
  $('#btnDiscClearItems').onclick = () => {
    selectedItemIds.clear();
    renderItemsList();
  };

  // Category checkboxes
  const syncCatCount = () => {
    selectedCats.clear();
    backdrop.querySelectorAll('.disc-cat-cb').forEach(cb => {
      if (cb.checked) selectedCats.add(cb.value);
      cb.closest('.disc-cat-check-card').classList.toggle('checked', cb.checked);
    });
    $('#discSelCatCount').textContent = selectedCats.size;
  };
  backdrop.querySelectorAll('.disc-cat-cb').forEach(cb => { cb.onchange = syncCatCount; });
  $('#btnDiscSelectAllCats').onclick = () => {
    backdrop.querySelectorAll('.disc-cat-cb').forEach(cb => { cb.checked = true; });
    syncCatCount();
  };
  $('#btnDiscClearCats').onclick = () => {
    backdrop.querySelectorAll('.disc-cat-cb').forEach(cb => { cb.checked = false; });
    syncCatCount();
  };

  // Quick date range buttons
  backdrop.querySelectorAll('.disc-date-quick').forEach(btn => {
    btn.onclick = () => {
      const days = parseInt(btn.dataset.days, 10);
      const start = new Date();
      const end = new Date();
      end.setDate(end.getDate() + days);
      $('#discStartDate').value = toDateInput(start);
      $('#discEndDate').value = toDateInput(end);
    };
  });
  $('#btnDiscClearDates').onclick = () => {
    $('#discStartDate').value = '';
    $('#discEndDate').value = '';
  };

  // Submit
  $('#discountForm').onsubmit = async (e) => {
    e.preventDefault();
    const scope = getScope();
    const payload = {
      id: existing?.Id || null,
      name: $('#discName').value.trim(),
      seasonTag: $('#discSeasonTag').value.trim() || 'Seasonal',
      icon: $('#discIcon').value,
      discountPct: parseFloat($('#discPct').value),
      scope,
      targetCategories: scope === 'Category' ? Array.from(selectedCats) : [],
      targetItemIds: scope === 'Items' ? Array.from(selectedItemIds) : [],
      startDate: $('#discStartDate').value || null,
      endDate: $('#discEndDate').value || null,
      active: $('#discActive').checked,
      notes: $('#discNotes').value.trim()
    };

    const btn = $('#btnSaveDisc');
    try {
      btn.disabled = true;
      btn.textContent = '⏳ Saving…';
      await call('discounts:save', payload);
      toast(isEdit ? '✅ Discount updated!' : '✅ Discount created!');
      closeModal();
      if (onSaved) await onSaved();
    } catch (err) {
      toast(err.message, 1);
      btn.disabled = false;
      btn.innerHTML = isEdit ? '💾 Update Discount' : '✅ Save Discount';
    }
  };

  setTimeout(() => { $('#discName')?.focus(); }, 60);
}

/* ==========================================================================
   VIEW: AUTOMATED HOURLY DATABASE BACKUP & DATA PROTECTION
   ========================================================================== */
async function vBackup() {
  const info = await call('backup:getInfo');

  function fmtBytes(bytes) {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  function fmtTime(isoStr) {
    if (!isoStr) return 'Never executed';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    const diffMin = Math.round((Date.now() - d.getTime()) / 60000);
    let rel = '';
    if (diffMin < 1) rel = 'Just now';
    else if (diffMin < 60) rel = `${diffMin}m ago`;
    else {
      const h = Math.floor(diffMin / 60);
      const m = diffMin % 60;
      rel = `${h}h ${m}m ago`;
    }
    return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} (${rel})`;
  }

  const hasToday = Boolean(info.todayFile);

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('backupTitle')}</h2>
        <span class="muted small">${t('backupSub')}</span>
      </div>
      <div style="display:flex; gap:10px;">
        <button class="btn btn-ghost" id="btnOpenFolderHead">📂 ${t('openFolder')}</button>
        <button class="btn btn-primary" id="btnBackupNowHead">⚡ ${t('backupNow')}</button>
      </div>
    </div>

    <!-- Top KPI Stat Cards -->
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:20px;">
      <div class="panel-card" style="display:flex; flex-direction:column; gap:6px;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">⏱️ Auto-Backup Schedule</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <h3 style="margin:0; font-size:18px; font-weight:800;">Every 1 Hour</h3>
          <span class="pill ok" style="font-size:10px; font-weight:800;">ACTIVE</span>
        </div>
        <small class="muted">Runs automatically in background</small>
      </div>

      <div class="panel-card" style="display:flex; flex-direction:column; gap:6px;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">📅 Retention Strategy</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <h3 style="margin:0; font-size:18px; font-weight:800;">1 File Per Day</h3>
          <span class="pill info" style="font-size:10px; font-weight:800;">HOURLY UPDATE</span>
        </div>
        <small class="muted">Updated & overwritten every hour</small>
      </div>

      <div class="panel-card" style="display:flex; flex-direction:column; gap:6px;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">🕒 Last Backup Time</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <h3 style="margin:0; font-size:14px; font-weight:800; color:var(--text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${info.lastBackupTime ? fmtTime(info.lastBackupTime) : 'Pending first hourly run'}
          </h3>
        </div>
        <small class="muted">${info.lastBackupStatus === 'Success' ? '✓ Backup successful' : 'Status: ' + (info.lastBackupStatus || 'Ready')}</small>
      </div>

      <div class="panel-card" style="display:flex; flex-direction:column; gap:6px;">
        <span class="muted small" style="text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">💾 Today's File Size</span>
        <div style="display:flex; align-items:center; gap:8px;">
          <h3 style="margin:0; font-size:18px; font-weight:800; color:var(--brand);">
            ${hasToday ? fmtBytes(info.todayFileSize) : '0 B'}
          </h3>
          <span class="pill ${hasToday ? 'ok' : 'warn'}" style="font-size:10px; font-weight:800;">
            ${hasToday ? (info.todayFileType || 'Active') : 'PENDING'}
          </span>
        </div>
        <small class="muted">${hasToday ? info.todayFile : 'Will generate on next cycle'}</small>
      </div>
    </div>

    <!-- Backup Storage Directory Selector -->
    <div class="panel-card" style="margin-bottom:20px;">
      <div class="panel-header-row" style="margin-bottom:12px;">
        <div>
          <h3 class="panel-heading" style="margin:0; font-size:16px;">📁 ${t('backupPathLabel')}</h3>
          <small class="muted">Select any local partition, Documents folder, or USB drive destination</small>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-sm btn-ghost" id="btnOpenFolderRow">📂 ${t('openFolder')}</button>
          <button class="btn btn-sm btn-primary" id="btnBrowseFolderRow">${t('browseFolder')}</button>
        </div>
      </div>

      <div style="display:flex; gap:10px; align-items:center; margin-bottom:14px; flex-wrap:wrap;">
        <div style="flex:1; min-width:280px;">
          <input id="txtBackupPath" value="${esc(info.backupPath)}" style="width:100%; font-family:monospace; font-size:13px; font-weight:600; padding:10px 14px; background:var(--bg-card-subtle); border:1px solid var(--border-card); border-radius:8px;">
        </div>
        <button class="btn btn-secondary btn-sm" id="btnSavePath">${t('savePath')}</button>
      </div>

      <div style="padding:12px 16px; border-radius:10px; background:radial-gradient(ellipse at top left, rgba(91,82,249,0.08), transparent 70%); border:1px solid rgba(91,82,249,0.2); font-size:12.5px; line-height:1.6;">
        <b>💡 How Hourly Database Protection Works:</b>
        <ul style="margin:6px 0 0; padding-left:18px; color:var(--text-muted);">
          <li><b>One File Per Day:</b> Rather than creating 24 separate files every single day and consuming storage space, the system saves exactly <b>one file per day</b> (e.g., <code>BookShop_Backup_${info.todayDate}.bak</code> or <code>.json</code>).</li>
          <li><b>Updated Hourly:</b> Every hour, the system updates this exact file with your latest inventory changes, sales receipts, and user activity.</li>
          <li><b>Dual-Safe Storage:</b> Performs both native SQL Server <code>.bak</code> backups and structured JSON database exports to ensure your data is 100% portable and protected across operating systems.</li>
        </ul>
      </div>
    </div>

    <!-- Today's Active Daily Backup Card -->
    <div class="panel-card" style="margin-bottom:20px; border-left:4px solid ${hasToday ? 'var(--accent-lime)' : 'var(--accent-amber)'};">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:24px;">${hasToday ? '🟢' : '🟡'}</span>
          <div>
            <h3 style="margin:0; font-size:16px; font-weight:800;">
              ${hasToday ? "Today's Active Daily Backup Is Up To Date" : "Today's First Backup Pending"}
            </h3>
            <span class="muted small">
              ${hasToday 
                ? `Last updated ${fmtTime(info.todayFileMtime)} · Overwritten/refreshed every hour` 
                : 'No backup recorded for today yet. It will run automatically or you can trigger it now.'}
            </span>
          </div>
        </div>
        <button class="btn btn-sm btn-primary" id="btnBackupNowCard">⚡ ${hasToday ? 'Update Backup Now' : 'Create First Backup Now'}</button>
      </div>

      ${hasToday ? `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; padding:12px; background:var(--bg-card-subtle); border-radius:8px;">
          <div>
            <span class="muted small" style="display:block;">${t('fileName')}</span>
            <code style="font-size:13px; font-weight:800; color:var(--brand);">${info.todayFile}</code>
          </div>
          <div>
            <span class="muted small" style="display:block;">${t('fileSize')}</span>
            <b style="font-size:13.5px;">${fmtBytes(info.todayFileSize)}</b>
          </div>
          <div>
            <span class="muted small" style="display:block;">${t('fileType')}</span>
            <span class="pill info" style="font-size:11px;">${info.todayFileType || 'SQL Server / JSON'}</span>
          </div>
          <div>
            <span class="muted small" style="display:block;">${t('lastUpdated')}</span>
            <b style="font-size:13px;">${fmtTime(info.todayFileMtime)}</b>
          </div>
        </div>
      ` : `
        <div style="padding:14px; text-align:center; color:var(--text-muted); font-size:13px;">
          Press <b>⚡ Create First Backup Now</b> to create today's backup file immediately.
        </div>
      `}
    </div>

    <!-- Past Daily Backups Archives -->
    <div class="panel-card">
      <div class="panel-header-row" style="margin-bottom:14px;">
        <div>
          <h3 class="panel-heading" style="margin:0; font-size:16px;">📚 ${t('historyBackups')}</h3>
          <small class="muted">Daily backup files found in the selected folder (${info.backupsList.length} files found)</small>
        </div>
        <button class="btn btn-sm btn-ghost" id="btnRefreshList">🔄 Refresh List</button>
      </div>

      ${info.backupsList.length ? `
        <div class="table-card" style="margin-top:10px;">
          <table>
            <thead>
              <tr>
                <th style="width:130px;">Date</th>
                <th>${t('fileName')}</th>
                <th style="width:100px;">${t('fileType')}</th>
                <th style="width:110px;">${t('fileSize')}</th>
                <th style="width:200px;">${t('lastUpdated')}</th>
                <th style="width:120px; text-align:right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${info.backupsList.map(b => `
                <tr>
                  <td><b style="font-size:13px;">${b.date}</b></td>
                  <td><code style="font-size:12.5px; font-weight:700;">${b.fileName}</code></td>
                  <td><span class="pill ${b.type === 'BAK' ? 'info' : 'ok'}" style="font-size:10px;">${b.type}</span></td>
                  <td>${fmtBytes(b.size)}</td>
                  <td><span class="small muted">${fmtTime(b.updatedAt)}</span></td>
                  <td style="text-align:right;">
                    <button class="btn btn-xs btn-ghost btn-open-item-folder" title="Open directory">📂 Reveal</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `
        <div style="padding:32px; text-align:center; color:var(--text-muted);">
          <div style="font-size:32px; margin-bottom:8px;">📂</div>
          <p style="margin:0; font-size:13.5px;">No historical backup files in this folder yet.</p>
          <small>Automated hourly backups will record daily archives here automatically.</small>
        </div>
      `}
    </div>
  `;

  // ── Append Cloud Backup section ──────────────────────────────────────────
  let cloud = { enabled: false, connected: false, email: null, lastCloudBackupTime: null, lastCloudBackupStatus: null, folderId: '', hasCredentials: false, clientId: '' };
  try { cloud = await call('backup:getCloudStatus'); } catch {}

  const cloudSection = document.createElement('div');
  cloudSection.id = 'cloudBackupSection';
  cloudSection.innerHTML = `
    <div class="cloud-backup-card" style="margin-bottom:20px;">
      <div class="panel-header-row" style="margin-bottom:16px;">
        <div>
          <h3 style="margin:0; font-size:17px; font-weight:800; display:flex; align-items:center; gap:8px;">
            <span style="font-size:22px;">☁️</span> ${t('cloudBackupTitle')}
          </h3>
          <small class="muted">${t('cloudBackupSub')}</small>
        </div>
        <span class="pill ${cloud.connected ? 'ok' : 'warn'}" style="font-size:11px; font-weight:800; padding:4px 12px;">
          ${cloud.connected ? '● CONNECTED' : '○ NOT CONNECTED'}
        </span>
      </div>

      ${cloud.connected ? `
      <!-- Connected state -->
      <div class="cloud-account-row" style="display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:16px; padding:14px 16px; border-radius:10px; background:rgba(72,187,120,0.08); border:1px solid rgba(72,187,120,0.3);">
        <div style="width:38px; height:38px; border-radius:50%; background:linear-gradient(135deg,#4285F4,#34A853); display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">🔒</div>
        <div style="flex:1; min-width:140px;">
          <div style="font-weight:700; font-size:14px;">${esc(cloud.email || 'Google Account')}</div>
          <small class="muted">Google Drive connected</small>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" id="btnCloudUploadNow">⬆️ Upload Now</button>
          <button class="btn btn-sm btn-ghost" id="btnCloudDisconnect" style="color:var(--danger);">Disconnect</button>
        </div>
      </div>
      ` : `
      <!-- Not connected state -->
      <div style="padding:14px 16px; border-radius:10px; background:rgba(237,137,54,0.08); border:1px solid rgba(237,137,54,0.25); margin-bottom:16px; font-size:13px; color:var(--text-muted); line-height:1.6;">
        Connect your Google account to automatically sync backups to your Drive after every hourly backup. Your data stays safe even if this PC's hard drive fails.
      </div>
      `}

      <!-- Status row -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-bottom:16px;">
        <div style="padding:12px 14px; border-radius:9px; background:var(--bg-card-subtle); border:1px solid var(--border-card);">
          <div class="muted small" style="font-weight:700; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">☁️ Last Cloud Upload</div>
          <div style="font-weight:700; font-size:13px;">${cloud.lastCloudBackupTime ? new Date(cloud.lastCloudBackupTime).toLocaleString() : 'Never'}</div>
          <small class="muted">${cloud.lastCloudBackupStatus || 'No uploads yet'}</small>
        </div>
        <div style="padding:12px 14px; border-radius:9px; background:var(--bg-card-subtle); border:1px solid var(--border-card);">
          <div class="muted small" style="font-weight:700; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">📂 Drive Folder ID</div>
          <input id="txtDriveFolderId" value="${esc(cloud.folderId || '')}" placeholder="Leave blank = My Drive root" style="width:100%; font-size:12px; font-family:monospace; padding:6px 10px; border-radius:6px; background:var(--bg-card-subtle); border:1px solid var(--border-card); color:var(--text-main);">
          <small class="muted">Paste Google Drive folder ID (from URL)</small>
        </div>
        <div style="padding:12px 14px; border-radius:9px; background:var(--bg-card-subtle); border:1px solid var(--border-card); display:flex; flex-direction:column; gap:6px; justify-content:center;">
          <div class="muted small" style="font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">⚡ Auto-Sync</div>
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:600; font-size:13px;">
            <div class="cloud-toggle-wrap">
              <input type="checkbox" id="chkCloudAutoSync" ${cloud.enabled ? 'checked' : ''} ${!cloud.connected ? 'disabled' : ''} style="display:none;">
              <div class="cloud-toggle-track" id="cloudToggleTrack" style="width:42px;height:24px;border-radius:12px;background:${cloud.enabled ? '#38a169' : '#cbd5e0'};position:relative;cursor:pointer;transition:background 0.2s;">
                <div style="width:18px;height:18px;border-radius:50%;background:#fff;position:absolute;top:3px;left:${cloud.enabled ? '21px' : '3px'};transition:left 0.2s;box-shadow:0 1px 4px rgba(0,0,0,0.25);"></div>
              </div>
            </div>
            <span>${cloud.enabled ? 'Auto-sync ON' : 'Auto-sync OFF'}</span>
          </label>
          <small class="muted">Upload after every hourly backup</small>
        </div>
      </div>

      <!-- Google OAuth2 Credentials (collapsible setup) -->
      <details id="cloudCredDetails" ${!cloud.hasCredentials ? 'open' : ''} style="border:1px solid var(--border-card); border-radius:10px; overflow:hidden;">
        <summary style="padding:12px 16px; font-weight:700; font-size:13px; cursor:pointer; background:var(--bg-card-subtle); list-style:none; display:flex; align-items:center; gap:8px;">
          <span>⚙️</span>
          <span>${cloud.hasCredentials ? '✓ Google API Credentials Saved  (click to update)' : '🔑 Step 1 — Enter Google API Credentials'}</span>
        </summary>
        <div style="padding:16px; background:var(--bg-card);">
          <div style="padding:12px 14px; border-radius:8px; background:rgba(91,82,249,0.07); border:1px solid rgba(91,82,249,0.18); font-size:12.5px; line-height:1.7; margin-bottom:14px;">
            <b>📋 One-time setup (takes ~5 minutes):</b>
            <ol style="margin:6px 0 0; padding-left:18px; color:var(--text-muted);">
              <li>Go to <b>console.cloud.google.com</b> → Create a new project</li>
              <li>Enable the <b>Google Drive API</b> from Library</li>
              <li>Go to <b>APIs &amp; Services → Credentials → Create OAuth 2.0 Client ID</b></li>
              <li>Application type: <b>Desktop App</b> → Download the credentials</li>
              <li>Under <b>OAuth consent screen</b>, add your Gmail as a Test User</li>
              <li>Paste the <b>Client ID</b> and <b>Client Secret</b> below</li>
            </ol>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
            <div>
              <label class="form-label" style="font-size:12px; font-weight:700;">Client ID</label>
              <input id="txtGClientId" type="text" value="${esc(cloud.fullClientId || '')}" placeholder="xxxx.apps.googleusercontent.com" style="width:100%; font-size:12px; padding:8px 10px; border-radius:7px; background:var(--bg-card-subtle); border:1px solid var(--border-card); color:var(--text-main); font-family:monospace;">
            </div>
            <div>
              <label class="form-label" style="font-size:12px; font-weight:700;">Client Secret</label>
              <input id="txtGClientSecret" type="password" value="${cloud.hasClientSecret ? '••••••••••••••••' : ''}" placeholder="GOCSPX-..." style="width:100%; font-size:12px; padding:8px 10px; border-radius:7px; background:var(--bg-card-subtle); border:1px solid var(--border-card); color:var(--text-main); font-family:monospace;">
            </div>
          </div>
          <button class="btn btn-secondary btn-sm" id="btnSaveCredentials">💾 Save Credentials</button>
          ${cloud.hasCredentials ? `<span style="margin-left:10px; font-size:12px; color:#38a169; font-weight:600;">✓ Credentials saved (ID: ${esc(cloud.clientId)})</span>` : ''}
        </div>
      </details>

      ${cloud.hasCredentials && !cloud.connected ? `
      <div style="margin-top:14px; text-align:center;">
        <button class="btn btn-primary" id="btnConnectGoogle" style="font-size:15px; padding:12px 28px;">
          <span style="margin-right:8px;">🔗</span> Connect Google Account
        </button>
        <p class="muted" style="margin:8px 0 0; font-size:12px;">A browser window will open for Google sign-in. Return here after approval.</p>
      </div>
      ` : ''}
    </div>
  `;
  $('#view').appendChild(cloudSection);

  // Cloud section event handlers
  const btnSaveCreds = $('#btnSaveCredentials');
  if (btnSaveCreds) {
    btnSaveCreds.onclick = async () => {
      const cid = $('#txtGClientId').value.trim();
      const csec = $('#txtGClientSecret').value.trim();
      if (!cid || (!csec && !cloud.hasClientSecret)) { toast('Enter both Client ID and Client Secret', 1); return; }
      try {
        btnSaveCreds.disabled = true; btnSaveCreds.textContent = '⏳ Saving…';
        await call('backup:saveGoogleCredentials', { clientId: cid, clientSecret: csec });
        toast('✅ Credentials saved! Now click Connect Google Account.');
        await vBackup();
      } catch (e) { toast(e.message, 1); btnSaveCreds.disabled = false; btnSaveCreds.innerHTML = '💾 Save Credentials'; }
    };
  }

  const btnConnect = $('#btnConnectGoogle');
  if (btnConnect) {
    btnConnect.onclick = async () => {
      try {
        btnConnect.disabled = true; btnConnect.innerHTML = '⏳ Opening browser…';
        toast('Opening Google sign-in in your browser…');
        const res = await call('backup:googleConnect');
        toast(`✅ Connected as ${res.email}!`);
        await vBackup();
      } catch (e) { toast(e.message, 1); await vBackup(); }
    };
  }

  const btnDisconnect = $('#btnCloudDisconnect');
  if (btnDisconnect) {
    btnDisconnect.onclick = async () => {
      if (!confirm('Disconnect Google Drive? Auto-sync will stop.')) return;
      try {
        await call('backup:googleDisconnect');
        toast('Google Drive disconnected.');
        await vBackup();
      } catch (e) { toast(e.message, 1); }
    };
  }

  const btnUploadNow = $('#btnCloudUploadNow');
  if (btnUploadNow) {
    btnUploadNow.onclick = async () => {
      try {
        btnUploadNow.disabled = true; btnUploadNow.innerHTML = '⏳ Uploading…';
        const res = await call('backup:googleUploadNow');
        toast(`✅ Uploaded: ${res.fileName}`);
        await vBackup();
      } catch (e) { toast(e.message, 1); btnUploadNow.disabled = false; btnUploadNow.innerHTML = '⬆️ Upload Now'; }
    };
  }

  const toggleTrack = $('#cloudToggleTrack');
  const chkAutoSync = $('#chkCloudAutoSync');
  if (toggleTrack && chkAutoSync) {
    toggleTrack.onclick = async () => {
      if (chkAutoSync.disabled) return;
      const newVal = !chkAutoSync.checked;
      try {
        await call('backup:googleSetEnabled', { enabled: newVal });
        toast(newVal ? 'Auto cloud sync enabled.' : 'Auto cloud sync disabled.');
        await vBackup();
      } catch (e) { toast(e.message, 1); }
    };
  }

  const folderInput = $('#txtDriveFolderId');
  if (folderInput) {
    let folderSaveTimer = null;
    folderInput.onchange = async () => {
      clearTimeout(folderSaveTimer);
      folderSaveTimer = setTimeout(async () => {
        try {
          await call('backup:googleSetFolder', { folderId: folderInput.value.trim() });
          toast('Drive folder ID saved.');
        } catch (e) { toast(e.message, 1); }
      }, 800);
    };
  }
  const triggerBackup = async (btn) => {
    try {
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '⏳ Backing up…';
      }
      toast(t('backingUp'));
      const res = await call('backup:run');
      if (res.success) {
        toast(t('backupSuccess'));
      } else {
        toast('Backup error: ' + (res.error || 'Unknown error'), 1);
      }
      await vBackup();
    } catch (e) {
      toast(e.message, 1);
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '⚡ ' + t('backupNow');
      }
    }
  };

  const btnHead = $('#btnBackupNowHead');
  if (btnHead) btnHead.onclick = () => triggerBackup(btnHead);

  const btnCard = $('#btnBackupNowCard');
  if (btnCard) btnCard.onclick = () => triggerBackup(btnCard);

  const openFolderFn = async () => {
    try {
      await call('backup:openFolder');
    } catch (e) {
      toast(e.message, 1);
    }
  };

  const btnOpenHead = $('#btnOpenFolderHead');
  if (btnOpenHead) btnOpenHead.onclick = openFolderFn;

  const btnOpenRow = $('#btnOpenFolderRow');
  if (btnOpenRow) btnOpenRow.onclick = openFolderFn;

  document.querySelectorAll('.btn-open-item-folder').forEach(el => {
    el.onclick = openFolderFn;
  });

  const btnBrowse = $('#btnBrowseFolderRow');
  if (btnBrowse) {
    btnBrowse.onclick = async () => {
      try {
        const res = await call('backup:chooseDirectory');
        if (!res.canceled && res.path) {
          toast(`Backup folder path updated to: ${res.path}`);
          await vBackup();
        }
      } catch (e) {
        toast(e.message, 1);
      }
    };
  }

  const btnSave = $('#btnSavePath');
  if (btnSave) {
    btnSave.onclick = async () => {
      try {
        const p = $('#txtBackupPath').value;
        await call('backup:setPath', { path: p });
        toast('Backup directory updated successfully!');
        await vBackup();
      } catch (e) {
        toast(e.message, 1);
      }
    };
  }

  const btnRef = $('#btnRefreshList');
  if (btnRef) btnRef.onclick = () => vBackup();
}

/* ==========================================================================
   POS BATCH PICKER MODAL (When a product has multiple selling prices)
   ========================================================================== */
function showBatchPickerModal(item, batches, onPick) {
  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">📦 Select Stock Price Batch</h3>
        <small class="muted"><b>${esc(item.Name)}</b> has ${batches.length} active stock batches with different prices</small>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="display:flex; flex-direction:column; gap:10px; margin-top:8px;">
      ${batches.map((b, idx) => `
        <button type="button" class="batch-pick-card" data-bidx="${idx}">
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="batch-pick-num">${idx + 1}</span>
            <div style="text-align:left;">
              <div style="font-weight:800; font-size:14.5px; color:var(--text-main);">
                ${esc(b.BatchNo || 'Stock Batch')}
              </div>
              <small class="muted">
                ${b.Supplier ? `Supplier: ${esc(b.Supplier)} · ` : ''}Cost: ${fmt(b.CostPrice)} · Available: <b style="color:#10b981;">${b.RemainingQty} pcs</b>
              </small>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:18px; font-weight:900; color:var(--brand);">${fmt(b.SellingPrice)}</div>
            <small class="muted">Press ${idx + 1} or Click</small>
          </div>
        </button>
      `).join('')}
    </div>
  `);

  const cleanup = () => { document.removeEventListener('keydown', keyHandler); };
  const closeAndCleanup = () => { cleanup(); m.close(); };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = closeAndCleanup);

  const pickIdx = (idx) => {
    const b = batches[idx];
    if (!b) return;
    closeAndCleanup();
    onPick(b);
  };

  m.querySelectorAll('.batch-pick-card').forEach(btn => {
    btn.onclick = () => pickIdx(parseInt(btn.dataset.bidx, 10));
  });

  const keyHandler = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeAndCleanup(); return; }
    const num = parseInt(e.key, 10);
    if (num >= 1 && num <= batches.length) {
      e.preventDefault();
      pickIdx(num - 1);
    }
  };
  document.addEventListener('keydown', keyHandler);
}

/* ==========================================================================
   INVENTORY STOCK BATCHES MODAL (Add/Edit different prices & costs per product)
   ========================================================================== */
async function showItemBatchesModal(item, onDone) {
  let batches = await call('batches:list', { itemId: item.Id });

  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">📦 Stock Batches &amp; Prices — ${esc(item.Name)}</h3>
        <small class="muted">Add multiple stock lots with different Cost Prices &amp; Selling Prices for this same product</small>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <div style="display:flex; flex-direction:column; gap:14px; margin-top:8px;">
      <!-- Add New Stock Batch Form -->
      <form id="addBatchForm" style="padding:14px; border-radius:12px; background:var(--bg-card-subtle); border:1.5px solid var(--border-card); display:flex; flex-direction:column; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
          <strong style="font-size:13.5px;">➕ Add New Stock Batch (Different Cost / Selling Price)</strong>
          <small id="batchMarginPreview" class="muted" style="font-weight:700;"></small>
        </div>
        <div style="display:grid; grid-template-columns: 1.2fr 0.8fr 1fr 1fr 1fr; gap:8px;">
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Batch / Lot #</label>
            <input id="bBatchNo" type="text" placeholder="Auto (e.g. BCH-02)">
          </div>
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Qty *</label>
            <input id="bQty" type="number" min="1" required value="10">
          </div>
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Cost Price (LKR) *</label>
            <input id="bCost" type="number" min="0" step="0.01" required value="${item.CostPrice || 0}">
          </div>
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Selling Price (LKR) *</label>
            <input id="bSell" type="number" min="0" step="0.01" required value="${item.Price || 0}">
          </div>
          <div>
            <label class="form-label" style="font-size:11px; font-weight:700;">Supplier</label>
            <input id="bSupplier" type="text" placeholder="Optional">
          </div>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <input id="bNotes" type="text" placeholder="Optional notes (e.g. New supplier price / Old stock)" style="flex:1;">
          <button type="submit" class="btn btn-primary btn-sm" id="btnAddBatchSubmit">+ Add Stock Batch</button>
        </div>
      </form>

      <!-- Existing Batches Table -->
      <div style="overflow-x:auto; max-height:280px; border:1px solid var(--border-card); border-radius:12px;">
        <table style="width:100%; font-size:12.5px; border-collapse:collapse;">
          <thead>
            <tr style="background:var(--bg-input); text-align:left;">
              <th style="padding:9px 10px;">Batch #</th>
              <th style="padding:9px 8px;">Cost Price</th>
              <th style="padding:9px 8px;">Selling Price</th>
              <th style="padding:9px 8px;">Profit / Unit</th>
              <th style="padding:9px 8px; text-align:center;">Remaining / Init</th>
              <th style="padding:9px 8px;">Status</th>
              <th style="padding:9px 10px; text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody id="batchesTbody"></tbody>
        </table>
      </div>
    </div>
  `, true);

  const updateMarginPreview = () => {
    const c = parseFloat(m.querySelector('#bCost').value) || 0;
    const s = parseFloat(m.querySelector('#bSell').value) || 0;
    const prof = s - c;
    const pct = c > 0 ? ((prof / c) * 100).toFixed(1) : (s > 0 ? '100.0' : '0.0');
    const el = m.querySelector('#batchMarginPreview');
    el.textContent = `Profit: ${fmt(prof)} (${pct}%)`;
    el.style.color = prof >= 0 ? '#10b981' : '#ef4444';
  };
  m.querySelector('#bCost').oninput = updateMarginPreview;
  m.querySelector('#bSell').oninput = updateMarginPreview;
  updateMarginPreview();

  const renderBatches = () => {
    const tbody = m.querySelector('#batchesTbody');
    tbody.innerHTML = batches.map(b => {
      const prof = (+b.SellingPrice || 0) - (+b.CostPrice || 0);
      const isAvail = b.Active && b.RemainingQty > 0;
      return `
        <tr style="border-bottom:1px solid var(--border-card); ${!isAvail ? 'opacity:0.6;' : ''}">
          <td style="padding:8px 10px;">
            <b>${esc(b.BatchNo || 'Batch')}</b>
            ${b.Supplier ? `<div style="font-size:10.5px; color:var(--text-muted);">${esc(b.Supplier)}</div>` : ''}
            ${b.Notes ? `<div style="font-size:10.5px; color:var(--text-muted);">${esc(b.Notes)}</div>` : ''}
          </td>
          <td style="padding:8px;">${fmt(b.CostPrice)}</td>
          <td style="padding:8px;"><b style="color:var(--brand);">${fmt(b.SellingPrice)}</b></td>
          <td style="padding:8px; color:${prof >= 0 ? '#10b981' : '#ef4444'}; font-weight:700;">${fmt(prof)}</td>
          <td style="padding:8px; text-align:center;">
            <span class="pill ${b.RemainingQty > 0 ? 'ok' : 'warn'}">${b.RemainingQty} / ${b.InitialQty}</span>
          </td>
          <td style="padding:8px;">
            <span class="pill ${isAvail ? 'ok' : 'warn'}" style="font-size:10px;">${isAvail ? 'ACTIVE' : (b.RemainingQty <= 0 ? 'SOLD OUT' : 'OFF')}</span>
          </td>
          <td style="padding:8px 10px; text-align:right; white-space:nowrap;">
            <button type="button" class="btn btn-sm btn-ghost btn-edit-batch" data-bid="${b.Id}">Edit</button>
            <button type="button" class="btn btn-sm btn-danger btn-del-batch" data-bid="${b.Id}">✕</button>
          </td>
        </tr>
      `;
    }).join('') || `<tr><td colspan="7" class="muted" style="text-align:center; padding:24px;">No separate batches yet (currently using item stock: ${item.Stock} @ ${fmt(item.Price)}). Add a new batch above!</td></tr>`;

    tbody.querySelectorAll('.btn-edit-batch').forEach(btn => {
      btn.onclick = async () => {
        const b = batches.find(x => x.Id === +btn.dataset.bid);
        if (!b) return;
        const newSell = prompt(`Edit Selling Price for ${b.BatchNo}:`, b.SellingPrice);
        if (newSell === null) return;
        const newCost = prompt(`Edit Cost Price for ${b.BatchNo}:`, b.CostPrice);
        if (newCost === null) return;
        const newQty = prompt(`Edit Remaining Qty for ${b.BatchNo}:`, b.RemainingQty);
        if (newQty === null) return;
        try {
          await call('batches:update', {
            id: b.Id,
            batchNo: b.BatchNo,
            costPrice: parseFloat(newCost) || 0,
            sellingPrice: parseFloat(newSell) || 0,
            remainingQty: parseInt(newQty, 10) || 0,
            active: true,
            notes: b.Notes
          });
          toast('Batch updated!');
          batches = await call('batches:list', { itemId: item.Id });
          renderBatches();
          if (onDone) onDone();
        } catch (err) { toast(err.message, 1); }
      };
    });

    tbody.querySelectorAll('.btn-del-batch').forEach(btn => {
      btn.onclick = async () => {
        const b = batches.find(x => x.Id === +btn.dataset.bid);
        if (!b || !confirm(`Delete batch "${b.BatchNo}"?`)) return;
        try {
          await call('batches:delete', { id: b.Id });
          toast('Batch removed.');
          batches = await call('batches:list', { itemId: item.Id });
          renderBatches();
          if (onDone) onDone();
        } catch (err) { toast(err.message, 1); }
      };
    });
  };

  renderBatches();

  m.querySelector('#addBatchForm').onsubmit = async (e) => {
    e.preventDefault();
    const btn = m.querySelector('#btnAddBatchSubmit');
    try {
      btn.disabled = true;
      await call('batches:add', {
        itemId: item.Id,
        batchNo: m.querySelector('#bBatchNo').value.trim(),
        qty: parseInt(m.querySelector('#bQty').value, 10),
        costPrice: parseFloat(m.querySelector('#bCost').value) || 0,
        sellingPrice: parseFloat(m.querySelector('#bSell').value) || 0,
        supplier: m.querySelector('#bSupplier').value.trim(),
        notes: m.querySelector('#bNotes').value.trim()
      });
      toast('✅ New stock batch added!');
      m.querySelector('#bBatchNo').value = '';
      m.querySelector('#bNotes').value = '';
      batches = await call('batches:list', { itemId: item.Id });
      renderBatches();
      if (onDone) onDone();
    } catch (err) {
      toast(err.message, 1);
    } finally {
      btn.disabled = false;
    }
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

/* ==========================================================================
   VIEW 3: INVENTORY (ITEMS - STATIONERY, BOOKS, TOYS & SERVICES)
   ========================================================================== */
async function vItems() {
  [items] = await Promise.all([
    call('items:list'),
    loadCategories()
  ]);
  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('items')}</h2>
        <span class="muted small">${items.length} products & services listed</span>
      </div>
      <div style="display:flex; gap:10px; align-items:center;">
        <input id="s" placeholder="${t('searchItems')}" style="width:240px;">
        <button class="btn btn-secondary" id="btnManageCategories" title="Add, edit or organize item categories">📂 ${t('manageCategories')}</button>
        <button class="btn btn-secondary" id="btnSeedBookshop" title="Load or reset standard stationery, books, toys & service items">📚 Load Catalog</button>
        <button class="btn btn-secondary" id="btnBarcodeLabels" title="Print barcode stickers for toys, keytags & books">🏷️ Barcode Labels</button>
        <button class="btn btn-primary" id="add">${t('addItem')}</button>
      </div>
    </div>
    <div class="table-card" id="tbl"></div>
  `;

  const draw = () => {
    const q = $('#s').value.toLowerCase();
    const rows = items.filter(i => (i.Name + i.Category + (i.Barcode || '')).toLowerCase().includes(q));
    $('#tbl').innerHTML = `
      <table>
        <thead>
          <tr>
            <th>${t('name')}</th>
            <th>${t('category')}</th>
            <th>Cost Price</th>
            <th>Selling Price</th>
            <th>${t('stock')}</th>
            <th>${t('barcode')}</th>
            <th style="text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(i => {
            const isServ = !!(i.IsService || i.ItemType === 'Service');
            const batches = Array.isArray(i.batches) ? i.batches : [];
            const distinctSell = Array.from(new Set(batches.map(b => +b.SellingPrice))).sort((a, b) => a - b);
            const distinctCost = Array.from(new Set(batches.map(b => +b.CostPrice))).sort((a, b) => a - b);
            const sellDisplay = distinctSell.length > 1
              ? `${fmt(distinctSell[0])} – ${fmt(distinctSell[distinctSell.length - 1])}`
              : fmt(distinctSell.length === 1 ? distinctSell[0] : i.Price);
            const costDisplay = distinctCost.length > 1
              ? `${fmt(distinctCost[0])} – ${fmt(distinctCost[distinctCost.length - 1])}`
              : (distinctCost.length === 1 ? fmt(distinctCost[0]) : (i.CostPrice > 0 ? fmt(i.CostPrice) : '<span class="muted">—</span>'));
            return `
            <tr>
              <td>
                <div style="display:flex; align-items:center; gap:12px;">
                  <div class="table-cat-icon-box" style="width:36px; height:36px; border-radius:8px; display:flex; align-items:center; justify-content:center; background:hsl(${hue(i.Category)}, 70%, 93%); font-size:18px;">
                    ${catIcon(i.Category)}
                  </div>
                  <div>
                    <b>${esc(i.Name)}</b>
                    ${isServ ? `<small style="display:block; color:#6366f1; font-size:10px; font-weight:800;">⚙️ Print / Doc Service</small>` : ''}
                    ${batches.length > 1 ? `<small style="display:block; color:var(--brand); font-size:10.5px; font-weight:800;">📦 ${batches.length} Stock Batches</small>` : ''}
                  </div>
                </div>
              </td>
              <td>
                <span class="pill info" style="display:inline-flex; align-items:center; gap:4px;">
                  <span>${catIcon(i.Category)}</span> ${esc(i.Category)}
                </span>
              </td>
              <td>
                <span style="font-weight:700; color:var(--text-dim);">${costDisplay}</span>
              </td>
              <td>
                <b>${sellDisplay}</b>
              </td>
              <td>
                ${isServ 
                  ? `<span class="pill" style="background:rgba(99,102,241,0.15); color:#4f46e5; font-weight:800; border:1px solid rgba(99,102,241,0.25);">⚙️ Service</span>`
                  : `<span class="pill ${i.Stock <= 5 ? 'no' : 'ok'}">${i.Stock}</span>`
                }
              </td>
              <td><code class="muted">${esc(i.Barcode || '—')}</code></td>
              <td style="text-align:right; white-space:nowrap;">
                ${!isServ ? `<button class="btn btn-sm btn-secondary" data-a="b" data-id="${i.Id}" title="Add or manage stock batches with different cost &amp; selling prices">📦 Batches</button>` : ''}
                <button class="btn btn-sm btn-ghost" data-a="e" data-id="${i.Id}">${t('edit')}</button>
                <button class="btn btn-sm btn-danger" data-a="d" data-id="${i.Id}">${t('del')}</button>
              </td>
            </tr>
          `;
          }).join('') || `<tr><td colspan="7" class="muted" style="text-align:center; padding:30px;">${t('noData')}</td></tr>`}
        </tbody>
      </table>
    `;
  };

  draw();
  $('#s').oninput = draw;
  $('#add').onclick = () => itemForm();
  $('#btnManageCategories').onclick = () => showManageCategoriesModal(() => vItems());
  $('#btnBarcodeLabels').onclick = () => showBarcodeLabelsModal();
  $('#btnSeedBookshop').onclick = async () => {
    if (confirm('Load standard Bookshop, Stationery, Toys & Print/Copy Service presets into inventory?')) {
      try {
        await call('items:seedBookshop');
        toast('Default bookshop catalog loaded successfully!');
        vItems();
      } catch (err) {
        toast(err.message, 1);
      }
    }
  };

  $('#tbl').onclick = async e => {
    const b = e.target.closest('button');
    if (!b) return;
    const id = +b.dataset.id;
    if (b.dataset.a === 'b') {
      const it = items.find(i => i.Id === id);
      if (it) showItemBatchesModal(it, () => vItems());
    }
    if (b.dataset.a === 'e') itemForm(items.find(i => i.Id === id));
    if (b.dataset.a === 'd' && confirm(t('confirmDel'))) {
      try {
        await call('items:delete', { id });
        toast(t('deleted'));
        vItems();
      } catch (x) {
        toast(x.message, 1);
      }
    }
  };
}

const itemForm = (it = {}) => {
  const BOOKSHOP_PRESET_CATS = [
    'Stationery', 'Books', 'Toys & Keytags', 'Photocopy & Print',
    'Lamination & Binding', 'Typing & Services', 'Paper & Files', 'Gift Items & Art', 'General'
  ];
  const getCatNames = () => [...new Set([
    ...categoriesList.map(c => c.Name),
    ...items.map(i => i.Category),
    ...BOOKSHOP_PRESET_CATS
  ].filter(Boolean))];

  const cats = getCatNames();
  let isService = !!(it.IsService || it.ItemType === 'Service');
  let hasCost = !!(it.CostPrice && it.CostPrice > 0);

  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">${it.Id ? '✏️' : '📦'}</span>
        <div>
          <h3 class="modal-title" style="margin:0;">${it.Id ? t('editItem') : t('newItem')}</h3>
          <small class="muted">Add or update books, stationery, toys & copy/print service rates</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <form id="itemFormModal" class="auth-form" style="gap:14px; margin-top:6px;">
      <!-- Product vs Service Toggle -->
      <div style="background:var(--bg-input); padding:10px 14px; border-radius:12px; border:1px solid var(--border-card);">
        <span class="field-label" style="display:block; margin-bottom:8px; font-weight:800;">${t('itemType')} *</span>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          <button type="button" class="btn btn-sm ${!isService ? 'btn-primary' : 'btn-ghost'} btn-type-toggle" data-type="product" style="font-weight:700;">
            📦 Physical Product (Track Stock)
          </button>
          <button type="button" class="btn btn-sm ${isService ? 'btn-primary' : 'btn-ghost'} btn-type-toggle" data-type="service" style="font-weight:700;">
            ⚙️ Service (No Stock Limit)
          </button>
        </div>
      </div>

      <!-- Product Name Input -->
      <label class="field-wrap">
        <span class="field-label">${t('name')} *</span>
        <input id="formItemName" value="${esc(it.Name || '')}" placeholder="e.g. Atlas CR Book 120 Pgs, A4 Double Side Copy, Anime Keytag" required autocomplete="off" style="font-size:14px; font-weight:700; height:44px;">
        <small class="muted" style="font-size:11px;">Typing will automatically suggest category, default price & SKU from bookshop catalog</small>
      </label>

      <!-- Auto-Matched Bookshop Preview Box -->
      <div id="imagePreviewContainer" class="auto-match-preview-card hide" style="background:var(--bg-input); border:1px solid var(--border-card); padding:10px 14px; border-radius:12px; display:flex; align-items:center; gap:12px;">
        <span id="previewCatIcon" style="font-size:28px;">📚</span>
        <div style="flex:1;">
          <span class="auto-match-badge" id="previewBadgeText" style="font-size:10px; font-weight:800; color:var(--brand); text-transform:uppercase;">✓ Auto-Matched Preset</span>
          <b id="previewFoodTitle" style="display:block; font-size:13px; margin:2px 0;">Product</b>
          <small class="muted" id="previewFoodSub" style="font-size:11px;">Bookshop & Print Catalog Match</small>
        </div>
      </div>

      <!-- Category & Selling Price -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="field-label">${t('category')} *</span>
            <button type="button" class="btn btn-ghost btn-sm" id="btnQuickManageCats" style="padding:0 6px; font-size:10px; color:var(--brand); font-weight:800;">+ Manage / Add</button>
          </div>
          <input id="formItemCategory" list="catDatalist" value="${esc(it.Category || 'Stationery')}" placeholder="Select or type category" required>
          <datalist id="catDatalist">
            ${cats.map(c => `<option value="${esc(c)}">`).join('')}
          </datalist>
        </label>

        <label class="field-wrap">
          <span class="field-label">${t('priceLkr')} (Selling Price) *</span>
          <input id="formItemPrice" type="number" min="0" step="0.5" value="${it.Price != null ? it.Price : ''}" placeholder="0.00" required style="font-weight:700;">
        </label>
      </div>

      <!-- Cost Price Section (Default Disabled, Enable with Button) -->
      <div style="background:var(--bg-input); padding:12px 14px; border-radius:12px; border:1px solid var(--border-card);">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:16px;">🏷️</span>
            <div>
              <span class="field-label" style="font-weight:800; margin:0;">Cost Price / Buying Price (Optional)</span>
              <small class="muted" style="display:block; font-size:10.5px;">Enable only if this product has a known purchase cost</small>
            </div>
          </div>
          <button type="button" class="btn btn-sm ${hasCost ? 'btn-primary' : 'btn-ghost'}" id="btnToggleCostPrice" style="padding:4px 10px; font-size:11px; font-weight:800; border-radius:8px;">
            ${hasCost ? '✓ Cost Price Enabled' : '+ Enable Cost Price'}
          </button>
        </div>

        <div id="costPriceFieldWrap" style="${hasCost ? '' : 'display:none;'} margin-top:10px;">
          <div style="display:flex; gap:10px; align-items:center;">
            <div style="flex:1;">
              <input id="formItemCostPrice" type="number" min="0" step="0.5" value="${it.CostPrice != null && it.CostPrice > 0 ? it.CostPrice : ''}" placeholder="Enter Cost Price (LKR)" ${hasCost ? '' : 'disabled'} style="font-weight:700;">
            </div>
            <div id="profitMarginPreview" style="font-size:11.5px; font-weight:800; color:var(--text-muted); white-space:nowrap; padding:0 8px;">
              Margin: --
            </div>
          </div>
        </div>
      </div>

      <!-- Stock Quantity & Barcode/SKU -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
        <label class="field-wrap" id="stockFieldWrap" style="${isService ? 'opacity:0.5; pointer-events:none;' : ''}">
          <span class="field-label">${t('stockQty')} ${isService ? '(Service: Unlimited)' : '*'}</span>
          <input id="formItemStock" type="number" min="0" step="1" value="${it.Stock != null ? it.Stock : 50}" placeholder="0" ${isService ? 'disabled' : 'required'}>
        </label>

        <label class="field-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="field-label">${t('barcode')}</span>
            <button type="button" class="btn btn-ghost btn-sm" id="btnGenSku" style="padding:0 6px; font-size:10px; color:var(--brand); font-weight:800;">⚡ Auto SKU</button>
          </div>
          <input id="formItemBarcode" value="${esc(it.Barcode || '')}" placeholder="ISBN / Barcode / SKU">
        </label>
      </div>

      <div class="modal-actions" style="margin-top:12px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary" style="padding:10px 24px; font-weight:800;">✓ ${t('save')}</button>
      </div>
    </form>
  `, true);

  const nameInput = m.querySelector('#formItemName');
  const catInput = m.querySelector('#formItemCategory');
  const priceInput = m.querySelector('#formItemPrice');
  const costBtn = m.querySelector('#btnToggleCostPrice');
  const costWrap = m.querySelector('#costPriceFieldWrap');
  const costInput = m.querySelector('#formItemCostPrice');
  const marginPreview = m.querySelector('#profitMarginPreview');
  const stockInput = m.querySelector('#formItemStock');
  const barcodeInput = m.querySelector('#formItemBarcode');
  const stockWrap = m.querySelector('#stockFieldWrap');
  const previewBox = m.querySelector('#imagePreviewContainer');
  const previewIcon = m.querySelector('#previewCatIcon');
  const previewTitle = m.querySelector('#previewFoodTitle');

  // Immediately focus nameInput so cashier can type without extra clicks
  setTimeout(() => {
    if (nameInput) {
      nameInput.focus();
      nameInput.select();
    }
  }, 60);

  // Toggle Product vs Service
  m.querySelectorAll('.btn-type-toggle').forEach(btn => {
    btn.onclick = () => {
      m.querySelectorAll('.btn-type-toggle').forEach(b => {
        b.classList.remove('btn-primary');
        b.classList.add('btn-ghost');
      });
      btn.classList.add('btn-primary');
      btn.classList.remove('btn-ghost');
      isService = btn.dataset.type === 'service';
      if (isService) {
        stockInput.disabled = true;
        stockInput.value = '0';
        stockWrap.style.opacity = '0.5';
        stockWrap.style.pointerEvents = 'none';
      } else {
        stockInput.disabled = false;
        if (+stockInput.value === 0) stockInput.value = '50';
        stockWrap.style.opacity = '1';
        stockWrap.style.pointerEvents = 'auto';
      }
    };
  });

  // Cost Price Toggle & Profit Margin Calculation
  const updateMargin = () => {
    if (!hasCost) {
      marginPreview.textContent = '';
      return;
    }
    const sell = parseFloat(priceInput.value) || 0;
    const cost = parseFloat(costInput.value) || 0;
    if (sell > 0 && cost > 0) {
      const profit = sell - cost;
      const marginPct = ((profit / sell) * 100).toFixed(1);
      const isGood = profit >= 0;
      marginPreview.innerHTML = `<span style="color:${isGood ? '#10b981' : '#ef4444'}; font-weight:800;">${isGood ? 'Profit' : 'Loss'}: LKR ${profit.toFixed(2)} (${marginPct}%)</span>`;
    } else {
      marginPreview.textContent = 'Enter selling & cost price to preview profit';
    }
  };

  const updateCostVisual = () => {
    costBtn.className = `btn btn-sm ${hasCost ? 'btn-primary' : 'btn-ghost'}`;
    costBtn.textContent = hasCost ? '✓ Cost Price Enabled' : '+ Enable Cost Price';
    costWrap.style.display = hasCost ? 'block' : 'none';
    costInput.disabled = !hasCost;
    if (hasCost) {
      setTimeout(() => {
        costInput.focus();
        costInput.select();
      }, 50);
    }
    updateMargin();
  };

  costBtn.onclick = () => {
    hasCost = !hasCost;
    updateCostVisual();
  };

  priceInput.oninput = updateMargin;
  costInput.oninput = updateMargin;
  updateMargin();

  // Keyboard navigation inside modal inputs
  nameInput.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      priceInput.focus();
      priceInput.select();
    }
  };

  priceInput.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (hasCost && !costInput.value) {
        costInput.focus();
        costInput.select();
      } else if (!isService) {
        stockInput.focus();
        stockInput.select();
      } else {
        m.querySelector('#itemFormModal').requestSubmit();
      }
    }
  };

  // Auto SKU generator for barcode-less items (keytags, toys, loose pens)
  m.querySelector('#btnGenSku').onclick = () => {
    const randomSku = 'BKP-' + Math.floor(100000 + Math.random() * 900000);
    barcodeInput.value = randomSku;
    toast(`Generated SKU: ${randomSku}`);
  };

  const btnQuickCats = m.querySelector('#btnQuickManageCats');
  if (btnQuickCats) {
    btnQuickCats.onclick = () => {
      showManageCategoriesModal(async () => {
        await loadCategories();
        const dl = m.querySelector('#catDatalist');
        if (dl) dl.innerHTML = getCatNames().map(c => `<option value="${esc(c)}">`).join('');
      });
    };
  }

  // Safe Catalog Autocomplete (Does NOT steal focus or interrupt typing)
  const onNameChange = () => {
    const val = nameInput.value.trim();
    if (!val) {
      previewBox.classList.add('hide');
      return;
    }

    if (typeof matchBookshopCatalogItem === 'function') {
      try {
        const match = matchBookshopCatalogItem(val);
        if (match) {
          previewIcon.textContent = catIcon(match.category);
          previewTitle.textContent = match.name;
          previewBox.classList.remove('hide');
          if (!catInput.value || catInput.value === 'Stationery') catInput.value = match.category;
          if (!priceInput.value) {
            priceInput.value = match.defaultPrice;
            updateMargin();
          }
          if (!barcodeInput.value && match.barcode) barcodeInput.value = match.barcode;
          if (match.isService && !isService) {
            isService = true;
            m.querySelectorAll('.btn-type-toggle').forEach(b => {
              const active = b.dataset.type === 'service';
              b.classList.toggle('btn-primary', active);
              b.classList.toggle('btn-ghost', !active);
            });
            stockInput.disabled = true;
            stockInput.value = '0';
            stockWrap.style.opacity = '0.5';
            stockWrap.style.pointerEvents = 'none';
          }
          return;
        }
      } catch (err) {
        console.warn('Auto match note:', err);
      }
    }
    previewBox.classList.add('hide');
  };

  nameInput.oninput = onNameChange;

  // CRITICAL FIX: Block ALL keydown events from the modal form reaching the
  // global window.onkeydown POS handler. The global handler checks for
  // $('.modal-backdrop') but Electron's event dispatch can still interfere.
  const formEl = m.querySelector('#itemFormModal');
  if (formEl) {
    formEl.addEventListener('keydown', e => {
      e.stopPropagation(); // Prevent key events from reaching window.onkeydown
    }, true); // Capture phase: runs before any bubbling
  }
  // Also block at backdrop level for full safety
  m.addEventListener('keydown', e => {
    const tag = e.target?.tagName;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
      e.stopPropagation();
    }
  }, true);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  m.querySelector('#itemFormModal').onsubmit = async e => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const category = catInput.value.trim();
    const price = parseFloat(priceInput.value) || 0;
    const costPrice = hasCost ? (parseFloat(costInput.value) || 0) : null;
    const stock = isService ? 0 : (parseInt(stockInput.value) || 0);
    const barcode = barcodeInput.value.trim();

    try {
      await call('items:save', {
        id: it.Id,
        name,
        category,
        price,
        costPrice,
        stock,
        barcode,
        isService: isService,
        itemType: isService ? 'Service' : 'Product'
      });
      m.close();
      toast(t('saved'));
      vItems();
    } catch (err) {
      toast(err.message, 1);
    }
  };
};

/* ==========================================================================
   CATEGORY MANAGEMENT MODAL (CREATE, RENAME, CUSTOM ICONS & DELETE)
   ========================================================================== */
const DEFAULT_CATEGORY_EMOJIS = [
  '✏️', '📚', '🧸', '🖨️', '🛡️', '⌨️', '📁', '🎁',
  '🎨', '📐', '🎒', '🔖', '🧩', '📦', '🏷️', '✂️',
  '📋', '💼', '📌', '📖', '🗞️', '💡', '🌟', '🛒'
];

async function showManageCategoriesModal(onCategoriesChanged) {
  await loadCategories();

  let editingId = null;

  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">📂</span>
        <div>
          <h3 class="modal-title">${t('manageCategories')}</h3>
          <small class="muted">Add, rename, customize icons or remove product & service categories</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <!-- Category Create / Edit Form Card -->
    <div style="background:var(--bg-input); border:1px solid var(--border-card); border-radius:14px; padding:14px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span id="catFormModeTitle" style="font-weight:800; font-size:13px; color:var(--brand);">+ Add New Category</span>
        <button type="button" class="btn btn-ghost btn-sm hide" id="btnCancelCatEdit" style="font-size:11px;">Cancel Edit</button>
      </div>

      <form id="categorySaveForm" style="display:flex; flex-direction:column; gap:10px;">
        <div style="display:grid; grid-template-columns: 80px 1fr auto; gap:10px; align-items:flex-end;">
          <label class="field-wrap" style="margin:0;">
            <span class="field-label" style="font-size:11px;">Icon</span>
            <input id="catIconInput" maxlength="4" value="📦" style="text-align:center; font-size:20px; padding:6px; height:40px;" required>
          </label>
          <label class="field-wrap" style="margin:0;">
            <span class="field-label" style="font-size:11px;">${t('categoryName')} *</span>
            <input id="catNameInput" placeholder="e.g. Past Papers, Wooden Toys, School Bags" style="height:40px;" required autocomplete="off">
          </label>
          <button type="submit" class="btn btn-primary" id="btnSubmitCat" style="height:40px; padding:0 18px; font-weight:700;">
            ${t('save')}
          </button>
        </div>

        <!-- Quick Emoji Palette -->
        <div>
          <span style="font-size:11px; color:var(--text-muted); font-weight:600; display:block; margin-bottom:4px;">Quick Emoji Icons:</span>
          <div style="display:flex; flex-wrap:wrap; gap:6px;" id="catEmojiPalette">
            ${DEFAULT_CATEGORY_EMOJIS.map(em => `
              <button type="button" class="btn btn-ghost btn-sm emoji-select-pill" data-emoji="${em}" style="font-size:16px; padding:4px 8px; border-radius:8px; border:1px solid var(--border-card); line-height:1; cursor:pointer;">
                ${em}
              </button>
            `).join('')}
          </div>
        </div>
      </form>
    </div>

    <!-- Existing Categories List -->
    <div style="border:1px solid var(--border-card); border-radius:14px; overflow:hidden;">
      <div style="padding:10px 14px; background:var(--bg-input); font-size:12px; font-weight:800; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-card);">
        <span>Existing Categories (${categoriesList.length})</span>
        <span class="muted" style="font-weight:normal; font-size:11px;">Rename updates all tagged products automatically</span>
      </div>
      <div style="max-height:280px; overflow-y:auto;" id="categoriesTableContainer">
        <!-- Rendered dynamically -->
      </div>
    </div>

    <div class="modal-actions" style="margin-top:16px;">
      <button type="button" class="btn btn-ghost" data-x>${t('close')}</button>
    </div>
  `, true);

  const form = m.querySelector('#categorySaveForm');
  const catIconInput = m.querySelector('#catIconInput');
  const catNameInput = m.querySelector('#catNameInput');
  const modeTitle = m.querySelector('#catFormModeTitle');
  const cancelBtn = m.querySelector('#btnCancelCatEdit');
  const submitBtn = m.querySelector('#btnSubmitCat');
  const tableContainer = m.querySelector('#categoriesTableContainer');

  m.querySelector('#catEmojiPalette').onclick = e => {
    const btn = e.target.closest('[data-emoji]');
    if (btn) {
      catIconInput.value = btn.dataset.emoji;
      catNameInput.focus();
    }
  };

  const resetForm = () => {
    editingId = null;
    catNameInput.value = '';
    catIconInput.value = '📦';
    modeTitle.textContent = '+ Add New Category';
    modeTitle.style.color = 'var(--brand)';
    submitBtn.textContent = t('save');
    cancelBtn.classList.add('hide');
  };

  cancelBtn.onclick = resetForm;

  const renderTable = () => {
    if (!categoriesList.length) {
      tableContainer.innerHTML = `<div class="muted" style="padding:24px; text-align:center;">No categories found. Add your first category above!</div>`;
      return;
    }

    tableContainer.innerHTML = `
      <table style="width:100%; border-collapse:collapse; font-size:13px;">
        <tbody>
          ${categoriesList.map(cat => `
            <tr style="border-bottom:1px solid var(--border-card);">
              <td style="padding:10px 14px; width:44px; text-align:center;">
                <span style="font-size:22px; display:inline-block; line-height:1;">${esc(cat.Icon || '📦')}</span>
              </td>
              <td style="padding:10px 10px;">
                <b style="font-size:13.5px;">${esc(cat.Name)}</b>
                <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">
                  ${cat.ItemCount || 0} active products & services
                </div>
              </td>
              <td style="padding:10px 14px; text-align:right; white-space:nowrap;">
                <button type="button" class="btn btn-sm btn-ghost" data-cat-edit="${cat.Id}" data-cat-name="${esc(cat.Name)}" data-cat-icon="${esc(cat.Icon || '📦')}" style="padding:4px 10px; margin-right:4px;">
                  ✏️ Edit
                </button>
                <button type="button" class="btn btn-sm btn-ghost" data-cat-del="${cat.Id}" data-cat-name="${esc(cat.Name)}" data-cat-count="${cat.ItemCount || 0}" style="color:var(--bad); padding:4px 10px;">
                  🗑️
                </button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  };

  renderTable();

  // Handle Edit & Delete inside table
  tableContainer.onclick = async e => {
    const editBtn = e.target.closest('[data-cat-edit]');
    if (editBtn) {
      editingId = +editBtn.dataset.catEdit;
      catNameInput.value = editBtn.dataset.catName;
      catIconInput.value = editBtn.dataset.catIcon;
      modeTitle.textContent = `✏️ Edit Category: "${editBtn.dataset.catName}"`;
      modeTitle.style.color = '#eab308';
      submitBtn.textContent = 'Update Category';
      cancelBtn.classList.remove('hide');
      catNameInput.focus();
      return;
    }

    const delBtn = e.target.closest('[data-cat-del]');
    if (delBtn) {
      const catId = +delBtn.dataset.catDel;
      const catName = delBtn.dataset.catName;
      const count = +delBtn.dataset.catCount || 0;

      const confirmMsg = count > 0
        ? `Delete category "${catName}"?\n\nNote: ${count} products currently in this category will be automatically moved to "General".`
        : `Are you sure you want to delete category "${catName}"?`;

      if (!confirm(confirmMsg)) return;

      try {
        await call('categories:delete', { id: catId, reassignTo: 'General' });
        toast(t('categoryDeleted'));
        await loadCategories();
        renderTable();
        if (editingId === catId) resetForm();
        if (onCategoriesChanged) onCategoriesChanged();
      } catch (err) {
        toast(err.message, 1);
      }
    }
  };

  form.onsubmit = async e => {
    e.preventDefault();
    const name = catNameInput.value.trim();
    const icon = catIconInput.value.trim() || '📦';
    if (!name) return toast('Category name is required', 1);

    try {
      await call('categories:save', {
        id: editingId,
        name,
        icon
      });
      toast(t('categorySaved'));
      resetForm();
      await loadCategories();
      renderTable();
      if (onCategoriesChanged) onCategoriesChanged();
    } catch (err) {
      toast(err.message, 1);
    }
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
}

/* ==========================================================================
   VIEW 4: GRN RECEIVING & SUPPLIER DEBIT NOTES
   ========================================================================== */
async function vGrn() {
  let activeSubTab = 'grn'; // 'grn' | 'returns'

  const [grns, suppReturns] = await Promise.all([
    call('grn:list'),
    call('supplierReturns:list')
  ]);

  const totalReceived = grns.reduce((s, g) => s + Number(g.TotalCost || 0), 0);
  const totalDebited = suppReturns.reduce((s, r) => s + Number(r.TotalDebit || 0), 0);

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('grn')} & Supplier Operations</h2>
        <span class="muted small">Goods inward receipts, supplier purchases & outgoing debit note returns</span>
      </div>
      <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
        <input id="grnSearch" placeholder="Search supplier, GRN # or return #…" style="width:240px;">
        <button class="btn btn-secondary" id="btnSupplierReturn" style="display:flex; align-items:center; gap:6px; color:var(--bad); border:1px solid rgba(239,68,68,0.3); background:rgba(239,68,68,0.06); font-weight:700;">
          <span>🚚 ${t('newSupplierReturn')}</span>
        </button>
        <button class="btn btn-primary" id="btnNewGrn">${t('newGrn')}</button>
      </div>
    </div>

    <!-- Sub-Tabs Switcher (GRN Inward vs Supplier Returns) -->
    <div class="theme-switch-pill" style="margin-bottom:18px; padding:4px; height:auto; gap:6px; display:inline-flex;">
      <button type="button" class="theme-switch-btn active" id="tabBtnGrnInward" style="padding:8px 18px; font-size:13px; font-weight:700;">
        📦 Goods Inward (GRN) (${grns.length})
      </button>
      <button type="button" class="theme-switch-btn" id="tabBtnSuppReturns" style="padding:8px 18px; font-size:13px; font-weight:700;">
        🚚 Supplier Returns (Debit Notes) (${suppReturns.length})
      </button>
    </div>

    <!-- KPI Summary Row -->
    <div id="grnKpiRow" class="top-stats-row" style="margin-bottom:20px;"></div>

    <!-- Content Table Container -->
    <div class="table-card" id="grnTableWrap"></div>
  `;

  const renderView = () => {
    const q = ($('#grnSearch').value || '').toLowerCase();

    if (activeSubTab === 'grn') {
      $('#grnKpiRow').innerHTML = `
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">Total GRN Shipments</span>
            <div class="stat-main-number purple">${grns.length}</div>
            <span class="stat-trend-sub">Completed inward supplier receipts</span>
          </div>
        </div>
        <div class="fin-stat-card">
          <div class="stat-text-col">
            <span class="stat-label-title">Total Purchases Value</span>
            <div class="stat-main-number green">${fmt(totalReceived)}</div>
            <span class="stat-trend-sub">Total inventory cost received</span>
          </div>
        </div>
      `;

      const rows = grns.filter(g => (g.GrnNo + g.Supplier + (g.InvoiceRef || '')).toLowerCase().includes(q));

      $('#grnTableWrap').innerHTML = `
        <table>
          <thead>
            <tr>
              <th>${t('grnNo')}</th>
              <th>${t('supplier')}</th>
              <th>${t('invoiceRef')}</th>
              <th>${t('totalCost')}</th>
              <th>${t('itemsCount')}</th>
              <th>${t('receivedBy')}</th>
              <th>${t('createdAt')}</th>
              <th style="text-align:right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(g => `
              <tr>
                <td><b>${esc(g.GrnNo)}</b></td>
                <td><span class="pill info">${esc(g.Supplier)}</span></td>
                <td><code class="muted">${esc(g.InvoiceRef || '—')}</code></td>
                <td><b>${fmt(g.TotalCost)}</b></td>
                <td>${g.ItemCount} items (${g.TotalQty} units)</td>
                <td><small class="muted">${esc(g.ReceivedBy)}</small></td>
                <td><small class="muted">${fd(g.CreatedAt)}</small></td>
                <td style="text-align:right;">
                  <button class="btn btn-sm btn-ghost" data-view-grn="${g.Id}">${t('viewGrn')}</button>
                </td>
              </tr>
            `).join('') || `<tr><td colspan="8" class="muted" style="text-align:center; padding:32px;">${t('noData')}</td></tr>`}
          </tbody>
        </table>
      `;
    } else {
      $('#grnKpiRow').innerHTML = `
        <div class="fin-stat-card" style="border-left:4px solid var(--bad);">
          <div class="stat-text-col">
            <span class="stat-label-title">Supplier Debit Notes Issued</span>
            <div class="stat-main-number" style="color:var(--bad);">${suppReturns.length}</div>
            <span class="stat-trend-sub">Damaged, outdated or returned stock</span>
          </div>
        </div>
        <div class="fin-stat-card" style="border-left:4px solid var(--bad);">
          <div class="stat-text-col">
            <span class="stat-label-title">Total Debited Value</span>
            <div class="stat-main-number" style="color:var(--bad);">${fmt(totalDebited)}</div>
            <span class="stat-trend-sub">Debited from supplier ledgers</span>
          </div>
        </div>
      `;

      const rows = suppReturns.filter(r => (r.ReturnNo + r.Supplier + (r.GrnNo || '') + (r.Reason || '')).toLowerCase().includes(q));

      $('#grnTableWrap').innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Debit Note #</th>
              <th>${t('supplier')}</th>
              <th>GRN Reference</th>
              <th>Reason</th>
              <th>Items Returned</th>
              <th>Total Debit Amount</th>
              <th>${t('returnedBy')}</th>
              <th>Date</th>
              <th style="text-align:right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td><b style="color:var(--bad); font-family:monospace;">${esc(r.ReturnNo)}</b></td>
                <td><b>${esc(r.Supplier)}</b></td>
                <td><code class="muted">${esc(r.GrnNo || 'Direct')}</code></td>
                <td><span class="small muted">${esc(r.Reason || 'Vendor Return')}</span></td>
                <td><span class="pill warn">${r.ItemCount} items (${r.TotalQty} units)</span></td>
                <td><b style="color:var(--bad); font-size:13.5px;">${fmt(r.TotalDebit)}</b></td>
                <td><small class="muted">${esc(r.ReturnedBy)}</small></td>
                <td><small class="muted">${fd(r.CreatedAt)}</small></td>
                <td style="text-align:right;">
                  <button class="btn btn-sm btn-ghost" data-view-supp-ret="${r.Id}">👁️ View Debit Note</button>
                </td>
              </tr>
            `).join('') || `<tr><td colspan="9" class="muted" style="text-align:center; padding:32px;">No supplier returns recorded yet.</td></tr>`}
          </tbody>
        </table>
      `;
    }
  };

  renderView();

  $('#tabBtnGrnInward').onclick = () => {
    activeSubTab = 'grn';
    $('#tabBtnGrnInward').classList.add('active');
    $('#tabBtnSuppReturns').classList.remove('active');
    $('#tabBtnSuppReturns').style.background = '';
    $('#tabBtnSuppReturns').style.color = '';
    renderView();
  };

  $('#tabBtnSuppReturns').onclick = () => {
    activeSubTab = 'returns';
    $('#tabBtnSuppReturns').classList.add('active');
    $('#tabBtnSuppReturns').style.background = 'var(--bad)';
    $('#tabBtnSuppReturns').style.color = '#fff';
    $('#tabBtnGrnInward').classList.remove('active');
    renderView();
  };

  $('#grnSearch').oninput = renderView;
  $('#btnNewGrn').onclick = () => showNewGrnModal();
  $('#btnSupplierReturn').onclick = () => showNewSupplierReturnModal();

  $('#grnTableWrap').onclick = async e => {
    const btnGrn = e.target.closest('[data-view-grn]');
    if (btnGrn) return showGrnDetailsModal(+btnGrn.dataset.viewGrn);

    const btnRet = e.target.closest('[data-view-supp-ret]');
    if (btnRet) return showSupplierReturnDetailsModal(+btnRet.dataset.viewSuppRet);
  };
}

/* ==========================================================================
   SUPPLIER RETURN / DEBIT NOTE THERMAL & STANDARD PRINTER
   ========================================================================== */
function renderSupplierDebitNoteHtml(ret, cfg = {}) {
  const shopName = cfg.shopName || 'AMECTAR BOOKSHOP & COMMUNICATION';
  const shopAddress = cfg.shopAddress || 'No. 45, Station Road, Colombo';
  const shopPhone = cfg.shopPhone || 'Tel: 071 234 5678 / 011 234 5678';
  const paperWidth = cfg.receiptPaperWidth === '58mm' ? '280px' : '320px';

  const items = Array.isArray(ret.items) ? ret.items : [];
  const tot = +(ret.totalDebit || 0);

  return `
    <div class="thermal-receipt-paper" style="width:${paperWidth}; font-family:'Courier New', monospace; padding:10px; color:#000;">
      <div class="tr-header" style="text-align:center;">
        <h2 class="tr-shop-name" style="margin:0; font-size:16px; font-weight:900;">${esc(shopName)}</h2>
        ${shopAddress ? `<div class="tr-contact" style="font-size:10px; margin-top:2px;">${esc(shopAddress)}</div>` : ''}
        ${shopPhone ? `<div class="tr-contact" style="font-size:10px;">${esc(shopPhone)}</div>` : ''}
        <div style="font-weight:900; font-size:11px; margin-top:6px; letter-spacing:0.8px; border:2px solid #000; padding:3px 6px; display:inline-block;">
          *** SUPPLIER DEBIT NOTE (RTV) ***
        </div>
      </div>

      <hr class="tr-divider-double" style="border-top:2px dashed #000; margin:8px 0;">

      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px;">
        <span><b>DEBIT NOTE:</b> ${esc(ret.returnNo)}</span>
        <span><b>GRN REF:</b> ${esc(ret.grnNo || 'DIRECT')}</span>
      </div>
      <div class="tr-meta-row" style="font-size:11px; margin-top:2px;">
        <span><b>SUPPLIER:</b> ${esc(ret.supplier)}</span>
      </div>
      <div class="tr-meta-row" style="display:flex; justify-content:space-between; font-size:11px; margin-top:2px;">
        <span><b>DATE:</b> ${new Date(ret.createdAt || Date.now()).toLocaleDateString()}</span>
        <span><b>TIME:</b> ${new Date(ret.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div class="tr-meta-row" style="font-size:11px; margin-top:2px;">
        <span><b>RETURNED BY:</b> ${esc(ret.returnedBy || session?.fullName || 'Manager')}</span>
      </div>
      <div class="tr-meta-row" style="font-size:11px; margin-top:2px;">
        <span><b>REASON:</b> ${esc(ret.reason || 'Vendor Return')}</span>
      </div>

      <hr class="tr-divider-dashed" style="border-top:1px dashed #000; margin:8px 0;">

      <table class="tr-table" style="width:100%; border-collapse:collapse; font-size:11px;">
        <thead>
          <tr style="border-bottom:1px solid #000;">
            <th style="text-align:left; width:48%; padding:3px 0;">ITEM</th>
            <th style="text-align:center; width:14%; padding:3px 0;">QTY</th>
            <th style="text-align:right; width:18%; padding:3px 0;">COST</th>
            <th style="text-align:right; width:20%; padding:3px 0;">DEBIT</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr>
              <td style="padding:4px 0;">
                <div style="font-weight:700;">${esc(it.itemName)}</div>
                ${it.batchNo ? `<div style="font-size:9px; opacity:0.8;">Batch: ${esc(it.batchNo)}</div>` : ''}
              </td>
              <td style="text-align:center; padding:4px 0;">${it.qty}</td>
              <td style="text-align:right; padding:4px 0;">${Number(it.unitCost).toFixed(2)}</td>
              <td style="text-align:right; font-weight:800; padding:4px 0;">${Number(it.lineTotal).toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <hr class="tr-divider-dashed" style="border-top:1px dashed #000; margin:8px 0;">

      <div style="display:flex; justify-content:space-between; align-items:center; font-size:13.5px; font-weight:900; padding:4px 0;">
        <span>TOTAL DEBIT AMOUNT:</span>
        <span>LKR ${tot.toFixed(2)}</span>
      </div>

      <hr class="tr-divider-double" style="border-top:2px dashed #000; margin:8px 0;">

      <div style="margin-top:14px; font-size:10px;">
        <div style="margin-bottom:18px;">
          <div><b>Store Manager Signature:</b></div>
          <div style="margin-top:16px; border-bottom:1px solid #000; width:70%;"></div>
        </div>
        <div>
          <div><b>Supplier / Driver Signature:</b></div>
          <div style="margin-top:16px; border-bottom:1px solid #000; width:70%;"></div>
        </div>
      </div>

      <div class="tr-footer" style="text-align:center; font-size:10px; margin-top:14px; color:#555;">
        Official Debit Note for Stock Adjustment & Supplier Ledger
      </div>
    </div>
  `;
}

/* ==========================================================================
   SUPPLIER RETURN DETAILS MODAL
   ========================================================================== */
async function showSupplierReturnDetailsModal(returnId) {
  try {
    const { return: ret, items } = await call('supplierReturns:get', { id: returnId });
    const m = modal(`
      <div class="modal-header">
        <div>
          <h3 class="modal-title" style="color:var(--bad);">Debit Note ${esc(ret.ReturnNo)}</h3>
          <small class="muted">${esc(ret.Supplier)} · ${fd(ret.CreatedAt)}</small>
        </div>
        <button class="modal-close-x" data-x>✕</button>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:12.5px; margin: 12px 0; background:var(--bg-card-subtle); padding:12px; border-radius:10px;">
        <div><b>Supplier:</b> ${esc(ret.Supplier)}</div>
        <div><b>Linked GRN:</b> ${esc(ret.GrnNo || 'Direct Return')}</div>
        <div><b>Returned By:</b> ${esc(ret.ReturnedBy)}</div>
        <div><b>Total Debited:</b> <span style="color:var(--bad); font-weight:900; font-size:14px;">${fmt(ret.TotalDebit)}</span></div>
        <div><b>Reason:</b> ${esc(ret.Reason || 'Vendor Return')}</div>
        ${ret.Notes ? `<div style="grid-column:1/-1;"><b>Notes:</b> ${esc(ret.Notes)}</div>` : ''}
      </div>

      <table style="width:100%; border:1px solid var(--border-card); border-radius:12px; margin-top:8px;">
        <thead>
          <tr>
            <th>Item Name</th>
            <th style="width:70px;">Qty</th>
            <th style="width:100px;">Unit Cost</th>
            <th style="width:100px;">Batch / Lot</th>
            <th style="width:120px;">Reason</th>
            <th style="text-align:right; width:110px;">Line Total</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr>
              <td><b>${esc(it.ItemName)}</b></td>
              <td><b>${it.Qty}</b></td>
              <td>${fmt(it.UnitCost)}</td>
              <td><code>${esc(it.BatchNo || '—')}</code></td>
              <td><span class="small muted">${esc(it.Reason || '—')}</span></td>
              <td style="text-align:right;"><b style="color:var(--bad);">${fmt(it.LineTotal)}</b></td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="modal-actions" style="margin-top:16px;">
        <button class="btn btn-ghost" data-x>${t('close')}</button>
        <button class="btn btn-primary" id="btnPrintDebitNote">🖨️ Print Debit Note</button>
      </div>
    `, true);

    m.querySelectorAll('[data-x]').forEach(el => el.onclick = () => el.closest('.modal-backdrop').remove());

    m.querySelector('#btnPrintDebitNote').onclick = () => {
      const container = document.getElementById('printableReceiptArea');
      if (container) {
        container.innerHTML = renderSupplierDebitNoteHtml({
          returnNo: ret.ReturnNo,
          grnNo: ret.GrnNo,
          supplier: ret.Supplier,
          createdAt: ret.CreatedAt,
          returnedBy: ret.ReturnedBy,
          reason: ret.Reason,
          totalDebit: ret.TotalDebit,
          items: items.map(it => ({
            itemName: it.ItemName,
            qty: it.Qty,
            unitCost: it.UnitCost,
            lineTotal: it.LineTotal,
            batchNo: it.BatchNo
          }))
        });
        window.print();
      }
    };
  } catch (err) {
    toast(err.message, 1);
  }
}

/* ==========================================================================
   NEW SUPPLIER RETURN MODAL (DEBIT NOTE & STOCK DEDUCTION)
   ========================================================================== */
async function showNewSupplierReturnModal(preselectedGrn = null) {
  const catalog = await call('items:list');
  const physicalItems = catalog.filter(it => it.Active && !it.IsService);
  if (!physicalItems.length) return toast('No physical items in inventory to return', 1);

  const pad = n => String(n).padStart(2, '0');
  const d = new Date();
  const defaultRetNo = `SRT-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${Math.floor(100 + Math.random()*900)}`;

  let returnRows = [];

  let supplierName = preselectedGrn?.supplier || '';
  let linkedGrnNo = preselectedGrn?.grnNo || '';
  let linkedGrnId = preselectedGrn?.grnId || null;

  if (preselectedGrn && Array.isArray(preselectedGrn.items)) {
    returnRows = preselectedGrn.items.map(it => {
      const liveItem = catalog.find(p => p.Id === it.ItemId);
      const stock = liveItem ? liveItem.Stock : it.Qty;
      return {
        itemId: it.ItemId,
        name: it.ItemName,
        currentStock: stock,
        qty: Math.min(stock, it.Qty) || 1,
        unitCost: it.UnitCost,
        batchNo: it.BatchNo || '',
        reason: 'Damaged / Defective Goods'
      };
    }).filter(r => r.currentStock > 0);
  }

  if (!returnRows.length && physicalItems.length) {
    returnRows.push({
      itemId: physicalItems[0].Id,
      name: physicalItems[0].Name,
      currentStock: physicalItems[0].Stock,
      qty: 1,
      unitCost: Math.round(physicalItems[0].Price * 0.75),
      batchNo: '',
      reason: 'Damaged / Defective Goods'
    });
  }

  const m = modal(`
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:24px;">🚚</span>
        <div>
          <h3 class="modal-title">${t('newSupplierReturn')}</h3>
          <small class="muted">Return damaged, outdated edition or defective stock back to vendor & deduct inventory</small>
        </div>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <form id="suppReturnForm" style="margin-top:14px; display:flex; flex-direction:column; gap:14px;">
      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">Debit Note / Return Number *</span>
          <input name="returnNo" value="${defaultRetNo}" required style="font-family:monospace; font-weight:700;">
        </label>
        <label class="field-wrap">
          <span class="field-label">Supplier / Vendor Name *</span>
          <input name="supplier" value="${esc(supplierName)}" placeholder="e.g. Atlas Axillia, Richard Trading" required>
        </label>
        <label class="field-wrap">
          <span class="field-label">Linked GRN Number (Optional)</span>
          <input name="grnNo" value="${esc(linkedGrnNo)}" placeholder="e.g. GRN-20261025-01">
        </label>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 2fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">Primary Return Reason</span>
          <select name="reason" id="suppGeneralReason">
            <option value="Damaged / Defective Goods">Damaged / Defective Goods (හානි වූ භාණ්ඩ)</option>
            <option value="Old Edition / Outdated Stock">Old Edition / Outdated Stock (පරණ සංස්කරණ / පැරණි තොග)</option>
            <option value="Printing / Binding Defect">Printing / Binding Defect (මුද්‍රණ / බයින්ඩින් දෝෂ)</option>
            <option value="Wrong Item Delivered by Supplier">Wrong Item Delivered by Supplier (වැරදි භාණ්ඩයක් එවීම)</option>
            <option value="Overstock Return">Overstock Return (අතිරික්ත තොග ආපසු යැවීම)</option>
            <option value="Other">Other Reason (වෙනත්)</option>
          </select>
        </label>
        <label class="field-wrap">
          <span class="field-label">Notes / Instructions</span>
          <input name="notes" placeholder="Credit note reference or driver transport notes…">
        </label>
      </div>

      <!-- Return Items Table -->
      <div style="border:1px solid var(--border); border-radius:12px; overflow:hidden;">
        <div style="padding:10px 14px; background:var(--bg-input); display:flex; justify-content:space-between; align-items:center;">
          <b style="font-size:13px;">Items to Return to Supplier</b>
          <button type="button" class="btn btn-xs btn-primary" id="btnAddSuppRetRow">+ Add Another Product</button>
        </div>
        <div style="max-height:260px; overflow-y:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:12.5px;">
            <thead>
              <tr style="background:var(--bg-card-subtle);">
                <th style="padding:8px 10px;">Product Name</th>
                <th style="width:80px; padding:8px 10px;">Stock</th>
                <th style="width:95px; padding:8px 10px;">Return Qty</th>
                <th style="width:110px; padding:8px 10px;">Unit Cost</th>
                <th style="width:100px; padding:8px 10px;">Batch / Lot</th>
                <th style="width:110px; text-align:right; padding:8px 10px;">Total Debit</th>
                <th style="width:40px; padding:8px 10px;"></th>
              </tr>
            </thead>
            <tbody id="suppRetTableBody"></tbody>
          </table>
        </div>
      </div>

      <!-- Total Debit Footer Banner -->
      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 18px; border-radius:12px; background:radial-gradient(ellipse at top left, rgba(239,68,68,0.1), transparent 70%); border:1px solid rgba(239,68,68,0.3);">
        <div>
          <span class="muted small" style="text-transform:uppercase; font-weight:800; font-size:11px;">Total Debit Note Value</span>
          <h2 id="suppRetTotalDisplay" style="margin:2px 0 0; color:var(--bad); font-size:22px; font-weight:900;">LKR 0.00</h2>
        </div>
        <div class="modal-actions" style="margin:0;">
          <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
          <button type="submit" class="btn btn-primary" id="btnSubmitSuppRet" style="background:var(--bad); border:none; box-shadow:0 4px 12px rgba(239,68,68,0.3); font-weight:800;">
            🚚 Issue Debit Note & Deduct Stock
          </button>
        </div>
      </div>
    </form>
  `, true);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  const recalculateTotal = () => {
    let tot = 0;
    returnRows.forEach(r => {
      tot += (r.qty * r.unitCost);
    });
    m.querySelector('#suppRetTotalDisplay').textContent = fmt(tot);
    return tot;
  };

  const renderTableRows = () => {
    const tbody = m.querySelector('#suppRetTableBody');
    if (!returnRows.length) {
      tbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center; padding:24px;">No items selected. Click "+ Add Another Product" above.</td></tr>`;
      recalculateTotal();
      return;
    }

    tbody.innerHTML = returnRows.map((r, idx) => `
      <tr data-row="${idx}">
        <td style="padding:6px 10px;">
          <select class="sr-item-select" data-idx="${idx}" style="width:100%; font-size:12px; font-weight:700;">
            ${physicalItems.map(p => `<option value="${p.Id}" ${p.Id === r.itemId ? 'selected' : ''}>${esc(p.Name)} (Stock: ${p.Stock})</option>`).join('')}
          </select>
        </td>
        <td style="padding:6px 10px;">
          <b class="sr-stock-disp" style="font-size:12.5px;">${r.currentStock}</b>
        </td>
        <td style="padding:6px 10px;">
          <input type="number" class="sr-qty-inp" data-idx="${idx}" min="1" max="${r.currentStock}" value="${r.qty}" style="width:75px; padding:4px 6px; font-weight:800;">
        </td>
        <td style="padding:6px 10px;">
          <input type="number" step="0.5" class="sr-cost-inp" data-idx="${idx}" min="0" value="${r.unitCost}" style="width:90px; padding:4px 6px; font-weight:700;">
        </td>
        <td style="padding:6px 10px;">
          <input type="text" class="sr-batch-inp" data-idx="${idx}" value="${esc(r.batchNo)}" placeholder="Lot/Batch" style="width:85px; padding:4px 6px; font-size:11px;">
        </td>
        <td style="padding:6px 10px; text-align:right; font-weight:800; color:var(--bad);">
          ${fmt(r.qty * r.unitCost)}
        </td>
        <td style="padding:6px 10px; text-align:center;">
          <button type="button" class="btn btn-xs btn-ghost btn-del-row" data-idx="${idx}" style="color:var(--bad);">✕</button>
        </td>
      </tr>
    `).join('');

    // Wire inputs
    tbody.querySelectorAll('.sr-item-select').forEach(sel => {
      sel.onchange = () => {
        const idx = +sel.dataset.idx;
        const it = physicalItems.find(p => p.Id === +sel.value);
        if (it) {
          returnRows[idx].itemId = it.Id;
          returnRows[idx].name = it.Name;
          returnRows[idx].currentStock = it.Stock;
          returnRows[idx].unitCost = Math.round(it.Price * 0.75);
          if (returnRows[idx].qty > it.Stock) returnRows[idx].qty = Math.max(1, it.Stock);
          renderTableRows();
        }
      };
    });

    tbody.querySelectorAll('.sr-qty-inp').forEach(inp => {
      inp.oninput = () => {
        const idx = +inp.dataset.idx;
        let val = parseInt(inp.value) || 1;
        if (val > returnRows[idx].currentStock) {
          val = returnRows[idx].currentStock;
          inp.value = val;
          toast(`Cannot return more than available stock (${returnRows[idx].currentStock})`, 1);
        }
        if (val < 1) { val = 1; inp.value = 1; }
        returnRows[idx].qty = val;
        recalculateTotal();
        const tr = inp.closest('tr');
        if (tr) tr.querySelectorAll('td')[5].textContent = fmt(returnRows[idx].qty * returnRows[idx].unitCost);
      };
    });

    tbody.querySelectorAll('.sr-cost-inp').forEach(inp => {
      inp.oninput = () => {
        const idx = +inp.dataset.idx;
        returnRows[idx].unitCost = Math.max(0, parseFloat(inp.value) || 0);
        recalculateTotal();
        const tr = inp.closest('tr');
        if (tr) tr.querySelectorAll('td')[5].textContent = fmt(returnRows[idx].qty * returnRows[idx].unitCost);
      };
    });

    tbody.querySelectorAll('.sr-batch-inp').forEach(inp => {
      inp.oninput = () => {
        const idx = +inp.dataset.idx;
        returnRows[idx].batchNo = inp.value;
      };
    });

    tbody.querySelectorAll('.btn-del-row').forEach(btn => {
      btn.onclick = () => {
        returnRows.splice(+btn.dataset.idx, 1);
        renderTableRows();
      };
    });

    recalculateTotal();
  };

  m.querySelector('#btnAddSuppRetRow').onclick = () => {
    if (physicalItems.length) {
      returnRows.push({
        itemId: physicalItems[0].Id,
        name: physicalItems[0].Name,
        currentStock: physicalItems[0].Stock,
        qty: 1,
        unitCost: Math.round(physicalItems[0].Price * 0.75),
        batchNo: '',
        reason: 'Damaged / Defective Goods'
      });
      renderTableRows();
    }
  };

  renderTableRows();

  m.querySelector('#suppReturnForm').onsubmit = async e => {
    e.preventDefault();
    if (!returnRows.length) return toast('Please select at least one item to return', 1);

    const fd = new FormData(e.target);
    const supplier = fd.get('supplier')?.trim();
    if (!supplier) return toast('Supplier name is required', 1);

    const btn = m.querySelector('#btnSubmitSuppRet');
    btn.disabled = true;
    btn.textContent = 'Processing Return…';

    try {
      const res = await call('supplierReturns:create', {
        returnNo: fd.get('returnNo'),
        grnId: linkedGrnId,
        grnNo: fd.get('grnNo'),
        supplier,
        reason: fd.get('reason'),
        notes: fd.get('notes'),
        items: returnRows.map(r => ({
          itemId: r.itemId,
          qty: r.qty,
          unitCost: r.unitCost,
          batchNo: r.batchNo,
          reason: fd.get('reason')
        }))
      });

      m.close();
      toast(t('supplierReturnSuccess') + ` (${res.returnNo})`);

      // Refresh catalog and GRN view
      try {
        items = await call('items:list');
      } catch {}
      vGrn();

      // Print Debit Note Voucher
      const printContainer = document.getElementById('printableReceiptArea');
      if (printContainer) {
        printContainer.innerHTML = renderSupplierDebitNoteHtml(res, res.shopSettings);
        window.print();
      }
    } catch (err) {
      toast(err.message, 1);
      btn.disabled = false;
      btn.textContent = '🚚 Issue Debit Note & Deduct Stock';
    }
  };
}

async function showGrnDetailsModal(grnId) {
  try {
    const { grn, items } = await call('grn:get', { id: grnId });
    const m = modal(`
      <div class="modal-header">
        <div>
          <h3 class="modal-title">${esc(grn.GrnNo)}</h3>
          <small class="muted">${esc(grn.Supplier)} · ${fd(grn.CreatedAt)}</small>
        </div>
        <button class="modal-close-x" data-x>✕</button>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:12.5px; margin: 10px 0;">
        <div><b>${t('supplier')}:</b> ${esc(grn.Supplier)}</div>
        <div><b>${t('invoiceRef')}:</b> ${esc(grn.InvoiceRef || '—')}</div>
        <div><b>${t('receivedBy')}:</b> ${esc(grn.ReceivedBy)}</div>
        <div><b>${t('totalCost')}:</b> <span style="color:var(--brand); font-weight:800;">${fmt(grn.TotalCost)}</span></div>
        ${grn.Notes ? `<div style="grid-column:1/-1;"><b>${t('notes')}:</b> ${esc(grn.Notes)}</div>` : ''}
      </div>

      <table style="width:100%; border:1px solid var(--border-card); border-radius:12px; margin-top:8px;">
        <thead>
          <tr>
            <th>${t('item')}</th>
            <th>Qty</th>
            <th>${t('unitCost')}</th>
            <th>${t('batchNo')}</th>
            <th style="text-align:right;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(it => `
            <tr>
              <td><b>${esc(it.ItemName)}</b></td>
              <td>${it.Qty}</td>
              <td>${fmt(it.UnitCost)}</td>
              <td><code>${esc(it.BatchNo || '—')}</code></td>
              <td style="text-align:right;"><b>${fmt(it.LineTotal)}</b></td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="modal-actions" style="margin-top:16px;">
        <button class="btn btn-ghost" data-x>${t('close')}</button>
        <button class="btn btn-secondary" id="btnReturnFromGrn" style="color:var(--bad); border:1px solid rgba(239,68,68,0.3); font-weight:700;">
          ↩️ Return to Supplier (Debit Note)
        </button>
        <button class="btn btn-primary" onclick="window.print()">${t('print')}</button>
      </div>
    `, true);

    m.querySelectorAll('[data-x]').forEach(el => el.onclick = () => el.closest('.modal-backdrop').remove());

    const btnRet = m.querySelector('#btnReturnFromGrn');
    if (btnRet) {
      btnRet.onclick = () => {
        m.close();
        showNewSupplierReturnModal({
          grnId: grn.Id,
          grnNo: grn.GrnNo,
          supplier: grn.Supplier,
          items: items
        });
      };
    }
  } catch (err) {
    toast(err.message, 1);
  }
}

async function showNewGrnModal() {
  const [catalog] = await Promise.all([
    call('items:list'),
    loadCategories()
  ]);
  if (!catalog.length) return toast('Please add products to inventory before receiving GRN', 1);

  const categories = ['All', ...new Set([...categoriesList.map(c => c.Name), ...catalog.map(c => c.Category)].filter(Boolean))];
  const pad = n => String(n).padStart(2, '0');
  const d = new Date();
  const defaultGrnNo = `GRN-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${Math.floor(100 + Math.random()*900)}`;

  let rows = [];
  // Preload first item
  rows.push({
    itemId: catalog[0].Id,
    name: catalog[0].Name,
    category: catalog[0].Category,
    currentStock: catalog[0].Stock,
    qty: 10,
    unitCost: catalog[0].CostPrice > 0 ? +catalog[0].CostPrice : Math.round(catalog[0].Price * 0.75),
    sellingPrice: +catalog[0].Price,
    batchNo: `BCH-${d.getFullYear()}${pad(d.getMonth()+1)}-01`
  });

  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">${t('newGrn')}</h3>
        <small class="muted">Receive stock for Stationery, Books, Toys & inventory categories</small>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>

    <form id="grnForm" class="auth-form" style="gap:14px;">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <label class="field-wrap">
          <span class="field-label">${t('grnNo')}</span>
          <input name="grnNo" value="${defaultGrnNo}" required>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('supplier')}</span>
          <input name="supplier" placeholder="e.g. Atlas Axillia / Richard Trading / Sarasavi Publishers" required>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('invoiceRef')}</span>
          <input name="invoiceRef" placeholder="e.g. INV-99201">
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('notes')}</span>
          <input name="notes" placeholder="Delivery notes / Vehicle No / Batch info">
        </label>
      </div>

      <!-- Searchable Product Selector with Category Filter -->
      <div style="background:var(--bg-input); padding:12px; border-radius:12px; border:1px solid var(--border-card); display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <b style="font-size:13px;">🔍 Add Products to GRN (Search Across All Categories)</b>
          <button type="button" class="btn btn-sm" id="grnManualAddBtn">+ Add Row</button>
        </div>
        <div class="grn-product-search-box">
          <select id="grnCatFilter" style="width:160px; padding:8px 10px; font-weight:700;">
            ${categories.map(c => `<option value="${esc(c)}">${c === 'All' ? t('allCategories') : esc(c)}</option>`).join('')}
          </select>
          <div style="position:relative; flex:1;">
            <input id="grnItemSearch" placeholder="${t('selectProduct')}" autocomplete="off" style="width:100%; padding:8px 12px;">
            <div id="grnSuggestList" class="grn-suggest-dropdown hide"></div>
          </div>
        </div>
      </div>

      <!-- Inward Items Table -->
      <div style="overflow-x:auto; max-height:260px; border:1px solid var(--border-card); border-radius:12px;">
        <table style="width:100%; font-size:12.5px; border-collapse:collapse;">
          <thead>
            <tr style="background:var(--bg-input); text-align:left;">
              <th style="padding:8px 10px;">Item & Category</th>
              <th style="padding:8px 6px; text-align:center;">Current</th>
              <th style="padding:8px 6px; width:80px; text-align:center;">Inward Qty</th>
              <th style="padding:8px 6px; width:100px;">Cost Price</th>
              <th style="padding:8px 6px; width:105px;">Selling Price</th>
              <th style="padding:8px 6px; width:130px;">Batch / Lot No</th>
              <th style="padding:8px 6px; text-align:right;">Line Total</th>
              <th style="padding:8px 6px; width:30px;"></th>
            </tr>
          </thead>
          <tbody id="grnTbody"></tbody>
        </table>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:var(--bg-input); border-radius:12px;">
        <span style="font-weight:700;">${t('totalCost')}:</span>
        <b id="grnTotalCost" style="font-size:20px; color:var(--brand);">LKR 0.00</b>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${t('saveGrn')}</button>
      </div>
    </form>
  `, true);

  const renderRows = () => {
    const tbody = m.querySelector('#grnTbody');
    if (!tbody) return;

    tbody.innerHTML = rows.map((r, i) => `
      <tr style="border-bottom:1px solid var(--border-card);">
        <td style="padding:8px 10px;">
          <b>${esc(r.name)}</b>
          <div style="font-size:10.5px; color:var(--text-muted);">${esc(r.category || 'General')}</div>
        </td>
        <td style="padding:8px 6px; text-align:center; color:var(--text-muted); font-size:11.5px;">
          ${r.currentStock}
        </td>
        <td style="padding:8px 6px;">
          <input type="number" min="1" value="${r.qty}" data-idx="${i}" data-f="qty" style="padding:5px; text-align:center; width:100%;">
        </td>
        <td style="padding:8px 6px;">
          <input type="number" min="0" step="0.01" value="${r.unitCost}" data-idx="${i}" data-f="unitCost" style="padding:5px; width:100%;">
        </td>
        <td style="padding:8px 6px;">
          <input type="number" min="0" step="0.01" value="${r.sellingPrice}" data-idx="${i}" data-f="sellingPrice" style="padding:5px; width:100%; font-weight:700; color:var(--brand);">
        </td>
        <td style="padding:8px 6px;">
          <input type="text" value="${esc(r.batchNo)}" placeholder="Batch / Lot #" data-idx="${i}" data-f="batchNo" style="padding:5px; width:100%;">
        </td>
        <td style="padding:8px 6px; text-align:right; font-weight:800; color:var(--brand);">
          ${fmt((+r.qty || 0) * (+r.unitCost || 0))}
        </td>
        <td style="padding:8px 6px; text-align:center;">
          <button type="button" class="btn-ghost" data-delrow="${i}" style="color:var(--bad); font-size:14px; cursor:pointer; border:0; padding:2px;">✕</button>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="8" class="muted" style="text-align:center; padding:20px;">No items added yet. Search and select items above.</td></tr>`;

    const tot = rows.reduce((s, r) => s + (Number(r.qty) || 0) * (Number(r.unitCost) || 0), 0);
    m.querySelector('#grnTotalCost').textContent = fmt(tot);
  };

  renderRows();

  // Search and Autocomplete Logic
  const searchInput = m.querySelector('#grnItemSearch');
  const catFilter = m.querySelector('#grnCatFilter');
  const suggestList = m.querySelector('#grnSuggestList');

  const updateSuggestions = () => {
    const selCat = catFilter.value;
    const q = searchInput.value.toLowerCase().trim();

    const matches = catalog.filter(it => 
      (selCat === 'All' || it.Category === selCat) &&
      (it.Name + ' ' + (it.Barcode || '') + ' ' + it.Category).toLowerCase().includes(q)
    );

    if (!matches.length) {
      suggestList.innerHTML = `<div class="muted small" style="padding:10px 14px;">No products found</div>`;
      suggestList.classList.remove('hide');
      return;
    }

    suggestList.innerHTML = matches.slice(0, 15).map(it => `
      <div class="grn-suggest-item" data-item-id="${it.Id}">
        <div>
          <b>${esc(it.Name)}</b>
          <div style="font-size:11px; color:var(--text-muted);">${esc(it.Category)} · Stock: ${it.Stock} ${it.Barcode ? `· ${it.Barcode}` : ''}</div>
        </div>
        <div style="text-align:right;">
          <b style="color:var(--brand);">${fmt(it.Price)}</b>
          <span class="pill ok" style="font-size:10px; margin-left:6px;">+ Select</span>
        </div>
      </div>
    `).join('');
    suggestList.classList.remove('hide');
  };

  searchInput.oninput = updateSuggestions;
  searchInput.onfocus = updateSuggestions;
  catFilter.onchange = updateSuggestions;

  // Add selected item from autocomplete
  suggestList.onclick = e => {
    const itemEl = e.target.closest('[data-item-id]');
    if (!itemEl) return;
    const itId = +itemEl.dataset.itemId;
    const it = catalog.find(c => c.Id === itId);
    if (it) {
      rows.push({
        itemId: it.Id,
        name: it.Name,
        category: it.Category,
        currentStock: it.Stock,
        qty: 10,
        unitCost: it.CostPrice > 0 ? +it.CostPrice : Math.round(it.Price * 0.75),
        sellingPrice: +it.Price,
        batchNo: `BCH-${d.getFullYear()}${pad(d.getMonth()+1)}-${String(rows.length + 1).padStart(2, '0')}`
      });
      searchInput.value = '';
      suggestList.classList.add('hide');
      renderRows();
    }
  };

  // Close suggestions when clicking outside
  m.onclick = e => {
    if (!e.target.closest('.grn-product-search-box')) {
      suggestList.classList.add('hide');
    }
  };

  m.querySelector('#grnManualAddBtn').onclick = () => {
    const first = catalog[0];
    rows.push({
      itemId: first.Id,
      name: first.Name,
      category: first.Category,
      currentStock: first.Stock,
      qty: 10,
      unitCost: first.CostPrice > 0 ? +first.CostPrice : Math.round(first.Price * 0.75),
      sellingPrice: +first.Price,
      batchNo: ''
    });
    renderRows();
  };

  m.querySelector('#grnTbody').oninput = e => {
    const { idx, f } = e.target.dataset;
    if (idx != null && f && rows[idx]) {
      rows[idx][f] = e.target.value;
      const tot = rows.reduce((s, r) => s + (Number(r.qty) || 0) * (Number(r.unitCost) || 0), 0);
      m.querySelector('#grnTotalCost').textContent = fmt(tot);
    }
  };

  m.querySelector('#grnTbody').onclick = e => {
    const del = e.target.closest('[data-delrow]');
    if (del) {
      rows.splice(+del.dataset.delrow, 1);
      renderRows();
    }
  };

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  m.querySelector('#grnForm').onsubmit = async e => {
    e.preventDefault();
    if (!rows.length) return toast('Please add at least one product row to receive', 1);

    const fd = new FormData(e.target);
    try {
      await call('grn:create', {
        grnNo: fd.get('grnNo'),
        supplier: fd.get('supplier'),
        invoiceRef: fd.get('invoiceRef'),
        notes: fd.get('notes'),
        items: rows.map(r => ({
          itemId: +r.itemId,
          qty: +r.qty || 1,
          unitCost: +r.unitCost || 0,
          sellingPrice: r.sellingPrice !== undefined && r.sellingPrice !== '' ? +r.sellingPrice : undefined,
          batchNo: r.batchNo
        }))
      });
      m.close();
      toast(t('grnSaved'));
      vGrn();
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

/* ==========================================================================
   VIEW 5: REPORTS & ADVANCED BUSINESS INTELLIGENCE
   ========================================================================== */
const REPORTS = {
  daily: [
    'daily',
    () => [
      [t('date'), r => `<b style="font-size:13px;">${r.Day}</b>`],
      [t('bills'), r => `<span class="pill info">${r.Bills} bills</span>`],
      ['Gross Sales', r => fmt(+r.Total + (+r.Discount || 0))],
      ['Discounts', r => +r.Discount ? `<span style="color:var(--bad);">- ${fmt(r.Discount)}</span>` : '—'],
      ['Net Revenue', r => `<b style="color:var(--brand); font-size:14px;">${fmt(r.Total)}</b>`]
    ]
  ],
  items: [
    'itemwise',
    () => [
      [t('item'), r => `<b>${esc(r.Item)}</b>`],
      ['Category', r => `<span class="pill info">${esc(r.Category || 'General')}</span>`],
      [t('qtySold'), r => `<b>${r.Qty} units</b>`],
      ['Total Sales', r => `<b style="color:var(--brand);">${fmt(r.Total)}</b>`]
    ]
  ],
  cashiers: [
    'cashierwise',
    () => [
      [t('cashier'), r => `<b>${esc(r.Cashier)}</b>`],
      [t('bills'), r => `<span class="pill info">${r.Bills} bills</span>`],
      ['Avg Ticket (AOV)', r => fmt(r.AOV || (r.Bills ? r.Total / r.Bills : 0))],
      ['Total Collected', r => `<b style="color:var(--brand); font-size:14px;">${fmt(r.Total)}</b>`]
    ]
  ],
  grn: [
    'grnReport',
    () => [
      ['GRN Number', r => `<b style="color:var(--brand); font-family:monospace;">${esc(r.GrnNo)}</b>`],
      ['Supplier / Vendor', r => `<b>${esc(r.Supplier)}</b>`],
      ['Invoice / Ref', r => `<code style="font-size:11.5px;">${esc(r.InvoiceRef)}</code>`],
      ['Items Received', r => `<span class="pill ok">${r.ItemsCount} items (${r.TotalQty} units)</span>`],
      ['Received By', r => `<span class="small muted">${esc(r.ReceivedBy)}</span>`],
      [t('date'), r => r.Day],
      ['Total Purchase Cost', r => `<b style="font-size:13.5px;">${fmt(r.Total)}</b>`]
    ]
  ],
  grn_items: [
    'grnItemsReport',
    () => [
      ['Item Received', r => `<b>${esc(r.Item)}</b>`],
      ['Supplier', r => esc(r.Supplier)],
      ['GRN Ref', r => `<code style="font-size:11px;">${esc(r.GrnNo)}</code>`],
      ['Batch / Lot', r => `<span class="small muted">${esc(r.BatchNo || '—')}</span>`],
      ['Units', r => `<b>${r.Qty}</b>`],
      ['Unit Cost', r => fmt(r.UnitCost)],
      [t('date'), r => r.Day],
      ['Line Total', r => `<b style="font-size:13px;">${fmt(r.Total)}</b>`]
    ]
  ],
  returns: [
    'returnsReport',
    () => [
      ['Return Voucher', r => `<b style="color:var(--bad); font-family:monospace;">${esc(r.ReturnNo)}</b>`],
      ['Original Invoice', r => `<span class="pill info">${esc(r.InvoiceNo)}</span>`],
      ['Cashier', r => esc(r.Cashier)],
      ['Refund Method', r => `<span class="pill ${r.Method === 'Card' ? 'info' : 'ok'}">${esc(r.Method)}</span>`],
      ['Return Reason', r => `<span class="small muted">${esc(r.Reason)}</span>`],
      ['Returned Units', r => `${r.ItemsCount} items (${r.TotalQty} units)`],
      [t('date'), r => r.Day],
      ['Refund Amount', r => `<b style="color:var(--bad); font-size:13.5px;">${fmt(r.Total)}</b>`]
    ]
  ],
  supplier_returns: [
    'reportSupplierReturns',
    () => [
      ['Debit Note #', r => `<b style="color:var(--brand); font-family:monospace;">${esc(r.ReturnNo)}</b>`],
      ['Supplier / Vendor', r => `<b>${esc(r.Supplier)}</b>`],
      ['GRN Ref', r => `<code style="font-size:11.5px;">${esc(r.GrnNo)}</code>`],
      ['Return Reason', r => `<span class="small muted">${esc(r.Reason)}</span>`],
      ['Returned By', r => `<span class="small muted">${esc(r.ReturnedBy)}</span>`],
      ['Items Returned', r => `<span class="pill info">${r.ItemsCount} items (${r.TotalQty} units)</span>`],
      [t('date'), r => r.Day],
      ['Debit Total', r => `<b style="color:var(--brand); font-size:13.5px;">${fmt(r.Total)}</b>`]
    ]
  ],
  supplier_return_items: [
    'reportSupplierReturnItems',
    () => [
      ['Item Returned', r => `<b>${esc(r.Item)}</b>`],
      ['Supplier', r => esc(r.Supplier)],
      ['Debit Voucher', r => `<code style="font-size:11px;">${esc(r.ReturnNo)}</code>`],
      ['Batch No', r => `<span class="small muted">${esc(r.BatchNo)}</span>`],
      ['Reason', r => `<span class="small muted">${esc(r.Reason)}</span>`],
      ['Units', r => `<b>${r.Qty}</b>`],
      ['Unit Cost', r => fmt(r.UnitCost)],
      [t('date'), r => r.Day],
      ['Total Line Debit', r => `<b style="font-size:13px;">${fmt(r.Total)}</b>`]
    ]
  ],
  categories: [
    'categoryReport',
    () => [
      ['Product / Service Category', r => `<b style="font-size:13.5px;">${esc(r.Category)}</b>`],
      ['Bills Count', r => `<span class="pill info">${r.Bills} bills</span>`],
      ['Units Sold / Jobs', r => `<b>${r.Qty}</b>`],
      ['Revenue Total', r => `<b style="color:var(--brand); font-size:14px;">${fmt(r.Total)}</b>`]
    ]
  ],
  payments: [
    'paymentReport',
    () => [
      ['Payment Method', r => `<b style="font-size:13.5px;">${esc(r.Method)}</b>`],
      ['Transactions Count', r => `<span class="pill info">${r.Bills} transactions</span>`],
      ['Total Collected', r => `<b style="color:var(--brand); font-size:14px;">${fmt(r.Total)}</b>`]
    ]
  ],
  reloads: [
    'reloadsReport',
    () => [
      ['Invoice No', r => `<code style="font-size:11.5px; font-weight:800; color:var(--brand);">${esc(r.InvoiceNo || 'INV-' + String(r.Id).padStart(6, '0'))}</code>`],
      ['Reload / Bill Details', r => `<b>${esc(r.ItemName)}</b>`],
      ['Operator', r => {
        const n = (r.ItemName || '').toLowerCase();
        if (n.includes('dialog')) return '<span class="pill danger" style="background:#ffe4e6; color:#be123c; font-weight:800; display:inline-flex; align-items:center; gap:5px;"><img src="assets/telco/dialog.png" style="height:12px; background:#fff; padding:1px 3px; border-radius:3px;"> Dialog</span>';
        if (n.includes('mobitel')) return '<span class="pill info" style="background:#dbeafe; color:#1d4ed8; font-weight:800; display:inline-flex; align-items:center; gap:5px;"><img src="assets/telco/mobitel.png" style="height:12px; background:#fff; padding:1px 3px; border-radius:3px;"> Mobitel</span>';
        if (n.includes('airtel')) return '<span class="pill danger" style="background:#fee2e2; color:#b91c1c; font-weight:800; display:inline-flex; align-items:center; gap:5px;"><img src="assets/telco/airtel.png" style="height:12px; background:#fff; padding:1px 3px; border-radius:3px;"> Airtel</span>';
        if (n.includes('hutch')) return '<span class="pill warning" style="background:#ffedd5; color:#c2410c; font-weight:800; display:inline-flex; align-items:center; gap:5px;"><img src="assets/telco/hutch.png" style="height:12px; background:#fff; padding:1px 3px; border-radius:3px;"> Hutch</span>';
        return '<span class="pill neutral" style="font-weight:800;">⚡ Utility Bill</span>';
      }],
      [t('paymentMethod'), r => `<span class="pill neutral">${esc(r.PaymentMethod || 'Cash')}</span>`],
      ['Amount (LKR)', r => `<b style="font-size:13.5px;">${fmt(r.Amount)}</b>`],
      ['Est. Profit (4%)', r => `<b style="color:#10b981; font-size:13px;">+${fmt(r.Amount * 0.04)}</b>`],
      ['Cashier', r => `<span class="small muted">${esc(r.Cashier || 'Admin')}</span>`],
      [t('date'), r => `<span class="small muted">${r.Day}</span>`]
    ]
  ]
};

async function vReports() {
  const getDaysAgo = n => {
    const d = new Date(Date.now() - n * 864e5 - new Date().getTimezoneOffset() * 6e4);
    return d.toISOString().slice(0, 10);
  };
  const getStartOfMonth = () => {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), 1 - new Date().getTimezoneOffset() * 6e4 / 864e5);
    return d.toISOString().slice(0, 10);
  };

  let currentRows = [];
  let currentCols = [];
  let currentReportKey = 'daily';

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('reports')}</h2>
        <span class="muted small">Sales revenue, supplier GRN purchases, cashier rankings & returns</span>
      </div>
      <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
        <button class="btn btn-ghost" id="btnPrintReport">🖨️ ${t('printReport')}</button>
        <button class="btn btn-secondary" id="btnExportCsv">📥 ${t('exportCsv')}</button>
      </div>
    </div>

    <!-- Filters Panel -->
    <div class="panel-card" style="margin-bottom:18px; padding:18px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
        <div style="min-width:280px; flex:1;">
          <span class="field-label" style="display:block; margin-bottom:5px; font-size:11px; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">Select Report Type</span>
          <select id="rt" style="width:100%; font-weight:700; font-size:13.5px; height:42px;">
            <option value="daily">📊 Daily Sales & Revenue Breakdown</option>
            <option value="items">📦 Item-wise Sales Breakdown</option>
            <option value="cashiers">👨‍💼 Cashier Performance & AOV</option>
            <option value="grn">🚚 GRN Supplier Receiving & Purchase Costs</option>
            <option value="grn_items">📋 GRN Item Receiving Detail (Batch & Costs)</option>
            <option value="returns">↩️ Customer Returns & Refunds Breakdown</option>
            <option value="supplier_returns">📤 Supplier Returns & Debit Notes</option>
            <option value="supplier_return_items">📋 Supplier Return Item Details</option>
            <option value="categories">🏷️ Sales by Category & Service</option>
            <option value="payments">💳 Payment Methods Split (Cash vs Card)</option>
            <option value="reloads">📱 Mobile Reloads & Telco Bill Summary</option>
          </select>
        </div>

        <div>
          <span class="field-label" style="display:block; margin-bottom:5px; font-size:11px; text-transform:uppercase; font-weight:800; letter-spacing:0.5px;">Quick Date Range</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="today">Today</button>
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="yesterday">Yesterday</button>
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="week">7 Days</button>
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="month">This Month</button>
            <button type="button" class="btn btn-xs btn-ghost btn-q-range" data-range="all">90 Days</button>
          </div>
        </div>

        <div style="display:flex; gap:8px; align-items:flex-end;">
          <div>
            <span class="field-label" style="font-size:11px; text-transform:uppercase; font-weight:800;">${t('from')}</span>
            <input id="f" type="date" value="${getStartOfMonth()}" style="height:42px; width:135px; font-weight:700;">
          </div>
          <div>
            <span class="field-label" style="font-size:11px; text-transform:uppercase; font-weight:800;">${t('to')}</span>
            <input id="t" type="date" value="${today()}" style="height:42px; width:135px; font-weight:700;">
          </div>
          <button class="btn btn-primary" id="run" style="height:42px; padding:0 18px; font-weight:800;">
            ⚡ ${t('run')}
          </button>
        </div>
      </div>
    </div>

    <!-- Summary KPI Cards -->
    <div id="reportSummaryCards" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:18px;"></div>

    <!-- Table Results Card -->
    <div class="table-card" id="out"></div>
  `;

  const run = async () => {
    try {
      currentReportKey = $('#rt').value;
      const reportDef = REPORTS[currentReportKey];
      if (!reportDef) return;

      currentCols = reportDef[1]();
      const fromVal = $('#f').value;
      const toVal = $('#t').value;

      currentRows = await call('reports:' + currentReportKey, { from: fromVal, to: toVal });

      const isReloadsReport = currentReportKey === 'reloads';
      const grandTotal = isReloadsReport
        ? currentRows.reduce((s, r) => s + Number(r.Amount || 0), 0)
        : currentRows.reduce((s, r) => s + Number(r.Total || 0), 0);
      const estProfit = isReloadsReport ? grandTotal * 0.04 : 0;
      const totalUnits = currentRows.reduce((s, r) => s + Number(r.TotalQty || r.Qty || r.Bills || 0), 0);

      const isReturnReport = currentReportKey === 'returns';
      const isSupplierReturn = currentReportKey.startsWith('supplier_return');
      const isGrnReport = currentReportKey.startsWith('grn');

      const volumeLabel = isReloadsReport ? 'Est. Telco Commission (4%)' : isGrnReport ? 'Goods Received Volume' : (isReturnReport || isSupplierReturn) ? 'Items Returned Volume' : 'Total Volume / Units';
      const volumeSub = isReloadsReport ? 'Net profit earned by bookshop' : isGrnReport ? 'Total physical units received' : isSupplierReturn ? 'Units returned to vendor' : isReturnReport ? 'Units processed for refund' : 'Total volume handled';
      const volumeDisplay = isReloadsReport ? `+${fmt(estProfit)}` : totalUnits.toLocaleString();
      const totalAmountLabel = isReloadsReport ? 'Total Reload & Bill Volume' : isReturnReport ? 'Total Customer Refund' : isSupplierReturn ? 'Total Supplier Debit' : isGrnReport ? 'Total Supplier Cost' : 'Grand Total Revenue';
      const themeColor = isReloadsReport ? '#10b981' : isReturnReport ? 'var(--bad)' : isSupplierReturn ? 'var(--accent-amber, #f59e0b)' : 'var(--brand)';

      $('#reportSummaryCards').innerHTML = `
        <div class="panel-card" style="display:flex; flex-direction:column; gap:4px;">
          <span class="muted small" style="text-transform:uppercase; font-weight:800; font-size:11px;">Total Entries</span>
          <h3 style="margin:0; font-size:20px; font-weight:800;">${currentRows.length} ${isReloadsReport ? 'Reloads' : 'Records'}</h3>
          <small class="muted">Matching selected date range</small>
        </div>

        <div class="panel-card" style="display:flex; flex-direction:column; gap:4px; ${isReloadsReport ? 'border-left:4px solid #10b981;' : ''}">
          <span class="muted small" style="text-transform:uppercase; font-weight:800; font-size:11px; ${isReloadsReport ? 'color:#10b981;' : ''}">
            ${volumeLabel}
          </span>
          <h3 style="margin:0; font-size:20px; font-weight:800; ${isReloadsReport ? 'color:#10b981;' : ''}">${volumeDisplay}</h3>
          <small class="muted">${volumeSub}</small>
        </div>

        <div class="panel-card" style="display:flex; flex-direction:column; gap:4px; border-left:4px solid ${themeColor};">
          <span class="muted small" style="text-transform:uppercase; font-weight:800; font-size:11px;">
            ${totalAmountLabel}
          </span>
          <h3 style="margin:0; font-size:20px; font-weight:900; color:${themeColor};">
            ${fmt(grandTotal)}
          </h3>
          <small class="muted">${fromVal} to ${toVal}</small>
        </div>
      `;

      $('#out').innerHTML = `
        <table>
          <thead>
            <tr>${currentCols.map(c => `<th>${c[0]}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${currentRows.map(r => `<tr>${currentCols.map(c => `<td>${c[1](r)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${currentCols.length}" class="muted" style="text-align:center; padding:36px;">${t('noData')}</td></tr>`}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="${currentCols.length - 1}" style="font-weight:800; font-size:13.5px;">${t('grand')}</td>
              <td style="font-weight:900; font-size:15px; color:${themeColor};">
                ${fmt(grandTotal)}
              </td>
            </tr>
          </tfoot>
        </table>
      `;
    } catch (e) {
      toast(e.message, 1);
    }
  };

  // Quick Range Event Handlers
  document.querySelectorAll('.btn-q-range').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.btn-q-range').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const r = btn.dataset.range;
      if (r === 'today') {
        $('#f').value = today();
        $('#t').value = today();
      } else if (r === 'yesterday') {
        $('#f').value = getDaysAgo(1);
        $('#t').value = getDaysAgo(1);
      } else if (r === 'week') {
        $('#f').value = getDaysAgo(7);
        $('#t').value = today();
      } else if (r === 'month') {
        $('#f').value = getStartOfMonth();
        $('#t').value = today();
      } else if (r === 'all') {
        $('#f').value = getDaysAgo(90);
        $('#t').value = today();
      }
      run();
    };
  });

  // Print Report Handler
  $('#btnPrintReport').onclick = () => {
    if (!currentRows || !currentRows.length) return toast('No report data to print', 1);
    const container = document.getElementById('printableReceiptArea');
    if (!container) return;
    const reportTitle = $('#rt').selectedOptions[0]?.text || 'Business Report';
    const grandTotal = currentRows.reduce((s, r) => s + Number(r.Total || 0), 0);

    container.innerHTML = `
      <div style="font-family:sans-serif; color:#000; padding:24px; background:#fff;">
        <div style="border-bottom:2px solid #000; padding-bottom:10px; margin-bottom:16px;">
          <h2 style="margin:0; font-size:20px; font-weight:900;">AMECTAR BOOKSHOP & COMMUNICATION</h2>
          <h3 style="margin:4px 0 0; font-size:16px; font-weight:800; color:#333;">${reportTitle}</h3>
          <div style="font-size:12px; margin-top:4px; color:#666;">
            Date Range: <b>${$('#f').value}</b> to <b>${$('#t').value}</b> · Generated: ${new Date().toLocaleString()} · By: ${me?.fullName || 'Admin'}
          </div>
        </div>

        <table style="width:100%; border-collapse:collapse; font-size:12px; text-align:left;">
          <thead>
            <tr style="border-bottom:2px solid #222; background:#f5f5f5;">
              ${currentCols.map(c => `<th style="padding:8px 6px; font-weight:800;">${c[0]}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${currentRows.map(r => `
              <tr style="border-bottom:1px solid #ddd;">
                ${currentCols.map(c => `<td style="padding:7px 6px;">${String(c[1](r)).replace(/<[^>]*>/g, '').trim()}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr style="border-top:2px solid #000; font-weight:900; background:#f9f9f9;">
              <td colspan="${currentCols.length - 1}" style="padding:10px 6px; font-size:13px;">GRAND TOTAL</td>
              <td style="padding:10px 6px; font-size:14px;">${fmt(grandTotal)}</td>
            </tr>
          </tfoot>
        </table>

        <div style="margin-top:20px; font-size:10px; color:#888; text-align:right;">
          Amectar Bookshop POS Enterprise System · Confidential Business Document
        </div>
      </div>
    `;
    window.print();
  };

  // CSV Export Handler
  $('#btnExportCsv').onclick = () => {
    if (!currentRows || !currentRows.length) return toast('No report data to export', 1);
    const headers = currentCols.map(c => `"${c[0].replace(/"/g, '""')}"`).join(',');
    const lines = currentRows.map(r => {
      return currentCols.map(c => {
        let val = String(c[1](r)).replace(/<[^>]*>/g, '').trim();
        return `"${val.replace(/"/g, '""')}"`;
      }).join(',');
    });
    const csvData = [headers, ...lines].join('\n');
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Report_${currentReportKey}_${today()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast('CSV file exported successfully!');
  };

  $('#run').onclick = run;
  $('#rt').onchange = run;
  run();
}

/* ==========================================================================
   VIEW 6: USERS (RBAC & GRANULAR PERMISSIONS)
   ========================================================================== */
function userPasswordModal(u) {
  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">🔑 Reset Staff Password</h3>
        <span class="muted small">Changing password for <b>${esc(u.Username)}</b> (${esc(u.FullName)})</span>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form class="auth-form" style="margin-top:14px; display:flex; flex-direction:column; gap:14px;">
      <label class="field-wrap">
        <span class="field-label">${t('newPassword')} *</span>
        <input name="newPassword" id="usrNewPwd" type="password" minlength="6" required placeholder="Minimum 6 characters" autocomplete="new-password">
      </label>
      <label class="field-wrap">
        <span class="field-label">${t('confirmPassword')} *</span>
        <input name="confirmPassword" id="usrConfPwd" type="password" minlength="6" required placeholder="Re-type new password" autocomplete="new-password">
      </label>
      <div style="display:flex; align-items:center; gap:8px;">
        <input type="checkbox" id="showPwdToggle" style="accent-color:var(--brand); cursor:pointer;">
        <label for="showPwdToggle" class="small muted" style="cursor:pointer; user-select:none;">Show passwords</label>
      </div>
      <div class="modal-actions" style="margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">Update Password</button>
      </div>
    </form>
  `);
  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);
  const showToggle = m.querySelector('#showPwdToggle');
  const p1 = m.querySelector('#usrNewPwd');
  const p2 = m.querySelector('#usrConfPwd');
  showToggle.onchange = () => {
    const ty = showToggle.checked ? 'text' : 'password';
    p1.type = ty;
    p2.type = ty;
  };
  m.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (data.newPassword !== data.confirmPassword) {
      toast(t('passMismatch') || 'Passwords do not match', 1);
      return;
    }
    if (data.newPassword.length < 6) {
      toast(t('passMinLength') || 'Password must be at least 6 characters', 1);
      return;
    }
    try {
      await call('users:changePassword', { id: u.Id, newPassword: data.newPassword });
      m.close();
      toast(`Password for ${u.Username} updated successfully!`);
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

function userEditModal(u = {}) {
  const isEdit = !!u.Id;
  const currentRole = u.Role || C;
  let initialPerms = [];
  if (u.Permissions) {
    initialPerms = u.Permissions.split(',').map(s => s.trim().toLowerCase());
  } else if (isEdit) {
    if (u.Role === M) initialPerms = ['dashboard', 'pos', 'items', 'grn', 'reports', 'receipts'];
    else if (u.Role === C) initialPerms = ['pos', 'dashboard'];
    else if (u.Role === A) initialPerms = SYSTEM_MODULES.map(m => m.key);
  } else {
    initialPerms = ['pos', 'dashboard'];
  }

  const m = modal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">${isEdit ? 'Edit Staff User & System Permissions' : 'Create New Staff User'}</h3>
        <span class="muted small">${isEdit ? `Updating account for <b>${esc(u.Username)}</b>` : 'Add cashier, store manager or admin staff'}</span>
      </div>
      <button class="modal-close-x" data-x>✕</button>
    </div>
    <form class="auth-form" style="margin-top:14px; display:flex; flex-direction:column; gap:16px;">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <label class="field-wrap">
          <span class="field-label">${t('username')} *</span>
          <input name="username" type="text" value="${esc(u.Username || '')}" required placeholder="e.g. kasun" ${isEdit ? '' : 'autofocus'}>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('fullName')} *</span>
          <input name="fullName" type="text" value="${esc(u.FullName || '')}" required placeholder="e.g. Kasun Perera">
        </label>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
        <label class="field-wrap">
          <span class="field-label">${t('role')}</span>
          <select name="role" id="userRoleSelect">
            <option value="${C}" ${currentRole === C ? 'selected' : ''}>${t(C)}</option>
            <option value="${M}" ${currentRole === M ? 'selected' : ''}>${t(M)}</option>
            <option value="${A}" ${currentRole === A ? 'selected' : ''}>${t(A)}</option>
          </select>
        </label>
        <label class="field-wrap">
          <span class="field-label">${t('active')}</span>
          <select name="active">
            <option value="Yes" ${u.Active !== false ? 'selected' : ''}>Active</option>
            <option value="No" ${u.Active === false ? 'selected' : ''}>Disabled</option>
          </select>
        </label>
      </div>

      <label class="field-wrap">
        <span class="field-label">${t('password')} ${isEdit ? '<span class="muted small">(Leave blank to keep unchanged)</span>' : '* (min 6 characters)'}</span>
        <input name="password" type="password" minlength="${isEdit ? '0' : '6'}" ${isEdit ? '' : 'required'} placeholder="${isEdit ? 'Leave blank to keep current password' : 'Enter login password'}">
      </label>

      <!-- Granular System Permissions Section -->
      <div class="perms-container">
        <div class="perms-header">
          <div>
            <div style="font-size:13px; font-weight:800; color:var(--text-main); display:flex; align-items:center; gap:6px;">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <span>System Permissions & Feature Access</span>
            </div>
            <span class="muted small">Grant or restrict specific module access for this user</span>
          </div>
          <div class="perms-presets">
            <button type="button" class="perms-preset-btn" id="presetCashier">Cashier Default</button>
            <button type="button" class="perms-preset-btn" id="presetManager">Manager Default</button>
            <button type="button" class="perms-preset-btn" id="presetAll">All Features</button>
            <button type="button" class="perms-preset-btn" id="presetNone">Clear</button>
          </div>
        </div>

        <div id="superAdminNotice" class="hide" style="padding:10px 14px; background:rgba(124,58,237,0.08); border:1px solid rgba(124,58,237,0.2); border-radius:10px; font-size:12px; color:var(--brand); font-weight:700;">
          👑 Super Admin accounts always have master access to all features, settings and users.
        </div>

        <div class="perms-grid" id="permsGrid">
          ${SYSTEM_MODULES.map(m => `
            <label class="perm-card-label">
              <input type="checkbox" name="perms" value="${m.key}" ${initialPerms.includes(m.key) ? 'checked' : ''}>
              <div class="perm-card-info">
                <span class="perm-card-title">${m.name}</span>
                <span class="perm-card-desc">${m.desc}</span>
              </div>
            </label>
          `).join('')}
        </div>
      </div>

      <div class="modal-actions" style="margin-top:10px;">
        <button type="button" class="btn btn-ghost" data-x>${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Create User'}</button>
      </div>
    </form>
  `, true);

  m.querySelectorAll('[data-x]').forEach(el => el.onclick = m.close);

  const roleSelect = m.querySelector('#userRoleSelect');
  const notice = m.querySelector('#superAdminNotice');
  const checkBoxes = () => [...m.querySelectorAll('input[name="perms"]')];

  const updateRoleUI = () => {
    const isSA = roleSelect.value === A;
    notice.classList.toggle('hide', !isSA);
    if (isSA) {
      checkBoxes().forEach(cb => cb.checked = true);
    }
  };
  roleSelect.onchange = updateRoleUI;
  updateRoleUI();

  m.querySelector('#presetCashier').onclick = () => {
    checkBoxes().forEach(cb => cb.checked = ['pos', 'dashboard'].includes(cb.value));
  };
  m.querySelector('#presetManager').onclick = () => {
    checkBoxes().forEach(cb => cb.checked = ['pos', 'dashboard', 'items', 'grn', 'reports', 'receipts'].includes(cb.value));
  };
  m.querySelector('#presetAll').onclick = () => {
    checkBoxes().forEach(cb => cb.checked = true);
  };
  m.querySelector('#presetNone').onclick = () => {
    checkBoxes().forEach(cb => cb.checked = false);
  };

  m.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const selectedPerms = checkBoxes().filter(cb => cb.checked).map(cb => cb.value).join(',');
    const pwd = (fd.get('password') || '').trim();
    if (!isEdit && (!pwd || pwd.length < 6)) {
      toast(t('passMinLength') || 'Password must be at least 6 characters', 1);
      return;
    }
    if (isEdit && pwd && pwd.length < 6) {
      toast(t('passMinLength') || 'Password must be at least 6 characters', 1);
      return;
    }
    try {
      await call('users:save', {
        id: u.Id,
        username: fd.get('username'),
        fullName: fd.get('fullName'),
        role: fd.get('role'),
        active: fd.get('active') === 'Yes',
        password: pwd || undefined,
        permissions: selectedPerms
      });
      if (isEdit && me && me.id === u.Id) {
        me.fullName = fd.get('fullName');
        me.role = fd.get('role');
        me.permissions = selectedPerms;
        shell();
      }
      m.close();
      toast('User and permissions saved successfully!');
      vUsers();
    } catch (err) {
      toast(err.message, 1);
    }
  };
}

async function vUsers() {
  const us = await call('users:list');
  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800; display:flex; align-items:center; gap:8px;">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2">${ICON.users}</svg>
          <span>${t('users')} & System Permissions</span>
        </h2>
        <span class="muted small">Staff accounts, granular feature permissions & password control (Super Admin Only)</span>
      </div>
      <button class="btn btn-primary" id="nu" style="display:flex; align-items:center; gap:6px;">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        <span>${t('newUser')}</span>
      </button>
    </div>

    <div class="table-card" id="userTbl">
      <table>
        <thead>
          <tr>
            <th>User Account</th>
            <th>Role</th>
            <th>Assigned System Permissions</th>
            <th>Status</th>
            <th style="text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${us.map(u => {
            const isSA = u.Role === A;
            const permsList = u.Permissions ? u.Permissions.split(',').map(s => s.trim().toLowerCase()) : (
              u.Role === M ? ['dashboard', 'pos', 'items', 'grn', 'reports', 'receipts'] :
              u.Role === C ? ['pos', 'dashboard'] : ['*']
            );
            return `
              <tr>
                <td>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <div class="user-avatar-circle" style="width:34px; height:34px; font-size:14px; background:var(--brand); color:#fff; border-radius:50%; display:grid; place-items:center; font-weight:800;">
                      ${esc(u.FullName || u.Username).charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style="font-weight:800; color:var(--text-main); font-size:13.5px;">${esc(u.Username)}</div>
                      <div class="muted small">${esc(u.FullName)}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="pill ${isSA ? 'info' : u.Role === M ? 'warn' : 'ok'}">${t(u.Role)}</span>
                </td>
                <td style="max-width:320px;">
                  ${isSA ? `
                    <span class="perm-badge-pill" style="background:rgba(124,58,237,0.12); color:var(--brand); border-color:rgba(124,58,237,0.3); font-weight:800;">
                      ★ Master Access (All Features)
                    </span>
                  ` : (
                    permsList.length ? permsList.map(p => {
                      const mod = SYSTEM_MODULES.find(m => m.key === p);
                      return `<span class="perm-badge-pill">${mod ? mod.name : p}</span>`;
                    }).join(' ') : `<span class="muted small">No permissions assigned</span>`
                  )}
                </td>
                <td>
                  <span class="pill ${u.Active ? 'ok' : 'no'}">${u.Active ? t('Yes') : t('No')}</span>
                </td>
                <td style="text-align:right;">
                  <div style="display:inline-flex; gap:6px;">
                    <button class="btn btn-sm btn-outline edit-user-btn" data-id="${u.Id}">Permissions & Edit</button>
                    <button class="btn btn-sm btn-ghost pwd-user-btn" data-id="${u.Id}" title="Reset Password" style="color:var(--brand); font-weight:700;">🔑 Password</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  $('#nu').onclick = () => userEditModal();
  $('#userTbl').onclick = e => {
    const editBtn = e.target.closest('.edit-user-btn');
    if (editBtn) {
      const u = us.find(x => x.Id === +editBtn.dataset.id);
      if (u) userEditModal(u);
      return;
    }
    const pwdBtn = e.target.closest('.pwd-user-btn');
    if (pwdBtn) {
      const u = us.find(x => x.Id === +pwdBtn.dataset.id);
      if (u) userPasswordModal(u);
      return;
    }
  };
}

/* ==========================================================================
   VIEW 7: SUBSCRIPTION & SUPER ADMIN'S BANK ACCOUNT CONFIGURATION
   ========================================================================== */
async function vSubs() {
  const [{ status: s, payments }, codesInfo] = await Promise.all([
    call('sub:overview'),
    call('sub:listCodes')
  ]);
  const isSub = s.subEnabled !== false;
  const label = !isSub 
    ? '💎 One-Time Lifetime License Active' 
    : { ok: t('stActive'), warning: t('stWarn'), locked: t('stLocked') }[s.state];
  const b = s.bankDetails || {};

  $('#view').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
      <div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">${t('subs')}</h2>
        <span class="muted small">Monthly software licensing, Super Admin bank account & activation codes</span>
      </div>
      <div style="display:flex; gap:10px;">
        <button class="btn btn-sm" id="btnBankCfg">${t('bankCfg')}</button>
        <button class="btn btn-sm" id="cfg">${t('feeCfg')}</button>
        <button class="btn btn-primary btn-sm" id="pay">${t('recPay')}</button>
      </div>
    </div>

    <!-- Project Licensing Model Switcher (Subscription vs One-Payment Lifetime License) -->
    <div class="panel-card" style="margin-bottom:20px; border:2px solid ${isSub ? 'var(--brand)' : 'var(--accent-lime)'}; background:radial-gradient(ellipse at top left, ${isSub ? 'rgba(91,82,249,0.08)' : 'rgba(16,185,129,0.08)'}, transparent 70%);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
        <div style="display:flex; align-items:center; gap:14px;">
          <div style="width:48px; height:48px; border-radius:14px; background:${isSub ? 'var(--brand-light)' : 'rgba(16,185,129,0.15)'}; display:grid; place-items:center; font-size:24px;">
            ${isSub ? '🔄' : '💎'}
          </div>
          <div>
            <div style="display:flex; align-items:center; gap:8px;">
              <h3 style="margin:0; font-size:16.5px; font-weight:800;">
                Project License Model: <span style="color:${isSub ? 'var(--brand)' : 'var(--accent-lime)'};">${isSub ? 'Monthly Subscription Mode (Default)' : 'One-Time Payment Lifetime License'}</span>
              </h3>
              <span class="pill ${isSub ? 'info' : 'ok'}" style="font-size:10px; font-weight:800;">
                ${isSub ? 'RECURRING MONTHLY' : 'ONE-TIME PROJECT'}
              </span>
            </div>
            <p class="muted small" style="margin:3px 0 0; font-size:12px;">
              ${isSub 
                ? 'System operates on monthly recurring billing. Vendor bank card details & renewal code boxes appear on the 25th of every month.' 
                : 'Subscription is TURNED OFF. This is a one-time payment project. Terminal will NEVER lock, and your personal bank card details are completely hidden from all other dashboards.'}
            </p>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:10px;">
          <div class="theme-switch-pill" style="padding:4px; height:auto; gap:4px;">
            <button type="button" class="theme-switch-btn ${isSub ? 'active' : ''}" id="btnModeSub" style="padding:7px 16px; font-size:12px; font-weight:700;">
              🔄 Monthly Subscription
            </button>
            <button type="button" class="theme-switch-btn ${!isSub ? 'active' : ''}" id="btnModeLifetime" style="padding:7px 16px; font-size:12px; font-weight:700; ${!isSub ? 'background:var(--accent-lime); color:#fff;' : ''}">
              💎 One-Time Lifetime License
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- License State Card -->
    <div class="fin-stat-card" style="margin-bottom:20px; border-left:5px solid ${!isSub ? 'var(--accent-lime)' : s.state === 'ok' ? 'var(--accent-lime)' : s.state === 'warning' ? 'var(--accent-amber)' : 'var(--bad)'};">
      <div>
        <div style="display:flex; align-items:center; gap:10px;">
          <h3 style="margin:0; font-size:18px;">${label}</h3>
          <span class="pill ${!isSub ? 'ok' : s.state === 'ok' ? 'ok' : s.state === 'warning' ? 'warn' : 'no'}">
            ${!isSub ? 'PERPETUAL LIFETIME' : s.state.toUpperCase()}
          </span>
          ${isSub ? `<span class="pill info">Free Month: ${s.freeMonth}</span>` : `<span class="pill ok">Zero Recurring Fees</span>`}
        </div>
        <p style="margin:8px 0 3px; font-size:13.5px;">
          📅 <b>${t('installDate')}</b>: <b style="color:var(--brand);">${s.installedOn || 'Not Set'}</b>
          ${isSub ? `· Free Installation Month: <b>${s.freeMonth}</b> (No codes or fees needed)` : `· <b>Permanent Lifetime Software Ownership Granted</b>`}
        </p>
        ${isSub ? `
          <p style="margin:3px 0 2px;">
            ${t('monthlyFee')}: <b>${fmt(s.fee)}</b> · ${t('dueDay')}: <b>${s.dueDay}</b> ${t('dayOfMonth')} · First Monthly Subscription Begins: <b style="color:var(--brand);">${s.nextDue || 'Next month'}</b>
          </p>
          <small class="muted">${t('freeMonthNote')}</small>
        ` : `
          <p style="margin:3px 0 2px; color:var(--accent-lime); font-weight:700;">
            ✓ Monthly fee collection disabled. No subscription codes or bank transfers required from client.
          </p>
          <small class="muted">You can switch this project back to Monthly Subscription mode at any time using the toggle above.</small>
        `}
      </div>
    </div>

    <!-- Database Backup Quick Summary Card -->
    <div class="panel-card" style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; background:radial-gradient(ellipse at top left, rgba(91,82,249,0.06), transparent 70%);">
      <div style="display:flex; align-items:center; gap:14px;">
        <div style="width:44px; height:44px; border-radius:12px; background:var(--brand-light); display:grid; place-items:center; font-size:22px;">
          💾
        </div>
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            <h4 style="margin:0; font-size:15px; font-weight:800;">Automated Hourly Database Backup: Active</h4>
            <span class="pill ok" style="font-size:10px; font-weight:800;">1 FILE / DAY</span>
          </div>
          <span class="muted small">Refreshes every hour into today's backup file. Safe-keeps all sales, stock & invoice data.</span>
        </div>
      </div>
      <button class="btn btn-sm btn-secondary" id="btnGoToBackup">📁 Configure Backup Settings</button>
    </div>

    <!-- Super Admin Bank Account Card (What customers see when payment is due) -->
    <div class="bank-showcase-panel" style="margin-bottom:24px;">
      <div class="panel-header-row">
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            <h3 class="panel-heading" style="margin:0;">💳 ${t('superAdminBankDetails')}</h3>
            ${!isSub ? `<span class="pill warn" style="font-size:10px; font-weight:700;">HIDDEN FROM CLIENT DASHBOARDS</span>` : ''}
          </div>
          <small class="muted">${isSub ? 'Customers and cashiers see this bank account on the 25th of every month to make payments.' : 'Because One-Time Lifetime License is active, cashiers and store owners do not see this bank card on their dashboard.'}</small>
        </div>
        <button class="btn btn-sm btn-primary" id="btnEditBank">Edit My Bank Details</button>
      </div>

      <div class="superadmin-credit-card">
        <div class="card-hologram-shine"></div>
        <div class="card-top-row">
          <span class="card-brand-label">SUPER ADMIN / VENDOR ACCOUNT</span>
          <span class="card-subscription-tag">${t('dueTag')}</span>
        </div>
        <div class="card-number-row">
          <span>${esc(b.accNumber || '8030194935')}</span>
          <button type="button" class="btn-card-copy" id="subsCopyBtn">
            <svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            <span>${t('copy')}</span>
          </button>
        </div>
        <div class="card-bottom-row">
          <div>
            <div style="font-size:9.5px; opacity:0.8;">ACCOUNT HOLDER</div>
            <div class="card-holder-name">${esc(b.accName || 'H.A AMAN MANTHIRA HAPUARACHCHI')}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:9.5px; opacity:0.8;">BANK & BRANCH</div>
            <b>${esc(b.bankName || 'Commercial Bank')}</b> · <span>${esc(b.bankBranch || 'Gampaha')}</span>
          </div>
        </div>
      </div>

      <div class="bank-info-meta-list">
        <div class="bank-meta-item">
          <span class="bank-meta-label">${t('bankName')}:</span>
          <span class="bank-meta-val">${esc(b.bankName || 'Commercial Bank')}</span>
        </div>
        <div class="bank-meta-item">
          <span class="bank-meta-label">${t('accName')}:</span>
          <span class="bank-meta-val">${esc(b.accName || 'H.A Aman Manthira Hapuarachchi')}</span>
        </div>
        <div class="bank-meta-item">
          <span class="bank-meta-label">${t('accNumber')}:</span>
          <span class="bank-meta-val" style="font-family:monospace; color:var(--brand);">${esc(b.accNumber || '8030194935')}</span>
        </div>
        <div class="bank-meta-item">
          <span class="bank-meta-label">${t('bankBranch')}:</span>
          <span class="bank-meta-val">${esc(b.bankBranch || 'Gampaha')}</span>
        </div>
        <div class="bank-meta-item">
          <span class="bank-meta-label">${t('bankNotes')}:</span>
          <span class="bank-meta-val" style="font-size:12px; color:var(--text-muted);">${esc(b.bankNotes || 'Please send slip to WhatsApp')}</span>
        </div>
      </div>
    </div>

    <!-- Master Secret Pattern Activation System -->
    <div class="panel-card" style="margin-bottom:24px; border:1px solid rgba(91,82,249,0.3); background:radial-gradient(ellipse at top right, rgba(91,82,249,0.06), transparent 70%);">
      <div class="panel-header-row" style="flex-wrap:wrap; gap:12px;">
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            <h3 class="panel-heading" style="margin:0;">🔐 ${t('vendorCodes')}</h3>
            <span class="pill ok" style="font-size:10px; font-weight:800;">SUPER ADMIN ONLY</span>
          </div>
          <small class="muted">Instant 10-digit monthly renewal codes with anti-cheat protection & lifetime single-use tracking.</small>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="btn btn-primary btn-sm" id="btnGenSecretCode" style="font-weight:700; padding:7px 16px; gap:6px;">
            <span>⚡</span> Generate Fresh Secret Code
          </button>
        </div>
      </div>

      <!-- Secret Pattern Rule Explanation Box (Confidential to Aman) -->
      <div style="background:var(--bg-input); border-radius:12px; padding:14px 16px; margin-top:14px; border:1px dashed rgba(91,82,249,0.35);">
        <div style="font-size:12px; font-weight:800; color:var(--brand); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px;">
          🤫 Confidential Vendor Algorithm Rules:
        </div>
        <div style="font-size:12.5px; line-height:1.65; color:var(--text-main);">
          • <b>Code Format</b>: Exactly <b>10 alphanumeric characters</b> (letters & digits, uppercase/case-insensitive).<br>
          • <b>Secret Rule</b>: Must contain <b>exactly three '1' digits</b> and <b>exactly one 'A' letter</b> (e.g., <code style="background:var(--bg-card); padding:2px 6px; border-radius:4px; font-weight:700; color:var(--accent-lime);">B1K1P1A9X7</code>, <code style="background:var(--bg-card); padding:2px 6px; border-radius:4px; font-weight:700; color:var(--accent-lime);">19A41R7X1K</code>). You can create valid codes in your head anytime!<br>
          • <b>Anti-Cheat Fraud Lockdown</b>: If a customer attempts 3 random invalid codes, the terminal locks permanently in <b>Security Fraud Lockdown</b>.<br>
          • <b>Fraud Unlock</b>: Requires Super Admin password and full name: <b style="color:var(--brand);">Aman Manthira Hapuarachchi</b>.<br>
          • <b>Single-Use Protected</b>: When a code is redeemed, it is recorded in the SQL Server database so it can never be used again.
        </div>
      </div>

      <!-- Active Generated Code Showcase -->
      <div id="genResultCard" style="display:none; background:var(--bg-card); border-radius:12px; padding:16px 18px; margin-top:14px; border:1.5px solid var(--brand); box-shadow:0 8px 24px rgba(91,82,249,0.12);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="display:flex; align-items:center; gap:6px;">
              <span class="pill ok" style="font-size:10px; font-weight:800;">✓ FRESH CODE READY</span>
              <span class="small muted">Matches 3×'1' + 1×'A' pattern & unused in DB</span>
            </div>
            <div id="genDisplayCode" style="font-family:monospace; font-size:26px; font-weight:900; letter-spacing:3px; color:var(--brand); margin-top:6px;">
              ----------
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary" id="btnCopyGenCode" style="padding:7px 14px; font-weight:700;">
              📋 Copy Code
            </button>
            <button type="button" class="btn btn-sm" id="btnCopyWhatsAppMsg" style="padding:7px 14px; background:#25D366; color:#fff; border:none; font-weight:700; display:flex; align-items:center; gap:6px;">
              💬 Copy WhatsApp Text
            </button>
          </div>
        </div>
      </div>

      <!-- Lifetime Redeemed Codes History Section -->
      <div style="margin-top:20px; border-top:1px solid var(--border); padding-top:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
          <div>
            <h4 style="margin:0; font-size:14px; font-weight:800;">📜 Lifetime Redeemed Codes History (${codesInfo.codes ? codesInfo.codes.length : 0})</h4>
            <small class="muted">All codes successfully redeemed and permanently registered in the database.</small>
          </div>
          <input id="codeSearchInp" placeholder="Search redeemed code or period…" style="width:220px; height:32px; font-size:12px; padding:0 10px; border-radius:8px; border:1px solid var(--border); background:var(--bg-input); color:var(--text-main);">
        </div>

        <div id="codesGridContainer" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:10px; max-height:280px; overflow-y:auto; padding:4px 2px;">
        </div>
      </div>
    </div>

    <!-- Payments History Table -->
    <h3 style="margin:20px 0 12px; font-size:17px; font-weight:800;">${t('history')}</h3>
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>${t('periodC')}</th>
            <th>${t('amount')}</th>
            <th>${t('method')}</th>
            <th>${t('note')}</th>
            <th>${t('paidAt')}</th>
            <th>${t('by')}</th>
          </tr>
        </thead>
        <tbody>
          ${payments.map(p => `
            <tr>
              <td><b>${p.Period}</b></td>
              <td><b>${fmt(p.Amount)}</b></td>
              <td><span class="pill info">${esc(p.Method)}</span></td>
              <td><small class="muted">${esc(p.Note || '—')}</small></td>
              <td><small>${fd(p.PaidAt)}</small></td>
              <td><small>${esc(p.RecordedBy)}</small></td>
            </tr>
          `).join('') || `<tr><td colspan="6" class="muted" style="text-align:center; padding:24px;">${t('noData')}</td></tr>`}
        </tbody>
      </table>
    </div>
  `;

  // Secret Pattern Code Generator & Lifetime Redeemed List
  let latestGeneratedCode = '';

  const genBtn = $('#btnGenSecretCode');
  if (genBtn) {
    genBtn.onclick = async () => {
      try {
        genBtn.disabled = true;
        genBtn.innerHTML = '<span>⏳</span> Generating…';
        const res = await call('sub:generateSecretCode');
        latestGeneratedCode = res.code;
        const resultCard = $('#genResultCard');
        const display = $('#genDisplayCode');
        if (resultCard && display) {
          display.textContent = latestGeneratedCode;
          resultCard.style.display = 'block';
          resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        toast(`New Code ${latestGeneratedCode} generated!`);
      } catch (err) {
        toast('Failed to generate code: ' + err.message, 'warn');
      } finally {
        genBtn.disabled = false;
        genBtn.innerHTML = '<span>⚡</span> Generate Fresh Secret Code';
      }
    };
  }

  const btnCopyGenCode = $('#btnCopyGenCode');
  if (btnCopyGenCode) {
    btnCopyGenCode.onclick = () => {
      if (!latestGeneratedCode) return;
      navigator.clipboard.writeText(latestGeneratedCode);
      toast(`Code ${latestGeneratedCode} copied to clipboard!`);
    };
  }

  const btnCopyWhatsAppMsg = $('#btnCopyWhatsAppMsg');
  if (btnCopyWhatsAppMsg) {
    btnCopyWhatsAppMsg.onclick = () => {
      if (!latestGeneratedCode) return;
      const msg = `Hello! Thank you for your payment. Here is your 1-Month Renewal Code for BookShop POS:\n\n*${latestGeneratedCode}*\n\nPlease enter this 10-character code on your POS lock screen or go to Settings > Activate Code to unlock.\n\nThank you!\n- Aman Manthira Hapuarachchi (Super Admin)`;
      navigator.clipboard.writeText(msg);
      toast('WhatsApp message template copied!');
    };
  }

  const renderCodesGrid = () => {
    const q = ($('#codeSearchInp')?.value || '').trim().toUpperCase();
    const codesList = codesInfo.codes || [];
    const filtered = codesList.filter(c => {
      if (q && !c.code.toUpperCase().includes(q) && !(c.period || '').toUpperCase().includes(q)) return false;
      return true;
    });

    const container = $('#codesGridContainer');
    if (!container) return;
    if (!filtered.length) {
      container.innerHTML = `<div class="muted small" style="grid-column:1/-1; text-align:center; padding:20px;">${codesList.length === 0 ? 'No codes have been redeemed yet. Terminal will log every activated code here.' : 'No redeemed codes match search.'}</div>`;
      return;
    }

    container.innerHTML = filtered.map(c => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 12px; background:var(--bg-input); border-radius:10px; border:1px solid var(--border);">
        <div>
          <div style="font-family:monospace; font-weight:700; font-size:13.5px; color:var(--text-main); letter-spacing:0.8px;">
            ${esc(c.code)}
          </div>
          <div style="font-size:10.5px; color:var(--text-muted); margin-top:2px;">
            Redeemed for <b>${esc(c.period || '—')}</b> · ${fd(c.usedAt)} · ${esc(c.usedBy || 'Customer')}
          </div>
        </div>
        <div>
          <span class="pill" style="font-size:9.5px; opacity:0.8; font-weight:700;">REDEEMED</span>
        </div>
      </div>
    `).join('');
  };

  renderCodesGrid();
  const searchInp = $('#codeSearchInp');
  if (searchInp) searchInp.oninput = renderCodesGrid;

  const editBankModal = () => formModal(
    'Configure Super Admin Bank Account (For Customer Subscriptions)',
    [
      ['bankName', t('bankName')],
      ['accName', t('accName')],
      ['accNumber', t('accNumber')],
      ['bankBranch', t('bankBranch')],
      ['bankNotes', t('bankNotes')]
    ],
    {
      bankName: b.bankName || 'Commercial Bank',
      accName: b.accName || 'H.A Aman Manthira Hapuarachchi',
      accNumber: b.accNumber || '8030194935',
      bankBranch: b.bankBranch || 'Gampaha',
      bankNotes: b.bankNotes || 'Please state store name and bill invoice ID as payment reference.'
    },
    async v => {
      await call('sub:saveBank', v);
      await refreshSub();
      vSubs();
    }
  );

  const btnModeSub = $('#btnModeSub');
  if (btnModeSub) {
    btnModeSub.onclick = async () => {
      if (s.subEnabled) return;
      await call('sub:setMode', { subEnabled: true });
      await refreshSub();
      toast('Switched to Monthly Subscription Mode (Recurring)');
      vSubs();
    };
  }

  const btnModeLifetime = $('#btnModeLifetime');
  if (btnModeLifetime) {
    btnModeLifetime.onclick = async () => {
      if (!s.subEnabled) return;
      await call('sub:setMode', { subEnabled: false });
      await refreshSub();
      toast('Switched to One-Time Lifetime License! Subscriptions & bank details disabled on client dashboards.');
      vSubs();
    };
  }

  const btnGoBackup = $('#btnGoToBackup');
  if (btnGoBackup) btnGoBackup.onclick = () => go('backup');

  $('#btnBankCfg').onclick = editBankModal;
  $('#btnEditBank').onclick = editBankModal;
  $('#subsCopyBtn').onclick = () => {
    navigator.clipboard.writeText((b.accNumber || '8030194935').replace(/\s+/g, ''));
    toast(t('copied'));
  };

  $('#cfg').onclick = () => formModal(
    'License & Installation Settings',
    [
      ['installedOn', t('installDate'), 'date'],
      ['fee', t('feeLkr'), 'number'],
      ['dueDay', t('dueDayIn'), 'number']
    ],
    { installedOn: s.installedOn || today(), fee: s.fee, dueDay: s.dueDay },
    async v => {
      await call('sub:save', { fee: +v.fee, dueDay: +v.dueDay, installedOn: v.installedOn });
      await refreshSub();
      vSubs();
    }
  );

  $('#pay').onclick = () => formModal(
    t('recTitle'),
    [
      ['period', t('period')],
      ['amount', t('amount'), 'number'],
      ['method', t('method'), 'select', ['Cash', 'Bank', 'Other']],
      ['note', t('note')]
    ],
    { period: s.period || today().slice(0, 7), amount: s.fee },
    async v => {
      await call('sub:pay', { ...v, amount: +v.amount });
      await refreshSub();
      vSubs();
    }
  );
}

/* ==========================================================================
   VIEW 9: USER GUIDE & HELP (CASHIER & STORE OPERATIONS)
   ========================================================================== */
async function vHelp() {
  const isSi = lang === 'si';

  $('#view').innerHTML = `
    <div style="max-width:1100px; margin:0 auto; padding-bottom:50px;">
      <!-- Header Banner with In-Page Language Toggle Switcher -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; margin-bottom:24px; background:linear-gradient(135deg, rgba(79,70,229,0.1) 0%, rgba(124,58,237,0.12) 100%); padding:22px 26px; border-radius:16px; border:1px solid rgba(99,102,241,0.25);">
        <div>
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:32px;">📖</span>
            <div>
              <h2 style="margin:0; font-size:24px; font-weight:900; color:var(--text-main);">
                ${isSi ? 'පොත්හල් සහ සේවා POS පද්ධති මාර්ගෝපදේශය' : 'BookShop & Services POS User Guide'}
              </h2>
              <span class="muted" style="display:block; margin-top:4px; font-size:13px;">
                ${isSi ? 'අයකැමි කාර්යයන්, ෆොටෝකොපි/මුද්‍රණ ගණකය, බාර්කෝඩ් සහ තොග කළමනාකරණය' : 'Complete operational guide for cashier billing, print/copy services & stock management'}
              </span>
            </div>
          </div>
        </div>

        <!-- In-Page Language Switcher -->
        <div style="display:flex; align-items:center; gap:8px; background:var(--bg-card); padding:5px 8px; border-radius:12px; border:1.5px solid var(--border); box-shadow:0 2px 8px rgba(0,0,0,0.06);">
          <span style="font-size:12px; font-weight:800; color:var(--text-dim); margin-left:6px;">${isSi ? 'භාෂාව මාරු කරන්න:' : 'Language:'}</span>
          <button type="button" data-lang="en" class="btn btn-sm ${!isSi ? 'btn-primary' : 'btn-ghost'}" style="font-weight:800; padding:6px 14px; border-radius:8px; cursor:pointer;">
            🇬🇧 English
          </button>
          <button type="button" data-lang="si" class="btn btn-sm ${isSi ? 'btn-primary' : 'btn-ghost'}" style="font-weight:800; padding:6px 14px; border-radius:8px; cursor:pointer;">
            🇱🇰 සිංහල
          </button>
        </div>
      </div>

      <!-- Main Guide Cards Grid -->
      <div style="display:flex; flex-direction:column; gap:22px;">

        <!-- 1. Keyboard Shortcuts Cheat Sheet -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:16px;">
            <span style="font-size:22px;">⚡</span>
            <div>
              <h3 style="margin:0; font-size:18px; font-weight:800;">
                ${isSi ? 'වේගවත් අයකැමි කෙටිමං යතුරු (Keyboard Shortcuts)' : 'Fast Cashier Keyboard Shortcuts'}
              </h3>
              <small class="muted">${isSi ? 'මවුසය රහිතව සම්පූර්ණ විකුණුම් ක්‍රියාවලිය යතුරුපුවරුවෙන්ම සිදුකිරීම සඳහා' : 'Run the entire cashier workflow hands-on without touching the mouse'}</small>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:12px;">
            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'සෙවීම සහ බාර්කෝඩ්' : 'Auto Search / Barcode'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Any Letter / A-Z</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'ඕනෑම අකුරක් ඔබන්න — සෙවුම් තීරුව ස්වයංක්‍රීයව ක්‍රියාත්මක වී භාණ්ඩ පෙරා පෙන්වයි. බාර්කෝඩ් ස්කෑනරයද ක්‍රියා කරයි.' : 'Press any letter/number key — instantly searches and filters catalog without touching mouse or F-keys.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'භාණ්ඩ තෝරා බිලට එක්කිරීම' : 'Select Product & Add'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Arrow Keys + Enter</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'ඊතල යතුරු (↑ ↓ ← →) මගින් භාණ්ඩය තෝරා Enter ඔබා බිලට ඇතුළත් කරන්න.' : 'Use Arrow Keys to highlight product in grid, then press Enter to add directly to cart.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'වට්ටම සහ ගෙවීම් තේරීම' : 'Discount & Payment Choice'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Enter / Tab</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'Enter හෝ Tab ඔබා වට්ටමට යන්න ➔ Enter ඔබා ගෙවීම් ක්‍රමය (Cash, Card, Split) තෝරන්න.' : 'Press Enter on empty search (or Tab) for discount ➔ Enter to advance to payment method.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'ගෙවීම් ක්‍රමය (Cash/Card/Split)' : 'Choose Cash, Card, Split'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">← / → Arrow Keys</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'වම්/දකුණු ඊතල වලින් Cash, Card, Split මාරු කරන්න. Enter ඔබා ලැබුණු මුදලට ගොස් බිල සම්පූර්ණ කරන්න.' : 'Use Left/Right arrows to toggle Cash, Card, Split. Press Enter to tender cash and finish sale.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'ෆොටෝකොපි / මුද්‍රණ ගණකය' : 'Copy / Print Calc'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Alt + C</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'ෆොටෝකොපි, පරිගණක මුද්‍රණ, ලැමිනේට්, ටයිපින් සහ බයින්ඩින් ක්ෂණික ගණකය විවෘත වේ.' : 'Opens speed calculator for Photocopy, Print, Lamination, Typing & Binding.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'ක්ෂණික භාණ්ඩයක්' : 'Quick Custom Item'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Alt + I</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'පද්ධතියේ ලියාපදිංචි නොවූ සෙල්ලම් බඩු, කීටැග් හෝ සේවා ක්ෂණික මිලකට බිල් කරයි.' : 'Instantly bill uncatalogued toys, novelty keytags or custom repair jobs.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'භාණ්ඩ ආපසු භාරගැනීම' : 'Return & Refund'}</b>
                <span class="pill warn" style="font-weight:900; font-family:monospace; font-size:12px;">Alt + R</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'පාරිභෝගික භාණ්ඩ ආපසු භාරගැනීම, බිල්පතෙන් භාණ්ඩ ආපසු ගැනීම සහ මුදල් ආපසු ගෙවීම.' : 'Return customer items by invoice or direct return, restock items & issue refunds.'}
              </small>
            </div>

            <div style="background:var(--bg-input); padding:14px; border-radius:12px; border:1px solid var(--border);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <b style="font-size:13.5px; color:var(--text-main);">${isSi ? 'රිසිට්පත් මුද්‍රණය' : 'Auto Print Toggle'}</b>
                <span class="pill info" style="font-weight:900; font-family:monospace; font-size:12px;">Alt + P</span>
              </div>
              <small class="muted" style="display:block; font-size:12px; line-height:1.4;">
                ${isSi ? 'බිල අවසන් වූ විට ස්වයංක්‍රීයව රිසිට්පත මුද්‍රණය සක්‍රිය (ON) හෝ අක්‍රිය (OFF) කරයි.' : 'Toggle thermal receipt auto-printing ON or OFF directly from register.'}
              </small>
            </div>
          </div>
        </div>

        <!-- 2. Selling Physical Items (Books, Stationery, Toys, Keytags) -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">📚</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '1. පොත්, ලිපිද්‍රව්‍ය, සෙල්ලම් බඩු සහ කීටැග් අලෙවිය' : '1. Selling Physical Products (Books, Stationery, Toys & Keytags)'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:10px;">
            <p style="margin:0;">
              ${isSi 
                ? '<b>බාර්කෝඩ් හෝ ISBN ස්කෑන් කිරීම:</b> ස්කෑනරය මගින් ඕනෑම පොතක ඇති 13-digit ISBN බාර්කෝඩ් එකක් හෝ ඇසුරුමක ඇති බාර්කෝඩ් එකක් ස්කෑන් කළ විට, එය ක්ෂණිකව බිලට එකතු වේ. තනි පෑන්, පැන්සල් හෝ යතුරු රඳවනයක් වැනි බාර්කෝඩ් නොමැති භාණ්ඩ සඳහා නමේ ඕනෑම අකුරක් යතුරුපුවරුවෙන් ටයිප් කරන්න.' 
                : '<b>Scanning Barcodes & ISBNs:</b> Scan any book ISBN or stationery package with your barcode scanner. The item is instantly verified and added to the bill. For unboxed pens or keytags, type any letter directly on your keyboard to search.'}
            </p>
            <p style="margin:0;">
              ${isSi 
                ? '<b>ප්‍රමාණය වෙනස් කිරීම සහ වට්ටම්:</b> බිලෙහි ඇති ඕනෑම භාණ්ඩයක ප්‍රමාණය + සහ - බොත්තම් වලින් හෝ අගය කෙලින්ම ලියා වෙනස් කළ හැක. පාරිභෝගිකයාට එක් එක් භාණ්ඩය සඳහා ප්‍රතිශත (Disc %) වට්ටමක් හෝ සම්පූර්ණ බිලටම රුපියල් (LKR) වට්ටමක් (Enter/Tab යතුර) ලබා දිය හැක.' 
                : '<b>Adjusting Quantities & Discounts:</b> Adjust line quantities using + / - steppers or direct number input. You can grant a line item percentage discount (Disc %) or an overall net Bill Discount in LKR by pressing Enter or Tab.'}
            </p>
            <p style="margin:0;">
              ${isSi 
                ? '<b>ගෙවීම් ක්‍රමය (Cash, Card, Split):</b> වම්/දකුණු ඊතල වලින් Cash, Card හෝ Split තෝරන්න. මුදල් ගෙවීමේදී ලැබුණු මුදල ඇතුළත් කළ විට ඉතිරිය ස්වයංක්‍රීයව ගණනය වේ. කාඩ්පත් හෝ Split ගෙවීම් සඳහා නිවැරදි මුදල කාඩ්පත් යන්ත්‍රයෙන් අය කරන්න.' 
                : '<b>Payment Modes (Cash, Card, Split):</b> Use Left/Right Arrow keys to select Cash, Card, or Split. In Cash mode, the system calculates change. In Card or Split mode, verify the charge on your card terminal.'}
            </p>
          </div>
        </div>

        <!-- 3. Using the Print & Copy Speed Calculator -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">🖨️</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '2. ෆොටෝකොපි, මුද්‍රණ, ලැමිනේට් සහ ටයිපින් සේවා ගණකය' : '2. Print, Copy, Laminating & Typing Speed Calculator'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:12px;">
            <p style="margin:0;">
              ${isSi 
                ? 'පාරිභෝගිකයෙකු පිටු 45ක දෙපැත්ත ෆොටෝකොපි හෝ කලර් පිටපත් ලබා ගැනීමට පැමිණි විට හස්තීයව ගණනය කිරීම අවශ්‍ය නොවේ. <b>Alt+C</b> ඔබන්න හෝ POS තිරයේ ඉහළ ඇති <b>"🖨️ Copy / Print"</b> ඔබන්න.' 
                : 'When a customer brings 45 pages of double-sided photocopy or color printouts, do not calculate manually. Simply press <b>Alt+C</b> or click <b>"🖨️ Copy / Print"</b> on the POS header.'}
            </p>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:10px;">
              <div style="background:var(--bg-input); padding:12px; border-radius:10px; border:1px solid var(--border);">
                <b style="color:var(--text-main); font-size:12.5px;">📄 ${isSi ? 'ෆොටෝකොපි සහ පරිගණක ප්‍රින්ට්' : 'Photocopy & Document Print'}</b>
                <small class="muted" style="display:block; margin-top:4px; font-size:11.5px;">
                  ${isSi ? 'A4 තනි පැත්ත (රු. 10), දෙපැත්ත (රු. 15), A4 කලර් (රු. 50), A3 B/W (රු. 25), A3 කලර් (රු. 120), USB/Email ප්‍රින්ට් (රු. 15).' : 'A4 1-Side (LKR 10), 2-Sided (LKR 15), A4 Color (LKR 50), A3 B/W (LKR 25), A3 Color (LKR 120), USB/Email Print (LKR 15).'}
                </small>
              </div>
              <div style="background:var(--bg-input); padding:12px; border-radius:10px; border:1px solid var(--border);">
                <b style="color:var(--text-main); font-size:12.5px;">🛡️ ${isSi ? 'ලැමිනේට් සේවා' : 'Lamination Services'}</b>
                <small class="muted" style="display:block; margin-top:4px; font-size:11.5px;">
                  ${isSi ? 'හැඳුනුම්පත් / රියදුරු බලපත්‍ර (රු. 80), A4 සහතිකපත් (රු. 150), A3 පෝස්ටර් (රු. 300).' : 'ID Card / License (LKR 80), A4 Certificate (LKR 150), A3 Poster (LKR 300).'}
                </small>
              </div>
              <div style="background:var(--bg-input); padding:12px; border-radius:10px; border:1px solid var(--border);">
                <b style="color:var(--text-main); font-size:12.5px;">⌨️ ${isSi ? 'ටයිපින් සහ ලේඛන සේවා' : 'Typing & Document Services'}</b>
                <small class="muted" style="display:block; margin-top:4px; font-size:11.5px;">
                  ${isSi ? 'සිංහල ලිපි ටයිප් කිරීම (රු. 200), ඉංග්‍රීසි ගිවිසුම් (රු. 150), CV හැදීම (රු. 500), PDF ස්කෑන් කිරීම (රු. 30).' : 'Sinhala Letter Typing (LKR 200), English Agreement (LKR 150), CV Creation (LKR 500), PDF Scanning (LKR 30).'}
                </small>
              </div>
              <div style="background:var(--bg-input); padding:12px; border-radius:10px; border:1px solid var(--border);">
                <b style="color:var(--text-main); font-size:12.5px;">🌀 ${isSi ? 'පොත් බයින්ඩින්' : 'Book Binding'}</b>
                <small class="muted" style="display:block; margin-top:4px; font-size:11.5px;">
                  ${isSi ? 'ස්පයිරල් බයින්ඩින් කුඩා (රු. 180), ලොකු (රු. 280), ටේප් බයින්ඩින් (රු. 120).' : 'Spiral Binding Small (LKR 180), Large (LKR 280), Tape Binding (LKR 120).'}
                </small>
              </div>
            </div>
            <p style="margin:0;">
              ${isSi 
                ? '<b>තොග සීමා නොමැති වීම (Unlimited Service):</b> ෆොටෝකොපි සහ ටයිපින් වැනි සේවාවන් සඳහා තොග ගණන් (Stock counts) බලපෑමක් නොකරයි. එබැවින් තොග අවසන් වීමක් සිදු නොවන අතර ඕනෑම පිටු ගණනක් ක්ෂණිකව බිල් කළ හැක.' 
                : '<b>Unlimited Service Architecture:</b> Print and typing jobs are configured as Services (IsService = 1) and will never be blocked by zero stock at checkout.'}
            </p>
          </div>
        </div>

        <!-- 4. Quick Custom Items & Barcode Stickers -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">🏷️</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '3. ලියාපදිංචි නොවූ භාණ්ඩ (Alt+I) සහ බාර්කෝඩ් ස්ටිකර් මුද්‍රණය' : '3. Quick Custom Items (Alt+I) & Barcode Label Stickers'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:10px;">
            <p style="margin:0;">
              ${isSi 
                ? '<b>ලියාපදිංචි නොවූ භාණ්ඩ විකිණීම (Alt+I):</b> අලුතින් ගෙනා විශේෂිත යතුරු රඳවනයක් හෝ සෙල්ලම් බඩුවක් තවම ඉන්වෙන්ටරියට ඇතුළත් කර නොමැති නම්, <b>Alt+I</b> ඔබන්න හෝ POS තිරයේ ඉහළ ඇති බොත්තම ඔබා නම, මිල සහ ප්‍රමාණය ලියා එකවර බිලට එක්කරන්න.' 
                : '<b>Open Price / Unlisted Items (Alt+I):</b> When selling a specialty keytag, toy, or custom repair job that isn\'t pre-registered in inventory, press <b>Alt+I</b> or click the header button to specify description, price, and quantity directly.'}
            </p>
            <p style="margin:0;">
              ${isSi 
                ? '<b>බාර්කෝඩ් ලේබල් මුද්‍රණය:</b> තොග පිටුවට (Inventory) ගොස් <b>"🏷️ Barcode Labels"</b> ඔබන්න. අවශ්‍ය භාණ්ඩය සහ ස්ටිකර් ගණන තෝරා ලේබල් ප්‍රින්ටරයකින් හෝ සාමාන්‍ය ස්ටිකර් කොළයකින් මුද්‍රණය කර භාණ්ඩවල අලවන්න.' 
                : '<b>Printing Barcode Price Stickers:</b> Open Inventory and click <b>"🏷️ Barcode Labels"</b>. Choose the product and sticker quantity to preview and print clean barcode stickers with your store name, barcode lines, and LKR price.'}
            </p>
            <p style="margin:0;">
              ${isSi 
                ? '<b>ස්වයංක්‍රීය SKU සැකසීම:</b> අලුත් භාණ්ඩයක් ඇතුළත් කිරීමේදී බාර්කෝඩ් එකක් නොමැති නම් <b>"⚡ Auto SKU"</b> ඔබන්න. පද්ධතිය විසින්ම අද්විතීය බාර්කෝඩ් අංකයක් (උදා: BKP-948123) ස්වයංක්‍රීයව සාදයි.' 
                : '<b>Auto SKU Generator:</b> When adding a loose item without a barcode, click <b>"⚡ Auto SKU"</b> to generate a clean barcode identifier (e.g. BKP-XXXXXX).'}
            </p>
          </div>
        </div>

        <!-- 5. Goods Inward (GRN) -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">📦</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '4. බෙදාහරින්නන්ගෙන් භාණ්ඩ ලැබීම් සටහන් කිරීම (GRN)' : '4. Stock Inward Receiving (GRN)'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:10px;">
            <p style="margin:0;">
              ${isSi 
                ? 'ඇට්ලස්, රිචඩ්, සරසවි හෝ වෙනත් සැපයුම්කරුවන්ගෙන් තොග ලැබුණු විට <b>GRN Receiving</b> පිටුවට ගොස් <b>"+ Receive New GRN"</b> ඔබන්න. සැපයුම්කරුගේ නම, ලැබුණු ප්‍රමාණය සහ මිලදී ගත් ඒකක පිරිවැය (Unit Cost) සටහන් කර සුරකින්න. එමගින් තොග ප්‍රමාණයන් ක්ෂණිකව ඉහළ යයි.' 
                : 'When stock arrives from distributors (Atlas Axillia, Richard Trading, Sarasavi, etc.), navigate to <b>GRN Receiving</b> and click <b>"+ Receive New GRN"</b>. Entering received quantities and unit costs updates stock counts and stores a permanent receiving voucher.'}
            </p>
          </div>
        </div>

        <!-- 6. Daily Reports & Drawer Balancing -->
        <div class="table-card" style="padding:22px;">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
            <span style="font-size:22px;">📊</span>
            <h3 style="margin:0; font-size:18px; font-weight:800;">
              ${isSi ? '5. දෛනික ආදායම් වාර්තා සහ ලාච්චුවේ මුදල් සමථය (Reports)' : '5. Daily Reports & Cash Drawer Balancing'}
            </h3>
          </div>
          <div style="font-size:13.5px; line-height:1.65; color:var(--text-dim); display:flex; flex-direction:column; gap:10px;">
            <p style="margin:0;">
              ${isSi 
                ? 'දවස අවසානයේදී <b>Reports</b> පිටුවට පිවිස දවසේ මුළු ආදායම, නිකුත් කළ බිල්පත් ගණන, මුදල් (Cash) සහ කාඩ්පත් (Card) මගින් ලැබුණු එකතුව පරීක්ෂා කර මුදල් ලාච්චුවේ ඇති මුදල සමඟ සමථයකට පත්කර ගන්න. භාණ්ඩ අනුව වාර්තාවෙන් (Item Sales) වැඩිපුරම අලෙවි වූ පොත් සහ ලිපිද්‍රව්‍ය පිළිබඳ තොරතුරු ලබාගත හැක.' 
                : 'At end of shift, navigate to <b>Reports</b> to review daily revenue, total invoices, and the exact Cash vs Card split to balance against your physical register drawer. The Item Sales report shows the top-selling stationery, books, and total copy pages.'}
            </p>
          </div>
        </div>

      </div>
    </div>
  `;
}

/* Initialize App */
applyStatic();
boot();
