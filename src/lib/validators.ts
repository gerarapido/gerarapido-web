export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

function hasRepeatedDigits(value: string) {
  return /^(\d)\1+$/.test(value);
}

export function validateEmail(value: string) {
  const email = value.trim();
  if (!email || email.length > 254 || /\s/.test(email)) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64 || local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return false;
  }
  if (!/^[\p{L}\d.!#$%&'*+/=?^_\x60{|}~-]+$/u.test(local)) return false;
  const labels = domain.split(".");
  return (
    labels.length >= 2 &&
    labels.every(
      (label) =>
        label.length >= 1 && label.length <= 63 && /^[\p{L}\d](?:[\p{L}\d-]*[\p{L}\d])?$/u.test(label)
    )
  );
}

export function validateWebUrl(value: string) {
  try {
    const url = new URL(value.trim());
    return ["http:", "https:", "ftp:"].includes(url.protocol) && Boolean(url.hostname);
  } catch {
    return false;
  }
}

export function validateCep(value: string) {
  const digits = digitsOnly(value);
  return digits.length === 8 && !hasRepeatedDigits(digits);
}

export function validateBrazilianPhone(value: string) {
  let digits = digitsOnly(value);
  if (digits.startsWith("55") && digits.length >= 12) digits = digits.slice(2);
  if (digits.length !== 10 && digits.length !== 11) return false;
  const areaCode = Number(digits.slice(0, 2));
  if (areaCode < 11 || areaCode > 99 || hasRepeatedDigits(digits)) return false;
  return digits.length === 11 ? digits[2] === "9" : /^[2-9]/.test(digits.slice(2));
}

export function validateCreditCard(value: string) {
  const digits = digitsOnly(value);
  if (digits.length < 13 || digits.length > 19 || hasRepeatedDigits(digits)) return false;
  let sum = 0;
  let double = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }
  return sum % 10 === 0;
}

