import dotenv from "dotenv";
dotenv.config();

import ioredis, { Redis } from "ioredis";
import logger from "./logger.js";

let redis;

const connectRedis = () => {
  if (redis) {
    return redis;
  }

  redis = new Redis({
    host: process.env.REDIS_HOST || "login-redis-stack",
    port: Number(process.env.REDIS_PORT) || 6379,
    password: process.env.REDIS_PASSWORD || undefined,

    maxRetriesPerRequest: 3,
    connectTimeout: 10000,
    enableReadyCheck: true,

    retryStrategy: (times) => {
      if (times > 10) {
        logger.error("Redis retry attempts exhausted.");
        return null;
      }
      return Math.min(times * 100, 3000);
    },
  });

  redis.on("connect", () => {
    logger.info("Redis connecting...");
  });

  redis.on("ready", () => {
    logger.info("Redis connected and ready.");
  });

  redis.on("error", (err) => {
    logger.error("Redis error:", err.message);
  });

  redis.on("close", () => {
    logger.warn("Redis connection closed.");
  });

  redis.on("reconnecting", () => {
    logger.warn("Redis reconnecting...");
  });

  return redis;
};

export default connectRedis;
