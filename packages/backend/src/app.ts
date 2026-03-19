import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import { rateLimit } from "express-rate-limit";
import "dotenv/config";

import healthRouter from "./presentation/routes/health";
import authRouter from "./presentation/routes/auth";
import userSettingsRouter from "./presentation/routes/user-settings";

const app = express();

// 보안 헤더 설정
app.use(helmet());

// CORS 설정
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);

// Rate limiting - 15분에 100회 요청 제한
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
);

// 요청 로깅
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// 응답 압축
app.use(compression());

// Body 파싱
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// 라우트
app.use("/health", healthRouter);
app.use("/auth", authRouter);
app.use("/user-settings", userSettingsRouter);

export default app;
