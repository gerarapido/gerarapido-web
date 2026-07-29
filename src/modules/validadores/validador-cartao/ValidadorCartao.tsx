"use client";

import { cardBrand, validateCreditCard } from "@/lib/validators";
import { SimpleValidator } from "@/modules/shared/SimpleValidator";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-cartao";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorCartao({ tool }: ToolModuleProps) {
  return (
    <SimpleValidator
      tool={tool}
      label="Número do Cartão"
      placeholder="Digite o número do cartão (apenas números)"
      buttonLabel="Validar Cartão"
      validate={validateCreditCard}
      validText="Cartão válido pelo algoritmo de Luhn"
      invalidText="Número de cartão inválido"
      renderDetails={(value, valid) =>
        valid ? (
          <p>
            Bandeira: <strong>{cardBrand(value)}</strong>
          </p>
        ) : null
      }
      instant
    />
  );
}
