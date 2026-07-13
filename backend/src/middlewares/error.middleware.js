import logger from "../config/logger.js";

const errorMiddleware = (err, req, res, next) => {
  const statusCode = Number.isInteger(err.statusCode) ? err.statusCode : 500;

  const response = {
    success: false,
    message: err.message || "Internal Server Error",
  };

  if (process.env.NODE_ENV === "development") {
    response.stack = err.stack;
  }

  logger.error(
    `[${req.method}] ${req.originalUrl} → ${err.stack || err.message}`,
  );

  return res.status(statusCode).json(response);
};

export default errorMiddleware;
