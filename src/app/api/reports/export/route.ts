import { inventory } from "@/data/mock";
import { getSessionContext } from "@/lib/auth";

export async function GET() {
  const session = await getSessionContext();
  const header = ["tenantId", "sku", "name", "warehouse", "available", "status"];
  const rows = inventory.map((item) => [
    session.tenantId,
    item.sku,
    item.name,
    item.warehouse,
    item.stock - item.reserved,
    item.status,
  ]);
  const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");

  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=koslogix-inventory-report.csv",
    },
  });
}

