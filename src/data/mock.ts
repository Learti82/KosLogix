import type { InventoryRow, Kpi, RouteStop } from "@/types/domain";

export const tenant = {
  name: "Viva Fresh Kosova",
  slug: "viva-fresh-kosova",
  locale: "sq",
  currency: "EUR",
};

export const kpis: Kpi[] = [
  { label: "Total cost savings", value: "€184k", change: "+22.4% vs baseline", tone: "green" },
  { label: "On-time delivery", value: "96.8%", change: "+4.1% this month", tone: "blue" },
  { label: "Stockout rate", value: "2.7%", change: "-31% vs last quarter", tone: "green" },
  { label: "Fuel / CO2 saved", value: "8.4k L", change: "22.5t CO2 avoided", tone: "blue" },
  { label: "Active routes today", value: "42", change: "11 in progress", tone: "amber" },
];

export const inventoryTurnover = [
  { month: "Jan", turnover: 5.1, target: 4.6 },
  { month: "Feb", turnover: 5.6, target: 4.8 },
  { month: "Mar", turnover: 5.4, target: 5.0 },
  { month: "Apr", turnover: 6.2, target: 5.1 },
  { month: "May", turnover: 6.8, target: 5.4 },
  { month: "Jun", turnover: 7.1, target: 5.6 },
];

export const forecastVsActual = [
  { week: "W1", forecast: 11800, actual: 11320 },
  { week: "W2", forecast: 12400, actual: 12760 },
  { week: "W3", forecast: 13200, actual: 12940 },
  { week: "W4", forecast: 14600, actual: 15130 },
  { week: "W5", forecast: 15300, actual: 15010 },
  { week: "W6", forecast: 16100, actual: 16420 },
];

export const routeEfficiency = [
  { day: "Mon", planned: 72, optimized: 88 },
  { day: "Tue", planned: 69, optimized: 84 },
  { day: "Wed", planned: 73, optimized: 91 },
  { day: "Thu", planned: 71, optimized: 87 },
  { day: "Fri", planned: 76, optimized: 92 },
  { day: "Sat", planned: 68, optimized: 81 },
];

export const alerts = [
  { title: "Low stock: Devolli oil 1L", body: "Mitrovica DC has 1.6 days of cover. Suggested reorder: 1,200 cases.", severity: "critical" },
  { title: "Durrës shipment delayed", body: "Container MSCU-48219 moved from ETA May 18 to May 20 at Morinë customs.", severity: "warning" },
  { title: "Diesel price spike", body: "Regional diesel index up 5.8%. Larger north-zone consolidated loads are recommended.", severity: "info" },
  { title: "Expiry risk: dairy batch PR-772", body: "420 units expire in 9 days across Pristina stores.", severity: "warning" },
];

export const inventory: InventoryRow[] = [
  { sku: "VFK-DEV-1L", name: "Devolli Sunflower Oil 1L", category: "Grocery", supplier: "Devolli Corporation", warehouse: "Pristina DC", stock: 1820, reserved: 240, reorderPoint: 900, reorderSuggestion: 0, expiry: "2027-03-12", status: "Healthy" },
  { sku: "ELK-MIL-12", name: "UHT Milk 12 Pack", category: "Dairy", supplier: "Balkan Dairy", warehouse: "Prizren Crossdock", stock: 390, reserved: 120, reorderPoint: 600, reorderSuggestion: 980, expiry: "2026-06-08", status: "Low stock" },
  { sku: "PET-DIE-AD", name: "Diesel Additive Pallet", category: "Petrol", supplier: "Durrës Fuel Terminal", warehouse: "Ferizaj Hub", stock: 74, reserved: 38, reorderPoint: 55, reorderSuggestion: 140, expiry: "2028-01-01", status: "Healthy" },
  { sku: "FRU-BAN-18", name: "Banana 18kg Box", category: "Fresh", supplier: "Port of Durrës Import", warehouse: "Pristina Cold Chain", stock: 260, reserved: 88, reorderPoint: 420, reorderSuggestion: 620, expiry: "2026-05-24", status: "Expiry risk" },
  { sku: "BEV-WAT-05", name: "Rugova Water 0.5L", category: "Beverages", supplier: "Ujë Rugove", warehouse: "Peja Hub", stock: 5240, reserved: 610, reorderPoint: 2100, reorderSuggestion: 0, expiry: "2027-11-01", status: "Healthy" },
];

