/**
 * Environment configuration using @performo/config
 * This file re-exports config for backward compatibility
 */
import { config } from "@performo/config";

export const env = {
  DATABASE_URL: config.db.url,
  REDIS_URL: config.redis.url,
  BETTER_AUTH_SECRET: config.auth.secret,
  NEXT_PUBLIC_API_URL: config.app.baseUrl,
  NODE_ENV: config.app.env,
};
