"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { CategoryBreakdown } from "@/types";
import { formatCurrency, CATEGORY_COLORS } from "@/lib/utils";
import Card from "@/components/ui/Card";

interface SpendingBreakdownChartProps {
  data: CategoryBreakdown[];
}

export default function SpendingBreakdownChart({
  data,
}: SpendingBreakdownChartProps) {
  const top = data.slice(0, 6); // Show top 6 categories

  if (top.length === 0) {
    return (
      <Card>
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
          Spending Breakdown
        </h2>
        <div className="h-64 flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm">
          No expense data available
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
        Spending Breakdown
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={top}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={3}
            dataKey="amount"
            nameKey="category"
          >
            {top.map((entry) => (
              <Cell
                key={entry.category}
                fill={CATEGORY_COLORS[entry.category] ?? "#94a3b8"}
                stroke="transparent"
              />
            ))}
          </Pie>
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
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: 12 }}
            formatter={(value) => (
              <span className="text-gray-600 dark:text-gray-300">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
