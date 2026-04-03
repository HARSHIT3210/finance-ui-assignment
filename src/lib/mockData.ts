import { Transaction, Category, TransactionType } from "@/types";

const createSeededRandom = (seed: number) => {
  let s = seed >>> 0;
  return function (): number {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const rand = createSeededRandom(0xdeadbeef);

const incomeCategories: Category[] = ["Salary", "Freelance", "Investment"];
const expenseCategories: Category[] = [
  "Food & Dining",
  "Housing",
  "Transportation",
  "Entertainment",
  "Healthcare",
  "Shopping",
  "Utilities",
  "Education",
  "Travel",
  "Other",
];

function randomBetween(min: number, max: number) {
  return Math.round((rand() * (max - min) + min) * 100) / 100;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

const incomeDescriptions: Record<string, string[]> = {
  Salary: ["Monthly salary", "Paycheck", "Base salary payment"],
  Freelance: [
    "Web design project",
    "Consulting fees",
    "Freelance development",
    "Logo design",
  ],
  Investment: [
    "Dividend payout",
    "Stock sale",
    "Mutual fund return",
    "Bond interest",
  ],
};

const expenseDescriptions: Record<string, string[]> = {
  "Food & Dining": [
    "Grocery run",
    "Restaurant dinner",
    "Coffee shop",
    "Food delivery",
    "Lunch out",
  ],
  Housing: [
    "Monthly rent",
    "Home insurance",
    "Maintenance fee",
    "Plumber repair",
  ],
  Transportation: [
    "Fuel",
    "Bus pass",
    "Uber ride",
    "Car service",
    "Parking ticket",
  ],
  Entertainment: [
    "Netflix subscription",
    "Movie tickets",
    "Concert tickets",
    "Spotify",
    "Video game",
  ],
  Healthcare: [
    "Doctor visit",
    "Pharmacy",
    "Dental checkup",
    "Eye exam",
    "Gym membership",
  ],
  Shopping: ["Clothing", "Electronics", "Amazon order", "Home decor", "Books"],
  Utilities: [
    "Electricity bill",
    "Water bill",
    "Internet bill",
    "Phone plan",
    "Gas bill",
  ],
  Education: [
    "Online course",
    "Textbooks",
    "Udemy subscription",
    "Workshop fee",
  ],
  Travel: [
    "Flight booking",
    "Hotel stay",
    "Airbnb",
    "Travel insurance",
    "Baggage fee",
  ],
  Other: [
    "Miscellaneous",
    "Gift",
    "Donation",
    "Subscription",
    "ATM withdrawal",
  ],
};

let idCounter = 1;

const generateTransaction = (year: number, month: number): Transaction => {
  const isIncome = rand() < 0.28;
  const type: TransactionType = isIncome ? "income" : "expense";
  const categories = isIncome ? incomeCategories : expenseCategories;
  const category = categories[Math.floor(rand() * categories.length)];
  const descriptions =
    type === "income"
      ? incomeDescriptions[category]
      : expenseDescriptions[category];
  const description = descriptions[Math.floor(rand() * descriptions.length)];

  const maxDay = new Date(year, month, 0).getDate();
  const day = Math.floor(rand() * maxDay) + 1;
  const date = `${year}-${pad(month)}-${pad(day)}`;

  let amount: number;
  if (type === "income") {
    if (category === "Salary") amount = randomBetween(3000, 5000);
    else if (category === "Freelance") amount = randomBetween(200, 1500);
    else amount = randomBetween(50, 800);
  } else {
    if (category === "Housing") amount = randomBetween(800, 1800);
    else if (category === "Travel") amount = randomBetween(200, 1200);
    else if (category === "Healthcare") amount = randomBetween(30, 400);
    else if (category === "Education") amount = randomBetween(20, 300);
    else amount = randomBetween(10, 250);
  }

  return {
    id: `txn-${String(idCounter++).padStart(4, "0")}`,
    date,
    amount,
    category,
    type,
    description,
  };
}

// Generate transactions for the last 6 months (January–June 2026, but seeded)
const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const today = new Date(2026, 3, 3); // April 3, 2026

  for (let i = 5; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;

    // Always add a salary at start of month
    transactions.push({
      id: `txn-${String(idCounter++).padStart(4, "0")}`,
      date: `${year}-${pad(month)}-01`,
      amount: randomBetween(3800, 4800),
      category: "Salary",
      type: "income",
      description: "Monthly salary",
    });

    // 15–22 random transactions per month
    const count = Math.floor(rand() * 8) + 15;
    for (let j = 0; j < count; j++) {
      transactions.push(generateTransaction(year, month));
    }
  }

  return transactions.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

// Use a stable seed by using a fixed set (deterministic output)
// We'll just call the function once and export to keep it stable across renders
export const mockTransactions: Transaction[] = generateMockTransactions();
