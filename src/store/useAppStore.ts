import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Transaction, Role, Filters, SortField, SortOrder } from "@/types";
import { mockTransactions } from "@/lib/mockData";

interface AppState {
  // Data
  transactions: Transaction[];

  // Role
  role: Role;
  setRole: (role: Role) => void;

  // Dark mode
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Filters
  filters: Filters;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  resetFilters: () => void;

  // CRUD (admin only)
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  updateTransaction: (
    id: string,
    updates: Partial<Omit<Transaction, "id">>,
  ) => void;
  deleteTransaction: (id: string) => void;
}

const defaultFilters: Filters = {
  search: "",
  type: "all",
  category: "all",
  dateFrom: "",
  dateTo: "",
  sortField: "date",
  sortOrder: "desc",
};

let nextId = mockTransactions.length + 1;

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: "admin",
      darkMode: false,
      filters: defaultFilters,
      setRole: (role) => set({ role }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      resetFilters: () => set({ filters: defaultFilters }),

      addTransaction: (txn) =>
        set((s) => ({
          transactions: [
            {
              ...txn,
              id: `txn-${String(nextId++).padStart(4, "0")}`,
            },
            ...s.transactions,
          ],
        })),

      updateTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t,
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),
    }),
    {
      name: "finance-dashboard-store",
      // Only persist role and darkMode — keep transactions fresh from mock on reload
      partialize: (state) => ({
        role: state.role,
        darkMode: state.darkMode,
      }),
    },
  ),
);

// Selector: filtered + sorted transactions
export function useFilteredTransactions() {
  const { transactions, filters } = useAppStore();
  const { search, type, category, dateFrom, dateTo, sortField, sortOrder } =
    filters;

  let result = [...transactions];

  if (search.trim()) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        String(t.amount).includes(q),
    );
  }

  if (type !== "all") {
    result = result.filter((t) => t.type === type);
  }

  if (category !== "all") {
    result = result.filter((t) => t.category === category);
  }

  if (dateFrom) {
    result = result.filter((t) => t.date >= dateFrom);
  }

  if (dateTo) {
    result = result.filter((t) => t.date <= dateTo);
  }

  result.sort((a, b) => {
    let cmp = 0;
    if (sortField === "date") {
      cmp = a.date.localeCompare(b.date);
    } else if (sortField === "amount") {
      cmp = a.amount - b.amount;
    } else if (sortField === "category") {
      cmp = a.category.localeCompare(b.category);
    }
    return sortOrder === "asc" ? cmp : -cmp;
  });

  return result;
}
