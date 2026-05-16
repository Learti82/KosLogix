"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { forecastVsActual, inventoryTurnover, routeEfficiency } from "@/data/mock";

const tooltipStyle = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  color: "var(--foreground)",
};

export function InventoryTurnoverChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={inventoryTurnover}>
        <defs>
          <linearGradient id="turnover" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#0f766e" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#0f766e" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
        <XAxis dataKey="month" stroke="var(--muted-foreground)" />
        <YAxis stroke="var(--muted-foreground)" />
        <Tooltip contentStyle={tooltipStyle} />
        <Area dataKey="turnover" stroke="#0f766e" fill="url(#turnover)" strokeWidth={2} />
        <Line dataKey="target" stroke="#0f4c81" strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ForecastChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={forecastVsActual}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
        <XAxis dataKey="week" stroke="var(--muted-foreground)" />
        <YAxis stroke="var(--muted-foreground)" />
        <Tooltip contentStyle={tooltipStyle} />
        <Line dataKey="forecast" stroke="#0f4c81" strokeWidth={2.5} />
        <Line dataKey="actual" stroke="#0f766e" strokeWidth={2.5} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function RouteEfficiencyChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={routeEfficiency}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
        <XAxis dataKey="day" stroke="var(--muted-foreground)" />
        <YAxis stroke="var(--muted-foreground)" />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="planned" fill="#93c5fd" radius={[4, 4, 0, 0]} />
        <Bar dataKey="optimized" fill="#14b8a6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

