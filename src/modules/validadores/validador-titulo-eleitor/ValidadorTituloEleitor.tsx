"use client";

import { validateElectoralTitle } from "@/lib/validators";
import { SimpleValidator } from "@/modules/shared/SimpleValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-titulo-eleitor";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorTituloEleitor({ tool }: ToolModuleProps) {
  return (
    <SimpleValidator
      tool={tool}
      label="Número do Título de Eleitor"
      placeholder="0000 0000 00 00"
      buttonLabel="Validar Título"
      validate={validateElectoralTitle}
      validText="Título de Eleitor válido"
      invalidText="Título de Eleitor inválido"
      instant
    />
  );
}
