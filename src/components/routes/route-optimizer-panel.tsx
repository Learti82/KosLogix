"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { stops, vehicles } from "@/data/mock";
import { optimizeRoutes } from "@/lib/route-optimizer";

export function RouteOptimizerPanel() {
  const [routes, setRoutes] = useState(() =>
    optimizeRoutes({
      origin: { name: "Pristina DC", latitude: 42.6629, longitude: 21.1655 },
      vehicles,
      stops,
    }),
  );

  const totals = useMemo(
    () =>
      routes.reduce(
        (acc, route) => ({
          distance: acc.distance + route.totalDistanceKm,
          fuel: acc.fuel + route.fuelLiters,
          co2: acc.co2 + route.co2Kg,
        }),
        { distance: 0, fuel: 0, co2: 0 },
      ),
    [routes],
  );

  return (
    <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
      <Card>
        <CardHeader>
          <CardTitle>Optimization constraints</CardTitle>
          <CardDescription>Greedy vehicle assignment plus 2-opt sequencing. Swap for OR-Tools behind the same API contract.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-3">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="rounded-md border border-border p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{vehicle.name}</p>
                  <Badge tone="blue">{vehicle.capacityKg}kg</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {vehicle.plate} · {vehicle.driver} · {vehicle.avgFuelLPer100}L/100km
                </p>
              </div>
            ))}
          </div>
          <Button
            onClick={() => {
              setRoutes(
                optimizeRoutes({
                  origin: { name: "Pristina DC", latitude: 42.6629, longitude: 21.1655 },
                  vehicles,
                  stops: [...stops].reverse(),
                }),
              );
              toast.success("Routes optimized", { description: "Dispatch board and driver PWA are ready to sync." });
            }}
          >
            Re-optimize with traffic window
          </Button>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div className="rounded-md bg-muted p-3">
              <p className="font-semibold">{totals.distance.toFixed(1)}km</p>
              <p className="text-muted-foreground">distance</p>
            </div>
            <div className="rounded-md bg-muted p-3">
              <p className="font-semibold">{totals.fuel.toFixed(1)}L</p>
              <p className="text-muted-foreground">fuel</p>
            </div>
            <div className="rounded-md bg-muted p-3">
              <p className="font-semibold">{totals.co2.toFixed(1)}kg</p>
              <p className="text-muted-foreground">CO2</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-4">
        {routes.map((route) => (
          <Card key={route.vehicleId}>
            <CardHeader className="flex-row items-start justify-between">
              <div>
                <CardTitle>{route.vehicleName}</CardTitle>
                <CardDescription>
                  {route.totalDistanceKm}km · {route.estimatedMinutes} min · {route.loadKg}kg load
                </CardDescription>
              </div>
              <Badge tone="green">Optimized</Badge>
            </CardHeader>
            <CardContent>
              <ol className="grid gap-3">
                {route.stops.map((stop) => (
                  <li key={stop.id} className="flex gap-3 rounded-md bg-muted p-3 text-sm">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      {stop.sequence}
                    </span>
                    <div>
                      <p className="font-medium">{stop.customerName}</p>
                      <p className="text-muted-foreground">
                        {stop.city} · {stop.demandKg}kg · window {stop.windowStart}-{stop.windowEnd}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

