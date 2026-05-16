import { AlertTriangle, ArrowUpRight, Boxes, Fuel, PackageX, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ForecastChart, InventoryTurnoverChart, RouteEfficiencyChart } from "@/components/charts/dashboard-charts";
import { KosovoRouteMap } from "@/components/charts/kosovo-route-map";
import { alerts, inventory, kpis, procurement } from "@/data/mock";

const icons = [ArrowUpRight, Truck, PackageX, Fuel, Boxes];
const toneClass = {
  green: "text-emerald-600",
  blue: "text-blue-600",
  amber: "text-amber-600",
  red: "text-red-600",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal md:text-3xl">Supply chain command center</h1>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
            Real-time inventory, route efficiency, procurement risk, and predictive actions for Kosovo and regional distribution.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge tone="green">€15.8k saved this week</Badge>
          <Badge tone="blue">42 active routes</Badge>
        </div>
      </div>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        {kpis.map((kpi, index) => {
          const Icon = icons[index];
          return (
            <Card key={kpi.label}>
              <CardHeader className="flex-row items-center justify-between gap-3 pb-2">
                <CardDescription>{kpi.label}</CardDescription>
                <Icon className={toneClass[kpi.tone]} />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">{kpi.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{kpi.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.25fr_0.95fr]">
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Inventory turnover</CardTitle>
              <CardDescription>Actual turnover against target by month</CardDescription>
            </CardHeader>
            <CardContent>
              <InventoryTurnoverChart />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Demand forecast vs actual</CardTitle>
              <CardDescription>Weekly units across core grocery and fresh categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ForecastChart />
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Route efficiency</CardTitle>
              <CardDescription>Planned vs optimized fleet utilization score</CardDescription>
            </CardHeader>
            <CardContent>
              <RouteEfficiencyChart />
            </CardContent>
          </Card>
        </div>
        <KosovoRouteMap />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Inventory actions</CardTitle>
            <CardDescription>Automated reorder and expiry alerts by warehouse</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="text-xs uppercase text-muted-foreground">
                  <tr className="border-b border-border">
                    <th className="py-3">SKU</th>
                    <th>Product</th>
                    <th>Warehouse</th>
                    <th>Stock</th>
                    <th>Reorder</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((row) => (
                    <tr key={row.sku} className="border-b border-border last:border-0">
                      <td className="py-3 font-mono text-xs">{row.sku}</td>
                      <td className="font-medium">{row.name}</td>
                      <td>{row.warehouse}</td>
                      <td>{row.stock - row.reserved}</td>
                      <td>{row.reorderSuggestion ? `${row.reorderSuggestion} cases` : "No action"}</td>
                      <td>
                        <Badge tone={row.status === "Healthy" ? "green" : row.status === "Low stock" ? "red" : "amber"}>
                          {row.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Recent alerts</CardTitle>
              <CardDescription>In-app and email notifications queued by severity</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {alerts.map((alert) => (
                <div key={alert.title} className="flex gap-3 rounded-md border border-border p-3">
                  <AlertTriangle className={alert.severity === "critical" ? "text-red-600" : "text-amber-600"} />
                  <div>
                    <p className="text-sm font-medium">{alert.title}</p>
                    <p className="text-xs text-muted-foreground">{alert.body}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Incoming shipments</CardTitle>
              <CardDescription>Durrës, Morinë, and regional supplier visibility</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {procurement.map((po) => (
                <div key={po.po} className="flex items-center justify-between rounded-md bg-muted p-3 text-sm">
                  <div>
                    <p className="font-medium">{po.po}</p>
                    <p className="text-muted-foreground">{po.supplier}</p>
                  </div>
                  <div className="text-right">
                    <Badge tone={po.status === "CUSTOMS" ? "amber" : "blue"}>{po.status}</Badge>
                    <p className="mt-1 text-xs text-muted-foreground">ETA {po.eta}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

