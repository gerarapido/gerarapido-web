"use client";

import { useState } from "react";
import { parseDateValue, type DateFormat } from "@/lib/validators";
import { ClearButton, Field, SelectInput, TextInput } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ValidationResult } from "@/modules/shared/SimpleValidator";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-datas";
export const moduleStatus: ToolModuleStatus = "pending";

const formats: Array<[DateFormat, string]> = [
  ["auto", "Detectar automaticamente"],
  ["dd/mm/yyyy", "DD/MM/AAAA"],
  ["mm/dd/yyyy", "MM/DD/AAAA"],
  ["yyyy-mm-dd", "AAAA-MM-DD"],
  ["dd-mm-yyyy", "DD-MM-AAAA"],
  ["dd/mm/yy", "DD/MM/AA"],
  ["yyyy/mm/dd", "AAAA/MM/DD"],
  ["dd.mm.yyyy", "DD.MM.AAAA"]
];
const examples = [
  "25/12/2023",
  "12/25/2023",
  "2023-12-25",
  "25-12-2023",
  "25/12/23",
  "2023/12/25",
  "25.12.2023",
  "29/02/2024"
];

export default function ValidadorDatas({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("");
  const [format, setFormat] = useState<DateFormat>("auto");
  const [submitted, setSubmitted] = useState(false);
  const result = parseDateValue(value, format);
  const today = new Date().toLocaleDateString("pt-BR");
  const setExample = (example: string) => {
    setValue(example);
    setFormat("auto");
    setSubmitted(false);
  };
  return (
    <ToolPanel tool={tool}>
      <Field label="Data para Validar">
        <TextInput
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setSubmitted(false);
          }}
          placeholder="Digite a data (ex: 25/12/2023)"
        />
      </Field>
      <Field label="Formato da Data">
        <SelectInput
          value={format}
          onChange={(event) => {
            setFormat(event.target.value as DateFormat);
            setSubmitted(false);
          }}
        >
          {formats.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </SelectInput>
      </Field>
      <div>
        <p className="mb-2 text-sm font-medium">Exemplos Rápidos</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setExample(today)}
            className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
          >
            Hoje
          </button>
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => setExample(example)}
              className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
      {submitted ? (
        <ValidationResult
          valid={Boolean(result)}
          validText="Data válida"
          invalidText="Data inválida para o formato selecionado"
          details={
            result ? (
              <dl className="space-y-1">
                <div>
                  <dt className="inline font-semibold">Formato: </dt>
                  <dd className="inline">{result.format}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Data ISO: </dt>
                  <dd className="inline">{result.date.toISOString().slice(0, 10)}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Dia da semana: </dt>
                  <dd className="inline">
                    {new Intl.DateTimeFormat("pt-BR", { weekday: "long", timeZone: "UTC" }).format(
                      result.date
                    )}
                  </dd>
                </div>
              </dl>
            ) : null
          }
        />
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <PrimaryButton disabled={!value.trim()} onClick={() => setSubmitted(true)}>
          Validar Data
        </PrimaryButton>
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
