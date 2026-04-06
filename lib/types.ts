export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  merchant: string;
}

export type UserRole = "admin" | "viewer";

export interface FilterState {
  search: string;
  type: TransactionType | "all";
  category: string;
  sortBy: "date" | "amount";
  sortOrder: "asc" | "desc";
  dateRange: "all" | "this-month" | "last-month" | "last-3-months";
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface InsightData {
  highestCategory: { name: string; amount: number };
  avgDailySpend: number;
  monthOverMonthChange: number;
  topMerchant: { name: string; count: number };
  savingsRate: number;
  largestTransaction: Transaction;
  largestThreeExpenses: Transaction[];
}
