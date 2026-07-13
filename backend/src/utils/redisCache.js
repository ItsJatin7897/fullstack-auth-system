import logger from "../config/logger.js";
import connectRedis from "../config/redis.js";

const redis = connectRedis();

const DEFAULT_TTL = 1 * 24 * 60 * 60;

const safeJsonParse = (str, key) => {
  if (!str) return null;

  try {
    return JSON.parse(str);
  } catch (error) {
    logger.error(`Cache JSON parse error for key "${key}": ${error.message}`);
    return null;
  }
};

const formatKey = (key) => {
  if (!key) throw new Error("Cache is required");
  return key.trim();
};

// ? SET CACHE
export const setCache = async (
  key,
  value,
  ttl = DEFAULT_TTL,
  { log = true } = {},
) => {
  try {
    key = formatKey(key);

    if (value === undefined || value === null) return false;

    const stringValue = JSON.stringify(value);

    await redis.set(key, stringValue, "EX", ttl);

    if (log) logger.info(`Cache SET → "${key}" (TTL: ${ttl}s)`);

    return true;
  } catch (error) {
    logger.error(`Cache set error for key "${key}": ${error.message}`);
    return false;
  }
};

// ? GET CACHE
export const getCache = async (key, { log = true } = {}) => {
  try {
    key = formatKey(key);

    const data = await redis.get(key);

    if (!data) {
      if (log) logger.debug(`Cache MISS → "${key}"`);
      return null;
    }

    if (log) logger.info(`Cache HIT → "${key}"`);

    return safeJsonParse(data, key);
  } catch (error) {
    logger.error(`Cache get error for key "${key}": ${error.message}`);
    return null;
  }
};

// ? DELETE CACHE
export const deleteCache = async (key, { log = true } = {}) => {
  try {
    if (Array.isArray(key)) {
      await redis.del(...key);
      if (log) logger.info(`Cache DELETE → ${key.join(", ")}`);
    } else {
      key = formatKey(key);
      await redis.del(key);
      if (log) logger.info(`Cache DELETE → "${key}"`);
    }

    return true;
  } catch (error) {
    logger.error(`Cache delete error: ${error.message}`);
    return false;
  }
};

// ? EXISTS CHECK
export const hasCache = async (key) => {
  try {
    key = formatKey(key);

    const exists = await redis.exists(key);
    return exists === 1;
  } catch (error) {
    logger.error(`Cache exists error for "${key}": ${error.message}`);
    return false;
  }
};

// ? TTL UPDATE
export const updateTTL = async (key, ttl) => {
  try {
    key = formatKey(key);

    await redis.expire(key, ttl);
    logger.info(`Cache TTL updated → "${key}" (${ttl}s)`);

    return true;
  } catch (error) {
    logger.error(`Cache TTL update error for "${key}": ${error.message}`);
    return false;
  }
};

