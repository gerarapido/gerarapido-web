export function encodeBase64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

const smallNumbers = [
  "zero",
  "um",
  "dois",
  "três",
  "quatro",
  "cinco",
  "seis",
  "sete",
  "oito",
  "nove",
  "dez",
  "onze",
  "doze",
  "treze",
  "quatorze",
  "quinze",
  "dezesseis",
  "dezes" + "sete",
  "dezoito",
  "dezenove"
] as const;

const tens = [
  "",
  "",
  "vinte",
  "trinta",
  "quarenta",
  "cinquenta",
  "sessenta",
  "setenta",
  "oitenta",
  "noventa"
];
const hundreds = [
  "",
  "cento",
  "duzentos",
  "trezentos",
  "quatrocentos",
  "quinhentos",
  "seiscentos",
  "setecentos",
  "oitocentos",
  "novecentos"
];
const scales = [
  ["", ""],
  ["mil", "mil"],
  ["milhão", "milhões"],
  ["bilhão", "bilhões"],
  ["trilhão", "trilhões"],
  ["quadrilhão", "quadrilhões"],
  ["quintilhão", "quintilhões"]
] as const;

function threeDigitsToPortuguese(value: number) {
  if (value < 20) return smallNumbers[value];
  if (value === 100) return "cem";
  const parts: string[] = [];
  const hundred = Math.floor(value / 100);
  const remainder = value % 100;
  if (hundred) parts.push(hundreds[hundred]);
  if (remainder) {
    const remainderText =
      remainder < 20
        ? smallNumbers[remainder]
        : [tens[Math.floor(remainder / 10)], remainder % 10 ? smallNumbers[remainder % 10] : ""]
            .filter(Boolean)
            .join(" e ");
    parts.push(remainderText);
  }
  return parts.join(" e ");
}

export function integerToPortuguese(input: bigint | number | string) {
  let value: bigint;
  try {
    value = typeof input === "bigint" ? input : BigInt(String(input).replace(/\./g, "").trim());
  } catch {
    throw new Error("Digite um número inteiro válido.");
  }
  if (value === BigInt(0)) return "zero";
  const negative = value < BigInt(0);
  if (negative) value = -value;

  const groups: Array<{ value: number; scale: number }> = [];
  let scale = 0;
  while (value > BigInt(0)) {
    const group = Number(value % BigInt(1000));
    if (group) groups.unshift({ value: group, scale });
    value /= BigInt(1000);
    scale += 1;
  }
  if (groups.some((group) => group.scale >= scales.length)) {
    throw new Error("O número informado é grande demais.");
  }

  const parts = groups.map((group) => {
    if (group.scale === 0) return threeDigitsToPortuguese(group.value);
    if (group.scale === 1 && group.value === 1) return "mil";
    const scaleName = scales[group.scale][group.value === 1 ? 0 : 1];
    return threeDigitsToPortuguese(group.value) + " " + scaleName;
  });

  let result = parts.join(", ");
  if (parts.length > 1) {
    const lastGroup = groups[groups.length - 1].value;
    const separator = lastGroup < 100 || lastGroup % 100 === 0 ? " e " : ", ";
    result = parts.slice(0, -1).join(", ") + separator + parts[parts.length - 1];
  }
  return negative ? "menos " + result : result;
}

export function parseBrazilianDecimal(value: string) {
  const cleaned = value.replace(/[^\d,.-]/g, "").trim();
  if (!cleaned) return Number.NaN;
  const lastComma = cleaned.lastIndexOf(",");
  const lastDot = cleaned.lastIndexOf(".");
  if (lastComma > lastDot) return Number(cleaned.replace(/\./g, "").replace(",", "."));
  if (lastDot > lastComma && lastComma >= 0) return Number(cleaned.replace(/,/g, ""));
  if (lastComma >= 0) return Number(cleaned.replace(",", "."));
  return Number(cleaned);
}

export function moneyToPortuguese(input: number | string) {
  const number = typeof input === "number" ? input : parseBrazilianDecimal(input);
  if (!Number.isFinite(number)) throw new Error("Digite um valor válido.");
  const negative = number < 0;
  const totalCents = Math.round(Math.abs(number) * 100);
  const reais = BigInt(Math.floor(totalCents / 100));
  const cents = totalCents % 100;
  const parts: string[] = [];
  if (reais > BigInt(0)) parts.push(integerToPortuguese(reais) + (reais === BigInt(1) ? " real" : " reais"));
  if (cents > 0) parts.push(integerToPortuguese(cents) + (cents === 1 ? " centavo" : " centavos"));
  const result = parts.length ? parts.join(" e ") : "zero reais";
  return negative ? "menos " + result : result;
}

