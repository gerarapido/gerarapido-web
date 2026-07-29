"use client";

import { useMemo, useState } from "react";
import { colorFormats, parseColor } from "@/lib/converters";
import { Field, ResultArea, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-cores";
export const moduleStatus: ToolModuleStatus = "verified";

export default function ConversorCores({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("#3B82F6");
  const result = useMemo(() => {
    try {
      const color = parseColor(value);
      return { color, formats: colorFormats(color), error: "" };
    } catch (error) {
      return { color: null, formats: null, error: error instanceof Error ? error.message : "Cor inválida." };
    }
  }, [value]);
  const pickerValue = result.formats?.HEX.slice(0, 7) ?? "#3B82F6";
  return (
    <ToolPanel tool={tool}>
      <Field label="Digite uma cor (HEX, RGB ou HSL)">
        <div className="flex items-end gap-3">
          <TextInput
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="#3B82F6 ou rgb(59, 130, 246)"
          />
          <input
            type="color"
            aria-label="Seletor de cor"
            value={pickerValue}
            onChange={(event) => setValue(event.target.value.toUpperCase())}
            className="h-12 w-14 shrink-0 cursor-pointer rounded-lg border border-input bg-white p-1"
          />
        </div>
      </Field>
      <ResultArea
        label="Formatos Disponíveis"
        value={
          result.formats
            ? Object.entries(result.formats)
                .map(([name, format]) => name + ": " + format)
                .join("\n")
            : ""
        }
        error={result.error}
      />
      {result.formats ? (
        <div>
          <p className="mb-3 text-sm font-semibold">Paleta de Cores Relacionadas</p>
          <div className="grid grid-cols-5 overflow-hidden rounded-lg border border-slate-200">
            {[0.35, 0.6, 1, 1.25, 1.55].map((factor) => {
              const color = result.color;
              const rgb = color
                ? "rgb(" +
                  Math.min(255, Math.round(color.r * factor)) +
                  "," +
                  Math.min(255, Math.round(color.g * factor)) +
                  "," +
                  Math.min(255, Math.round(color.b * factor)) +
                  ")"
                : "#fff";
              return <div key={factor} title={rgb} className="h-16" style={{ backgroundColor: rgb }} />;
            })}
          </div>
        </div>
      ) : null}
    </ToolPanel>
  );
}
