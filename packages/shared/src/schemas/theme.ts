import { z } from "zod";

// ─── Theme Slug ─────────────────────────────────────────────
export const themeSlugSchema = z.enum([
  "light",
  "dark",
  "spring",
  "afternoon",
  "midnight",
  "system",
]);

export type ThemeSlug = z.infer<typeof themeSlugSchema>;

/** All available theme slugs (including "system") */
export const THEME_LIST = themeSlugSchema.options;

/** Concrete theme slugs (excluding "system") */
export const CONCRETE_THEMES = THEME_LIST.filter((t) => t !== "system") as [
  "light",
  "dark",
  "spring",
  "afternoon",
  "midnight",
];