export type TemperatureUnit = "celsius" | "fahrenheit" | "kelvin";

export function convertTemperature(value: number, from: TemperatureUnit, to: TemperatureUnit) {
  if (!Number.isFinite(value)) return Number.NaN;
  const celsius =
    from === "celsius" ? value : from === "fahrenheit" ? ((value - 32) * 5) / 9 : value - 273.15;
  return to === "celsius" ? celsius : to === "fahrenheit" ? (celsius * 9) / 5 + 32 : celsius + 273.15;
}

export const speedUnits = {
  "km/h": 1 / 3.6,
  mph: 0.44704,
  "m/s": 1,
  nós: 0.5144444444,
  Mach: 343
} as const;

export function convertByFactor<T extends string>(value: number, from: T, to: T, factors: Record<T, number>) {
  return (value * factors[from]) / factors[to];
}

export const fileSizeUnits = {
  B: 1,
  KB: 1_000,
  MB: 1_000_000,
  GB: 1_000_000_000,
  TB: 1_000_000_000_000,
  KiB: 1_024,
  MiB: 1_048_576,
  GiB: 1_073_741_824,
  TiB: 1_099_511_627_776
} as const;

export type UnitCategory = "Comprimento" | "Peso" | "Volume" | "Área" | "Velocidade";

export const unitCategories = {
  Comprimento: {
    "Metro (m)": 1,
    "Quilômetro (km)": 1000,
    "Centímetro (cm)": 0.01,
    "Milímetro (mm)": 0.001,
    "Milha (mi)": 1609.344,
    "Jarda (yd)": 0.9144,
    "Pé (ft)": 0.3048,
    "Polegada (in)": 0.0254
  },
  Peso: {
    "Quilograma (kg)": 1,
    "Grama (g)": 0.001,
    "Miligrama (mg)": 0.000001,
    "Tonelada (t)": 1000,
    "Libra (lb)": 0.45359237,
    "Onça (oz)": 0.028349523125
  },
  Volume: {
    "Litro (L)": 1,
    "Mililitro (mL)": 0.001,
    "Metro cúbico (m³)": 1000,
    "Galão (EUA)": 3.785411784,
    "Xícara (cup)": 0.2365882365,
    "Colher de sopa": 0.01478676478125,
    "Colher de chá": 0.00492892159375
  },
  Área: {
    "Metro quadrado (m²)": 1,
    "Quilômetro quadrado (km²)": 1_000_000,
    "Centímetro quadrado (cm²)": 0.0001,
    "Milímetro quadrado (mm²)": 0.000001,
    "Hectare (ha)": 10_000,
    "Acre (ac)": 4046.8564224
  },
  Velocidade: {
    "Quilômetro por hora (km/h)": speedUnits["km/h"],
    "Metro por segundo (m/s)": speedUnits["m/s"],
    "Milha por hora (mph)": speedUnits.mph,
    "Nó (kn)": speedUnits.nós,
    Mach: speedUnits.Mach
  }
} satisfies Record<UnitCategory, Record<string, number>>;

export function formatConvertedNumber(value: number, maximumFractionDigits = 10) {
  if (!Number.isFinite(value)) return "";
  return new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits,
    useGrouping: false
  }).format(value);
}

export function dateTimeToTimestamp(value: string) {
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) throw new Error("Data inválida.");
  return Math.floor(timestamp / 1000);
}

export function timestampToDate(value: string) {
  const raw = Number(value.trim());
  if (!Number.isFinite(raw)) throw new Error("Timestamp inválido.");
  const milliseconds = Math.abs(raw) >= 1e12 ? raw : raw * 1000;
  const date = new Date(milliseconds);
  if (Number.isNaN(date.getTime())) throw new Error("Timestamp inválido.");
  return date;
}

