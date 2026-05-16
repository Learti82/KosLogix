import { MapPin, Navigation, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { stops } from "@/data/mock";

export function KosovoRouteMap() {
  return (
    <div className="relative min-h-80 overflow-hidden rounded-lg border border-border bg-[linear-gradient(135deg,#e6f7f4,#f8fbff)] p-4 dark:bg-[linear-gradient(135deg,#102133,#0d1b2d)]">
      <div className="absolute left-[18%] top-[25%] h-32 w-64 rotate-[-18deg] rounded-full border-2 border-dashed border-primary/35" />
      <div className="absolute bottom-[18%] right-[12%] h-28 w-56 rotate-[22deg] rounded-full border-2 border-dashed border-secondary/35" />
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold">Kosovo regional route plan</h3>
          <p className="text-sm text-muted-foreground">Pristina hub with priority retail and fuel deliveries</p>
        </div>
        <Badge tone="green">Live ETA</Badge>
      </div>
      <div className="relative z-10 mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {stops.map((stop, index) => (
          <div key={stop.id} className="flex items-start gap-3 rounded-md bg-card/88 p-3 shadow-sm">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              {index === 0 ? <Truck /> : <MapPin />}
            </div>
            <div>
              <p className="text-sm font-medium">{stop.customerName}</p>
              <p className="text-xs text-muted-foreground">
                {stop.city} · {stop.demandKg}kg · {stop.windowStart}-{stop.windowEnd}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between rounded-md bg-card/92 p-3 text-sm shadow-sm">
        <span className="font-medium">Optimized sequence reduces 148 km today</span>
        <span className="flex items-center gap-2 text-primary">
          <Navigation />
          Turn-by-turn ready
        </span>
      </div>
    </div>
  );
}

