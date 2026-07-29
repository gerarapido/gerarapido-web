import { describe, expect, it } from "vitest";
import {
  colorFormats,
  convertByFactor,
  convertNumericBases,
  convertTemperature,
  convertText,
  createSlug,
  dateTimeToTimestamp,
  decodeBase64,
  encodeBase64,
  fileSizeUnits,
  formatInTimeZone,
  integerToPortuguese,
  jsonToCsv,
  moneyToPortuguese,
  parseColor,
  parseCsv,
  removeAccents,
  speedUnits,
  timestampToDate,
  zonedDateTimeToDate
} from "@/lib/converters";

describe("conversores", () => {
  it("codifica e decodifica Base64 UTF-8", () => {
    const original = "Geração rápida — ação 🚀";
    expect(decodeBase64(encodeBase64(original))).toBe(original);
  });

  it("remove acentos e cria slug limpo", () => {
    expect(removeAccents("maçã, avô, água, pé")).toBe("maca, avo, agua, pe");
    expect(createSlug("  Guia de Ação & React 19!  ")).toBe("guia-de-acao-react-19");
  });

  it("converte texto para formatos de programação", () => {
    expect(convertText("meu Exemplo incrível", "camel")).toBe("meuExemploIncrivel");
    expect(convertText("meu Exemplo incrível", "pascal")).toBe("MeuExemploIncrivel");
    expect(convertText("meu Exemplo incrível", "snake")).toBe("meu_exemplo_incrivel");
    expect(convertText("meu Exemplo incrível", "kebab")).toBe("meu-exemplo-incrivel");
  });

  it("converte bases com BigInt sem perder precisão", () => {
    expect(convertNumericBases("101010", 2)).toEqual({
      binary: "101010",
      octal: "52",
      decimal: "42",
      hexadecimal: "2A"
    });
    expect(convertNumericBases("FFFFFFFFFFFFFFFF", 16).decimal).toBe("18446744073709551615");
    expect(() => convertNumericBases("102", 2)).toThrow();
  });

  it("escreve números e valores em português", () => {
    expect(integerToPortuguese(0)).toBe("zero");
    expect(integerToPortuguese(100)).toBe("cem");
    expect(integerToPortuguese(1234)).toBe("mil, duzentos e trinta e quatro");
    expect(integerToPortuguese(1_000_000)).toBe("um milhão");
    expect(moneyToPortuguese("R$ 1.234,56")).toBe(
      "mil, duzentos e trinta e quatro reais e cinquenta e seis centavos"
    );
    expect(moneyToPortuguese("R$ 1,01")).toBe("um real e um centavo");
  });

  it("converte temperatura, velocidade e tamanho de arquivo", () => {
    expect(convertTemperature(0, "celsius", "fahrenheit")).toBeCloseTo(32);
    expect(convertTemperature(273.15, "kelvin", "celsius")).toBeCloseTo(0);
    expect(convertByFactor(36, "km/h", "m/s", speedUnits)).toBeCloseTo(10);
    expect(convertByFactor(1, "GiB", "MiB", fileSizeUnits)).toBe(1024);
    expect(convertByFactor(1, "GB", "MB", fileSizeUnits)).toBe(1000);
  });

  it("converte CSV com aspas e JSON sem perder delimitadores", () => {
    expect(parseCsv('nome,nota\n"Ana, Maria",10', ",")).toEqual([{ nome: "Ana, Maria", nota: "10" }]);
    const csv = jsonToCsv('[{"nome":"Ana, Maria","nota":10}]', ",");
    expect(csv).toBe('nome,nota\n"Ana, Maria",10');
    expect(parseCsv(csv, ",")).toEqual([{ nome: "Ana, Maria", nota: "10" }]);
  });

  it("converte HEX, RGB e HSL", () => {
    expect(colorFormats(parseColor("#3B82F6")).RGB).toBe("rgb(59, 130, 246)");
    expect(colorFormats(parseColor("rgb(255, 0, 0)")).HEX).toBe("#FF0000");
    expect(colorFormats(parseColor("hsl(120, 100%, 50%)")).HEX).toBe("#00FF00");
    expect(() => parseColor("#12")).toThrow();
  });

  it("converte timestamps em segundos e milissegundos", () => {
    expect(dateTimeToTimestamp("2025-01-01T00:00:00Z")).toBe(1735689600);
    expect(timestampToDate("1735689600").toISOString()).toBe("2025-01-01T00:00:00.000Z");
    expect(timestampToDate("1735689600000").toISOString()).toBe("2025-01-01T00:00:00.000Z");
  });

  it("converte um horário de parede entre fusos e considera DST", () => {
    const summer = zonedDateTimeToDate("2025-07-01", "12:00", "America/New_York");
    expect(summer.toISOString()).toBe("2025-07-01T16:00:00.000Z");
    expect(formatInTimeZone(summer, "America/Sao_Paulo")).toContain("13:00");
  });
});