export function parseCsv(input: string, delimiter: "," | ";") {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    if (quoted) {
      if (character === '"' && input[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === delimiter) {
      row.push(field);
      field = "";
    } else if (character === "\n") {
      row.push(field.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }
  if (quoted) throw new Error("CSV inválido: aspas não foram fechadas.");
  if (field || row.length) {
    row.push(field.replace(/\r$/, ""));
    rows.push(row);
  }
  const nonEmptyRows = rows.filter((current) => current.some((cell) => cell.length));
  if (nonEmptyRows.length < 1) return [];
  const headers = nonEmptyRows[0];
  if (headers.some((header) => !header.trim())) throw new Error("O cabeçalho do CSV contém colunas vazias.");
  return nonEmptyRows
    .slice(1)
    .map((current) =>
      Object.fromEntries(headers.map((header, index) => [header.trim(), current[index] ?? ""]))
    );
}

function csvCell(value: unknown, delimiter: "," | ";") {
  const text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  return /["\r\n]/.test(text) || text.includes(delimiter) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

export function jsonToCsv(input: string, delimiter: "," | ";") {
  const parsed: unknown = JSON.parse(input);
  if (!Array.isArray(parsed)) throw new Error("O JSON precisa conter uma lista de objetos.");
  if (parsed.length === 0) return "";
  if (parsed.some((item) => !item || typeof item !== "object" || Array.isArray(item))) {
    throw new Error("Cada item do JSON precisa ser um objeto.");
  }
  const records = parsed as Array<Record<string, unknown>>;
  const headers = [...new Set(records.flatMap((record) => Object.keys(record)))];
  return [
    headers.map((header) => csvCell(header, delimiter)).join(delimiter),
    ...records.map((record) => headers.map((header) => csvCell(record[header], delimiter)).join(delimiter))
  ].join("\n");
}

export type RgbColor = { r: number; g: number; b: number; a: number };

function clampByte(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function hslToRgb(hue: number, saturation: number, lightness: number): RgbColor {
  const s = Math.max(0, Math.min(1, saturation / 100));
  const l = Math.max(0, Math.min(1, lightness / 100));
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const h = (((hue % 360) + 360) % 360) / 60;
  const x = chroma * (1 - Math.abs((h % 2) - 1));
  const [red, green, blue] =
    h < 1
      ? [chroma, x, 0]
      : h < 2
        ? [x, chroma, 0]
        : h < 3
          ? [0, chroma, x]
          : h < 4
            ? [0, x, chroma]
            : h < 5
              ? [x, 0, chroma]
              : [chroma, 0, x];
  const match = l - chroma / 2;
  return {
    r: clampByte((red + match) * 255),
    g: clampByte((green + match) * 255),
    b: clampByte((blue + match) * 255),
    a: 1
  };
}

export function parseColor(value: string): RgbColor {
  const input = value.trim();
  const hex = input.match(/^#([\da-f]{3,8})$/i);
  if (hex) {
    let digits = hex[1];
    if (digits.length === 3 || digits.length === 4)
      digits = digits
        .split("")
        .map((digit) => digit + digit)
        .join("");
    if (digits.length !== 6 && digits.length !== 8) throw new Error("Cor inválida.");
    return {
      r: parseInt(digits.slice(0, 2), 16),
      g: parseInt(digits.slice(2, 4), 16),
      b: parseInt(digits.slice(4, 6), 16),
      a: digits.length === 8 ? parseInt(digits.slice(6, 8), 16) / 255 : 1
    };
  }
  const rgb = input.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  if (rgb) {
    const values = [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
    const alpha = rgb[4] == null ? 1 : Number(rgb[4]);
    if (values.some((number) => number < 0 || number > 255) || alpha < 0 || alpha > 1) {
      throw new Error("Cor inválida.");
    }
    return { r: clampByte(values[0]), g: clampByte(values[1]), b: clampByte(values[2]), a: alpha };
  }
  const hsl = input.match(
    /^hsla?\(\s*([-\d.]+)(?:deg)?\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%(?:\s*,\s*([\d.]+))?\s*\)$/i
  );
  if (hsl) {
    const color = hslToRgb(Number(hsl[1]), Number(hsl[2]), Number(hsl[3]));
    color.a = hsl[4] == null ? 1 : Number(hsl[4]);
    if (color.a < 0 || color.a > 1) throw new Error("Cor inválida.");
    return color;
  }
  throw new Error("Use uma cor nos formatos HEX, RGB ou HSL.");
}

export function colorFormats(color: RgbColor) {
  const hexPart = (value: number) => clampByte(value).toString(16).padStart(2, "0").toUpperCase();
  const max = Math.max(color.r, color.g, color.b) / 255;
  const min = Math.min(color.r, color.g, color.b) / 255;
  const delta = max - min;
  const lightness = (max + min) / 2;
  let hue = 0;
  if (delta) {
    if (max === color.r / 255) hue = ((color.g - color.b) / 255 / delta) % 6;
    else if (max === color.g / 255) hue = (color.b - color.r) / 255 / delta + 2;
    else hue = (color.r - color.g) / 255 / delta + 4;
    hue = Math.round(hue * 60);
    if (hue < 0) hue += 360;
  }
  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));
  const alpha = Math.round(color.a * 1000) / 1000;
  const hex = "#" + hexPart(color.r) + hexPart(color.g) + hexPart(color.b);
  return {
    HEX: color.a === 1 ? hex : hex + hexPart(color.a * 255),
    RGB: "rgb(" + color.r + ", " + color.g + ", " + color.b + ")",
    RGBA: "rgba(" + color.r + ", " + color.g + ", " + color.b + ", " + alpha + ")",
    HSL: "hsl(" + hue + ", " + Math.round(saturation * 100) + "%, " + Math.round(lightness * 100) + "%)",
    HSLA:
      "hsla(" +
      hue +
      ", " +
      Math.round(saturation * 100) +
      "%, " +
      Math.round(lightness * 100) +
      "%, " +
      alpha +
      ")"
  };
}

export const timeZones = [
  ["America/Sao_Paulo", "São Paulo (UTC-3)"],
  ["America/Manaus", "Manaus (UTC-4)"],
  ["America/Rio_Branco", "Rio Branco (UTC-5)"],
  ["America/Noronha", "Fernando de Noronha (UTC-2)"],
  ["America/New_York", "Nova York"],
  ["America/Chicago", "Chicago"],
  ["America/Denver", "Denver"],
  ["America/Los_Angeles", "Los Angeles"],
  ["Europe/London", "Londres"],
  ["Europe/Paris", "Paris"],
  ["Europe/Lisbon", "Lisboa"],
  ["Asia/Tokyo", "Tóquio"],
  ["Asia/Shanghai", "Xangai"],
  ["Asia/Dubai", "Dubai"],
  ["Australia/Sydney", "Sydney"]
] as const;

function zonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
    second: get("second")
  };
}

export function zonedDateTimeToDate(date: string, time: string, timeZone: string) {
  const match = (date + "T" + time).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
  if (!match) throw new Error("Informe uma data e um horário válidos.");
  const desiredUtc = Date.UTC(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
    Number(match[4]),
    Number(match[5])
  );
  let guess = desiredUtc;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = zonedParts(new Date(guess), timeZone);
    const represented = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second
    );
    guess += desiredUtc - represented;
  }
  return new Date(guess);
}

export function formatInTimeZone(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone,
    dateStyle: "full",
    timeStyle: "short"
  }).format(date);
}

