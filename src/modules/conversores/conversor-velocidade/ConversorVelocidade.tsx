"use client";

import { useState } from "react";
import { convertByFactor, formatConvertedNumber, speedUnits } from "@/lib/converters";
import { Field, ResultArea, SelectInput, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-velocidade";
export const moduleStatus: ToolModuleStatus = "verified";
type SpeedUnit = keyof typeof speedUnits;

export default function ConversorVelocidade({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState<SpeedUnit>("km/h");
  const number = Number(value.replace(",", "."));
  return (
    <ToolPanel tool={tool}>
      <Field label="Valor">
        <TextInput
          value={value}
          onChange={(event) => setValue(event.target.value)}
          inputMode="decimal"
          placeholder="Digite o valor"
        />
      </Field>
      <Field label="Unidade de Origem">
        <SelectInput value={from} onChange={(event) => setFrom(event.target.value as SpeedUnit)}>
          {Object.keys(speedUnits).map((unit) => (
            <option key={unit}>{unit}</option>
          ))}
        </SelectInput>
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        {(Object.keys(speedUnits) as SpeedUnit[]).map((unit) => (
          <ResultArea
            key={unit}
            label={unit}
            value={
              value && Number.isFinite(number)
                ? formatConvertedNumber(convertByFactor(number, from, unit, speedUnits), 8) + " " + unit
                : ""
            }
            minHeight="min-h-24"
          />
        ))}
      </div>
    </ToolPanel>
  );
}
