import { clsx } from "clsx";
import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";
import Card from "./Card";

interface SummaryCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  iconColor?: string;
  iconBg?: string;
  subtitle?: ReactNode;
}

export default function SummaryCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp,
  iconColor = "text-indigo-600 dark:text-indigo-400",
  iconBg = "bg-indigo-50 dark:bg-indigo-900/30",
  subtitle,
}: SummaryCardProps) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            {title}
          </p>
          <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white truncate">
            {value}
          </p>
          {subtitle && (
            <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {subtitle}
            </div>
          )}
        </div>
        <div className={clsx("p-2.5 rounded-xl shrink-0 ml-3", iconBg)}>
          <Icon size={22} className={iconColor} />
        </div>
      </div>
      {trend && (
        <p
          className={clsx(
            "text-xs font-medium",
            trendUp
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-500 dark:text-red-400"
          )}
        >
          {trendUp ? "↑" : "↓"} {trend} vs last month
        </p>
      )}
    </Card>
  );
}
