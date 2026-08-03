import "dotenv/config";

export const config = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:3000",
  jwtSecret: process.env.JWT_SECRET ?? "development-secret-change-before-production",
};

if (config.nodeEnv === "production" && config.jwtSecret === "development-secret-change-before-production") {
  throw new Error("JWT_SECRET must be set in production.");
}
