"use client";

import { cardDigits, formatCard } from "@/lib/documents";
import { DocumentGenerator } from "@/modules/shared/DocumentGenerator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "gerador-cartao";
export const moduleStatus: ToolModuleStatus = "pending";

export default function GeradorCartao({ tool }: ToolModuleProps) {
  return (
    <DocumentGenerator
      tool={tool}
      description="Gere números de cartão válidos pelo algoritmo de Luhn para testes de software."
      generate={cardDigits}
      format={formatCard}
    />
  );
}
