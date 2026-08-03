import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { db } from "../store.js";
import type { AuthPayload } from "../types.js";

export interface AuthRequest extends Request { user?: { id: string; email: string; name: string } }

function getTokenFromRequest(request: Request) {
  const authorization = request.header("Authorization");
  if (authorization?.startsWith("Bearer ")) return authorization.slice(7);

  const cookieHeader = request.header("Cookie") ?? "";
  const cookieValue = cookieHeader
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith("access_token="));

  return cookieValue ? decodeURIComponent(cookieValue.slice("access_token=".length)) : undefined;
}

export function authenticate(request: AuthRequest, response: Response, next: NextFunction) {
  const token = getTokenFromRequest(request);
  if (!token) return response.status(401).json({ error: "Authentication is required." });

  try {
    const payload = jwt.verify(token, config.jwtSecret) as AuthPayload;
    const user = db.users.find((item) => item.id === payload.userId);
    if (!user) return response.status(401).json({ error: "User session is no longer valid." });

    request.user = { id: user.id, email: user.email, name: user.name };
    next();
  } catch {
    return response.status(401).json({ error: "Invalid or expired access token." });
  }
}
