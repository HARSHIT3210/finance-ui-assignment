import { Transaction, MonthlySummary, CategoryBreakdown, Category } from "@/types";
import { format, parseISO } from "date-fns";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getBalance(transactions: Transaction[]): number {
  return getTotalIncome(transactions) - getTotalExpenses(transactions);
}

export function getMonthlySummaries(transactions: Transaction[]): MonthlySummary[] {
  const map = new Map<string, { income: number; expenses: number }>();

  transactions.forEach((t) => {
    const key = format(parseISO(t.date), "MMM yyyy");
    const current = map.get(key) ?? { income: 0, expenses: 0 };
    if (t.type === "income") {
      current.income += t.amount;
    } else {
      current.expenses += t.amount;
    }
    map.set(key, current);
  });

  // Sort by actual date
  const sorted = Array.from(map.entries()).sort(([a], [b]) => {
    const dateA = new Date(a);
    const dateB = new Date(b);
    return dateA.getTime() - dateB.getTime();
  });

  return sorted.map(([month, { income, expenses }]) => ({
    month,
    income: Math.round(income * 100) / 100,
    expenses: Math.round(expenses * 100) / 100,
    balance: Math.round((income - expenses) * 100) / 100,
  }));
}

export function getCategoryBreakdown(transactions: Transaction[]): CategoryBreakdown[] {
  const expenses = transactions.filter((t) => t.type === "expense");
  const total = expenses.reduce((sum, t) => sum + t.amount, 0);
  const map = new Map<Category, number>();

  expenses.forEach((t) => {
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  });

  return Array.from(map.entries())
    .map(([category, amount]) => ({
      category,
      amount: Math.round(amount * 100) / 100,
      percentage: total > 0 ? Math.round((amount / total) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getHighestSpendingCategory(transactions: Transaction[]): CategoryBreakdown | null {
  const breakdown = getCategoryBreakdown(transactions);
  return breakdown[0] ?? null;
}

export function getMonthName(date: string): string {
  return format(parseISO(date), "MMM d, yyyy");
}

export const CATEGORY_COLORS: Record<string, string> = {
  "Food & Dining": "#f97316",
  Housing: "#8b5cf6",
  Transportation: "#3b82f6",
  Entertainment: "#ec4899",
  Healthcare: "#10b981",
  Shopping: "#f59e0b",
  Utilities: "#6366f1",
  Education: "#14b8a6",
  Travel: "#ef4444",
  Other: "#94a3b8",
  Salary: "#22c55e",
  Freelance: "#a3e635",
  Investment: "#06b6d4",
};
