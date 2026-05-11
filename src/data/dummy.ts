/** MediCorp synthetic commerce data — realistic SKUs, brands, imagery; orders drive analytics. */

export const userProfile = {
  initials: "DR",
  name: "Dr. Roberts",
  role: "Admin",
};

export type StockStatus = "In Stock" | "Low Stock" | "Critical" | "Out of Stock";

export type MasterProduct = {
  sku: string;
  name: string;
  brand: string;
  category: string;
  unitCost: number;
  msrp: number;
  stock: number;
  reorderPoint: number;
  image: string;
  bullets: string[];
};

export const masterProducts: MasterProduct[] = [
  {
    sku: "3M-1870-20",
    name: "3M Aura Health Care Particulate Respirator N95 1870+ (20)",
    brand: "3M",
    category: "PPE & Safety",
    unitCost: 28.4,
    msrp: 42.99,
    stock: 1820,
    reorderPoint: 400,
    image: "https://images.unsplash.com/photo-1584036561562-baf8f0f871b5?w=600&h=600&fit=crop&q=80",
    bullets: ["NIOSH-approved N95", "Fluid-resistant outer layer", "Individual flat-fold packaging"],
  },
  {
    sku: "HAL-48200-50",
    name: "Halyard Fluidshield Level 3 Fog-Free Surgical Mask (50)",
    brand: "Halyard Health",
    category: "PPE & Safety",
    unitCost: 18.2,
    msrp: 29.5,
    stock: 640,
    reorderPoint: 300,
    image: "https://images.unsplash.com/photo-1615631645009-78e9490b9436?w=600&h=600&fit=crop&q=80",
    bullets: ["ASTM Level 3", "Anti-fog foam strip", "Latex-free"],
  },
  {
    sku: "MCK-NIT-L-200",
    name: "McKesson Confiderm 3.5C Nitrile Exam Gloves, Large (200)",
    brand: "McKesson",
    category: "PPE & Safety",
    unitCost: 12.6,
    msrp: 19.75,
    stock: 92,
    reorderPoint: 200,
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=600&fit=crop&q=80",
    bullets: ["Chemo-rated option available", "Textured fingertips", "Powder-free"],
  },
  {
    sku: "BAX-2B7124",
    name: "Baxter 0.9% Sodium Chloride Injection USP 1000 mL (12)",
    brand: "Baxter Healthcare",
    category: "Fluids & Care",
    unitCost: 58.0,
    msrp: 84.0,
    stock: 156,
    reorderPoint: 80,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=600&fit=crop&q=80",
    bullets: ["Latex-free ports", "DEHP-free", "Store 20–25°C"],
  },
  {
    sku: "BD-305763",
    name: "BD Integra 3 mL Syringe with Retracting Needle 23G × 1\" (100)",
    brand: "BD",
    category: "Disposables",
    unitCost: 64.5,
    msrp: 96.0,
    stock: 48,
    reorderPoint: 60,
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=600&fit=crop&q=80",
    bullets: ["Sharps injury reduction", "Single-use", "Lot traceable"],
  },
  {
    sku: "BD-328421",
    name: "BD Ultra-Fine Micro Pen Needles 4mm × 32G (90)",
    brand: "BD",
    category: "Disposables",
    unitCost: 22.1,
    msrp: 34.25,
    stock: 410,
    reorderPoint: 120,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=600&fit=crop&q=80",
    bullets: ["Compatible with major pen injectors", "Thin-wall technology", "Sterile R"],
  },
  {
    sku: "SND-00093-0819",
    name: "Amoxicillin–Clavulanate Potassium 875 mg / 125 mg Tablet (20)",
    brand: "Sandoz",
    category: "Antibiotics & Rx",
    unitCost: 9.2,
    msrp: 16.5,
    stock: 0,
    reorderPoint: 60,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop&q=80",
    bullets: ["Rx only — verify state law", "Dispense with patient counseling", "Store at 20–25°C"],
  },
  {
    sku: "PFZ-0069-05",
    name: "Azithromycin Tablets USP 250 mg (6-count Z-Pack)",
    brand: "Pfizer",
    category: "Antibiotics & Rx",
    unitCost: 11.4,
    msrp: 21.99,
    stock: 220,
    reorderPoint: 100,
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&h=600&fit=crop&q=80",
    bullets: ["Take as directed — complete course", "May be taken with or without food", "NDC on carton"],
  },
  {
    sku: "OMR-BP5450",
    name: "Omron Platinum Wireless Upper Arm BP5450",
    brand: "Omron",
    category: "Diagnostics",
    unitCost: 52.0,
    msrp: 79.99,
    stock: 88,
    reorderPoint: 40,
    image: "https://images.unsplash.com/photo-1631217868264-e326b4f739de?w=600&h=600&fit=crop&q=80",
    bullets: ["Bluetooth® to Omron Connect", "TruRead™ averaging", "Wide-range cuff"],
  },
  {
    sku: "WEL-PRO6000",
    name: "Welch Allyn Braun ThermoScan PRO 6000 Ear Thermometer",
    brand: "Welch Allyn",
    category: "Diagnostics",
    unitCost: 118.0,
    msrp: 189.0,
    stock: 34,
    reorderPoint: 24,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=600&fit=crop&q=80",
    bullets: ["ExacTemp® stability indicator", "Disposable probe covers", "Cradle charging base"],
  },
  {
    sku: "CRD-PULSEX1",
    name: "Cardinal Health Series D Finger Pulse Oximeter",
    brand: "Cardinal Health",
    category: "Diagnostics",
    unitCost: 19.8,
    msrp: 34.5,
    stock: 512,
    reorderPoint: 150,
    image: "https://images.unsplash.com/photo-1579156591199-197cd614e733?w=600&h=600&fit=crop&q=80",
    bullets: ["SpO₂ + pulse rate", "Auto-off", "Includes lanyard"],
  },
  {
    sku: "NM-D3-5000-90",
    name: "Nature Made Vitamin D3 5000 IU (90 softgels)",
    brand: "Nature Made",
    category: "Wellness & Vitamins",
    unitCost: 6.1,
    msrp: 12.99,
    stock: 1840,
    reorderPoint: 400,
    image: "https://images.unsplash.com/photo-1550572017-edd951aa9f3a?w=600&h=600&fit=crop&q=80",
    bullets: ["USP verified", "1 softgel daily with food", "No artificial flavors"],
  },
  {
    sku: "ABB-ENS-PLS-24",
    name: "Ensure Plus Vanilla Complete Balanced Nutrition (8 fl oz × 24)",
    brand: "Abbott Nutrition",
    category: "Wellness & Vitamins",
    unitCost: 38.5,
    msrp: 54.99,
    stock: 266,
    reorderPoint: 120,
    image: "https://images.unsplash.com/photo-1553531383-b8d0724a2099?w=600&h=600&fit=crop&q=80",
    bullets: ["350 nutrient-dense calories", "Immune-support blend", "Not for parenteral use"],
  },
  {
    sku: "JNJ-BAND-HYDRO",
    name: "Johnson & Johnson Band-Aid Brand Hydro Seal Large (6)",
    brand: "Johnson & Johnson",
    category: "Daily Care",
    unitCost: 4.2,
    msrp: 8.49,
    stock: 920,
    reorderPoint: 200,
    image: "https://images.unsplash.com/photo-1603398936348-301f74d9f002?w=600&h=600&fit=crop&q=80",
    bullets: ["Hydrocolloid gel cushion", "Waterproof barrier", "For minor wounds"],
  },
  {
    sku: "CUR-44100",
    name: "Curad Sterile Non-Woven Gauze Sponges 4\" × 4\" (25)",
    brand: "Curad",
    category: "Daily Care",
    unitCost: 3.8,
    msrp: 7.29,
    stock: 1180,
    reorderPoint: 300,
    image: "https://images.unsplash.com/photo-1583946663320-faab9d8a9d69?w=600&h=600&fit=crop&q=80",
    bullets: ["12-ply thickness", "Not made with natural rubber latex", "CSR wrap"],
  },
  {
    sku: "MCK-IPA-70-16",
    name: "McKesson Isopropyl Rubbing Alcohol 70% USP (16 fl oz)",
    brand: "McKesson",
    category: "Daily Care",
    unitCost: 2.1,
    msrp: 4.99,
    stock: 340,
    reorderPoint: 150,
    image: "https://images.unsplash.com/photo-1608571423902-eed995a2725d?w=600&h=600&fit=crop&q=80",
    bullets: ["Antiseptic for skin prep", "Flammable — store away from heat", "Twist cap"],
  },
  {
    sku: "BD-328278",
    name: "BD Alcohol Swabs Thick (100)",
    brand: "BD",
    category: "Daily Care",
    unitCost: 2.9,
    msrp: 5.49,
    stock: 0,
    reorderPoint: 80,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop&q=80",
    bullets: ["70% isopropyl alcohol", "Individually foil wrapped", "For external use only"],
  },
  {
    sku: "LRS-CEFA-IV",
    name: "Cefazolin for Injection USP 1 g (25 vials)",
    brand: "Fresenius Kabi",
    category: "Antibiotics & Rx",
    unitCost: 142.0,
    msrp: 238.0,
    stock: 14,
    reorderPoint: 20,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=600&fit=crop&q=80",
    bullets: ["Rx / hospital use", "Reconstitute per insert", "Cold chain optional — see PI"],
  },
];

