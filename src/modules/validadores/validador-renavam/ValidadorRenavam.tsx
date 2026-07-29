"use client";

import { validateRenavam } from "@/lib/validators";
import { SimpleValidator } from "@/modules/shared/SimpleValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-renavam";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorRenavam({ tool }: ToolModuleProps) {
  return (
    <SimpleValidator
      tool={tool}
      label="Número do RENAVAM"
      placeholder="00000000000"
      buttonLabel="Validar RENAVAM"
      validate={validateRenavam}
      validText="RENAVAM válido"
      invalidText="RENAVAM inválido"
      instant
    />
  );
}
