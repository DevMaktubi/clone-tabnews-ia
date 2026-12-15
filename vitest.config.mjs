import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Credenciais do banco local: o servidor de testes (`next start`) e os
// próprios testes herdam essas variáveis para acessar o Postgres de verdade.
process.loadEnvFile(".env.development");

export default defineConfig({
  resolve: {
    alias: {
      infra: fileURLToPath(new URL("./infra", import.meta.url)),
    },
  },
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["./tests/global-setup.js"],
    testTimeout: 15_000,
  },
});
