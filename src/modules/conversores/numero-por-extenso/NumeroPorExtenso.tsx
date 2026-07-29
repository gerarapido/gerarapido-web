"use client";

import { useMemo, useState } from "react";
import { integerToPortuguese } from "@/lib/converters";
import { Field, ResultArea, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "numero-por-extenso";
export const moduleStatus: ToolModuleStatus = "verified";

const examples = ["1.234", "100", "1.000.000", "42", "999.999.999"];

export default function NumeroPorExtenso({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("");
  const result = useMemo(() => {
    if (!value.trim()) return { value: "", error: "" };
    try {
      const text = integerToPortuguese(value);
      return { value: text[0].toLocaleUpperCase("pt-BR") + text.slice(1), error: "" };
    } catch (error) {
      return { value: "", error: error instanceof Error ? error.message : "Número inválido." };
    }
  }, [value]);
  return (
    <ToolPanel tool={tool}>
      <Field label="Número">
        <TextInput
          value={value}
          onChange={(event) => setValue(event.target.value)}
          inputMode="numeric"
          placeholder="Ex.: 1234"
        />
      </Field>
      <div className="flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setValue(example)}
            className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
          >
            {example}
          </button>
        ))}
      </div>
      <ResultArea label="Por extenso" value={result.value} error={result.error} />
    </ToolPanel>
  );
}
