"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { GlassCard } from "@/components/ui/GlassCard";
import { MOCK_CHART_DATA } from "@/lib/mock-data";
import { ACCENT } from "@/lib/constants";

export function ProfitChart() {
  return (
    <GlassCard accent>
      <div className="px-4 pt-4">
        <h3 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          Доходность
        </h3>
      </div>
      <div className="h-[180px] w-full px-2 pb-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MOCK_CHART_DATA} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <defs>
              <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={ACCENT} stopOpacity={0.4} />
                <stop offset="100%" stopColor={ACCENT} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 10, fontFamily: "monospace" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 10, fontFamily: "monospace" }}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              width={35}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(10, 14, 18, 0.95)",
                border: `1px solid ${ACCENT}30`,
                borderRadius: "8px",
                fontFamily: "monospace",
                fontSize: "12px",
              }}
              labelStyle={{ color: ACCENT }}
              formatter={(value: number) => [`${value.toLocaleString("ru-RU")} ₽`, "Доход"]}
              labelFormatter={(label) => `Дата: ${label}`}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={ACCENT}
              strokeWidth={2}
              fill="url(#profitGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
