"use client";

import { cpfDigits, formatCpf } from "@/lib/documents";
import { DocumentGenerator } from "@/modules/shared/DocumentGenerator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "gerador-cpf";
export const moduleStatus: ToolModuleStatus = "verified";

export default function GeradorCpf({ tool }: ToolModuleProps) {
  return (
    <DocumentGenerator
      tool={tool}
      description="Gere números de CPF válidos para usar em testes de software."
      generate={cpfDigits}
      format={formatCpf}
    />
  );
}
