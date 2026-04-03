export type TransactionType = "income" | "expense";

export type Category =
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Food & Dining"
  | "Housing"
  | "Transportation"
  | "Entertainment"
  | "Healthcare"
  | "Shopping"
  | "Utilities"
  | "Education"
  | "Travel"
  | "Other";

export interface Transaction {
  id: string;
  date: string; 
  amount: number;
  category: Category;
  type: TransactionType;
  description: string;
}

export type Role = "admin" | "viewer";

export type SortField = "date" | "amount" | "category";
export type SortOrder = "asc" | "desc";

export interface Filters {
  search: string;
  type: TransactionType | "all";
  category: Category | "all";
  dateFrom: string;
  dateTo: string;
  sortField: SortField;
  sortOrder: SortOrder;
}

export interface MonthlySummary {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}

export interface CategoryBreakdown {
  category: Category;
  amount: number;
  percentage: number;
}
