import { describe, expect, it } from "vitest";
import {
  analyzeInteger,
  analyzePassword,
  cardBrand,
  ipVersion,
  isPrime,
  parseDateValue,
  primeFactors,
  testRegex,
  validateBrazilianPhone,
  validateBrazilianPlate,
  validateCep,
  validateCns,
  validateCreditCard,
  validateEmail,
  validateIban,
  validateIpv4,
  validateIpv6,
  validateJson,
  validatePisPasep,
  validateRenavam,
  validateWebUrl,
  validateXml
} from "@/lib/validators";

describe("validadores", () => {
  it("valida emails sem aceitar domínios ou pontos incorretos", () => {
    expect(validateEmail("nome.sobrenome+teste@dominio.com.br")).toBe(true);
    expect(validateEmail("nome..teste@dominio.com")).toBe(false);
    expect(validateEmail("nome@-dominio.com")).toBe(false);
    expect(validateEmail("nome@localhost")).toBe(false);
  });

  it("valida URLs somente com protocolos suportados", () => {
    expect(validateWebUrl("https://gerarapido.com.br/teste?q=1")).toBe(true);
    expect(validateWebUrl("ftp://arquivos.exemplo.com/pasta")).toBe(true);
    expect(validateWebUrl("javascript:alert(1)")).toBe(false);
    expect(validateWebUrl("gerarapido.com.br")).toBe(false);
  });

  it("valida CEP e telefone brasileiros", () => {
    expect(validateCep("01001-000")).toBe(true);
    expect(validateCep("00000-000")).toBe(false);
    expect(validateBrazilianPhone("(11) 99999-9999")).toBe(true);
    expect(validateBrazilianPhone("+55 11 3333-4444")).toBe(true);
    expect(validateBrazilianPhone("(10) 99999-9999")).toBe(false);
  });

  it("valida cartão por Luhn e identifica bandeira", () => {
    expect(validateCreditCard("4111 1111 1111 1111")).toBe(true);
    expect(cardBrand("4111111111111111")).toBe("Visa");
    expect(validateCreditCard("4111111111111112")).toBe(false);
  });

  it("valida IPv4 e IPv6 estritamente", () => {
    expect(validateIpv4("192.168.1.1")).toBe(true);
    expect(validateIpv4("192.168.001.1")).toBe(false);
    expect(validateIpv4("999.1.1.1")).toBe(false);
    expect(validateIpv6("2001:db8::1")).toBe(true);
    expect(validateIpv6("::1")).toBe(true);
    expect(validateIpv6("2001:::1")).toBe(false);
    expect(ipVersion("::ffff:192.168.0.1")).toBe(6);
  });

  it("valida JSON, XML e regex", () => {
    expect(validateJson('{"ok":true}')).toBe(true);
    expect(validateJson("{ok:true}")).toBe(false);
    expect(validateXml("<raiz><item /></raiz>")).toBe(true);
    expect(validateXml("<raiz><item></raiz>")).toBe(false);
    expect(testRegex("\\d+", "g", "A12 B34")).toEqual([
      { value: "12", index: 1 },
      { value: "34", index: 5 }
    ]);
    expect(() => testRegex("(", "g", "texto")).toThrow();
  });

  it("analisa força de senha por critérios independentes", () => {
    expect(analyzePassword("abc").label).toBe("Fraca");
    const strong = analyzePassword("Forte#2026-ComMais");
    expect(strong.score).toBeGreaterThanOrEqual(90);
    expect(Object.values(strong.criteria).every(Boolean)).toBe(true);
  });

  it("detecta formatos de data e anos bissextos", () => {
    expect(parseDateValue("29/02/2024")?.date.toISOString().slice(0, 10)).toBe("2024-02-29");
    expect(parseDateValue("29/02/2023")).toBe(null);
    expect(parseDateValue("12/25/2023")?.format).toBe("mm/dd/yyyy");
    expect(parseDateValue("2023-12-25")?.format).toBe("yyyy-mm-dd");
  });

  it("analisa números primos e propriedades", () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(1009)).toBe(true);
    expect(isPrime(1)).toBe(false);
    expect(primeFactors(360)).toEqual([2, 2, 2, 3, 3, 5]);
    expect(analyzeInteger(28).classification).toBe("Perfeito");
    expect(analyzeInteger(55).fibonacci).toBe(true);
  });

  it("valida placas antiga e Mercosul", () => {
    expect(validateBrazilianPlate("ABC-1234")).toEqual({ valid: true, type: "Padrão antigo" });
    expect(validateBrazilianPlate("BRA2E19")).toEqual({ valid: true, type: "Padrão Mercosul" });
    expect(validateBrazilianPlate("ABCD123")).toEqual({ valid: false, type: "" });
  });

  it("valida documentos brasileiros e IBAN por dígito", () => {
    expect(validateRenavam("00639884962")).toBe(true);
    expect(validateRenavam("00639884963")).toBe(false);
    expect(validatePisPasep("120.4456.294-6")).toBe(true);
    expect(validatePisPasep("120.4456.294-7")).toBe(false);
    expect(validateCns("174 598 435 280 018")).toBe(true);
    expect(validateCns("174 598 435 280 019")).toBe(false);
    expect(validateIban("GB82 WEST 1234 5698 7654 32")).toBe(true);
    expect(validateIban("GB82 WEST 1234 5698 7654 33")).toBe(false);
  });
});
