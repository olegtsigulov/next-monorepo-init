import type { Level as LogLevel } from "@performo/logger";
import { parseEnvParam } from "./utils";

const { env } = process;

// Check if we're in Next.js build phase
const isBuildPhase = env.NEXT_PHASE === "phase-production-build";

// Placeholder values for build time
const getBuildPlaceholder = <T>(key: string, fallback: T): T => {
  if (isBuildPhase && !env[key]) {
    return fallback;
  }
  return parseEnvParam<T>(env[key], fallback);
};

export type Config = typeof config;

export const config = Object.freeze({
  app: {
    env: parseEnvParam<"development" | "production" | "staging" | "testing">(
      env.NODE_ENV,
      "development"
    ),
    logLevel: parseEnvParam<LogLevel>(env.LOG_LEVEL, "info"),
    baseUrl: parseEnvParam<string>(env.NEXT_PUBLIC_API_URL, "http://localhost:3000"),
  },

  db: {
    url: getBuildPlaceholder<string>(
      "DATABASE_URL",
      "postgresql://build:build@localhost:5432/build"
    ),
    // Parse connection string components if needed
    host: parseEnvParam<string>(env.DB_HOST, "localhost"),
    port: parseEnvParam<number>(env.DB_PORT, 5432),
    name: parseEnvParam<string>(env.DB_NAME, "performo"),
    user: parseEnvParam<string>(env.DB_USER, "performo"),
    password: parseEnvParam<string>(env.DB_PASSWORD, "performo"),
  },

  redis: {
    url: getBuildPlaceholder<string>("REDIS_URL", "redis://localhost:6379"),
    host: parseEnvParam<string>(env.REDIS_HOST, "localhost"),
    port: parseEnvParam<number>(env.REDIS_PORT, 6379),
    password: parseEnvParam<string | undefined>(env.REDIS_PASSWORD),
  },

  auth: {
    secret: getBuildPlaceholder<string>(
      "BETTER_AUTH_SECRET",
      "build-time-secret-placeholder-min-32-chars-long"
    ),
  },
});
