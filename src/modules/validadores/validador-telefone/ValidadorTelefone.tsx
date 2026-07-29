"use client";

import { validateBrazilianPhone } from "@/lib/validators";
import { SimpleValidator } from "@/modules/shared/SimpleValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-telefone";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorTelefone({ tool }: ToolModuleProps) {
  return (
    <SimpleValidator
      tool={tool}
      label="Número de Telefone"
      placeholder="(11) 99999-9999 ou 11999999999"
      buttonLabel="Validar Telefone"
      validate={validateBrazilianPhone}
      validText="Telefone válido"
      invalidText="Telefone inválido"
      instant
    />
  );
}
