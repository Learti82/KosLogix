export type Kpi = {
  label: string;
  value: string;
  change: string;
  tone: "green" | "blue" | "amber" | "red";
};

export type InventoryRow = {
  sku: string;
  name: string;
  category: string;
  supplier: string;
  warehouse: string;
  stock: number;
  reserved: number;
  reorderPoint: number;
  reorderSuggestion: number;
  expiry: string;
  status: "Healthy" | "Low stock" | "Expiry risk";
};

export type RouteStop = {
  id: string;
  customerName: string;
  city: string;
  address: string;
  latitude: number;
  longitude: number;
  demandKg: number;
  priority: number;
  windowStart?: string;
  windowEnd?: string;
};

