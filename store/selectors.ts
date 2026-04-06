import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "./index";
import type {
  Transaction,
  MonthlyData,
  CategoryBreakdown,
  InsightData,
} from "@/lib/types";

const CATEGORY_COLORS: Record<string, string> = {
  Housing: "#38bdf8",
  "Food & Dining": "#f59e0b",
  Utilities: "#8b5cf6",
  Transportation: "#10b981",
  Entertainment: "#ec4899",
  Health: "#06b6d4",
  Shopping: "#f97316",
  Salary: "#22d3ee",
  Freelance: "#a78bfa",
  Investments: "#34d399",
};

function getCategoryColor(cat: string): string {
  return CATEGORY_COLORS[cat] || "#64748b";
}

const selectAllTransactions = (state: RootState): Transaction[] => state.transactions.items;
const selectFilters = (state: RootState) => state.transactions.filters;

export const selectFilteredTransactions = createSelector(
  [selectAllTransactions, selectFilters],
  (items, filters) => {
    let result = [...items];

    // Date range filter
    const now = new Date();
    if (filters.dateRange !== "all") {
      const cutoff = new Date();
      if (filters.dateRange === "this-month") {
        cutoff.setDate(1);
        cutoff.setHours(0, 0, 0, 0);
      } else if (filters.dateRange === "last-month") {
        cutoff.setMonth(cutoff.getMonth() - 1);
        cutoff.setDate(1);
        cutoff.setHours(0, 0, 0, 0);
      } else if (filters.dateRange === "last-3-months") {
        cutoff.setMonth(cutoff.getMonth() - 3);
        cutoff.setDate(1);
        cutoff.setHours(0, 0, 0, 0);
      }
      result = result.filter((t) => {
        const d = new Date(t.date);
        if (filters.dateRange === "last-month") {
          const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
          return d >= cutoff && d <= endOfLastMonth;
        }
        return d >= cutoff;
      });
    }

    // Type filter
    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    // Category filter
    if (filters.category !== "all") {
      result = result.filter((t) => t.category === filters.category);
    }

    // Search
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.merchant.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    // Sort
    result.sort((a, b) => {
      const mul = filters.sortOrder === "asc" ? 1 : -1;
      if (filters.sortBy === "date") {
        return mul * (new Date(a.date).getTime() - new Date(b.date).getTime());
      }
      return mul * (a.amount - b.amount);
    });

    return result;
  }
);

export const selectTotalIncome = createSelector(
  [selectAllTransactions],
  (items) =>
    items
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0)
);

export const selectTotalExpenses = createSelector(
  [selectAllTransactions],
  (items) =>
    items
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0)
);

export const selectBalance = createSelector(
  [selectTotalIncome, selectTotalExpenses],
  (income, expenses) => income - expenses
);

export const selectMonthlyData = createSelector(
  [selectAllTransactions],
  (items): MonthlyData[] => {
    const monthMap = new Map<string, { income: number; expenses: number }>();

    items.forEach((t) => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const entry = monthMap.get(key) || { income: 0, expenses: 0 };
      if (t.type === "income") entry.income += t.amount;
      else entry.expenses += t.amount;
      monthMap.set(key, entry);
    });

    const months = Array.from(monthMap.keys()).sort();
    let runningBalance = 0;

    return months.map((key) => {
      const data = monthMap.get(key)!;
      runningBalance += data.income - data.expenses;
      const [year, month] = key.split("-");
      const monthName = new Date(
        parseInt(year),
        parseInt(month) - 1
      ).toLocaleDateString("en-US", { month: "short" });
      return {
        month: monthName,
        income: data.income,
        expenses: data.expenses,
        balance: runningBalance,
      };
    });
  }
);

export const selectCategoryBreakdown = createSelector(
  [selectAllTransactions],
  (items): CategoryBreakdown[] => {
    const expenses = items.filter((t) => t.type === "expense");
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

    const catMap = new Map<string, number>();
    expenses.forEach((t) => {
      catMap.set(t.category, (catMap.get(t.category) || 0) + t.amount);
    });

    return Array.from(catMap.entries())
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
        color: getCategoryColor(category),
      }))
      .sort((a, b) => b.amount - a.amount);
  }
);

export const selectCategories = createSelector(
  [selectAllTransactions],
  (items) => {
    const cats = new Set<string>();
    items.forEach((t) => cats.add(t.category));
    return Array.from(cats).sort();
  }
);

export const selectInsights = createSelector(
  [selectAllTransactions],
  (items): InsightData | null => {
    if (items.length === 0) return null;

    const expenses = items.filter((t) => t.type === "expense");
    const income = items.filter((t) => t.type === "income");
    const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
    const totalIncome = income.reduce((s, t) => s + t.amount, 0);

    // Highest spending category
    const catMap = new Map<string, number>();
    expenses.forEach((t) => {
      catMap.set(t.category, (catMap.get(t.category) || 0) + t.amount);
    });
    const highestCat = Array.from(catMap.entries()).sort(
      (a, b) => b[1] - a[1]
    )[0] || ["N/A", 0];

    // Avg daily spend
    const dates = items.map((t) => new Date(t.date).getTime());
    const daySpan =
      Math.max(
        1,
        Math.ceil(
          (Math.max(...dates) - Math.min(...dates)) / (1000 * 60 * 60 * 24)
        )
      );
    const avgDaily = totalExpenses / daySpan;

    // Month over month
    const now = new Date();
    const thisMonth = items.filter((t) => {
      const d = new Date(t.date);
      return (
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear() &&
        t.type === "expense"
      );
    });
    const lastMonth = items.filter((t) => {
      const d = new Date(t.date);
      const lm = new Date(now.getFullYear(), now.getMonth() - 1);
      return (
        d.getMonth() === lm.getMonth() &&
        d.getFullYear() === lm.getFullYear() &&
        t.type === "expense"
      );
    });
    const thisMonthTotal = thisMonth.reduce((s, t) => s + t.amount, 0);
    const lastMonthTotal = lastMonth.reduce((s, t) => s + t.amount, 0);
    const change =
      lastMonthTotal > 0
        ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100
        : 0;

    // Top merchant
    const merchantMap = new Map<string, number>();
    items.forEach((t) => {
      merchantMap.set(t.merchant, (merchantMap.get(t.merchant) || 0) + 1);
    });
    const topMerchant = Array.from(merchantMap.entries()).sort(
      (a, b) => b[1] - a[1]
    )[0] || ["N/A", 0];

    // Savings rate
    const savingsRate =
      totalIncome > 0
        ? ((totalIncome - totalExpenses) / totalIncome) * 100
        : 0;

    // Largest expense
    const largestExpense = [...expenses].sort(
      (a, b) => b.amount - a.amount
    )[0] || items[0];

    const largestThreeExpenses = [...expenses].sort(
      (a, b) => b.amount - a.amount
    ).slice(0, 3);

    return {
      highestCategory: { name: highestCat[0], amount: highestCat[1] },
      avgDailySpend: avgDaily,
      monthOverMonthChange: change,
      topMerchant: { name: topMerchant[0], count: topMerchant[1] },
      savingsRate,
      largestTransaction: largestExpense,
      largestThreeExpenses,
    };
  }
);
