export type Transaction = { id: number; title: string; category: string; date: string; amount: number; type: "income" | "expense" };

export const transactions: Transaction[] = [
  { id: 1, title: "Grocery shopping", category: "Food & groceries", date: "Today, 2:30 PM", amount: 943.43, type: "expense" },
  { id: 2, title: "Salary", category: "Income", date: "Yesterday, 9:00 AM", amount: 10000, type: "income" },
  { id: 3, title: "Fuel station", category: "Transportation", date: "Yesterday, 6:15 PM", amount: 600, type: "expense" },
  { id: 4, title: "Dinner with friends", category: "Food & dining", date: "Jul 29, 7:30 PM", amount: 875, type: "expense" },
  { id: 5, title: "Freelance project", category: "Freelance", date: "Jul 28, 3:00 PM", amount: 4500, type: "income" },
  { id: 6, title: "Movie tickets", category: "Entertainment", date: "Jul 27, 8:00 PM", amount: 616, type: "expense" },
];
