"use client";

import { useState } from "react";
import { convertByFactor, fileSizeUnits, formatConvertedNumber } from "@/lib/converters";
import { Field, ResultArea, SelectInput, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-tamanho-arquivo";
export const moduleStatus: ToolModuleStatus = "verified";
type FileUnit = keyof typeof fileSizeUnits;

export default function ConversorTamanhoArquivo({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState<FileUnit>("MB");
  const number = Number(value.replace(",", "."));
  return (
    <ToolPanel tool={tool}>
      <Field label="Tamanho do Arquivo">
        <TextInput
          value={value}
          onChange={(event) => setValue(event.target.value)}
          inputMode="decimal"
          placeholder="Digite o tamanho"
        />
      </Field>
      <Field label="Unidade de Origem">
        <SelectInput value={from} onChange={(event) => setFrom(event.target.value as FileUnit)}>
          {Object.keys(fileSizeUnits).map((unit) => (
            <option key={unit}>{unit}</option>
          ))}
        </SelectInput>
      </Field>
      <div className="grid gap-3 sm:grid-cols-3">
        {(Object.keys(fileSizeUnits) as FileUnit[]).map((unit) => (
          <ResultArea
            key={unit}
            label={unit}
            value={
              value && Number.isFinite(number)
                ? formatConvertedNumber(convertByFactor(number, from, unit, fileSizeUnits), 10) + " " + unit
                : ""
            }
            minHeight="min-h-24"
          />
        ))}
      </div>
    </ToolPanel>
  );
}
