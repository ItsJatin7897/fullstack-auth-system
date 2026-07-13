import HTTP_STATUS from "../../core/constants/httpStatus.js";
import AppError from "../../core/errors/AppError.js";
import { generateOtp } from "../../utils/generateOtp.js";
import { hashedPassword, comparePassword } from "../../utils/hash.js";
import { sendEmailOtp } from "../../utils/mail.js";
import { deleteCache, getCache, setCache } from "../../utils/redisCache.js";
import { createUser, findUserByEmail } from "./auth.repository.js";

// * Create User Service
export const createUserService = async ({ name, email }) => {
  if (!name || !email) {
    throw new AppError("Name & email are required", HTTP_STATUS.BAD_REQUEST);
  }

  email = email.trim().toLowerCase();

  let user = await findUserByEmail(email);

  if (user && user.isVerified === true) {
    throw new AppError("Email already registered", HTTP_STATUS.BAD_REQUEST);
  }

  if (!user) {
    user = await createUser({
      name,
      email,
      isVerified: false,
    });
  }

  const otp = generateOtp();
  const otpExpirySeconds = 5 * 60;

  await setCache(`otp:${email}`, { otp }, otpExpirySeconds);
  await sendEmailOtp({ email, otp });

  return true;
};

// * Verify User OTP Service
export const verifyUserOTPService = async ({ email, otp }) => {
  if (!email || !otp) {
    throw new AppError("Email & OTP are required", HTTP_STATUS.BAD_REQUEST);
  }

  email = email.trim().toLowerCase();
  otp = otp.toString().trim();

  const cachedOtpObject = await getCache(`otp:${email}`);

  if (!cachedOtpObject) {
    throw new AppError("OTP expired or not found", HTTP_STATUS.BAD_REQUEST);
  }

  const { otp: storedOtp } = cachedOtpObject;

  if (storedOtp !== otp) {
    throw new AppError("Invalid OTP", HTTP_STATUS.BAD_REQUEST);
  }

  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
  }

  if (user.isVerified) {
    throw new AppError("User already verified", HTTP_STATUS.BAD_REQUEST);
  }

  user.isVerified = true;
  await user.save();

  await deleteCache(`otp:${email}`);
  await setCache(`verified_otp:${email}`, true, 5 * 60);

  return true;
};

// * Resend User OTP Service
export const resendUserOTPService = async ({ email }) => {
  if (!email) {
    throw new AppError("Email is required", HTTP_STATUS.BAD_REQUEST);
  }

  email = email.trim().toLowerCase();

  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
  }

  if (user.isVerified) {
    throw new AppError("User already verified", HTTP_STATUS.BAD_REQUEST);
  }

  // Generate new OTP
  const otp = generateOtp();
  const otpExpirySeconds = 5 * 60;

  await setCache(`otp:${email}`, { otp }, otpExpirySeconds);

  await sendEmailOtp({ email, otp });

  return true;
};

