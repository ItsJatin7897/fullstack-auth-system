import HTTP_STATUS from "../../core/constants/httpStatus.js";
import { generateAccessToken } from "../../utils/jwt.js";
import { errorResponse, successResponse } from "../../utils/response.js";
import * as AuthServices from "./auth.service.js";
import { getCache } from "../../utils/redisCache.js";
import AppError from "../../core/errors/AppError.js";

export const registerUserController = async (req, res) => {
  try {
    await AuthServices.createUserService(req.body);

    return successResponse(res, {
      message: "OTP sent successfully",
      data: null,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const verifyUserOTPController = async (req, res) => {
  try {
    await AuthServices.verifyUserOTPService(req.body);

    return successResponse(res, {
      message: "OTP verifySuccesfully",
      data: null,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const resendUserOTPController = async (req, res) => {
  try {
    await AuthServices.resendUserOTPService(req.body);

    return successResponse(res, {
      message: "OTP resent successfully",
      data: null,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const setUserPasswordController = async (req, res) => {
  try {
    const result = await AuthServices.setUserPasswordService(req.body);

    const { user } = result;

    const token = await generateAccessToken(user.id, user.email);

    res.cookie("user_access_token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return successResponse(res, {
      message: "Sign Up Successfully",
      data: result,
      status: HTTP_STATUS.CREATED,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const loginUserController = async (req, res) => {
  try {
    const result = await AuthServices.loginUserService(req.body);

    const { user } = result;

    const token = await generateAccessToken(user.id, user.email);

    res.cookie("user_access_token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return successResponse(res, {
      message: "Login Successfully",
      data: result,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const forgotPasswordUserController = async (req, res) => {
  try {
    await AuthServices.forgotPasswordUserService(req.body);

    return successResponse(res, {
      message: "OTP sent to your email",
      data: null,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const isVerifiedUserOtpConstroller = async (req, res) => {
  try {
    await AuthServices.isVerifyUserOTPService(req.body);

    return successResponse(res, {
      message: "OTP is Verified Successfully",
      data: null,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const againSendOTPConstroller = async (req, res) => {
  try {
    await AuthServices.againSendOTPService(req.body);
    return successResponse(res, {
      message: "OTP again send Successfully",
      data: null,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const resetPasswordUserConstroller = async (req, res) => {
  try {
    await AuthServices.resetPasswordUserService(req.body);
    return successResponse(res, {
      message: "Reset Password Successfully",
      data: null,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const logoutUserController = async (req, res) => {
  try {
    const id = req.user.id;
    await AuthServices.logoutUserService(id);

    res.clearCookie("user_access_token");

    return successResponse(res, {
      message: "Logout Successfully",
      data: null,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const id = req.user.id;

    const user = await getCache(`user:${id}`);

    if (!user) {
      throw new AppError("User not found in cache", HTTP_STATUS.NOT_FOUND);
    }

    return successResponse(res, {
      message: "User fetched successfully",
      data: user,
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    return errorResponse(res, {
      message: error.message,
      status: error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
      error,
    });
  }
};
