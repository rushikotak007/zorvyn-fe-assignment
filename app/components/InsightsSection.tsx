"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Award,
  AlertTriangle,
  Lightbulb,
  CreditCard,
} from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { selectInsights } from "@/store/selectors";
import { formatCurrency, formatCurrencyDecimal } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function InsightsSection() {
  const insights = useAppSelector(selectInsights);
  const darkMode = useAppSelector((s) => s.ui.darkMode);
  const transactions = useAppSelector((s) => s.transactions.items);

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <Lightbulb size={40} style={{ opacity: 0.3, marginBottom: 16 }} />
        <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>
          Not enough data
        </h3>
        <p className="text-muted" style={{ fontSize: 14 }}>
          Add more transactions to generate meaningful insights.
        </p>
      </div>
    );
  }

  if (!insights) return null;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 16,
      }}
    >
      {/* Highest Spending Category */}
      <motion.div variants={item} className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(244, 63, 94, 0.12)",
              color: "rgba(251, 113, 133, 0.9)",
              border: "1px solid rgba(244, 63, 94, 0.2)",
            }}
          >
            <AlertTriangle size={24} />
          </div>
          <div>
            <span className="label-upper">Top Spending Area</span>
            <div
              style={{
                fontSize: 24,
                fontWeight: 950,
                letterSpacing: "-0.03em",
                margin: "4px 0",
              }}
            >
              {insights.highestCategory.name}
            </div>
            <div className="text-muted" style={{ fontSize: 13, fontWeight: 600 }}>
              You have spent a total of{" "}
              <b style={{ color: darkMode ? "#fff" : "#000" }}>
                {formatCurrency(insights.highestCategory.amount)}
              </b>{" "}
              in this category.
            </div>
          </div>
        </div>
      </motion.div>

      {/* Month over Month */}
      <motion.div variants={item} className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                insights.monthOverMonthChange > 0
                  ? "rgba(244, 63, 94, 0.12)"
                  : "rgba(16, 185, 129, 0.12)",
              color:
                insights.monthOverMonthChange > 0
                  ? "rgba(251, 113, 133, 0.9)"
                  : "rgba(52, 211, 153, 0.9)",
              border:
                insights.monthOverMonthChange > 0
                  ? "1px solid rgba(244, 63, 94, 0.2)"
                  : "1px solid rgba(16, 185, 129, 0.2)",
            }}
          >
            {insights.monthOverMonthChange > 0 ? (
              <TrendingUp size={24} />
            ) : (
              <TrendingDown size={24} />
            )}
          </div>
          <div>
            <span className="label-upper">Monthly Comparison</span>
            <div
              style={{
                fontSize: 24,
                fontWeight: 950,
                letterSpacing: "-0.03em",
                margin: "4px 0",
              }}
            >
              {Math.abs(insights.monthOverMonthChange).toFixed(1)}%{" "}
              {insights.monthOverMonthChange > 0 ? "Increase" : "Decrease"}
            </div>
            <div className="text-muted" style={{ fontSize: 13, fontWeight: 600 }}>
              In expenses compared to last month.{" "}
              {insights.monthOverMonthChange > 0
                ? "Watch your spending!"
                : "Great job saving!"}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Top Merchant */}
      <motion.div variants={item} className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(56, 189, 248, 0.12)",
              color: "rgba(56, 189, 248, 0.9)",
              border: "1px solid rgba(56, 189, 248, 0.2)",
            }}
          >
            <Award size={24} />
          </div>
          <div>
            <span className="label-upper">Most Frequent Merchant</span>
            <div
              style={{
                fontSize: 24,
                fontWeight: 950,
                letterSpacing: "-0.03em",
                margin: "4px 0",
              }}
            >
              {insights.topMerchant.name}
            </div>
            <div className="text-muted" style={{ fontSize: 13, fontWeight: 600 }}>
              You have made {insights.topMerchant.count} transactions here.
            </div>
          </div>
        </div>
      </motion.div>

      {/* Average Daily Spend */}
      <motion.div variants={item} className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(139, 92, 246, 0.12)",
              color: "rgba(167, 139, 250, 0.9)",
              border: "1px solid rgba(139, 92, 246, 0.2)",
            }}
          >
            <CreditCard size={24} />
          </div>
          <div>
            <span className="label-upper">Avg Daily Burn Rate</span>
            <div
              style={{
                fontSize: 24,
                fontWeight: 950,
                letterSpacing: "-0.03em",
                margin: "4px 0",
              }}
            >
              {formatCurrencyDecimal(insights.avgDailySpend)} / day
            </div>
            <div className="text-muted" style={{ fontSize: 13, fontWeight: 600 }}>
              Average amount spent every day over the recorded period.
            </div>
          </div>
        </div>
      </motion.div>

      {/* Largest Transaction */}
      <motion.div
        variants={item}
        className="glass-panel"
        style={{ padding: 24, gridColumn: "1 / -1" }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(245, 158, 11, 0.12)",
              color: "rgba(251, 191, 36, 0.9)",
              border: "1px solid rgba(245, 158, 11, 0.2)",
            }}
          >
            <AlertTriangle size={24} />
          </div>
          <div style={{ width: "100%" }}>
            <span className="label-upper">Largest Single Expense</span>
            <div
              style={{
                fontSize: 24,
                fontWeight: 950,
                letterSpacing: "-0.03em",
                margin: "4px 0 12px 0",
              }}
            >
              {insights.largestTransaction.description}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                background: darkMode
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(0,0,0,0.02)",
                borderRadius: 12,
                border: darkMode
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span className="text-muted" style={{ fontSize: 11, fontWeight: 800 }}>
                  DATE
                </span>
                <span style={{ fontSize: 14, fontWeight: 700 }}>
                  {new Date(insights.largestTransaction.date).toLocaleDateString()}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span className="text-muted" style={{ fontSize: 11, fontWeight: 800 }}>
                  MERCHANT
                </span>
                <span style={{ fontSize: 14, fontWeight: 700 }}>
                  {insights.largestTransaction.merchant}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  alignItems: "flex-end",
                }}
              >
                <span className="text-muted" style={{ fontSize: 11, fontWeight: 800 }}>
                  AMOUNT
                </span>
                <span style={{ fontSize: 18, fontWeight: 900, color: "#f43f5e" }}>
                  {formatCurrencyDecimal(insights.largestTransaction.amount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