// * Set User Password Service
export const setUserPasswordService = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError("All fields are required", HTTP_STATUS.BAD_REQUEST);
  }

  email = email.trim().toLowerCase();

  const user = await findUserByEmail(email, "+password");

  if (!user) {
    throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
  }

  if (!user.isVerified) {
    throw new AppError(
      "Please verify your email first",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  if (user.password) {
    throw new AppError("Password already set", HTTP_STATUS.BAD_REQUEST);
  }

  const isOtpVerified = await getCache(`verified_otp:${email}`);
  if (!isOtpVerified) {
    throw new AppError("OTP verification required", HTTP_STATUS.FORBIDDEN);
  }

  user.password = await hashedPassword(password);
  await user.save();

  await deleteCache(`verified_otp:${email}`);

  await setCache(
    `user:${user._id}`,
    {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    7 * 24 * 60 * 60,
  );

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

// * Login User Service
export const loginUserService = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError(
      "Email & password are required",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  email = email.trim().toLowerCase();

  const user = await findUserByEmail(email, "+password");

  if (!user) {
    throw new AppError("Invalid email or password", HTTP_STATUS.UNAUTHORIZED);
  }

  if (!user.isVerified) {
    throw new AppError(
      "Please verify your email first",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  if (!user.password) {
    throw new AppError(
      "Password not set for this account",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    throw new AppError("Invalid email or password", HTTP_STATUS.UNAUTHORIZED);
  }

  await setCache(
    `user:${user._id}`,
    {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    7 * 24 * 60 * 60,
  );

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

// * Forgot Password Services
export const forgotPasswordUserService = async ({ email }) => {
  if (!email) {
    throw new AppError("Email is required", HTTP_STATUS.BAD_REQUEST);
  }

  email = email.trim().toLowerCase();

  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("User not found", HTTP_STATUS.UNAUTHORIZED);
  }

  if (!user.isVerified) {
    throw new AppError(
      "Please verify your email first",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  const otp = generateOtp();
  const otpExpirySeconds = 5 * 60;

  await setCache(`reset_otp:${email}`, { otp }, otpExpirySeconds);

  await sendEmailOtp({ email, otp });

  return true;
};

export const isVerifyUserOTPService = async ({ email, otp }) => {
  if (!email || !otp) {
    throw new AppError("Email & Otp are required", HTTP_STATUS.BAD_REQUEST);
  }

  email = email.trim().toLowerCase();
  otp = otp.toString().trim();

  const user = await findUserByEmail(email);
  if (!user) {
    throw new AppError("User not found", HTTP_STATUS.BAD_REQUEST);
  }

  if (!user.isVerified) {
    throw new AppError(
      "Please verify your email first",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  const cachedOtpObject = await getCache(`reset_otp:${email}`);

  if (!cachedOtpObject) {
    throw new AppError("OTP expired or not found", HTTP_STATUS.BAD_REQUEST);
  }

  const { otp: storedOtp } = cachedOtpObject;

  if (storedOtp !== otp) {
    throw new AppError("Invalid OTP", HTTP_STATUS.BAD_REQUEST);
  }

  await deleteCache(`reset_otp:${email}`);
  await setCache(`otp_verified:${email}`, true, 5 * 60);

  return true;
};

export const againSendOTPService = async ({ email }) => {
  if (!email) {
    throw new AppError("Email is required", HTTP_STATUS.BAD_REQUEST);
  }

  email = email.trim().toLowerCase();

  // * Check if the user has verified the OTP recently
  // const existingOtp = await getCache(`reset_otp:${email}`);

  // if (existingOtp) {
  //   await deleteCache(`reset_otp:${email}`);
  // }

  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("User not found", HTTP_STATUS.UNAUTHORIZED);
  }

  if (!user.isVerified) {
    throw new AppError(
      "Please verify your email first",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  const otp = generateOtp();
  const otpExpirySeconds = 5 * 60;

  await setCache(`reset_otp:${email}`, { otp }, otpExpirySeconds);

  await sendEmailOtp({ email, otp });

  return true;
};

export const resetPasswordUserService = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError(
      "Email & password are required",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  email = email.trim().toLowerCase();

  const user = await findUserByEmail(email, "+password");

  if (!user) {
    throw new AppError("User not found", HTTP_STATUS.UNAUTHORIZED);
  }

  if (!user.isVerified) {
    throw new AppError(
      "Please verify your email first",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  const isOtpVerified = await getCache(`otp_verified:${email}`);

  if (!isOtpVerified) {
    throw new AppError("OTP verification required", HTTP_STATUS.FORBIDDEN);
  }

  const isSamePassword = await comparePassword(password, user.password);
  if (isSamePassword) {
    throw new AppError(
      "New password must be different from old password",
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  user.password = await hashedPassword(password);
  await user.save();

  await deleteCache(`otp_verified:${email}`);

  return true;
};

export const logoutUserService = async (id) => {
  if (!id) {
    throw new AppError("id is required", HTTP_STATUS.BAD_REQUEST);
  }
  await deleteCache(`user:${id}`);
  return true;
};
