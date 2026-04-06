"use client";

import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import {
  selectBalance,
  selectTotalIncome,
  selectTotalExpenses,
  selectInsights,
} from "@/store/selectors";
import { formatCurrency } from "@/lib/utils";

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

export default function SummaryCards() {
  const balance = useAppSelector(selectBalance);
  const income = useAppSelector(selectTotalIncome);
  const expenses = useAppSelector(selectTotalExpenses);
  const insights = useAppSelector(selectInsights);
  const darkMode = useAppSelector((s) => s.ui.darkMode);

  const cards = [
    {
      label: "Total Balance",
      value: formatCurrency(balance),
      icon: Wallet,
      accent: "accent-cyan",
      change: insights
        ? `${insights.savingsRate >= 0 ? "+" : ""}${insights.savingsRate.toFixed(1)}% saved`
        : undefined,
      changePositive: insights ? insights.savingsRate >= 0 : true,
    },
    {
      label: "Total Income",
      value: formatCurrency(income),
      icon: TrendingUp,
      accent: "accent-green",
      change: undefined,
      changePositive: true,
    },
    {
      label: "Total Expenses",
      value: formatCurrency(expenses),
      icon: TrendingDown,
      accent: "accent-rose",
      change: insights
        ? `${insights.monthOverMonthChange >= 0 ? "+" : ""}${insights.monthOverMonthChange.toFixed(1)}% vs last month`
        : undefined,
      changePositive: insights
        ? insights.monthOverMonthChange <= 0
        : true,
    },
    {
      label: "Savings Rate",
      value: insights ? `${insights.savingsRate.toFixed(1)}%` : "—",
      icon: PiggyBank,
      accent: "accent-amber",
      change: undefined,
      changePositive: true,
    },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="summary-grid"
    >
      {cards.map((card) => (
        <motion.div
          key={card.label}
          variants={item}
          className={`stat-card ${card.accent}`}
          whileHover={{ y: -3, transition: { duration: 0.2 } }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span className="label-upper">{card.label}</span>
            <div className={`icon-box ${card.accent.replace("accent-", "icon-box-")}`}>
              <card.icon size={16} strokeWidth={2.2} />
            </div>
          </div>
          <div
            className="display-num"
            style={{
              fontWeight: 950,
              letterSpacing: "-0.05em",
              lineHeight: 1,
              marginTop: -2,
            }}
          >
            {card.value}
          </div>
          {card.change && (
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                marginTop: 8,
                color: card.changePositive
                  ? "rgba(52, 211, 153, 0.95)"
                  : "rgba(251, 113, 133, 0.95)",
              }}
            >
              <span style={{ opacity: 0.8 }}>{card.changePositive ? "↑" : "↓"}</span> {card.change}
            </div>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}
