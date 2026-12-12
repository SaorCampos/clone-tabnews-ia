import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção (`next start`) uma vez antes dos testes e
    // o desliga no fim, mesmo se algum teste falhar.
    globalSetup: ["./tests/global-setup.js"],
  },
});
