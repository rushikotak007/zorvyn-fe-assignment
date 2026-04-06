"use client";

import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useAppSelector } from "@/store/hooks";
import { selectMonthlyData } from "@/store/selectors";
import { formatCurrency } from "@/lib/utils";

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload) return null;
  return (
    <div className="custom-tooltip">
      <div
        style={{
          fontSize: 11,
          fontWeight: 900,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: 10,
          opacity: 0.6,
        }}
      >
        {label}
      </div>
      {payload.map((entry, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            padding: "4px 0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: entry.color,
                boxShadow: `0 0 8px ${entry.color}44`,
              }}
            />
            <span style={{ fontSize: 12, fontWeight: 700, textTransform: "capitalize" }}>
              {entry.name}
            </span>
          </div>
          <span
            className="display-num"
            style={{ fontSize: 13, fontWeight: 900 }}
          >
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function BalanceTrendChart() {
  const monthlyData = useAppSelector(selectMonthlyData);
  const darkMode = useAppSelector((s) => s.ui.darkMode);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-panel"
      style={{ padding: 20 }}
    >
      <div style={{ marginBottom: 16 }}>
        <span className="label-upper">Balance Trend</span>
        <h3
          className="display-num"
          style={{
            fontSize: 20,
            fontWeight: 950,
            letterSpacing: "-0.03em",
            margin: "6px 0 0",
            color: darkMode ? "white" : "#0c1528",
          }}
        >
          Monthly Overview
        </h3>
      </div>

      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer>
          <AreaChart
            data={monthlyData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{
                fontSize: 10,
                fontWeight: 700,
                fill: darkMode ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.4)",
              }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis
              tick={{
                fontSize: 10,
                fontWeight: 700,
                fill: darkMode ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.35)",
              }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{
                fontSize: 11,
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#10b981"
              fill="url(#incomeGrad)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 5,
                strokeWidth: 2,
                stroke: "#10b981",
                fill: darkMode ? "#050713" : "#fff",
              }}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#f43f5e"
              fill="url(#expenseGrad)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 5,
                strokeWidth: 2,
                stroke: "#f43f5e",
                fill: darkMode ? "#050713" : "#fff",
              }}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#38bdf8"
              fill="url(#balanceGrad)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 5,
                strokeWidth: 2,
                stroke: "#38bdf8",
                fill: darkMode ? "#050713" : "#fff",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
