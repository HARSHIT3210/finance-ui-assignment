# FinanceIQ — Finance Dashboard

A clean, interactive finance dashboard built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **Recharts**, and **Zustand**.

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone <repo-url>
cd finance-dashboard
npm install
```

### Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with AppShell
│   ├── page.tsx                # Dashboard overview (/)
│   ├── transactions/page.tsx   # Transactions page (/transactions)
│   └── insights/page.tsx       # Insights page (/insights)
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx        # Main layout wrapper (sidebar + header)
│   │   ├── Sidebar.tsx         # Collapsible sidebar navigation
│   │   └── Header.tsx          # Top bar (role switcher, dark mode)
│   ├── dashboard/
│   │   ├── BalanceTrendChart.tsx
│   │   ├── SpendingBreakdownChart.tsx
│   │   └── RecentTransactions.tsx
│   ├── transactions/
│   │   └── TransactionModal.tsx
│   └── ui/
│       ├── Card.tsx
│       ├── SummaryCard.tsx
│       └── TypeBadge.tsx
├── lib/
│   ├── mockData.ts              # 100+ generated mock transactions
│   └── utils.ts                 # Pure utility functions + color map
├── store/
│   └── useAppStore.ts           # Zustand store
└── types/
    └── index.ts                 # TypeScript interfaces
```

---

## Features

### Dashboard Overview
- Summary cards: Total Balance, Income, Expenses with month-over-month % change
- Area chart: Monthly income vs expenses trend over 6 months
- Donut chart: Top 6 spending categories
- Recent Transactions widget (latest 6)

### Transactions Page
- Full transaction table with search, filter (type/category/date range), and sort (date/amount/category)
- Admin: Add / Edit / Delete transactions via a modal
- Viewer: Read-only, no actions shown

### Role-Based UI
- Role switcher dropdown in header (Admin / Viewer)
- Admin sees all CRUD controls; Viewer sees none
- Role persisted to localStorage

### Insights Page
- Savings rate, top spending category, month-over-month income and expense changes
- Bar chart: monthly income vs expenses comparison
- Category breakdown with progress bars
- Smart contextual observations (savings warning, expense spike alert, etc.)

### Dark Mode
- Toggle in header; persisted to localStorage
- All components use Tailwind dark: variants

### Responsive Design
- Mobile: slide-in sidebar overlay
- Tablet/Desktop: static sidebar, adaptive grid layouts

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 16 (App Router) | Framework + routing |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Recharts 3 | Charts |
| Zustand 5 | State management |
| Lucide React | Icons |
| date-fns | Date formatting |

---

## Mock Data

Generated in src/lib/mockData.ts:
- 6 months of data (Nov 2025 - Apr 2026), ~100 transactions
- Realistic amounts per category, monthly salary always included
- ~28% income / ~72% expense distribution

---

## Assumptions

- No backend; data is in-memory each session (role + dark mode persist)
- Role based restriction is UI-only (demonstration purposes)
- Date input capped at today for new transactions
