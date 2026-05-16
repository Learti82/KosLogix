import { Ship, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { procurement, suppliers } from "@/data/mock";

export default function SuppliersPage() {
  return (
    <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Supplier database</CardTitle>
          <CardDescription>Lead times, reliability, contacts, and import risk by partner.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {suppliers.map((supplier) => (
            <div key={supplier.name} className="rounded-md border border-border p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{supplier.name}</p>
                  <p className="text-sm text-muted-foreground">{supplier.country} · lead time {supplier.leadTime}</p>
                </div>
                <Badge tone="green">{supplier.reliability}</Badge>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{supplier.openOrders} open purchase orders</p>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex-row items-start justify-between">
          <div>
            <CardTitle>Procurement and shipments</CardTitle>
            <CardDescription>Purchase orders with Durrës port and customs checkpoints.</CardDescription>
          </div>
          <Button><ShoppingCart data-icon="inline-start" /> New PO</Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {procurement.map((po) => (
            <div key={po.po} className="flex items-center justify-between rounded-md bg-muted p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground"><Ship /></div>
                <div>
                  <p className="font-medium">{po.po}</p>
                  <p className="text-sm text-muted-foreground">{po.supplier} · ETA {po.eta}</p>
                </div>
              </div>
              <div className="text-right">
                <Badge tone={po.status === "CUSTOMS" ? "amber" : "blue"}>{po.status}</Badge>
                <p className="mt-1 text-sm font-medium">{po.value}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

