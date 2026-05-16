import { Upload, WandSparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { inventory } from "@/data/mock";

export default function InventoryPage() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-semibold md:text-3xl">Inventory management</h1>
          <p className="text-sm text-muted-foreground">Products, stock levels, batches, expiry, and automated Kosovo import reorder suggestions.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Upload data-icon="inline-start" /> CSV / Excel import</Button>
          <Button><WandSparkles data-icon="inline-start" /> Generate reorder plan</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>SKU catalog and stock</CardTitle>
          <CardDescription>Batch-aware inventory across Pristina, Prizren, Ferizaj, Peja, and store locations.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 grid gap-3 md:grid-cols-4">
            <Input placeholder="Search SKU or product" />
            <Input placeholder="Warehouse" />
            <Input placeholder="Supplier" />
            <Input placeholder="Category" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="text-xs uppercase text-muted-foreground">
                <tr className="border-b border-border">
                  <th className="py-3">SKU</th>
                  <th>Product</th>
                  <th>Supplier</th>
                  <th>Warehouse</th>
                  <th>Available</th>
                  <th>Reorder point</th>
                  <th>Suggestion</th>
                  <th>Expiry</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((row) => (
                  <tr key={row.sku} className="border-b border-border last:border-0">
                    <td className="py-3 font-mono text-xs">{row.sku}</td>
                    <td className="font-medium">{row.name}</td>
                    <td>{row.supplier}</td>
                    <td>{row.warehouse}</td>
                    <td>{row.stock - row.reserved}</td>
                    <td>{row.reorderPoint}</td>
                    <td>{row.reorderSuggestion ? `${row.reorderSuggestion} cases` : "No action"}</td>
                    <td>{row.expiry}</td>
                    <td>
                      <Badge tone={row.status === "Healthy" ? "green" : row.status === "Low stock" ? "red" : "amber"}>{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

