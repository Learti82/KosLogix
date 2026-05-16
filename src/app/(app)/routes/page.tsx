import { RouteOptimizerPanel } from "@/components/routes/route-optimizer-panel";

export default function RoutesPage() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-semibold md:text-3xl">Route optimization</h1>
        <p className="text-sm text-muted-foreground">
          Multi-vehicle planning with capacity, time windows, driver hours, max stops, and priority deliveries.
        </p>
      </div>
      <RouteOptimizerPanel />
    </div>
  );
}

