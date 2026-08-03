import { Router, type Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { authenticate, type AuthRequest } from "../middleware/auth.js";
import { createId, db } from "../store.js";
import { loginSchema, registerSchema } from "../validation.js";

const router = Router();
const publicUser = (user: { id: string; name: string; email: string }) => ({ id: user.id, name: user.name, email: user.email });
const tokenFor = (user: { id: string; email: string }) => jwt.sign({ userId: user.id, email: user.email }, config.jwtSecret, { expiresIn: "7d" });
const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: config.nodeEnv === "production",
  maxAge: 1000 * 60 * 60 * 24 * 7,
};

const setAuthCookie = (response: Response, token: string) => response.cookie("access_token", token, cookieOptions);
const clearAuthCookie = (response: Response) => response.clearCookie("access_token", { httpOnly: true, sameSite: "lax", secure: config.nodeEnv === "production" });

router.post("/register", async (request, response) => {
  const result = registerSchema.safeParse(request.body);
  if (!result.success) return response.status(422).json({ error: "Invalid registration data.", details: result.error.flatten().fieldErrors });

  if (db.users.some((user) => user.email === result.data.email.toLowerCase())) return response.status(409).json({ error: "An account with this email already exists." });

  const user = {
    id: createId("user"),
    name: result.data.name,
    email: result.data.email.toLowerCase(),
    passwordHash: await bcrypt.hash(result.data.password, 12),
    createdAt: new Date().toISOString(),
  };

  db.users.push(user);
  const token = tokenFor(user);
  setAuthCookie(response, token);
  return response.status(201).json({ token, user: publicUser(user) });
});

router.post("/login", async (request, response) => {
  const result = loginSchema.safeParse(request.body);
  if (!result.success) return response.status(422).json({ error: "Email and password are required." });

  const user = db.users.find((item) => item.email === result.data.email.toLowerCase());
  if (!user || !(await bcrypt.compare(result.data.password, user.passwordHash))) return response.status(401).json({ error: "Invalid email or password." });

  const token = tokenFor(user);
  setAuthCookie(response, token);
  return response.json({ token, user: publicUser(user) });
});

router.post("/logout", authenticate, (_request, response) => {
  clearAuthCookie(response);
  return response.status(204).send();
});

router.get("/me", authenticate, (request: AuthRequest, response) => response.json({ user: request.user }));

export default router;
