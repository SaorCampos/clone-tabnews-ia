import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("responde 200 com a data atual e os dados do banco", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    expect(response.status).toBe(200);

    const body = await response.json();

    const updatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(updatedAt);

    const { database } = body.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    expect(database.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status (sem expect)", () => {
  test("responde algo", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
