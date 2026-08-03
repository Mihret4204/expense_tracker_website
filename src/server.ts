import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { authenticate } from "./middleware/auth.js";
import authRoutes from "./routes/auth.js";
import { createId, db } from "./store.js";
import { contactSchema, transactionSchema, updateTransactionSchema } from "./validation.js";
import type { Transaction, TransactionType } from "./types.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: config.frontendUrl, credentials: true }));
  app.use(express.json());

  app.get("/health", (_request, response) => response.json({ status: "ok" }));
  app.use("/api/auth", authRoutes);

  app.get("/api/dashboard/summary", authenticate, (_request, response) => {
    const transactions = db.transactions.filter((transaction) => transaction.userId === _request.user?.id);
    const income = transactions.filter((transaction) => transaction.type === "income").reduce((sum, transaction) => sum + transaction.amount, 0);
    const expenses = transactions.filter((transaction) => transaction.type === "expense").reduce((sum, transaction) => sum + transaction.amount, 0);
    const balance = income - expenses;
    const monthlyChangePercent = income > 0 ? Number((((income - expenses) / income) * 100).toFixed(1)) : 0;
    const budgetUsedPercent = income > 0 ? Number(((expenses / income) * 100).toFixed(1)) : 0;

    response.json({
      balance,
      currency: "ETB",
      income,
      expenses,
      monthlyChangePercent,
      budgetUsedPercent,
      recentTransactions: transactions.slice(-5).reverse(),
    });
  });

  app.get("/api/transactions", authenticate, (request, response) => {
    const userId = request.user?.id;
    const { type, search, category, page = "1", limit = "20", sort = "date_desc" } = request.query as Record<string, string>;

    const filtered = db.transactions
      .filter((transaction) => transaction.userId === userId)
      .filter((transaction) => !type || transaction.type === type)
      .filter((transaction) => !category || transaction.category.toLowerCase() === category.toLowerCase())
      .filter((transaction) => {
        if (!search) return true;
        const text = `${transaction.description} ${transaction.category}`.toLowerCase();
        return text.includes(search.toLowerCase());
      })
      .sort((left, right) => {
        if (sort === "date_asc") return left.date.localeCompare(right.date);
        return right.date.localeCompare(left.date);
      });

    const pageNumber = Number(page);
    const pageSize = Number(limit);
    const start = (pageNumber - 1) * pageSize;
    const end = start + pageSize;

    response.json({
      items: filtered.slice(start, end),
      pagination: {
        page: pageNumber,
        limit: pageSize,
        total: filtered.length,
      },
    });
  });

  app.post("/api/transactions", authenticate, async (request, response) => {
    const result = transactionSchema.safeParse(request.body);
    if (!result.success) return response.status(422).json({ error: "Invalid transaction payload.", details: result.error.flatten().fieldErrors });

    const transaction: Transaction = {
      id: createId("txn"),
      userId: request.user!.id,
      type: result.data.type,
      amount: result.data.amount,
      currency: result.data.currency,
      description: result.data.description,
      category: result.data.category,
      date: result.data.date,
      time: result.data.time,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.transactions.push(transaction);
    response.status(201).json({ transaction });
  });

  app.get("/api/transactions/:id", authenticate, (request, response) => {
    const transaction = db.transactions.find((item) => item.id === request.params.id && item.userId === request.user?.id);
    if (!transaction) return response.status(404).json({ error: "Transaction not found." });
    response.json({ transaction });
  });

  app.patch("/api/transactions/:id", authenticate, async (request, response) => {
    const transaction = db.transactions.find((item) => item.id === request.params.id && item.userId === request.user?.id);
    if (!transaction) return response.status(404).json({ error: "Transaction not found." });

    const result = updateTransactionSchema.safeParse(request.body);
    if (!result.success) return response.status(422).json({ error: "Invalid transaction payload.", details: result.error.flatten().fieldErrors });

    Object.assign(transaction, result.data, { updatedAt: new Date().toISOString() });
    response.json({ transaction });
  });

  app.delete("/api/transactions/:id", authenticate, (request, response) => {
    const index = db.transactions.findIndex((item) => item.id === request.params.id && item.userId === request.user?.id);
    if (index === -1) return response.status(404).json({ error: "Transaction not found." });

    db.transactions.splice(index, 1);
    response.status(204).send();
  });

  app.get("/api/transactions/export", authenticate, (request, response) => {
    const { type, search, category } = request.query as Record<string, string>;
    const filtered = db.transactions
      .filter((transaction) => transaction.userId === request.user?.id)
      .filter((transaction) => !type || transaction.type === type)
      .filter((transaction) => !category || transaction.category.toLowerCase() === category.toLowerCase())
      .filter((transaction) => !search || `${transaction.description} ${transaction.category}`.toLowerCase().includes(search.toLowerCase()));

    const csv = ["id,type,amount,currency,description,category,date,time"].concat(
      filtered.map((transaction) => [transaction.id, transaction.type, transaction.amount, transaction.currency, transaction.description, transaction.category, transaction.date, transaction.time].join(",")),
    ).join("\n");

    response.setHeader("Content-Type", "text/csv; charset=utf-8");
    response.setHeader("Content-Disposition", "attachment; filename=transactions.csv");
    response.send(csv);
  });

  app.get("/api/categories", authenticate, (_request, response) => {
    const categories = Array.from(new Set(db.transactions.filter((transaction) => transaction.userId === _request.user?.id).map((transaction) => transaction.category)));
    response.json({ categories });
  });

  app.post("/api/contact", (request, response) => {
    const result = contactSchema.safeParse(request.body);
    if (!result.success) return response.status(422).json({ error: "Invalid contact message.", details: result.error.flatten().fieldErrors });

    const message = {
      id: createId("msg"),
      name: result.data.name,
      email: result.data.email,
      message: result.data.message,
      createdAt: new Date().toISOString(),
    };

    db.messages.push(message);
    response.status(201).json({ message });
  });

  return app;
}

if (process.env.NODE_ENV !== "test") {
  const app = createApp();
  app.listen(config.port, () => console.log(`Server listening on port ${config.port}`));
}
