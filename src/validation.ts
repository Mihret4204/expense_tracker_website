import { z } from "zod";

export const registerSchema = z.object({ name: z.string().trim().min(2).max(80), email: z.string().trim().email(), password: z.string().min(8).max(128) });
export const loginSchema = z.object({ email: z.string().trim().email(), password: z.string().min(1) });
export const transactionSchema = z.object({ type: z.enum(["income", "expense"]), amount: z.coerce.number().positive().max(100_000_000), currency: z.string().trim().length(3).transform((value) => value.toUpperCase()), description: z.string().trim().min(1).max(160), category: z.string().trim().min(1).max(80), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), time: z.string().regex(/^\d{2}:\d{2}$/) });
export const updateTransactionSchema = transactionSchema.partial();
export const contactSchema = z.object({ name: z.string().trim().min(2).max(80), email: z.string().trim().email(), message: z.string().trim().min(10).max(2000) });
