import { Building2, CreditCard, Shield, Truck, Warehouse } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
      <Card>
        <CardHeader>
          <CardTitle>Company profile</CardTitle>
          <CardDescription>Tenant settings used for billing, localization, and audit logs.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Input defaultValue="Viva Fresh Kosova" aria-label="Company name" />
          <Input defaultValue="Kosovo" aria-label="Country" />
          <Input defaultValue="EUR" aria-label="Base currency" />
          <div className="flex gap-2">
            <Badge tone="blue">English</Badge>
            <Badge tone="green">Albanian</Badge>
          </div>
          <Button>Save settings</Button>
        </CardContent>
      </Card>
      <div className="grid gap-5 md:grid-cols-2">
        {[
          { title: "Users and RBAC", icon: Shield, body: "Admin, supply chain, logistics, driver, and viewer roles with invitation links." },
          { title: "Warehouses", icon: Warehouse, body: "Pristina DC, Prizren crossdock, Peja hub, Ferizaj hub, and store stock locations." },
          { title: "Vehicles", icon: Truck, body: "Capacity, fuel type, restrictions, driver hours, and maintenance attributes." },
          { title: "Billing", icon: CreditCard, body: "Free, Pro, and Enterprise tiers via Stripe Checkout and customer portal." },
        ].map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <div className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground"><item.icon /></div>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.body}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline"><Building2 data-icon="inline-start" /> Manage</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

