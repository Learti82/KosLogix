import { Calculator, FileDown, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ForecastChart, InventoryTurnoverChart, RouteEfficiencyChart } from "@/components/charts/dashboard-charts";

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-semibold md:text-3xl">Analytics and reporting</h1>
          <p className="text-sm text-muted-foreground">Power BI-style operational dashboards, exports, and predictive actions.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><FileDown data-icon="inline-start" /> Export PDF</Button>
          <Button variant="outline"><Calculator data-icon="inline-start" /> Savings calculator</Button>
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Forecast accuracy</CardTitle>
            <CardDescription>Forecast and actual demand for campaign, seasonal, and promotion windows.</CardDescription>
          </CardHeader>
          <CardContent><ForecastChart /></CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Predictive insights</CardTitle>
            <CardDescription>AI-ready recommendations generated from internal and market signals.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {[
              "Fuel prices rising - consolidate north-zone routes and consider larger import orders now.",
              "Fresh banana demand is 11% above forecast in Prizren after weekend promotion.",
              "Morinë customs delay probability is elevated for refrigerated goods this week.",
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-md bg-muted p-3 text-sm">
                <Lightbulb className="text-primary" />
                <p>{item}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Inventory turnover</CardTitle></CardHeader>
          <CardContent><InventoryTurnoverChart /></CardContent>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader><CardTitle>Route efficiency</CardTitle></CardHeader>
          <CardContent><RouteEfficiencyChart /></CardContent>
        </Card>
      </div>
    </div>
  );
}

