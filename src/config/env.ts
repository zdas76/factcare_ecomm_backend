import "dotenv/config";

type AppEnvironment = "development" | "production" | "test";

function requiredString(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function positiveInteger(name: string, value: string): number {
  const parsed = Number(value);

  // if (!Number.isInteger(parsed) || parsed <= 0) {
  //   throw new Error(`Environment variable ${name} must be a positive integer`);
  // }

  return parsed;
}

function parseEnvironment(value: string | undefined): AppEnvironment {
  const environment = value ?? "development";

  if (
    environment !== "development" &&
    environment !== "production" &&
    environment !== "test"
  ) {
    throw new Error(
      "Environment variable NODE_ENV must be development, production, or test",
    );
  }

  return environment;
}

function parseCorsOrigins(value: string | undefined): string[] {
  const origins = (value ?? "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => {
      let parsed: URL;

      try {
        parsed = new URL(origin);
      } catch {
        throw new Error(`Invalid CORS origin: ${origin}`);
      }

      if (
        (parsed.protocol !== "http:" && parsed.protocol !== "https:") ||
        parsed.origin !== origin
      ) {
        throw new Error(`CORS origin must be an HTTP(S) origin: ${origin}`);
      }

      return parsed.origin;
    });

  if (origins.length === 0) {
    throw new Error("Environment variable CORS_ORIGINS must contain an origin");
  }

  return [...new Set(origins)];
}

const jwtSecret = requiredString("JWT_SECRET");

if (jwtSecret.length < 32) {
  throw new Error(
    "Environment variable JWT_SECRET must be at least 32 characters",
  );
}

export const env = {
  NODE_ENV: parseEnvironment(process.env.NODE_ENV),
  PORT: positiveInteger("PORT", process.env.PORT ?? "5000"),
  DATABASE_URL: requiredString("DATABASE_URL"),
  JWT_SECRET: jwtSecret,
  JWT_ACCESS_TOKEN_EXPIRES_IN:
    process.env.JWT_ACCESS_TOKEN_EXPIRES_IN?.trim() || "15m",
  JWT_REFRESH_TOKEN_EXPIRES_IN:
    process.env.JWT_REFRESH_TOKEN_EXPIRES_IN?.trim() || "7d",
  CORS_ORIGINS: parseCorsOrigins(process.env.CORS_ORIGINS),
  HASH_ROUNDS: positiveInteger("HASH_ROUNDS", process.env.HASH_ROUNDS!),
} as const;
