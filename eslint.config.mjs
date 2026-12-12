import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "@vitest/eslint-plugin";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  // Desliga regras de estilo do ESLint que conflitam com o Prettier (deve ser o último).
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
