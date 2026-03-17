import { z } from "zod";
import { userSchema } from "./user";

// ─── POST /auth/login ──────────────────────────────────────
export const loginRequestSchema = z.object({
  loginId: z.string().min(1, "아이디를 입력해주세요."),
  password: z.string().min(1, "비밀번호를 입력해주세요."),
});

export type LoginRequest = z.infer<typeof loginRequestSchema>;

export const loginResponseSchema = z.object({
  token: z.string(),
  user: userSchema,
});

export type LoginResponse = z.infer<typeof loginResponseSchema>;

// ─── GET /auth/me ──────────────────────────────────────────
export const getMeResponseSchema = userSchema;

export type GetMeResponse = z.infer<typeof getMeResponseSchema>;
