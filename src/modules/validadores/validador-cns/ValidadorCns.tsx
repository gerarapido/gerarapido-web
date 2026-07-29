"use client";

import { validateCns } from "@/lib/validators";
import { SimpleValidator } from "@/modules/shared/SimpleValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-cns";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorCns({ tool }: ToolModuleProps) {
  return (
    <SimpleValidator
      tool={tool}
      label="Número do CNS"
      placeholder="Digite os 15 dígitos do CNS"
      buttonLabel="Validar CNS"
      validate={validateCns}
      validText="CNS válido"
      invalidText="CNS inválido"
      instant
    />
  );
}