export function cardBrand(value: string) {
  const digits = digitsOnly(value);
  if (/^4/.test(digits)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "Mastercard";
  if (/^3[47]/.test(digits)) return "American Express";
  if (/^(6011|65|64[4-9])/.test(digits)) return "Discover";
  if (/^(4011|4312|4389|4514|4576|5041|5067|509|6277|6362|6363|650)/.test(digits)) return "Elo";
  if (/^606282/.test(digits)) return "Hipercard";
  if (/^35/.test(digits)) return "JCB";
  if (/^3(?:0[0-5]|[68])/.test(digits)) return "Diners Club";
  return "Bandeira desconhecida";
}

export function validateIpv4(value: string) {
  const parts = value.trim().split(".");
  return (
    parts.length === 4 &&
    parts.every((part) => /^\d{1,3}$/.test(part) && String(Number(part)) === part && Number(part) <= 255)
  );
}

export function validateIpv6(value: string) {
  let address = value.trim().toLowerCase();
  if (!address || address.includes(":::") || (address.match(/::/g) ?? []).length > 1) return false;
  if (address.includes(".")) {
    const lastColon = address.lastIndexOf(":");
    const ipv4 = address.slice(lastColon + 1);
    if (!validateIpv4(ipv4)) return false;
    const [a, b, c, d] = ipv4.split(".").map(Number);
    address =
      address.slice(0, lastColon) + ":" + ((a << 8) | b).toString(16) + ":" + ((c << 8) | d).toString(16);
  }
  const compressed = address.includes("::");
  const parts = address.split(":").filter(Boolean);
  return (
    parts.every((part) => /^[\da-f]{1,4}$/.test(part)) && (compressed ? parts.length < 8 : parts.length === 8)
  );
}

export function ipVersion(value: string) {
  if (validateIpv4(value)) return 4;
  if (validateIpv6(value)) return 6;
  return null;
}

export function validateJson(value: string) {
  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
}

export function validateXml(value: string) {
  if (!value.trim()) return false;
  const document = new DOMParser().parseFromString(value, "application/xml");
  return !document.querySelector("parsererror");
}

export function testRegex(pattern: string, flags: string, text: string) {
  const expression = new RegExp(pattern, flags);
  const globalExpression = expression.global ? expression : new RegExp(expression, expression.flags + "g");
  return [...text.matchAll(globalExpression)].map((match) => ({ value: match[0], index: match.index ?? 0 }));
}

export function analyzePassword(value: string) {
  const criteria = {
    length: value.length >= 12,
    lowercase: /[a-z]/.test(value),
    uppercase: /[A-Z]/.test(value),
    number: /\d/.test(value),
    special: /[^A-Za-z\d]/.test(value),
    noSequence: !/(.)\1{2,}|1234|abcd|qwerty|senha|password/i.test(value)
  };
  let score = Object.values(criteria).filter(Boolean).length * 15;
  score += Math.min(10, Math.max(0, value.length - 12) * 2);
  score = Math.min(100, score);
  const label = score >= 90 ? "Muito forte" : score >= 70 ? "Forte" : score >= 45 ? "Média" : "Fraca";
  return { score, label, criteria };
}

export type DateFormat =
  | "auto"
  | "dd/mm/yyyy"
  | "mm/dd/yyyy"
  | "yyyy-mm-dd"
  | "dd-mm-yyyy"
  | "dd/mm/yy"
  | "yyyy/mm/dd"
  | "dd.mm.yyyy";

function createCheckedDate(year: number, month: number, day: number) {
  if (year >= 0 && year < 100) year += year >= 50 ? 1900 : 2000;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
    ? date
    : null;
}

export function parseDateValue(value: string, format: DateFormat = "auto") {
  const input = value.trim();
  const parsers: Array<
    [Exclude<DateFormat, "auto">, RegExp, (match: RegExpMatchArray) => [number, number, number]]
  > = [
    [
      "dd/mm/yyyy",
      /^(\d{2})\/(\d{2})\/(\d{4})$/,
      (match) => [Number(match[3]), Number(match[2]), Number(match[1])]
    ],
    [
      "mm/dd/yyyy",
      /^(\d{2})\/(\d{2})\/(\d{4})$/,
      (match) => [Number(match[3]), Number(match[1]), Number(match[2])]
    ],
    [
      "yyyy-mm-dd",
      /^(\d{4})-(\d{2})-(\d{2})$/,
      (match) => [Number(match[1]), Number(match[2]), Number(match[3])]
    ],
    [
      "dd-mm-yyyy",
      /^(\d{2})-(\d{2})-(\d{4})$/,
      (match) => [Number(match[3]), Number(match[2]), Number(match[1])]
    ],
    [
      "dd/mm/yy",
      /^(\d{2})\/(\d{2})\/(\d{2})$/,
      (match) => [Number(match[3]), Number(match[2]), Number(match[1])]
    ],
    [
      "yyyy/mm/dd",
      /^(\d{4})\/(\d{2})\/(\d{2})$/,
      (match) => [Number(match[1]), Number(match[2]), Number(match[3])]
    ],
    [
      "dd.mm.yyyy",
      /^(\d{2})\.(\d{2})\.(\d{4})$/,
      (match) => [Number(match[3]), Number(match[2]), Number(match[1])]
    ]
  ];
  const candidates = format === "auto" ? parsers : parsers.filter(([id]) => id === format);
  for (const [detectedFormat, pattern, parts] of candidates) {
    const match = input.match(pattern);
    if (!match) continue;
    const [year, month, day] = parts(match);
    const date = createCheckedDate(year, month, day);
    if (date) return { date, format: detectedFormat };
  }
  return null;
}

export function isPrime(value: number) {
  if (!Number.isSafeInteger(value) || value < 2) return false;
  if (value === 2) return true;
  if (value % 2 === 0) return false;
  for (let factor = 3; factor * factor <= value; factor += 2) {
    if (value % factor === 0) return false;
  }
  return true;
}

export function primeFactors(value: number) {
  const factors: number[] = [];
  let remainder = Math.abs(Math.trunc(value));
  for (let factor = 2; factor * factor <= remainder; factor += factor === 2 ? 1 : 2) {
    while (remainder % factor === 0) {
      factors.push(factor);
      remainder /= factor;
    }
  }
  if (remainder > 1) factors.push(remainder);
  return factors;
}

export function analyzeInteger(value: number) {
  const factors = primeFactors(value);
  const divisors: number[] = [];
  for (let number = 1; number < value; number += 1) {
    if (value % number === 0) divisors.push(number);
  }
  const divisorSum = divisors.reduce((sum, number) => sum + number, 0);
  const triangularRoot = (Math.sqrt(8 * value + 1) - 1) / 2;
  const fibonacci = (number: number) =>
    Number.isInteger(Math.sqrt(5 * number * number + 4)) ||
    Number.isInteger(Math.sqrt(5 * number * number - 4));
  return {
    prime: isPrime(value),
    factors,
    classification: divisorSum === value ? "Perfeito" : divisorSum > value ? "Abundante" : "Deficiente",
    powerOfTwo: value > 0 && (value & (value - 1)) === 0,
    perfectSquare: Number.isInteger(Math.sqrt(value)),
    perfectCube: Number.isInteger(Math.cbrt(value)),
    triangular: Number.isInteger(triangularRoot),
    fibonacci: fibonacci(value)
  };
}

export function validateBrazilianPlate(value: string) {
  const plate = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (/^[A-Z]{3}\d{4}$/.test(plate)) return { valid: true, type: "Padrão antigo" };
  if (/^[A-Z]{3}\d[A-Z]\d{2}$/.test(plate)) return { valid: true, type: "Padrão Mercosul" };
  return { valid: false, type: "" };
}

export function validateRenavam(value: string) {
  const digits = digitsOnly(value).padStart(11, "0");
  if (digits.length !== 11 || hasRepeatedDigits(digits)) return false;
  const weights = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const sum = weights.reduce((total, weight, index) => total + Number(digits[index]) * weight, 0);
  const remainder = sum % 11;
  const digit = remainder === 0 || remainder === 1 ? 0 : 11 - remainder;
  return digit === Number(digits[10]);
}

export function validatePisPasep(value: string) {
  const digits = digitsOnly(value);
  if (digits.length !== 11 || hasRepeatedDigits(digits)) return false;
  const weights = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const sum = weights.reduce((total, weight, index) => total + Number(digits[index]) * weight, 0);
  const remainder = 11 - (sum % 11);
  const digit = remainder === 10 || remainder === 11 ? 0 : remainder;
  return digit === Number(digits[10]);
}

function electoralDigit(sum: number) {
  const remainder = sum % 11;
  return remainder === 0 || remainder === 1 ? 0 : 11 - remainder;
}

export function validateElectoralTitle(value: string) {
  const digits = digitsOnly(value);
  if (digits.length !== 12 || hasRepeatedDigits(digits)) return false;
  const firstWeights = [9, 8, 7, 6, 5, 4, 3, 2];
  const firstSum = firstWeights.reduce((total, weight, index) => total + Number(digits[index]) * weight, 0);
  const firstDigit = electoralDigit(firstSum);
  const secondSum = Number(digits[8]) * 4 + Number(digits[9]) * 3 + firstDigit * 2;
  const secondDigit = electoralDigit(secondSum);
  return firstDigit === Number(digits[10]) && secondDigit === Number(digits[11]);
}

const ibanLengths: Record<string, number> = {
  AD: 24,
  AT: 20,
  BE: 16,
  BR: 29,
  CH: 21,
  CZ: 24,
  DE: 22,
  DK: 18,
  ES: 24,
  FI: 18,
  FR: 27,
  GB: 22,
  GR: 27,
  IE: 22,
  IS: 26,
  IT: 27,
  LI: 21,
  LU: 20,
  MC: 27,
  NL: 18,
  NO: 15,
  PL: 28,
  PT: 25,
  SE: 24
};

export function validateIban(value: string) {
  const iban = value.toUpperCase().replace(/\s/g, "");
  if (!/^[A-Z]{2}\d{2}[A-Z\d]+$/.test(iban) || iban.length > 34) return false;
  const expectedLength = ibanLengths[iban.slice(0, 2)];
  if (expectedLength && iban.length !== expectedLength) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const character of rearranged) {
    const numeric = /\d/.test(character) ? character : String(character.charCodeAt(0) - 55);
    for (const digit of numeric) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}

export function validateCns(value: string) {
  const digits = digitsOnly(value);
  if (digits.length !== 15 || !/^[12789]/.test(digits) || hasRepeatedDigits(digits)) return false;
  const sum = [...digits].reduce((total, digit, index) => total + Number(digit) * (15 - index), 0);
  return sum % 11 === 0;
}

export type BankCode = "001" | "033" | "104" | "237" | "341" | "389" | "422" | "745";

export const banks: Array<{ code: BankCode; label: string }> = [
  { code: "001", label: "001 - Banco do Brasil" },
  { code: "033", label: "033 - Santander" },
  { code: "104", label: "104 - Caixa Econômica" },
  { code: "237", label: "237 - Bradesco" },
  { code: "341", label: "341 - Itaú Unibanco" },
  { code: "389", label: "389 - Banco Mercantil" },
  { code: "422", label: "422 - Banco Safra" },
  { code: "745", label: "745 - Banco Citibank" }
];

export function validateBankAccount(bank: BankCode, agency: string, account: string, verifier = "") {
  const branch = digitsOnly(agency);
  const rawAccount = digitsOnly(account);
  const suppliedDigit = verifier.trim().toUpperCase() || rawAccount.slice(-1);
  const base = verifier.trim() ? rawAccount : rawAccount.slice(0, -1);
  if (branch.length !== 4 || !base || !suppliedDigit) return false;

  if (bank === "001") {
    const padded = base.padStart(8, "0").slice(-8);
    const sum = [...padded].reduce((total, digit, index) => total + Number(digit) * (9 - index), 0);
    const remainder = 11 - (sum % 11);
    const expected = remainder === 10 ? "X" : remainder === 11 ? "0" : String(remainder);
    return suppliedDigit === expected;
  }
  if (bank === "341") {
    const digits = (branch + base.padStart(5, "0").slice(-5)).slice(-9);
    const weights = [2, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = [...digits].reduce((total, digit, index) => total + Number(digit) * weights[index], 0);
    const remainder = 11 - (sum % 11);
    return suppliedDigit === String(remainder === 10 || remainder === 11 ? 0 : remainder);
  }
  if (bank === "033") {
    const padded = base.padStart(8, "0").slice(-8);
    const weights = [9, 7, 3, 1, 9, 7, 3, 1];
    const sum = [...padded].reduce((total, digit, index) => total + Number(digit) * weights[index], 0);
    return suppliedDigit === String((10 - (sum % 10)) % 10);
  }
  if (bank === "237") {
    const padded = base.padStart(7, "0").slice(-7);
    const weights = [2, 7, 6, 5, 4, 3, 2];
    const sum = [...padded].reduce((total, digit, index) => total + Number(digit) * weights[index], 0);
    const remainder = 11 - (sum % 11);
    const expected = remainder === 10 ? "P" : remainder === 11 ? "0" : String(remainder);
    return suppliedDigit === expected;
  }
  return rawAccount.length >= 7 && rawAccount.length <= 12 && /^\d$/.test(suppliedDigit);
}
