"use client";

import { validateEmail } from "@/lib/validators";
import { DocumentValidator } from "@/modules/shared/DocumentValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-email";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorEmail({ tool }: ToolModuleProps) {
  return (
    <DocumentValidator
      tool={tool}
      label="Endereço de Email"
      batchLabel="Endereços de Email, um por linha"
      placeholder="exemplo@dominio.com"
      validate={validateEmail}
      individualTab="Individual"
      batchTab="Em Lote"
      buttonLabel="Validar Email"
      inputType="email"
    />
  );
}
