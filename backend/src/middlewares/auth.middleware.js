import HTTP_STATUS from "../core/constants/httpStatus.js";
import AppError from "../core/errors/AppError.js";
import { verifyAccessToken } from "../utils/jwt.js";
import { errorResponse } from "../utils/response.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.user_access_token;

    if (!token) {
      throw new AppError(
        "Unauthorized: No token provided",
        HTTP_STATUS.UNAUTHORIZED,
      );
    }

    const decoded = await verifyAccessToken(token);

    if (!decoded) {
      throw new AppError("Invalid or expired token", HTTP_STATUS.UNAUTHORIZED);
    }

    req.user = {
      id: decoded.id,
      email: decoded.email,
    };

    next();
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};
