import dotenv from "dotenv";
dotenv.config();
import nodemailer from "nodemailer";
import logger from "../config/logger.js";
import AppError from "../core/errors/AppError.js";
import HTTP_STATUS from "../core/constants/httpStatus.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

export const sendEmailOtp = async ({ email, otp }) => {
  try {
    await transporter.sendMail({
      from: `"Login Support" <${process.env.EMAIL}>`, // ? branding
      to: email,
      subject: "Login | Verify Your Email",

      html: `
      <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
        <div style="max-width:500px; margin:auto; background:#ffffff; border-radius:10px; padding:30px; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.1);">
          
          <h2 style="color:#2c3e50;">Welcome to Login</h2>
          
          <p style="color:#555; font-size:14px;">
            Use the OTP below to verify your email address.
          </p>

          <div style="margin:20px 0; font-size:28px; font-weight:bold; letter-spacing:4px; color:#000;">
            ${otp}
          </div>

          <p style="color:#777; font-size:13px;">
            This OTP is valid for <b>5 minutes</b>.
          </p>

          <hr style="margin:20px 0;" />

          <p style="font-size:12px; color:#aaa;">
            If you did not request this, please ignore this email.
          </p>

          <p style="font-size:12px; color:#aaa;">
            © ${new Date().getFullYear()} Login. All rights reserved.
          </p>

        </div>
      </div>
      `,
    });

    logger.info(`OTP email sent to ${email}`);
  } catch (error) {
    logger.error("OTP email sending failed", error);

    throw new AppError(
      "Failed to send OTP email",
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
    );
  }
};
