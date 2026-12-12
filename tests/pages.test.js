import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("responde 200 e mostra a página em construção", async () => {
    const response = await fetch(`${baseUrl}/`);
    const body = await response.text();

    expect(response.status).toBe(200);
    // Checa o <h1>, e não o HTML inteiro: o <title> também contém o texto.
    const heading = body.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1];
    expect(heading).toBe("Em construção");
  });
});

describe("GET em uma rota que não existe", () => {
  test("responde 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
