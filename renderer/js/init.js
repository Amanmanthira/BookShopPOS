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
  birthdays: [vBirthdays, null],
  subs: [vSubs, null],
  help: [vHelp, null]
};


/* Initialize App */
applyStatic();
boot();
