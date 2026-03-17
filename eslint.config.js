import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default tseslint.config(
  // ─── Global ignores ────────────────────────────────────
  { ignores: ["**/dist", "**/node_modules", "**/*.gen.ts"] },

  // ─── Base: all TS files ────────────────────────────────
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },

  // ─── Frontend: React specific ──────────────────────────
  {
    files: ["packages/frontend/**/*.{ts,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },

  // ─── Frontend: TanStack Router files (Route export required) ─
  {
    files: ["packages/frontend/src/routes/**/*.{ts,tsx}"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },

  // ─── Backend: Node specific ────────────────────────────
  {
    files: ["packages/backend/**/*.ts"],
    languageOptions: {
      globals: globals.node,
    },
  },

  // ─── Prettier (must be last) ───────────────────────────
  eslintConfigPrettier,
);
