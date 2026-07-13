import logger from "../config/logger.js";

export const validate = (schema) => {
  return (req, res, next) => {
    try {
      const { error, value } = schema.validate(req.body, {
        abortEarly: false,
      });

      if (error) {
        const errors = error.details.map((err) => err.message);

        logger.warn("Validation failed:", errors);

        return res.status(400).json({
          success: false,
          message: "Validation Error",
          errors,
        });
      }

      req.body = value;
      next();
    } catch (err) {
      logger.error("Validation middleware error:", err.message);
      next(err);
    }
  };
};
