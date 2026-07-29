import { describe, expect, it } from "vitest";
import {
  cardDigits,
  cnpjAlphanumeric,
  cnpjDigits,
  cpfDigits,
  formatCnpj,
  formatCpf,
  luhn,
  validateCnpj,
  validateCpf
} from "@/lib/documents";

describe("documentos brasileiros", () => {
  it("gera e valida CPFs numéricos", () => {
    for (let index = 0; index < 250; index += 1) {
      const cpf = cpfDigits();
      expect(cpf).toMatch(/^\d{11}$/);
      expect(validateCpf(cpf)).toBe(true);
      expect(validateCpf(formatCpf(cpf))).toBe(true);
    }
  });

  it("rejeita CPFs inválidos e sequências repetidas", () => {
    expect(validateCpf("111.111.111-11")).toBe(false);
    expect(validateCpf("123.456.789-00")).toBe(false);
    expect(validateCpf("123")).toBe(false);
  });

  it("gera e valida CNPJs numéricos", () => {
    for (let index = 0; index < 250; index += 1) {
      const cnpj = cnpjDigits();
      expect(cnpj).toMatch(/^\d{14}$/);
      expect(validateCnpj(cnpj)).toBe(true);
      expect(validateCnpj(formatCnpj(cnpj))).toBe(true);
    }
  });

  it("gera e valida o novo CNPJ alfanumérico", () => {
    for (let index = 0; index < 250; index += 1) {
      const cnpj = cnpjAlphanumeric();
      expect(cnpj).toMatch(/^[A-Z0-9]{12}\d{2}$/);
      expect(validateCnpj(cnpj)).toBe(true);
      expect(validateCnpj(formatCnpj(cnpj))).toBe(true);
    }
  });

  it("rejeita CNPJs inválidos", () => {
    expect(validateCnpj("11.111.111/1111-11")).toBe(false);
    expect(validateCnpj("12.345.678/0001-00")).toBe(false);
    expect(validateCnpj("ABC")).toBe(false);
  });

  it("gera números de cartão que passam no algoritmo de Luhn", () => {
    for (let index = 0; index < 100; index += 1) {
      expect(luhn(cardDigits())).toBe(true);
    }
  });
});
