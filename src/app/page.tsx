"use client";

import { useMemo } from "react";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import {
  formatCurrency,
  getTotalIncome,
  getTotalExpenses,
  getBalance,
  getMonthlySummaries,
  getCategoryBreakdown,
} from "@/lib/utils";
import SummaryCard from "@/components/ui/SummaryCard";
import BalanceTrendChart from "@/components/dashboard/BalanceTrendChart";
import SpendingBreakdownChart from "@/components/dashboard/SpendingBreakdownChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";

export default function DashboardPage() {
  const transactions = useAppStore((s) => s.transactions);

  const totalIncome = useMemo(
    () => getTotalIncome(transactions),
    [transactions],
  );
  const totalExpenses = useMemo(
    () => getTotalExpenses(transactions),
    [transactions],
  );
  const balance = useMemo(() => getBalance(transactions), [transactions]);
  const monthlySummaries = useMemo(
    () => getMonthlySummaries(transactions),
    [transactions],
  );
  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(transactions),
    [transactions],
  );

  const thisMonth = monthlySummaries[monthlySummaries.length - 1];
  const lastMonth = monthlySummaries[monthlySummaries.length - 2];

  const trendStr = (current: number, previous: number): string | undefined => {
    if (!previous || !current) return undefined;
    const pct = (((current - previous) / previous) * 100).toFixed(1);
    return `${Math.abs(Number(pct))}%`;
  }

  const isTrendUp = (current: number, previous: number): boolean => {
    return current >= previous;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Your financial overview at a glance
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Balance"
          value={formatCurrency(balance)}
          icon={Wallet}
          iconColor="text-indigo-600 dark:text-indigo-400"
          iconBg="bg-indigo-50 dark:bg-indigo-900/30"
          trend={
            thisMonth && lastMonth
              ? trendStr(thisMonth.balance, lastMonth.balance)
              : undefined
          }
          trendUp={
            thisMonth && lastMonth
              ? isTrendUp(thisMonth.balance, lastMonth.balance)
              : undefined
          }
        />
        <SummaryCard
          title="Total Income"
          value={formatCurrency(totalIncome)}
          icon={TrendingUp}
          iconColor="text-emerald-600 dark:text-emerald-400"
          iconBg="bg-emerald-50 dark:bg-emerald-900/30"
          trend={
            thisMonth && lastMonth
              ? trendStr(thisMonth.income, lastMonth.income)
              : undefined
          }
          trendUp={
            thisMonth && lastMonth
              ? isTrendUp(thisMonth.income, lastMonth.income)
              : undefined
          }
        />
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses)}
          icon={TrendingDown}
          iconColor="text-red-500 dark:text-red-400"
          iconBg="bg-red-50 dark:bg-red-900/30"
          trend={
            thisMonth && lastMonth
              ? trendStr(thisMonth.expenses, lastMonth.expenses)
              : undefined
          }
          trendUp={
            thisMonth && lastMonth
              ? !isTrendUp(thisMonth.expenses, lastMonth.expenses)
              : undefined
          }
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BalanceTrendChart data={monthlySummaries} />
        <SpendingBreakdownChart data={categoryBreakdown} />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions transactions={transactions} />
    </div>
  );
}
