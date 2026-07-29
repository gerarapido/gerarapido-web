"use client";

import { validateCnpj } from "@/lib/documents";
import { DocumentValidator } from "@/modules/shared/DocumentValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-cnpj";
export const moduleStatus: ToolModuleStatus = "verified";

export default function ValidadorCnpj({ tool }: ToolModuleProps) {
  return (
    <DocumentValidator
      tool={tool}
      label="CNPJ"
      placeholder="00.000.000/0000-00"
      validate={validateCnpj}
      individualTab="Individual"
      batchTab="Em Lote"
    />
  );
}
