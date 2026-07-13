import Joi from "joi";

export const registerValidationSchema = Joi.object({
  name: Joi.string().trim().min(5).max(75).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 5 characters",
    "string.max": "Name must not exceed 75 characters",
  }),

  email: Joi.string().trim().email().lowercase().required().messages({
    "string.empty": "Email is required",
    "string.email": "Invalid email address",
  }),
});

export const verificationUserSchema = Joi.object({
  email: Joi.string().trim().email().lowercase().required(),
  otp: Joi.string()
    .length(6)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "string.pattern.base": "OTP sirf numbers mein hona chahiye",
      "string.length": "OTP exactly 6 digits ka hona chahiye",
    }),
});

export const resendUserOTPSchema = Joi.object({
  email: Joi.string().trim().email().lowercase().required().messages({
    "string.empty": "Email is required",
    "string.email": "Invalid email address",
  }),
});

export const createPasswordSchema = Joi.object({
  email: Joi.string().trim().email().lowercase().required(),

  password: Joi.string()
    .min(6)
    .max(20)
    // Tip: pattern ko thoda flexible rakhein taaki user ko pareshani na ho
    .pattern(/^[a-zA-Z0-9@#$%^&+=!*]*$/)
    .required(),

  confirmPassword: Joi.string().valid(Joi.ref("password")).required().messages({
    "any.only": "Passwords match nahi ho rahe hain",
  }),
});

export const loginUserSchema = Joi.object({
  email: Joi.string().trim().email().lowercase().required().messages({
    "string.empty": "Email is required",
    "string.email": "Invalid email address",
    "any.required": "Email is required",
  }),

  password: Joi.string()
    .min(6)
    .max(20)
    .pattern(/^[a-zA-Z0-9@#$%^&+=!*]*$/)
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters",
      "string.max": "Password must not exceed 20 characters",
      "string.pattern.base": "Invalid password format",
      "any.required": "Password is required",
    }),
});

export const forgotPasswordUserSchema = Joi.object({
  email: Joi.string().trim().email().lowercase().required().messages({
    "string.empty": "Email is required",
    "string.email": "Invalid email address",
    "any.required": "Email is required",
  }),
});

