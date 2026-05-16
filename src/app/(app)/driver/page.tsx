import { Camera, CheckCircle2, Navigation, PenLine, WifiOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { driverRoute } from "@/data/mock";

export default function DriverPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Driver route</CardTitle>
          <CardDescription>Offline-capable PWA route assigned to Blerim Gashi.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="rounded-lg bg-primary p-4 text-primary-foreground">
            <p className="text-sm opacity-85">Today</p>
            <p className="text-2xl font-semibold">Pristina - Ferizaj - Gjilan</p>
            <p className="mt-1 text-sm opacity-85">3 stops · 143km · 82% vehicle capacity</p>
          </div>
          <Button><Navigation data-icon="inline-start" /> Start navigation</Button>
          <Button variant="outline"><WifiOff data-icon="inline-start" /> Sync offline changes</Button>
        </CardContent>
      </Card>
      {driverRoute.map((stop) => (
        <Card key={stop.stop}>
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <CardTitle>{stop.stop}</CardTitle>
              <CardDescription>ETA {stop.eta}</CardDescription>
            </div>
            <Badge tone={stop.status === "Completed" ? "green" : stop.status === "In progress" ? "blue" : "default"}>{stop.status}</Badge>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            <Button variant="outline" size="sm"><CheckCircle2 data-icon="inline-start" /> Done</Button>
            <Button variant="outline" size="sm"><Camera data-icon="inline-start" /> Photo</Button>
            <Button variant="outline" size="sm"><PenLine data-icon="inline-start" /> Sign</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

