"use client";

import { validateXml } from "@/lib/validators";
import { ClearButton } from "@/modules/shared/ConverterControls";
import { SimpleValidator } from "@/modules/shared/SimpleValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-xml";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorXml({ tool }: ToolModuleProps) {
  return (
    <SimpleValidator
      tool={tool}
      label="Conteúdo XML"
      placeholder="Cole ou digite seu XML aqui..."
      buttonLabel="Validar XML"
      validate={validateXml}
      multiline
      validText="XML bem formado"
      invalidText="XML inválido ou malformado"
      beforeButton={(setValue) => (
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setValue('<?xml version="1.0"?><pessoa><nome>Ana</nome></pessoa>')}
            className="h-11 rounded-lg border border-blue-200 bg-blue-50 font-semibold text-blue-700"
          >
            Exemplo
          </button>
          <ClearButton onClick={() => setValue("")} />
        </div>
      )}
    />
  );
}
