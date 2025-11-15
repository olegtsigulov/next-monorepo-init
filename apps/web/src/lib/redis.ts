import { config } from "@performo/config";
import Redis from "ioredis";
import { logger } from "./logger";

let client: Redis | null = null;

/**
 * Returns a shared Redis client for caching.
 */
export const getRedis = () => {
  if (client) {
    return client;
  }

  logger.info("Connecting to Redis", { url: config.redis.url });

  client = new Redis(config.redis.url, {
    maxRetriesPerRequest: 2,
  });

  client.on("error", (error) => {
    logger.error("Redis connection error", { error });
  });

  client.on("connect", () => {
    logger.info("Redis connected successfully");
  });

  return client;
};
