// ============================================================
//  sample-data.js  –  All mock data for the BI Dashboard
// ============================================================

const SampleData = (() => {

  // ----------------------------------------------------------
  // Monthly revenue & orders  (Jan 2024 – Dec 2024)
  // ----------------------------------------------------------
  const monthly = [
    { month: "Jan", revenue: 42000, orders: 310, customers: 210, returns: 18 },
    { month: "Feb", revenue: 38500, orders: 275, customers: 195, returns: 14 },
    { month: "Mar", revenue: 51200, orders: 390, customers: 280, returns: 22 },
    { month: "Apr", revenue: 47800, orders: 355, customers: 260, returns: 20 },
    { month: "May", revenue: 55600, orders: 420, customers: 305, returns: 25 },
    { month: "Jun", revenue: 61200, orders: 460, customers: 340, returns: 28 },
    { month: "Jul", revenue: 58900, orders: 445, customers: 325, returns: 26 },
    { month: "Aug", revenue: 63400, orders: 480, customers: 355, returns: 30 },
    { month: "Sep", revenue: 59100, orders: 440, customers: 318, returns: 27 },
    { month: "Oct", revenue: 67800, orders: 510, customers: 372, returns: 32 },
    { month: "Nov", revenue: 82300, orders: 620, customers: 448, returns: 38 },
    { month: "Dec", revenue: 91500, orders: 695, customers: 502, returns: 44 },
  ];

  // ----------------------------------------------------------
  // Sales by category
  // ----------------------------------------------------------
  const categories = [
    { name: "Electronics",  revenue: 248000, orders: 1420, color: "#6366f1" },
    { name: "Clothing",     revenue: 134500, orders: 2310, color: "#22d3ee" },
    { name: "Home & Garden",revenue:  98200, orders:  980, color: "#f59e0b" },
    { name: "Sports",       revenue:  76400, orders:  870, color: "#10b981" },
    { name: "Books",        revenue:  42100, orders: 1650, color: "#f43f5e" },
    { name: "Toys",         revenue:  59800, orders: 1120, color: "#a78bfa" },
  ];

  // ----------------------------------------------------------
  // Sales by region
  // ----------------------------------------------------------
  const regions = [
    { name: "North",  revenue: 198000, share: 30 },
    { name: "South",  revenue: 154000, share: 23 },
    { name: "East",   revenue: 176000, share: 27 },
    { name: "West",   revenue: 131000, share: 20 },
  ];

  // ----------------------------------------------------------
  // Recent transactions table  (50 rows)
  // ----------------------------------------------------------
  const productNames = [
    "Laptop Pro X1","Wireless Headphones","Running Shoes","Garden Hose Kit",
    "Science Fiction Novel","LEGO City Set","Smart Watch","Winter Jacket",
    "Yoga Mat","Cookbook Collection","Gaming Mouse","Kids Bicycle",
    "Coffee Maker","Hiking Backpack","Drawing Tablet","Bluetooth Speaker",
    "Fitness Tracker","Electric Toothbrush","Plant Pot Set","Board Game",
  ];
  const statuses = ["Completed","Completed","Completed","Pending","Returned"];
  const catNames  = categories.map(c => c.name);
  const regNames  = regions.map(r => r.name);

  function rnd(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pick(arr) { return arr[rnd(0, arr.length - 1)]; }
  function fmtDate(y, m, d) {
    return `${y}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  }

  // Seed for reproducibility
  let seed = 42;
  function seededRnd() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  function sRnd(min, max) { return Math.floor(seededRnd() * (max - min + 1)) + min; }
  function sPick(arr) { return arr[sRnd(0, arr.length - 1)]; }

  const transactions = Array.from({ length: 50 }, (_, i) => {
    const m   = sRnd(1, 12);
    const d   = sRnd(1, 28);
    const qty = sRnd(1, 5);
    const price = sRnd(15, 850);
    return {
      id:       `ORD-${1000 + i}`,
      date:     fmtDate(2024, m, d),
      product:  productNames[i % productNames.length],
      category: sPick(catNames),
      region:   sPick(regNames),
      qty,
      price,
      total:    qty * price,
      status:   statuses[sRnd(0, statuses.length - 1)],
    };
  }).sort((a, b) => b.date.localeCompare(a.date));

  // ----------------------------------------------------------
  // KPI summary helpers
  // ----------------------------------------------------------
  function kpis() {
    const totalRevenue  = monthly.reduce((s, r) => s + r.revenue, 0);
    const totalOrders   = monthly.reduce((s, r) => s + r.orders, 0);
    const totalCustomers= monthly.reduce((s, r) => s + r.customers, 0);
    const avgOrderValue = Math.round(totalRevenue / totalOrders);
    return { totalRevenue, totalOrders, totalCustomers, avgOrderValue };
  }

  return { monthly, categories, regions, transactions, kpis };
})();
