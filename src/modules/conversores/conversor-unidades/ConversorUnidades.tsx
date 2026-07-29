"use client";

import { ArrowLeftRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  convertByFactor,
  convertTemperature,
  formatConvertedNumber,
  unitCategories,
  type TemperatureUnit,
  type UnitCategory
} from "@/lib/converters";
import {
  Field,
  ResultArea,
  SegmentedControl,
  SelectInput,
  TextInput
} from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-unidades";
export const moduleStatus: ToolModuleStatus = "verified";
type Category = UnitCategory | "Temperatura";
const categories: Array<{ value: Category; label: string }> = [
  "Comprimento",
  "Peso",
  "Volume",
  "Temperatura",
  "Área",
  "Velocidade"
].map((value) => ({ value: value as Category, label: value }));
const temperatureFactors = { "Celsius (°C)": 1, "Fahrenheit (°F)": 1, "Kelvin (K)": 1 };
const temperatureIds: Record<string, TemperatureUnit> = {
  "Celsius (°C)": "celsius",
  "Fahrenheit (°F)": "fahrenheit",
  "Kelvin (K)": "kelvin"
};

export default function ConversorUnidades({ tool }: ToolModuleProps) {
  const [category, setCategory] = useState<Category>("Comprimento");
  const factors = category === "Temperatura" ? temperatureFactors : unitCategories[category];
  const units = useMemo(() => Object.keys(factors), [factors]);
  const [from, setFrom] = useState(units[0]);
  const [to, setTo] = useState(units[1]);
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFrom(units[0]);
      setTo(units[1] ?? units[0]);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [units]);

  const number = Number(value.replace(",", "."));
  const result =
    category === "Temperatura"
      ? convertTemperature(number, temperatureIds[from], temperatureIds[to])
      : convertByFactor(number, from, to, factors);

  return (
    <ToolPanel tool={tool}>
      <SegmentedControl value={category} options={categories} onChange={setCategory} ariaLabel="Categoria" />
      <Field label="Valor">
        <TextInput
          value={value}
          onChange={(event) => setValue(event.target.value)}
          inputMode="decimal"
          placeholder="0"
        />
      </Field>
      <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <Field label="De">
          <SelectInput value={from} onChange={(event) => setFrom(event.target.value)}>
            {units.map((unit) => (
              <option key={unit}>{unit}</option>
            ))}
          </SelectInput>
        </Field>
        <button
          type="button"
          aria-label="Inverter unidades"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          className="mb-0.5 inline-flex h-11 w-full items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-600 transition hover:bg-blue-50 sm:w-11"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>
        <Field label="Para">
          <SelectInput value={to} onChange={(event) => setTo(event.target.value)}>
            {units.map((unit) => (
              <option key={unit}>{unit}</option>
            ))}
          </SelectInput>
        </Field>
      </div>
      {value ? (
        <ResultArea
          label="Resultado"
          value={Number.isFinite(result) ? formatConvertedNumber(result, 6) + " " + to : ""}
        />
      ) : null}
    </ToolPanel>
  );
}
