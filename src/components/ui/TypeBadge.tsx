import { clsx } from "clsx";
import { TransactionType } from "@/types";

interface BadgeProps {
  type: TransactionType;
}

export default function TypeBadge({ type }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold",
        type === "income"
          ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
          : "bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400"
      )}
    >
      {type === "income" ? "Income" : "Expense"}
    </span>
  );
}
