import { z } from "zod";
import { themeSlugSchema } from "./theme";

// ─── User Settings Entity ───────────────────────────────────
export const userSettingsSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  theme: themeSlugSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type UserSettings = z.infer<typeof userSettingsSchema>;

// ─── Update Theme Request ───────────────────────────────────
export const updateThemeRequestSchema = z.object({
  theme: themeSlugSchema,
});

export type UpdateThemeRequest = z.infer<typeof updateThemeRequestSchema>;

// ─── Responses ──────────────────────────────────────────────
export const getUserSettingsResponseSchema = userSettingsSchema;
export type GetUserSettingsResponse = z.infer<typeof getUserSettingsResponseSchema>;

export const updateThemeResponseSchema = userSettingsSchema;
export type UpdateThemeResponse = z.infer<typeof updateThemeResponseSchema>;
