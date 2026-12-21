import { describe, expect, it } from "vitest";
import { cleanImageUrl, cleanInt, cleanText, normalizePhone } from "./validate";

describe("normalizePhone", () => {
  it("normaliza celulares argentinos a formato WhatsApp", () => {
    expect(normalizePhone("11 1234-5678")).toBe("+5491112345678");
    expect(normalizePhone("011 15 1234 5678")).toBe("+5491112345678");
    expect(normalizePhone("+54 9 291 555 1234")).toBe("+5492915551234");
    // Bahía Blanca: "291" es código de área, no "29" + "15".
    expect(normalizePhone("291 555 1234")).toBe("+5492915551234");
  });

  it("rechaza valores vacíos o imposibles", () => {
    expect(normalizePhone("")).toBeNull();
    expect(normalizePhone("abc")).toBeNull();
    expect(normalizePhone("123")).toBeNull();
  });
});

describe("cleanText", () => {
  it("recorta, colapsa espacios y limita largo", () => {
    expect(cleanText("  hola   mundo  ", 20)).toBe("hola mundo");
    expect(cleanText("   ", 20)).toBeNull();
    expect(cleanText("abcdefgh", 5)).toBe("abcde");
  });
});

describe("cleanInt", () => {
  it("acepta enteros dentro del rango", () => {
    expect(cleanInt("3", 1, 4)).toBe(3);
    expect(cleanInt(2.9, 1, 4)).toBe(2);
    expect(cleanInt(0, 1, 4)).toBeNull();
    expect(cleanInt("x", 1, 4)).toBeNull();
  });
});

describe("cleanImageUrl", () => {
  it("acepta solo http/https", () => {
    expect(cleanImageUrl("https://example.com/foto.jpg")).toBe("https://example.com/foto.jpg");
    expect(cleanImageUrl("javascript:alert(1)")).toBeNull();
    expect(cleanImageUrl("ftp://example.com/foto.jpg")).toBeNull();
  });
});
