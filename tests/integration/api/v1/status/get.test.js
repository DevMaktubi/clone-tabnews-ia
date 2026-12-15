import { describe, expect, inject, test } from "vitest";
import database from "infra/database.js";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado real do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const updatedAt = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(updatedAt.toISOString());
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(60_000);

    // Compara com o que o próprio banco responde, consultado direto pelo teste.
    const { rows: versao } = await database.query("SHOW server_version;");
    const { rows: maxConexoes } = await database.query("SHOW max_connections;");

    const banco = corpo.dependencies.database;
    expect(banco.version).toBe(versao[0].server_version);
    expect(banco.version).toMatch(/^19\.0/);
    expect(banco.max_connections).toBe(Number(maxConexoes[0].max_connections));
    // Durante a requisição só a conexão da própria rota está aberta.
    expect(banco.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status (sem expect)", () => {
  // ERRO PROPOSITAL: teste sem nenhum expect.
  test("responde a requisição", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
