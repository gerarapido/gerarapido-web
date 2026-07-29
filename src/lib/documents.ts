function randomDigits(length: number) {
  return Array.from({ length }, () => Math.floor(Math.random() * 10));
}

export function cpfDigits() {
  let base = randomDigits(9);
  while (base.every((digit) => digit === base[0])) base = randomDigits(9);
  const digit = (numbers: number[], factor: number) => {
    const total = numbers.reduce((sum, number, index) => sum + number * (factor - index), 0);
    const result = 11 - (total % 11);
    return result > 9 ? 0 : result;
  };
  base.push(digit(base, 10));
  base.push(digit(base, 11));
  return base.join("");
}

export function validateCpf(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
  const values = digits.split("").map(Number);
  const digit = (length: number, factor: number) => {
    const total = values.slice(0, length).reduce((sum, number, index) => sum + number * (factor - index), 0);
    const result = 11 - (total % 11);
    return result > 9 ? 0 : result;
  };
  return digit(9, 10) === values[9] && digit(10, 11) === values[10];
}

export function cnpjDigits() {
  const base = [...randomDigits(8), 0, 0, 0, 1];
  const digit = (numbers: number[], weights: number[]) => {
    const total = numbers.reduce((sum, number, index) => sum + number * weights[index], 0);
    const rest = total % 11;
    return rest < 2 ? 0 : 11 - rest;
  };
  base.push(digit(base, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]));
  base.push(digit(base, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]));
  return base.join("");
}

const cnpjWeightsFirst = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const cnpjWeightsSecond = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

function cnpjCharacterValue(character: string) {
  return character.charCodeAt(0) - 48;
}

function cnpjCheckDigit(base: string, weights: number[]) {
  const total = [...base].reduce(
    (sum, character, index) => sum + cnpjCharacterValue(character) * weights[index],
    0
  );
  const rest = total % 11;
  return rest < 2 ? "0" : String(11 - rest);
}

export function cnpjAlphanumeric() {
  const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const values = crypto.getRandomValues(new Uint32Array(8));
  let base = `${Array.from(values, (value) => alphabet[value % alphabet.length]).join("")}0001`;
  base += cnpjCheckDigit(base, cnpjWeightsFirst);
  base += cnpjCheckDigit(base, cnpjWeightsSecond);
  return base;
}

export function validateCnpj(value: string) {
  const normalized = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!/^[A-Z0-9]{12}\d{2}$/.test(normalized) || /^(\d)\1{13}$/.test(normalized)) return false;
  const base = normalized.slice(0, 12);
  const first = cnpjCheckDigit(base, cnpjWeightsFirst);
  const second = cnpjCheckDigit(`${base}${first}`, cnpjWeightsSecond);
  return normalized === `${base}${first}${second}`;
}

export function luhn(value: string) {
  const digits = value.replace(/\D/g, "");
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
  return digits.length >= 13 && sum % 10 === 0;
}

export function cardDigits() {
  const base = `4${randomDigits(14).join("")}`;
  for (let digit = 0; digit <= 9; digit += 1) {
    if (luhn(`${base}${digit}`)) return `${base}${digit}`;
  }
  return `${base}0`;
}

export function formatCpf(value: string) {
  return value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

export function formatCnpj(value: string) {
  return value.replace(/([A-Z0-9]{2})([A-Z0-9]{3})([A-Z0-9]{3})([A-Z0-9]{4})(\d{2})/i, "$1.$2.$3/$4-$5");
}

export function formatCard(value: string) {
  return value.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function randomToken(length = 32) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const values = crypto.getRandomValues(new Uint32Array(length));
  return Array.from(values, (value) => alphabet[value % alphabet.length]).join("");
}

export function randomPassword(length = 18) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*+-_";
  const values = crypto.getRandomValues(new Uint32Array(length));
  return Array.from(values, (value) => alphabet[value % alphabet.length]).join("");
}
