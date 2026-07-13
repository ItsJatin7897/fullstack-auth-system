import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import logger from "./config/logger.js";
import connectDB from "./config/mongodb.js";
import connectRedis from "./config/redis.js";

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectRedis();

    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      logger.info(`Server is Running on Path http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server Error:", error.message);
    process.exit(1);
  }
})();
