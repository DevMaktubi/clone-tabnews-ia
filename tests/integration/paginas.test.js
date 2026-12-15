import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra a página Em Construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);

    const html = await resposta.text();
    expect(html).toContain("Em Construção");
  });
});

describe("GET de uma rota inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