export const stops: RouteStop[] = [
  { id: "s1", customerName: "Viva Fresh Pristina Mall", city: "Pristina", address: "Rr. Luan Haradinaj", latitude: 42.6629, longitude: 21.1655, demandKg: 920, priority: 1, windowStart: "08:00", windowEnd: "10:30" },
  { id: "s2", customerName: "Viva Fresh Prizren", city: "Prizren", address: "Transit Road", latitude: 42.2153, longitude: 20.7415, demandKg: 780, priority: 2, windowStart: "10:00", windowEnd: "13:00" },
  { id: "s3", customerName: "ELKOS ETC Peja", city: "Peja", address: "Mbretresha Teutë", latitude: 42.6591, longitude: 20.2883, demandKg: 840, priority: 2, windowStart: "12:00", windowEnd: "15:30" },
  { id: "s4", customerName: "Gjilan Supermarket", city: "Gjilan", address: "Rr. Idriz Seferi", latitude: 42.4635, longitude: 21.4699, demandKg: 460, priority: 3, windowStart: "09:30", windowEnd: "12:30" },
  { id: "s5", customerName: "Ferizaj Petrol Depot", city: "Ferizaj", address: "Industrial Zone", latitude: 42.3706, longitude: 21.1553, demandKg: 660, priority: 1, windowStart: "07:30", windowEnd: "11:00" },
];

export const vehicles = [
  { id: "v1", name: "Mercedes Atego 12t", plate: "01-123-AA", capacityKg: 4200, avgFuelLPer100: 18.5, driver: "Blerim Gashi" },
  { id: "v2", name: "Iveco Daily Cold", plate: "04-441-KS", capacityKg: 1800, avgFuelLPer100: 12.7, driver: "Drita Berisha" },
  { id: "v3", name: "MAN TGM Regional", plate: "05-822-EL", capacityKg: 7600, avgFuelLPer100: 24.2, driver: "Arben Hoxha" },
];

export const suppliers = [
  { name: "Port of Durrës Import", country: "Albania", leadTime: "7-11 days", reliability: "91%", openOrders: 4 },
  { name: "Devolli Corporation", country: "Kosovo", leadTime: "2-3 days", reliability: "98%", openOrders: 2 },
  { name: "Durrës Fuel Terminal", country: "Albania", leadTime: "4-6 days", reliability: "93%", openOrders: 3 },
  { name: "Balkan Dairy", country: "North Macedonia", leadTime: "5-8 days", reliability: "89%", openOrders: 1 },
];

export const procurement = [
  { po: "PO-2026-1048", supplier: "Port of Durrës Import", status: "CUSTOMS", eta: "2026-05-20", value: "€42,800" },
  { po: "PO-2026-1051", supplier: "Devolli Corporation", status: "ORDERED", eta: "2026-05-18", value: "€18,420" },
  { po: "PO-2026-1057", supplier: "Durrës Fuel Terminal", status: "IN_TRANSIT", eta: "2026-05-19", value: "€73,300" },
];

export const driverRoute = [
  { stop: "Viva Fresh Pristina Mall", eta: "08:22", status: "Completed", proof: "Photo + signature" },
  { stop: "Ferizaj Petrol Depot", eta: "10:05", status: "In progress", proof: "Pending" },
  { stop: "Gjilan Supermarket", eta: "11:40", status: "Pending", proof: "Pending" },
];

