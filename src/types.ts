export type TransactionType = "income" | "expense";

export type User = { id: string; name: string; email: string; passwordHash: string; createdAt: string };
export type Transaction = { id: string; userId: string; type: TransactionType; amount: number; currency: string; description: string; category: string; date: string; time: string; createdAt: string; updatedAt: string };
export type ContactMessage = { id: string; name: string; email: string; message: string; createdAt: string };
export type AuthPayload = { userId: string; email: string };
