"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatPrice } from "@/lib/utils";

/**
 * Recharts wrappers for the console. Colours come from the locked palette:
 * espresso, antique gold, taupe and champagne. Every chart receives derived
 * data — nothing here is decorative sample data.
 */

const AXIS = { fontSize: 11, fill: "#7a6c61" };
const GRID = "rgb(73 58 48 / 0.10)";
const GOLD = "#ad916b";
const ESPRESSO = "#493a30";
const TAUPE = "#b7a897";
const OBSIDIAN = "#211c19";
const CHAMPAGNE = "#e8dccb";
const CHART_COLORS = [ESPRESSO, GOLD, TAUPE, "#c9b79f", "#6f5638", CHAMPAGNE];

function money(value: number) {
  return formatPrice(value);
}

interface TooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: { label?: string; revenue?: number; appointments?: number };
}

function ChartTooltip({
  active,
  payload,
  label,
  moneyKeys = ["revenue"],
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string | number;
  moneyKeys?: string[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-sm border border-line bg-surface px-3 py-2 text-xs shadow-[var(--shadow-soft)]">
      <p className="font-semibold text-ink">{label}</p>
      {payload.map((item) => (
        <p key={String(item.name)} className="mt-1 flex items-center gap-2 text-ink-soft">
          <span aria-hidden="true" className="size-2 rounded-full" style={{ background: item.color }} />
          <span>{item.name}:</span>
          <span className="font-semibold text-ink">
            {moneyKeys.includes(String(item.name)) ? money(Number(item.value ?? 0)) : Number(item.value ?? 0)}
          </span>
        </p>
      ))}
    </div>
  );
}

export function RevenueAreaChart({
  data,
  height = 240,
  label = "Sample revenue by week",
}: {
  data: Array<{ label: string; revenue: number }>;
  height?: number;
  label?: string;
}) {
  return (
    <div role="img" aria-label={label} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={GOLD} stopOpacity={0.35} />
              <stop offset="100%" stopColor={GOLD} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={false} interval="preserveStartEnd" />
          <YAxis tick={AXIS} tickLine={false} axisLine={false} width={54} tickFormatter={(v: number) => `€${v}`} />
          <Tooltip content={<ChartTooltip moneyKeys={["revenue"]} />} />
          <Area type="monotone" dataKey="revenue" name="revenue" stroke={ESPRESSO} strokeWidth={2} fill="url(#revFill)" dot={{ r: 2.5, fill: ESPRESSO }} activeDot={{ r: 4 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TrendLineChart({
  data,
  money = false,
  name = "appointments",
  label,
  height = 240,
}: {
  data: Array<{ label: string; value: number }>;
  money?: boolean;
  name?: string;
  label: string;
  height?: number;
}) {
  return (
    <div role="img" aria-label={label} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={false} interval="preserveStartEnd" />
          <YAxis tick={AXIS} tickLine={false} axisLine={false} width={54} tickFormatter={(v: number) => (money ? `€${v}` : String(v))} allowDecimals={false} />
          <Tooltip content={<ChartTooltip moneyKeys={money ? [name] : []} />} />
          <Line type="monotone" dataKey="value" name={name} stroke={ESPRESSO} strokeWidth={2} dot={{ r: 2.5, fill: GOLD }} activeDot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HorizontalBars({
  data,
  label,
  height = 260,
}: {
  data: Array<{ label: string; value: number; extra?: string }>;
  label: string;
  height?: number;
}) {
  return (
    <div role="img" aria-label={label} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
          <CartesianGrid stroke={GRID} horizontal={false} />
          <XAxis type="number" tick={AXIS} tickLine={false} axisLine={false} allowDecimals={false} />
          <YAxis type="category" dataKey="label" tick={AXIS} tickLine={false} axisLine={false} width={132} />
          <Tooltip content={<ChartTooltip moneyKeys={["revenue"]} />} />
          <Bar dataKey="value" name="appointments" radius={[0, 4, 4, 0]} barSize={16}>
            {data.map((_, i) => (
              <Cell key={i} fill={i === 0 ? ESPRESSO : GOLD} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StatusDonut({
  data,
  label,
}: {
  data: Array<{ name: string; value: number; color: string }>;
  label: string;
}) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (total === 0) {
    return <p className="py-10 text-center text-sm text-ink-muted">No appointments in this period.</p>;
  }
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[140px_1fr]">
      <div role="img" aria-label={label} style={{ height: 140 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={40} outerRadius={64} paddingAngle={2} stroke="none">
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="flex flex-col gap-2 text-sm">
        {data.map((d) => (
          <li key={d.name} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-ink-soft">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: d.color }} />
              {d.name}
            </span>
            <span className="font-semibold text-ink">
              {d.value} <span className="font-normal text-ink-muted">({Math.round((d.value / total) * 100)}%)</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function UtilizationBars({
  data,
  label,
}: {
  data: Array<{ name: string; utilization: number; revenue: number; appointments: number }>;
  label: string;
}) {
  if (data.length === 0) return <p className="py-6 text-center text-sm text-ink-muted">No activity in this period.</p>;
  const max = Math.max(100, ...data.map((d) => d.utilization));
  return (
    <ul role="img" aria-label={label} className="flex flex-col gap-4">
      {data.map((d) => (
        <li key={d.name}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-ink">{d.name}</span>
            <span className="text-ink-soft">
              {d.utilization}% <span className="text-xs text-ink-muted">· {d.appointments} appts · {formatPrice(d.revenue)}</span>
            </span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-champagne" aria-hidden="true">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#ad916b,#493a30)]"
              style={{ width: `${Math.round((d.utilization / max) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export { CHART_COLORS, OBSIDIAN, GOLD, TAUPE, ESPRESSO, CHAMPAGNE };
