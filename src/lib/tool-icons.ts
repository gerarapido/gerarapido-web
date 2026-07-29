import {
  Binary,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Code2,
  FileCode2,
  FileText,
  Hash,
  ImageIcon,
  Mail,
  Percent,
  QrCode,
  ShieldCheck,
  Sparkles,
  Table2,
  TextCursorInput,
  type LucideIcon,
  WandSparkles
} from "lucide-react";

const exactIcons: Record<string, LucideIcon> = {
  "gerador-qrcode": QrCode,
  "gerador-hash": Hash,
  "gerador-senha": ShieldCheck,
  "gerador-email": Mail,
  "validador-email": Mail,
  "formatador-json": FileCode2,
  "conversor-base64": Binary,
  "contador-palavras": TextCursorInput,
  "contador-caracteres": TextCursorInput,
  "contador-dias": CalendarDays,
  "cronometro-online": Clock3,
  "temporizador-online": Clock3,
  "calculadora-porcentagem": Percent
};

export function getToolIcon(href: string, category?: string): LucideIcon {
  if (exactIcons[href]) return exactIcons[href];
  if (href.includes("imagem") || href.includes("foto")) return ImageIcon;
  if (href.includes("pdf") || href.includes("documento")) return FileText;
  if (href.includes("codigo") || href.includes("json") || href.includes("html")) return Code2;
  if (href.includes("data") || href.includes("idade")) return CalendarDays;
  if (href.includes("numero") || href.includes("hash")) return Hash;
  if (category === "Geradores") return WandSparkles;
  if (category === "Validadores") return CheckCircle2;
  if (category === "Calculadoras") return Calculator;
  if (category === "Planilhas") return Table2;
  if (category === "Formatadores") return Code2;
  if (category === "Conversores") return Sparkles;
  return FileText;
}
