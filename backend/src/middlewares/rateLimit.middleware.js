import { rateLimit } from "express-rate-limit";
import logger from "../config/logger.js";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,

  standardHeaders: true,
  legacyHeaders: false,

  handler: (req, res) => {
    logger.warn(`Rate limit exceeded: ${req.ip}`);

    res.status(429).json({
      success: false,
      message: "Too many requests. Please try again later.",
    });
  },
});

export default limiter;
