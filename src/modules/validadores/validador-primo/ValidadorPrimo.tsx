"use client";

import { useMemo, useState } from "react";
import { analyzeInteger, isPrime } from "@/lib/validators";
import { ClearButton, Field, TextInput } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ValidationResult } from "@/modules/shared/SimpleValidator";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-primo";
export const moduleStatus: ToolModuleStatus = "pending";

const examples = [
  [2, "Menor primo"],
  [17, "Primo pequeno"],
  [97, "Primo médio"],
  [1009, "Primo grande"],
  [28, "Número perfeito"],
  [12, "Número abundante"],
  [16, "Potência de 2"],
  [144, "Quadrado perfeito"],
  [125, "Cubo perfeito"],
  [55, "Triangular e Fibonacci"]
] as const;

function randomPrime() {
  const values = new Uint32Array(1);
  do {
    crypto.getRandomValues(values);
    values[0] = 2 + (values[0] % 999_999);
  } while (!isPrime(values[0]));
  return values[0];
}

export default function ValidadorPrimo({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const number = Number(value);
  const validInput = Number.isSafeInteger(number) && number >= 1 && number <= 1_000_000;
  const analysis = useMemo(() => (validInput ? analyzeInteger(number) : null), [number, validInput]);
  return (
    <ToolPanel tool={tool}>
      <Field label="Número para Análise">
        <TextInput
          type="number"
          min={1}
          max={1_000_000}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setSubmitted(false);
          }}
          placeholder="Digite um número (1 a 1.000.000)"
        />
      </Field>
      <div>
        <p className="mb-2 text-sm font-medium">Exemplos Rápidos</p>
        <div className="flex flex-wrap gap-2">
          {examples.map(([example, label]) => (
            <button
              key={example}
              type="button"
              onClick={() => {
                setValue(String(example));
                setSubmitted(false);
              }}
              className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
            >
              {example} {label}
            </button>
          ))}
        </div>
      </div>
      {submitted ? (
        <ValidationResult
          valid={validInput}
          validText={analysis?.prime ? number + " é um número primo" : number + " não é primo"}
          invalidText="Informe um número inteiro entre 1 e 1.000.000"
          details={
            analysis ? (
              <ul className="grid gap-1 sm:grid-cols-2">
                <li>
                  Fatores: <strong>{analysis.factors.join(" × ") || "nenhum"}</strong>
                </li>
                <li>
                  Classificação: <strong>{analysis.classification}</strong>
                </li>
                <li>
                  Potência de 2: <strong>{analysis.powerOfTwo ? "sim" : "não"}</strong>
                </li>
                <li>
                  Quadrado perfeito: <strong>{analysis.perfectSquare ? "sim" : "não"}</strong>
                </li>
                <li>
                  Cubo perfeito: <strong>{analysis.perfectCube ? "sim" : "não"}</strong>
                </li>
                <li>
                  Triangular: <strong>{analysis.triangular ? "sim" : "não"}</strong>
                </li>
                <li>
                  Fibonacci: <strong>{analysis.fibonacci ? "sim" : "não"}</strong>
                </li>
              </ul>
            ) : null
          }
        />
      ) : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <PrimaryButton className="sm:col-span-1" disabled={!value} onClick={() => setSubmitted(true)}>
          Analisar Número
        </PrimaryButton>
        <button
          type="button"
          onClick={() => {
            setValue(String(randomPrime()));
            setSubmitted(false);
          }}
          className="h-11 rounded-md border border-blue-200 bg-blue-50 font-semibold text-blue-700 sm:h-14"
        >
          Primo Aleatório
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
