import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra a página Em Construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);

    // Confere o título visível (<h1>), e não o HTML inteiro: o <title> da
    // aba também contém "Em Construção" e esconderia uma home quebrada.
    const html = await resposta.text();
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });
});

describe("GET de uma rota inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
