import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import logger from "./logger.js";

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    logger.info("MongoDB connection already established.");
    return;
  }

  const url = process.env.MONGO_URL;

  if (!url) {
    logger.warn(
      "MongoDB connection URL is not defined in environment variables.",
    );
  }

  try {
    const conn = await mongoose.connect(url, {
      autoIndex: false,
      maxPoolSize: 50,
    });

    isConnected = conn.connections[0].readyState === 1;

    logger.info(
      `MongoDB connected successfully at host: ${conn.connection.host}`,
    );
  } catch (error) {
    logger.error("Failed to connect to MongoDB:", error);
    process.exit(1);
  }
};

export default connectDB;
