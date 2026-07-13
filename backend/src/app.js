import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import compression from "compression";
import errorMiddleware from "./middlewares/error.middleware.js";
import limiter from "./middlewares/rateLimit.middleware.js";
import requestLogger from "./middlewares/requestLogger.middleware.js";

// * Router path
import UserRouter from "./modules/UserLogin/auth.routes.js";

const app = express();

app.use(helmet());
app.use(compression());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:4000",
    ],
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(requestLogger);

app.use(limiter);

// Routes
app.use("/api/v1/user", UserRouter);

// Global Error Handler
app.use(errorMiddleware);

export default app;
