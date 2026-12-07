import { env } from "./env";

export const appConfig = {
  name: process.env.APP_NAME?.trim() || "FastCare E-commerce API",
  environment: env.NODE_ENV,
  port: env.PORT,
  apiPrefix: "/api/v1",
} as const;
