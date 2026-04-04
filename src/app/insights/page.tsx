"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";
import { useAppStore } from "@/store/useAppStore";
import {
  formatCurrency,
  getCategoryBreakdown,
  getMonthlySummaries,
  getTotalIncome,
  getTotalExpenses,
  CATEGORY_COLORS,
} from "@/lib/utils";
import Card from "@/components/ui/Card";
import {
  TrendingUp,
  TrendingDown,
  Award,
  AlertCircle,
  PiggyBank,
} from "lucide-react";
import { clsx } from "clsx";

export default function InsightsPage() {
  const transactions = useAppStore((s) => s.transactions);

  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(transactions),
    [transactions],
  );
  const monthlySummaries = useMemo(
    () => getMonthlySummaries(transactions),
    [transactions],
  );
  const totalIncome = useMemo(
    () => getTotalIncome(transactions),
    [transactions],
  );
  const totalExpenses = useMemo(
    () => getTotalExpenses(transactions),
    [transactions],
  );

  const savingsRate =
    totalIncome > 0
      ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)
      : "0.0";

  const thisMonth = monthlySummaries[monthlySummaries.length - 1];
  const lastMonth = monthlySummaries[monthlySummaries.length - 2];

  const expenseChange =
    thisMonth && lastMonth && lastMonth.expenses > 0
      ? (
          ((thisMonth.expenses - lastMonth.expenses) / lastMonth.expenses) *
          100
        ).toFixed(1)
      : null;

  const incomeChange =
    thisMonth && lastMonth && lastMonth.income > 0
      ? (
          ((thisMonth.income - lastMonth.income) / lastMonth.income) *
          100
        ).toFixed(1)
      : null;

  const topCategory = categoryBreakdown[0];

  if (transactions.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Insights
          </h1>
        </div>
        <Card>
          <div className="py-16 text-center text-gray-400 dark:text-gray-500 text-sm">
            No data available yet. Add some transactions to see insights.
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Insights
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Patterns and observations from your financial data
        </p>
      </div>

      {/* Key insight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Savings Rate */}
        <Card className="flex gap-3 items-start">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 shrink-0">
            <PiggyBank
              size={20}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Savings Rate
            </p>
            <p className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">
              {savingsRate}%
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              of total income saved
            </p>
          </div>
        </Card>

        {/* Top Spending Category */}
        {topCategory && (
          <Card className="flex gap-3 items-start">
            <div
              className="p-2.5 rounded-xl shrink-0"
              style={{
                backgroundColor: `${CATEGORY_COLORS[topCategory.category]}22`,
              }}
            >
              <Award
                size={20}
                style={{ color: CATEGORY_COLORS[topCategory.category] }}
              />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Top Spending
              </p>
              <p className="text-sm font-bold text-gray-900 dark:text-white mt-0.5 leading-tight">
                {topCategory.category}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                {formatCurrency(topCategory.amount)} ({topCategory.percentage}%)
              </p>
            </div>
          </Card>
        )}

        {/* Monthly Expense Change */}
        {expenseChange !== null && (
          <Card className="flex gap-3 items-start">
            <div
              className={clsx(
                "p-2.5 rounded-xl shrink-0",
                Number(expenseChange) > 0
                  ? "bg-red-50 dark:bg-red-900/30"
                  : "bg-emerald-50 dark:bg-emerald-900/30",
              )}
            >
              {Number(expenseChange) > 0 ? (
                <TrendingUp
                  size={20}
                  className="text-red-500 dark:text-red-400"
                />
              ) : (
                <TrendingDown
                  size={20}
                  className="text-emerald-600 dark:text-emerald-400"
                />
              )}
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Expense Change
              </p>
              <p
                className={clsx(
                  "text-xl font-bold mt-0.5",
                  Number(expenseChange) > 0
                    ? "text-red-500 dark:text-red-400"
                    : "text-emerald-600 dark:text-emerald-400",
                )}
              >
                {Number(expenseChange) > 0 ? "+" : ""}
                {expenseChange}%
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                vs last month
              </p>
            </div>
          </Card>
        )}

        {/* Monthly Income Change */}
        {incomeChange !== null && (
          <Card className="flex gap-3 items-start">
            <div
              className={clsx(
                "p-2.5 rounded-xl shrink-0",
                Number(incomeChange) >= 0
                  ? "bg-emerald-50 dark:bg-emerald-900/30"
                  : "bg-red-50 dark:bg-red-900/30",
              )}
            >
              {Number(incomeChange) >= 0 ? (
                <TrendingUp
                  size={20}
                  className="text-emerald-600 dark:text-emerald-400"
                />
              ) : (
                <TrendingDown
                  size={20}
                  className="text-red-500 dark:text-red-400"
                />
              )}
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Income Change
              </p>
              <p
                className={clsx(
                  "text-xl font-bold mt-0.5",
                  Number(incomeChange) >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-500 dark:text-red-400",
                )}
              >
                {Number(incomeChange) > 0 ? "+" : ""}
                {incomeChange}%
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                vs last month
              </p>
            </div>
          </Card>
        )}
      </div>

      {/* Monthly Comparison Bar Chart */}
      <Card>
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
          Monthly Income vs Expenses
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={monthlySummaries}
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            barCategoryGap="30%"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              strokeOpacity={0.5}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              width={50}
            />
            <Tooltip
              formatter={(value, name) => [
                formatCurrency(Number(value)),
                String(name),
              ]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                fontSize: 13,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" />
            <Bar
              dataKey="income"
              name="Income"
              fill="#22c55e"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="expenses"
              name="Expenses"
              fill="#ef4444"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Category breakdown table */}
      <Card>
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
          Spending by Category
        </h2>
        {categoryBreakdown.length === 0 ? (
          <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">
            No expense data
          </p>
        ) : (
          <div className="space-y-3">
            {categoryBreakdown.map((item) => (
              <div key={item.category}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        backgroundColor:
                          CATEGORY_COLORS[item?.category] ?? "#94a3b8",
                      }}
                    />
                    <span className="text-gray-700 dark:text-gray-200 font-medium">
                      {item?.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500 dark:text-gray-400 text-xs">
                      {item?.percentage}%
                    </span>
                    <span className="text-gray-800 dark:text-gray-100 font-semibold min-w-20 text-right">
                      {formatCurrency(item?.amount)}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item?.percentage}%`,
                      backgroundColor:
                        CATEGORY_COLORS[item?.category] ?? "#94a3b8",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Observations */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle size={18} className="text-amber-500" />
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Observations
          </h2>
        </div>
        <ul className="space-y-3">
          {topCategory && (
            <li className="flex items-start gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/30">
              <span className="text-orange-500 mt-0.5 text-lg">🔸</span>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                <strong>{topCategory?.category}</strong> is your highest spending
                category at{" "}
                <strong>{formatCurrency(topCategory?.amount)}</strong> (
                {topCategory?.percentage}% of total expenses).
              </p>
            </li>
          )}
          {Number(savingsRate) < 20 && (
            <li className="flex items-start gap-3 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/30">
              <span className="text-red-500 mt-0.5 text-lg">⚠️</span>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                Your savings rate of <strong>{savingsRate}%</strong> is below
                the recommended 20%. Consider reviewing your expenses.
              </p>
            </li>
          )}
          {Number(savingsRate) >= 20 && (
            <li className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/30">
              <span className="text-emerald-500 mt-0.5 text-lg">✅</span>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                Great job! Your savings rate of <strong>{savingsRate}%</strong>{" "}
                meets the recommended 20% threshold.
              </p>
            </li>
          )}
          {expenseChange !== null && Number(expenseChange) > 15 && (
            <li className="flex items-start gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-800/30">
              <span className="text-yellow-500 mt-0.5 text-lg">📈</span>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                Expenses rose by <strong>{expenseChange}%</strong> compared to
                last month. You may want to identify what drove this increase.
              </p>
            </li>
          )}
          {monthlySummaries.length > 0 && (
            <li className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30">
              <span className="text-blue-500 mt-0.5 text-lg">📊</span>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                You have data across{" "}
                <strong>{monthlySummaries.length} month(s)</strong>. The highest
                income month was{" "}
                <strong>
                  {
                    [...monthlySummaries].sort((a, b) => b.income - a.income)[0]
                      ?.month
                  }
                </strong>{" "}
                with{" "}
                {formatCurrency(
                  [...monthlySummaries].sort((a, b) => b.income - a.income)[0]
                    ?.income ?? 0,
                )}
                .
              </p>
            </li>
          )}
        </ul>
      </Card>
    </div>
  );
}
