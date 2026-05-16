"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { stops, vehicles } from "@/data/mock";

const columns = ["Planned", "Dispatched", "In transit", "Delivered"] as const;

export function DispatchBoard() {
  const [assignments, setAssignments] = useState(
    stops.map((stop, index) => ({ ...stop, status: columns[Math.min(index, columns.length - 1)] })),
  );

  return (
    <div className="grid gap-4 xl:grid-cols-4">
      {columns.map((column) => (
        <Card key={column}>
          <CardHeader>
            <CardTitle>{column}</CardTitle>
            <CardDescription>{assignments.filter((item) => item.status === column).length} stops</CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-80 flex-col gap-3">
            {assignments
              .filter((item) => item.status === column)
              .map((item) => (
                <div key={item.id} className="rounded-md border border-border bg-card p-3 text-sm shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium">{item.customerName}</p>
                      <p className="text-muted-foreground">{item.city} · {item.windowStart}-{item.windowEnd}</p>
                    </div>
                    <Badge tone={item.priority === 1 ? "red" : "blue"}>P{item.priority}</Badge>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Vehicle: {vehicles[item.priority % vehicles.length].name}
                  </p>
                  <Button
                    className="mt-3 w-full"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const next = columns[Math.min(columns.indexOf(item.status) + 1, columns.length - 1)];
                      setAssignments((current) => current.map((row) => (row.id === item.id ? { ...row, status: next } : row)));
                    }}
                  >
                    Move forward
                  </Button>
                </div>
              ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

