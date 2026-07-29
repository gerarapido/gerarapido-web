"use client";

import { validatePisPasep } from "@/lib/validators";
import { DocumentValidator } from "@/modules/shared/DocumentValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-pis-pasep";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorPisPasep({ tool }: ToolModuleProps) {
  return (
    <DocumentValidator
      tool={tool}
      label="Número do PIS/PASEP"
      batchLabel="Números de PIS/PASEP, um por linha"
      placeholder="000.00000.00-0"
      validate={validatePisPasep}
      individualTab="Validação Individual"
      batchTab="Validação em Lote"
      buttonLabel="Validar PIS/PASEP"
    />
  );
}
