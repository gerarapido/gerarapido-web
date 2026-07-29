"use client";

import { useMemo, useState } from "react";
import { convertTemperature, formatConvertedNumber, type TemperatureUnit } from "@/lib/converters";
import { Field, ResultArea, SelectInput, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-temperatura";
export const moduleStatus: ToolModuleStatus = "verified";

const units: Array<{ id: TemperatureUnit; label: string; symbol: string }> = [
  { id: "celsius", label: "Celsius", symbol: "°C" },
  { id: "fahrenheit", label: "Fahrenheit", symbol: "°F" },
  { id: "kelvin", label: "Kelvin", symbol: "K" }
];

export default function ConversorTemperatura({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("0");
  const [from, setFrom] = useState<TemperatureUnit>("celsius");
  const number = Number(value.replace(",", "."));
  const results = useMemo(
    () =>
      units.map((unit) => ({
        ...unit,
        value: formatConvertedNumber(convertTemperature(number, from, unit.id), 6)
      })),
    [from, number]
  );
  return (
    <ToolPanel tool={tool}>
      <Field label="Valor">
        <TextInput
          type="number"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="0"
        />
      </Field>
      <Field label="Unidade de Origem">
        <SelectInput value={from} onChange={(event) => setFrom(event.target.value as TemperatureUnit)}>
          {units.map((unit) => (
            <option key={unit.id} value={unit.id}>
              {unit.label} ({unit.symbol})
            </option>
          ))}
        </SelectInput>
      </Field>
      <div className="grid gap-3 sm:grid-cols-3">
        {results.map((result) => (
          <ResultArea
            key={result.id}
            label={result.label}
            value={result.value ? result.value + " " + result.symbol : ""}
            minHeight="min-h-24"
          />
        ))}
      </div>
    </ToolPanel>
  );
}
