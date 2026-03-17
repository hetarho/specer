import { z } from "zod";

// ─── User Entity ───────────────────────────────────────────
export const userSchema = z.object({
  id: z.string().uuid(),
  loginId: z.string().min(1).max(50),
  nickname: z.string().min(1).max(50),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type User = z.infer<typeof userSchema>;
