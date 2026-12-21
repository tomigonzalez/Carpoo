import { describe, expect, it } from "vitest";
import { safeNext } from "./action-state";

describe("safeNext", () => {
  it("devuelve / cuando no hay destino", () => {
    expect(safeNext(undefined)).toBe("/");
    expect(safeNext(null)).toBe("/");
    expect(safeNext("")).toBe("/");
  });

  it("acepta rutas internas válidas", () => {
    expect(safeNext("/publicar")).toBe("/publicar");
    expect(safeNext("/viajes/123?ok=1#reserva")).toBe("/viajes/123?ok=1#reserva");
  });

  it("rechaza URLs externas y trucos de redirección abierta", () => {
    expect(safeNext("https://evil.com")).toBe("/");
    expect(safeNext("//evil.com")).toBe("/");
    expect(safeNext("/\\evil.com")).toBe("/");
    expect(safeNext("/%5cevil.com")).toBe("/");
  });
});