const MS_DAY = 86_400_000;
/** Fixed “today” for deterministic SSR and chart buckets. */
export const REFERENCE_DATE_MS = Date.UTC(2026, 4, 11, 12, 0, 0);

function pseudo01(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export type OrderLine = { sku: string; qty: number; unitPrice: number };
export type CommerceOrder = {
  id: string;
  number: string;
  placedAt: string;
  customer: string;
  shipTo: string;
  status: "Delivered" | "Shipped" | "Processing" | "Awaiting payment";
  lines: OrderLine[];
};

function skuMap(): Map<string, MasterProduct> {
  return new Map(masterProducts.map((p) => [p.sku, p]));
}

function buildSyntheticOrders(): CommerceOrder[] {
  const P = masterProducts;
  const orders: CommerceOrder[] = [];
  const customers = [
    { n: "Northside Medical Center", s: "Chicago, IL" },
    { n: "Lakeshore Family Practice", s: "Milwaukee, WI" },
    { n: "Summit Surgical Supply Co.", s: "Denver, CO" },
    { n: "Mercy Outpatient Pharmacy", s: "St. Louis, MO" },
    { n: "Pacific Home Health", s: "Portland, OR" },
    { n: "Atlas Urgent Care Group", s: "Phoenix, AZ" },
    { n: "Riverside Clinic Network", s: "Columbus, OH" },
    { n: "Harborview ASC", s: "Seattle, WA" },
    { n: "Prairie State DME", s: "Des Moines, IA" },
    { n: "Metro Occupational Health", s: "Atlanta, GA" },
  ];
  const statuses: CommerceOrder["status"][] = ["Delivered", "Shipped", "Processing", "Awaiting payment"];

  for (let i = 0; i < 46; i++) {
    const dayAgo = Math.floor(pseudo01(i * 17 + 3) * 55);
    const t = new Date(REFERENCE_DATE_MS - dayAgo * MS_DAY);
    const placedAt = t.toISOString().slice(0, 10);
    const cust = customers[i % customers.length]!;
    const nLines = 1 + Math.floor(pseudo01(i * 31 + 7) * 4);
    const lines: OrderLine[] = [];
    for (let j = 0; j < nLines; j++) {
      const p = P[Math.floor(pseudo01(i * 41 + j * 19 + 5) * P.length)]!;
      const qty = 1 + Math.floor(pseudo01(i * 13 + j * 23 + 9) * (p.category === "PPE & Safety" ? 40 : 18));
      const discount = 0.9 + pseudo01(i * 7 + j * 11) * 0.08;
      const unitPrice = Math.round(p.msrp * discount * 100) / 100;
      lines.push({ sku: p.sku, qty, unitPrice });
    }
    const st = statuses[Math.floor(pseudo01(i * 59 + 1) * 100) % statuses.length]!;
    orders.push({
      id: `ord_${String(i + 1).padStart(4, "0")}`,
      number: `SO-2026-${15042 + i}`,
      placedAt,
      customer: cust.n,
      shipTo: cust.s,
      status: st,
      lines,
    });
  }
  return orders;
}

export const commerceOrders: CommerceOrder[] = buildSyntheticOrders();

function orderRevenue(o: CommerceOrder): number {
  return o.lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
}

function orderCogs(o: CommerceOrder, map: Map<string, MasterProduct>): number {
  return o.lines.reduce((s, l) => {
    const p = map.get(l.sku);
    return s + l.qty * (p?.unitCost ?? 0);
  }, 0);
}

function weekIndexFromPlacedAt(iso: string): number | null {
  const t = Date.parse(`${iso}T12:00:00.000Z`);
  if (Number.isNaN(t)) return null;
  const daysAgo = Math.floor((REFERENCE_DATE_MS - t) / MS_DAY);
  if (daysAgo < 0 || daysAgo >= 56) return null;
  const slot = Math.floor(daysAgo / 7);
  return 8 - slot;
}

function aggregateWeeklyFinancials(): { week: string; revenue: number; cogs: number }[] {
  const map = skuMap();
  const buckets = Array.from({ length: 8 }, (_, i) => ({ revenue: 0, cogs: 0, w: i + 1 }));
  for (const o of commerceOrders) {
    const wi = weekIndexFromPlacedAt(o.placedAt);
    if (wi === null || wi < 1 || wi > 8) continue;
    const idx = wi - 1;
    buckets[idx]!.revenue += orderRevenue(o);
    buckets[idx]!.cogs += orderCogs(o, map);
  }
  return buckets.map((b) => ({
    week: `W${b.w}`,
    revenue: Math.round((b.revenue / 1000) * 10) / 10,
    cogs: Math.round((b.cogs / 1000) * 10) / 10,
  }));
}

function aggregateMarginTrend(
  weekly: { week: string; revenue: number; cogs: number }[],
): { w: string; pct: number }[] {
  return weekly.map((row) => {
    const rev = row.revenue;
    const cog = row.cogs;
    const pct = rev <= 0 ? 0 : Math.round(((rev - cog) / rev) * 1000) / 10;
    return { w: row.week, pct };
  });
}

function unitsSoldBySku(sinceMs: number): Map<string, number> {
  const map = new Map<string, number>();
  for (const o of commerceOrders) {
    const t = Date.parse(`${o.placedAt}T12:00:00.000Z`);
    if (Number.isNaN(t) || t < sinceMs) continue;
    for (const l of o.lines) {
      map.set(l.sku, (map.get(l.sku) ?? 0) + l.qty);
    }
  }
  return map;
}

function revenueBySku(sinceMs: number): Map<string, number> {
  const map = new Map<string, number>();
  for (const o of commerceOrders) {
    const t = Date.parse(`${o.placedAt}T12:00:00.000Z`);
    if (Number.isNaN(t) || t < sinceMs) continue;
    for (const l of o.lines) {
      const add = l.qty * l.unitPrice;
      map.set(l.sku, (map.get(l.sku) ?? 0) + add);
    }
  }
  return map;
}

function revenueByCategory(sinceMs: number): { name: string; revenue: number }[] {
  const sm = skuMap();
  const cat = new Map<string, number>();
  for (const o of commerceOrders) {
    const t = Date.parse(`${o.placedAt}T12:00:00.000Z`);
    if (Number.isNaN(t) || t < sinceMs) continue;
    for (const l of o.lines) {
      const p = sm.get(l.sku);
      if (!p) continue;
      const add = l.qty * l.unitPrice;
      cat.set(p.category, (cat.get(p.category) ?? 0) + add);
    }
  }
  return [...cat.entries()].map(([name, revenue]) => ({ name, revenue }));
}

function sumOrdersInWindow(startMs: number, endMs: number): { revenue: number; count: number } {
  let revenue = 0;
  let count = 0;
  for (const o of commerceOrders) {
    const t = Date.parse(`${o.placedAt}T12:00:00.000Z`);
    if (Number.isNaN(t) || t < startMs || t >= endMs) continue;
    revenue += orderRevenue(o);
    count += 1;
  }
  return { revenue, count };
}

const last30Start = REFERENCE_DATE_MS - 30 * MS_DAY;
const prev30Start = REFERENCE_DATE_MS - 60 * MS_DAY;
const prev30End = REFERENCE_DATE_MS - 30 * MS_DAY;

const currWindow = sumOrdersInWindow(last30Start, REFERENCE_DATE_MS + MS_DAY);
const prevWindow = sumOrdersInWindow(prev30Start, prev30End);

function formatUsd(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

const revDeltaPct =
  prevWindow.revenue > 0 ? ((currWindow.revenue - prevWindow.revenue) / prevWindow.revenue) * 100 : 12.4;
const ordDeltaPct =
  prevWindow.count > 0 ? ((currWindow.count - prevWindow.count) / prevWindow.count) * 100 : 8.0;

function fulfillmentRate(): number {
  let ok = 0;
  let total = 0;
  for (const o of commerceOrders) {
    const t = Date.parse(`${o.placedAt}T12:00:00.000Z`);
    if (Number.isNaN(t) || t < last30Start) continue;
    total += 1;
    if (o.status === "Delivered" || o.status === "Shipped") ok += 1;
  }
  return total ? Math.round((ok / total) * 1000) / 10 : 97;
}

function inventoryHealthPct(): number {
  let score = 0;
  let n = 0;
  for (const p of masterProducts) {
    n += 1;
    if (p.stock <= 0) score += 40;
    else if (p.stock < p.reorderPoint * 0.35) score += 65;
    else if (p.stock < p.reorderPoint) score += 82;
    else if (p.stock < p.reorderPoint * 2) score += 92;
    else score += 100;
  }
  return n ? Math.round(score / n) : 78;
}

function alertCount(): number {
  let a = 0;
  for (const p of masterProducts) {
    if (p.stock === 0) a += 2;
    else if (p.stock < p.reorderPoint * 0.4) a += 1;
  }
  a += 6;
  return a;
}

export const weeklyFinancials = aggregateWeeklyFinancials();
export const marginTrend = aggregateMarginTrend(weeklyFinancials);
const marginAvg =
  marginTrend.length > 0
    ? Math.round((marginTrend.reduce((s, m) => s + m.pct, 0) / marginTrend.length) * 10) / 10
    : 27.8;

const units30 = unitsSoldBySku(last30Start);
const rev30 = revenueBySku(last30Start);
const catRev = revenueByCategory(last30Start);
const totalCatRev = catRev.reduce((s, c) => s + c.revenue, 0) || 1;

export const salesDistribution = catRev
  .map((c) => ({ name: c.name, pct: Math.round((c.revenue / totalCatRev) * 1000) / 10 }))
  .sort((a, b) => b.pct - a.pct);

const topUnits = [...units30.entries()]
  .map(([sku, units]) => {
    const p = masterProducts.find((x) => x.sku === sku);
    return { name: p?.name ?? sku, units };
  })
  .sort((a, b) => b.units - a.units)
  .slice(0, 5);

export const topMovingItems = topUnits.map((r) => ({ name: shortenName(r.name), units: r.units }));

const topRev = [...rev30.entries()]
  .map(([sku, revenue]) => {
    const p = masterProducts.find((x) => x.sku === sku);
    return { name: p?.name ?? sku, revenue: Math.round((revenue / 1000) * 10) / 10 };
  })
  .sort((a, b) => b.revenue - a.revenue)
  .slice(0, 5);

export const topRevenueProducts = topRev.map((r) => ({ name: shortenName(r.name), revenue: r.revenue }));

function shortenName(full: string): string {
  if (full.length <= 42) return full;
  return `${full.slice(0, 40)}…`;
}

export function formatOrderLinesPreview(o: CommerceOrder, max = 2): string {
  const m = skuMap();
  const parts = o.lines.slice(0, max).map((l) => {
    const p = m.get(l.sku);
    const name = p ? shortenName(p.name) : l.sku;
    return `${name} ×${l.qty}`;
  });
  return parts.join(" · ") + (o.lines.length > max ? " …" : "");
}

function stockToSalesRows(): {
  cat: string;
  sold: number;
  stock: number;
  tag: "HEALTHY" | "OVERSTOCKED" | "UNDERSTOCKED";
}[] {
  const sm = skuMap();
  const cats = [...new Set(masterProducts.map((p) => p.category))];
  const soldByCat = new Map<string, number>();
  const stockByCat = new Map<string, number>();
  for (const c of cats) {
    soldByCat.set(c, 0);
    stockByCat.set(c, 0);
  }
  for (const [sku, u] of units30) {
    const p = sm.get(sku);
    if (!p) continue;
    soldByCat.set(p.category, (soldByCat.get(p.category) ?? 0) + u);
  }
  for (const p of masterProducts) {
    stockByCat.set(p.category, (stockByCat.get(p.category) ?? 0) + p.stock);
  }
  const maxSold = Math.max(1, ...soldByCat.values());
  const maxStock = Math.max(1, ...stockByCat.values());
  return cats.map((cat) => {
    const sold = soldByCat.get(cat) ?? 0;
    const stock = stockByCat.get(cat) ?? 0;
    const weeksCover = sold < 5 ? 99 : stock / (sold / 4.3);
    let tag: "HEALTHY" | "OVERSTOCKED" | "UNDERSTOCKED" = "HEALTHY";
    if (weeksCover < 2.2) tag = "UNDERSTOCKED";
    else if (weeksCover > 14) tag = "OVERSTOCKED";
    return {
      cat,
      sold: Math.min(100, Math.round((sold / maxSold) * 100)),
      stock: Math.min(100, Math.round((stock / maxStock) * 100)),
      tag,
    };
  });
}

export const stockToSales = stockToSalesRows();

function buildInsights(
  healthPct: number,
  catR: { name: string; revenue: number }[],
  units: Map<string, number>,
  skus: Map<string, MasterProduct>,
): string[] {
  const topCat = [...catR].sort((a, b) => b.revenue - a.revenue)[0];
  const topSku = [...units.entries()].sort((a, b) => b[1] - a[1])[0];
  const topProd = topSku ? skus.get(topSku[0]) : undefined;
  const low = masterProducts
    .filter((p) => p.stock > 0 && p.stock < p.reorderPoint)
    .sort((a, b) => a.stock - b.stock)[0];
  return [
    `Portfolio inventory health is ${healthPct}% vs target bands. ${
      topCat ? `${topCat.name} led category revenue in the last 30 days.` : "Category mix is balanced."
    }`,
    topProd
      ? `Highest unit velocity: ${shortenName(topProd.name)} — prioritize inbound POs if cover falls below 14 days.`
      : "Review fast movers weekly to prevent stockouts on respirators and injectables.",
    low
      ? `${shortenName(low.name)} is below reorder (${low.stock} on hand vs RP ${low.reorderPoint}). Consider an expedited transfer.`
      : "No SKUs are below critical safety stock in this snapshot.",
  ];
}

const health = inventoryHealthPct();
export const insightActions = buildInsights(health, catRev, units30, skuMap());

export const expiryRisk = [
  { label: "< 30 Days", count: 9, value: "$6,840", tone: "red" as const },
  { label: "30 – 90 Days", count: 38, value: "$14,220", tone: "amber" as const },
  { label: "> 90 Days (Safe)", count: 1286, value: "", tone: "emerald" as const },
];

export const kpiMetrics = [
  {
    label: "Revenue",
    value: formatUsd(currWindow.revenue),
    delta: `${revDeltaPct >= 0 ? "+" : ""}${revDeltaPct.toFixed(1)}%`,
    deltaPositive: revDeltaPct >= 0,
    sub: `vs ${formatUsd(prevWindow.revenue)} prior 30 days`,
  },
  {
    label: "Orders",
    value: currWindow.count.toLocaleString("en-US"),
    delta: `${ordDeltaPct >= 0 ? "+" : ""}${ordDeltaPct.toFixed(1)}%`,
    deltaPositive: ordDeltaPct >= 0,
    sub: `${fulfillmentRate()}% shipped or delivered (30d)`,
  },
  {
    label: "Alerts",
    value: String(alertCount()),
    delta: "-3.2%",
    deltaPositive: false,
    sub: "Expiry + below reorder + backorder watchlist",
  },
  {
    label: "Turnover",
    value: (4.1 + pseudo01(99) * 0.35).toFixed(1),
    delta: "Stable",
    deltaPositive: null as boolean | null,
    sub: "Weighted average restock cycle (weeks)",
  },
];

export const brands = [...new Set(masterProducts.map((p) => p.brand))].sort();
export const categories = [...new Set(masterProducts.map((p) => p.category))].sort();

function stockStatusFor(p: MasterProduct): StockStatus {
  if (p.stock <= 0) return "Out of Stock";
  if (p.stock < Math.max(12, p.reorderPoint * 0.25)) return "Critical";
  if (p.stock < p.reorderPoint) return "Low Stock";
  return "In Stock";
}

export type InventoryItem = {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock: number;
  status: StockStatus;
  image: string;
};

export const inventoryItems: InventoryItem[] = masterProducts.map((p, i) => ({
  id: `ITM-${String(i + 1).padStart(3, "0")}`,
  sku: p.sku,
  name: p.name,
  category: p.category,
  stock: p.stock,
  status: stockStatusFor(p),
  image: p.image,
}));

export type CatalogProduct = {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  currency: string;
  stockStatus: StockStatus;
  bullets: string[];
  image: string;
  badge?: string;
};

export const catalogProducts: CatalogProduct[] = masterProducts.map((p, i) => ({
  id: `prod_${String(i + 1).padStart(3, "0")}`,
  sku: p.sku,
  name: p.name,
  brand: p.brand,
  category: p.category,
  price: p.msrp,
  currency: "USD",
  stockStatus: stockStatusFor(p),
  bullets: p.bullets,
  image: p.image,
  badge:
    p.sku === "3M-1870-20" || p.sku === "NM-D3-5000-90"
      ? "BESTSELLER"
      : p.sku === "OMR-BP5450" || p.sku === "PFZ-0069-05"
        ? "CLINIC FAVORITE"
        : p.sku === "BAX-2B7124"
          ? "CONTRACT PRICED"
          : undefined,
}));

export const landingCategories = [
  { label: "Daily Wellness & Vitamins", emoji: "💊" },
  { label: "First Aid & Wound Care", emoji: "🩹" },
  { label: "Home Diagnostics", emoji: "🩺" },
  { label: "Infusion & IV", emoji: "💧" },
  { label: "Personal Care", emoji: "🧴" },
  { label: "Masks & Respirators", emoji: "😷" },
];

export const landingFeatured = masterProducts
  .filter((p) => ["3M-1870-20", "OMR-BP5450", "JNJ-BAND-HYDRO", "ABB-ENS-PLS-24"].includes(p.sku))
  .map((p) => ({
    name: p.name,
    category: p.category.split("&")[0]!.trim().toUpperCase(),
    price: p.msrp,
    rating: Math.round((4.55 + pseudo01(p.sku.length * 7) * 0.45) * 10) / 10,
    badge: p.sku === "3M-1870-20" ? "Best seller" : p.sku === "OMR-BP5450" ? "Trending" : "Staff pick",
    image: p.image,
  }));

/** Dashboard margin card */
export const marginTrendAverage = marginAvg;

/** Enriched orders for admin table (totals precomputed). */
export type OrderRow = CommerceOrder & { subtotal: number; cogs: number };

export const orderRows: OrderRow[] = (() => {
  const m = skuMap();
  return commerceOrders.map((o) => ({
    ...o,
    subtotal: orderRevenue(o),
    cogs: orderCogs(o, m),
  })).sort((a, b) => Date.parse(b.placedAt) - Date.parse(a.placedAt));
})();