export function decodeBase64(value: string) {
  const normalized = value.replace(/\s/g, "");
  const binary = atob(normalized);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function removeAccents(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function createSlug(value: string) {
  return removeAccents(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function textWords(value: string) {
  return removeAccents(value)
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .trim()
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());
}

function capitalize(value: string) {
  return value ? value[0].toUpperCase() + value.slice(1) : value;
}

export type TextFormat =
  "upper" | "lower" | "title" | "sentence" | "camel" | "pascal" | "snake" | "kebab" | "constant";

export function convertText(value: string, format: TextFormat) {
  const words = textWords(value);
  switch (format) {
    case "upper":
      return value.toLocaleUpperCase("pt-BR");
    case "lower":
      return value.toLocaleLowerCase("pt-BR");
    case "title":
      return value
        .toLocaleLowerCase("pt-BR")
        .replace(/(^|\s)\p{L}/gu, (letter) => letter.toLocaleUpperCase("pt-BR"));
    case "sentence": {
      const lower = value.toLocaleLowerCase("pt-BR").trim();
      return lower ? lower[0].toLocaleUpperCase("pt-BR") + lower.slice(1) : "";
    }
    case "camel":
      return words.map((word, index) => (index === 0 ? word : capitalize(word))).join("");
    case "pascal":
      return words.map(capitalize).join("");
    case "snake":
      return words.join("_");
    case "kebab":
      return words.join("-");
    case "constant":
      return words.join("_").toUpperCase();
  }
}

export type NumericBase = 2 | 8 | 10 | 16;

export function parseBigIntBase(value: string, base: NumericBase) {
  const cleaned = value.trim().replace(/\s+/g, "");
  if (!cleaned) throw new Error("Digite um número.");
  const negative = cleaned.startsWith("-");
  const digits = negative ? cleaned.slice(1) : cleaned;
  const patterns: Record<NumericBase, RegExp> = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    10: /^\d+$/,
    16: /^[\da-f]+$/i
  };
  if (!patterns[base].test(digits)) throw new Error("Número inválido para a base " + base + ".");
  let result = BigInt(0);
  for (const digit of digits.toLowerCase()) {
    result = result * BigInt(base) + BigInt(parseInt(digit, 16));
  }
  return negative ? -result : result;
}

export function convertNumericBases(value: string, base: NumericBase) {
  const number = parseBigIntBase(value, base);
  return {
    binary: number.toString(2),
    octal: number.toString(8),
    decimal: number.toString(10),
    hexadecimal: number.toString(16).toUpperCase()
  };
}
