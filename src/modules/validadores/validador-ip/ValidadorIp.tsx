"use client";

import { ipVersion } from "@/lib/validators";
import { SimpleValidator } from "@/modules/shared/SimpleValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-ip";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorIp({ tool }: ToolModuleProps) {
  return (
    <SimpleValidator
      tool={tool}
      label="Endereço IP"
      placeholder="Ex: 192.168.1.1 ou 2001:db8::1"
      buttonLabel="Validar IP"
      validate={(value) => ipVersion(value) !== null}
      validText="Endereço IP válido"
      invalidText="Endereço IP inválido"
      renderDetails={(value, valid) =>
        valid ? (
          <p>
            Versão detectada: <strong>IPv{ipVersion(value)}</strong>
          </p>
        ) : null
      }
      instant
    />
  );
}
