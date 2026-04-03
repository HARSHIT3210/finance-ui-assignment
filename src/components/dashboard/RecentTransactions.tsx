"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Transaction } from "@/types";
import { formatCurrency, getMonthName } from "@/lib/utils";
import { CATEGORY_COLORS } from "@/lib/utils";
import TypeBadge from "@/components/ui/TypeBadge";
import Card from "@/components/ui/Card";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const recent = transactions.slice(0, 6);

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          Recent Transactions
        </h2>
        <Link
          href="/transactions"
          className="flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
        >
          View all <ArrowRight size={12} />
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="text-sm text-gray-400 dark:text-gray-500 py-8 text-center">
          No transactions yet
        </p>
      ) : (
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {recent.map((t) => (
            <li key={t.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              {/* Category dot */}
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: CATEGORY_COLORS[t.category] ?? "#94a3b8" }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">
                  {t.description}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                  {t.category} · {getMonthName(t.date)}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span
                  className={
                    t.type === "income"
                      ? "text-sm font-semibold text-emerald-600 dark:text-emerald-400"
                      : "text-sm font-semibold text-red-500 dark:text-red-400"
                  }
                >
                  {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                </span>
                <TypeBadge type={t.type} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
