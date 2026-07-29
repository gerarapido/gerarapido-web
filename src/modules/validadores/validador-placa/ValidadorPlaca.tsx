"use client";

import { useState } from "react";
import { validateBrazilianPlate } from "@/lib/validators";
import { ClearButton, Field, TextInput } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ValidationResult } from "@/modules/shared/SimpleValidator";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-placa";
export const moduleStatus: ToolModuleStatus = "pending";

const examples = [
  ["ABC1234", "Placa antiga válida"],
  ["ABC1D23", "Placa Mercosul válida"],
  ["XYZ9876", "Placa antiga"],
  ["BRA2E19", "Placa Mercosul"],
  ["AAA0000", "Placa oficial"],
  ["ABC123", "Placa incompleta"],
  ["ABCD123", "Formato inválido"],
  ["1234ABC", "Ordem incorreta"]
] as const;
function randomPlate() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const bytes = new Uint32Array(7);
  crypto.getRandomValues(bytes);
  return (
    letters[bytes[0] % 26] +
    letters[bytes[1] % 26] +
    letters[bytes[2] % 26] +
    (bytes[3] % 10) +
    letters[bytes[4] % 26] +
    (bytes[5] % 10) +
    (bytes[6] % 10)
  );
}

export default function ValidadorPlaca({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const result = validateBrazilianPlate(value);
  return (
    <ToolPanel tool={tool}>
      <Field label="Placa do Veículo">
        <TextInput
          value={value}
          onChange={(event) => {
            setValue(event.target.value.toUpperCase());
            setSubmitted(false);
          }}
          maxLength={8}
          placeholder="Digite a placa (ex: ABC1234 ou ABC1D23)"
        />
      </Field>
      <div>
        <p className="mb-2 text-sm font-medium">Exemplos Rápidos</p>
        <div className="flex flex-wrap gap-2">
          {examples.map(([plate, label]) => (
            <button
              key={plate}
              type="button"
              onClick={() => {
                setValue(plate);
                setSubmitted(false);
              }}
              className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
            >
              {plate} {label}
            </button>
          ))}
        </div>
      </div>
      {submitted ? (
        <ValidationResult
          valid={result.valid}
          validText={"Placa válida — " + result.type}
          invalidText="Formato de placa inválido"
        />
      ) : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <PrimaryButton disabled={!value} onClick={() => setSubmitted(true)}>
          Validar Placa
        </PrimaryButton>
        <button
          type="button"
          onClick={() => {
            setValue(randomPlate());
            setSubmitted(false);
          }}
          className="h-11 rounded-md border border-blue-200 bg-blue-50 font-semibold text-blue-700 sm:h-14"
        >
          Gerar Aleatória
        </button>
        <ClearButton
          onClick={() => {
            setValue("");
            setSubmitted(false);
          }}
        />
      </div>
    </ToolPanel>
  );
}
