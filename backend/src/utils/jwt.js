import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import logger from "../config/logger.js";
import AppError from "../core/errors/AppError.js";

const { JWT_SECRET, JWT_EXPIRES_IN } = process.env;

if (!JWT_SECRET) {
  throw new AppError("JWT_SECRET not defined in environment variables");
}

export const generateAccessToken = (id, email) => {
  try {
    const payload = { id, email };
    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN || "7d",
    });
    return token;
  } catch (error) {
    logger.error("Error generating access token:", error.message);
    throw new AppError("Failed to generate access token");
  }
};

export const verifyAccessToken = (token) => {
  try {
    if (!token) {
      throw new AppError("No token provided");
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (error) {
    logger.warn("Invalid or expired token:", error.message);
    return null;
  }
};
