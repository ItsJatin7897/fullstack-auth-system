import express from "express";
import * as ctrl from "./auth.controller.js";
import { validate } from "../../middlewares/validate.middleware.js";
import * as ValidUser from "./auth.validation.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/register",
  validate(ValidUser.registerValidationSchema),
  ctrl.registerUserController,
);

router.post(
  "/verify-otp",
  validate(ValidUser.verificationUserSchema),
  ctrl.verifyUserOTPController,
);

router.post(
  "/resend-otp",
  validate(ValidUser.resendUserOTPSchema),
  ctrl.resendUserOTPController,
);

router.post(
  "/create-password",
  validate(ValidUser.createPasswordSchema),
  ctrl.setUserPasswordController,
);

router.post(
  "/login",
  validate(ValidUser.loginUserSchema),
  ctrl.loginUserController,
);

router.post(
  "/forgot",
  validate(ValidUser.forgotPasswordUserSchema),
  ctrl.forgotPasswordUserController,
);

router.post(
  "/verified",
  validate(ValidUser.verificationUserSchema),
  ctrl.isVerifiedUserOtpConstroller,
);

router.post(
  "/again-send-otp",
  validate(ValidUser.resendUserOTPSchema),
  ctrl.againSendOTPConstroller,
);

router.post(
  "/set-password",
  validate(ValidUser.createPasswordSchema),
  ctrl.resetPasswordUserConstroller,
);

router.post("/logout", protect, ctrl.logoutUserController);

router.get("/me", protect, ctrl.getCurrentUser);

export default router;
