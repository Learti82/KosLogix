"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Boxes,
  ChartNoAxesCombined,
  ClipboardList,
  Gauge,
  Languages,
  Map,
  Moon,
  Settings,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { tenant } from "@/data/mock";

const nav = [
  { href: "/", label: "Dashboard", icon: Gauge },
  { href: "/inventory", label: "Inventory", icon: Boxes },
  { href: "/routes", label: "Routes", icon: Map },
  { href: "/dispatch", label: "Dispatch", icon: Truck },
  { href: "/suppliers", label: "Suppliers", icon: ClipboardList },
  { href: "/analytics", label: "Analytics", icon: ChartNoAxesCombined },
  { href: "/driver", label: "Driver PWA", icon: ShieldCheck },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-border bg-card lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-3 border-b border-border px-5">
          <div className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Truck />
          </div>
          <div>
            <p className="text-lg font-semibold leading-none">KosLogix</p>
            <p className="text-xs text-muted-foreground">Optimize Kosovo logistics</p>
          </div>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                  active && "bg-muted text-foreground",
                )}
              >
                <item.icon />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-4">
          <div className="rounded-lg bg-muted p-3 text-sm">
            <p className="font-medium">{tenant.name}</p>
            <p className="text-muted-foreground">Pro plan · 41 users · 9 warehouses</p>
          </div>
        </div>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between border-b border-border bg-card/95 px-4 backdrop-blur md:px-6">
          <div>
            <p className="text-sm text-muted-foreground">Tenant</p>
            <h1 className="text-base font-semibold md:text-xl">{tenant.name}</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Languages data-icon="inline-start" />
              SQ / EN
            </Button>
            <Button variant="ghost" size="icon" aria-label="Notifications">
              <Bell />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Moon />
            </Button>
            <Button variant="outline" size="sm">
              <Users data-icon="inline-start" />
              Admin
            </Button>
          </div>
        </header>
        <main className="px-4 py-5 md:px-6">{children}</main>
      </div>
    </div>
  );
}

