import { z } from "zod";

// ─── Common API Error ──────────────────────────────────────
export const apiErrorSchema = z.object({
  error: z.string(),
});

export type ApiError = z.infer<typeof apiErrorSchema>;
