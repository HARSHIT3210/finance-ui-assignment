"use client";

import { Menu, Moon, Sun, ChevronDown } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { Role } from "@/types";
import { clsx } from "clsx";

interface HeaderProps {
  onMenuClick: () => void;
}

const roleLabels: Record<Role, string> = {
  admin: "Admin",
  viewer: "Viewer",
};

export default function Header({ onMenuClick }: HeaderProps) {
  const { role, setRole, darkMode, toggleDarkMode } = useAppStore();

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-4 lg:px-6 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      {/* Left: hamburger + page title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-3">
        {/* Role Switcher */}
        <div className="relative">
          <label className="sr-only">Switch role</label>
          <div className="relative flex items-center">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className={clsx(
                "appearance-none pl-3 pr-8 py-1.5 rounded-lg text-sm font-medium cursor-pointer",
                "border border-gray-200 dark:border-gray-600",
                "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200",
                "focus:outline-none focus:ring-2 focus:ring-indigo-500",
                role === "admin"
                  ? "text-indigo-600 dark:text-indigo-400"
                  : "text-gray-600 dark:text-gray-400"
              )}
            >
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-2 text-gray-400 pointer-events-none"
            />
          </div>
        </div>

        {/* Role badge */}
        <span
          className={clsx(
            "hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
            role === "admin"
              ? "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300"
              : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
          )}
        >
          {roleLabels[role]}
        </span>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-400 transition-colors"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
