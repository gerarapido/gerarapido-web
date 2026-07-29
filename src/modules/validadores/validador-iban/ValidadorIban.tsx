"use client";

import { validateIban } from "@/lib/validators";
import { SimpleValidator } from "@/modules/shared/SimpleValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-iban";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorIban({ tool }: ToolModuleProps) {
  return (
    <SimpleValidator
      tool={tool}
      label="Número IBAN"
      placeholder="BR15 0000 0000 0000 0000 0000 000A 5"
      buttonLabel="Validar IBAN"
      validate={validateIban}
      validText="IBAN válido"
      invalidText="IBAN inválido"
      renderDetails={(value, valid) =>
        valid ? (
          <p>
            País: <strong>{value.trim().slice(0, 2).toUpperCase()}</strong>
          </p>
        ) : null
      }
      instant
    />
  );
}
