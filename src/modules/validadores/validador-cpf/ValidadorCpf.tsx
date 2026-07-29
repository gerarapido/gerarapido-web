"use client";

import { validateCpf } from "@/lib/documents";
import { DocumentValidator } from "@/modules/shared/DocumentValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-cpf";
export const moduleStatus: ToolModuleStatus = "verified";

export default function ValidadorCpf({ tool }: ToolModuleProps) {
  return (
    <DocumentValidator
      tool={tool}
      label="CPF"
      placeholder="000.000.000-00 ou 00000000000"
      validate={validateCpf}
      individualTab="Validação Individual"
      batchTab="Validação em Lote"
    />
  );
}
