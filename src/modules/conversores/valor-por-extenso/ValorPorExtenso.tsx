"use client";

import { useMemo, useState } from "react";
import { moneyToPortuguese } from "@/lib/converters";
import { Field, ResultArea, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "valor-por-extenso";
export const moduleStatus: ToolModuleStatus = "verified";

const examples = ["R$ 123,45", "R$ 1.000,00", "R$ 1,99", "R$ 1.500.000,00"];

export default function ValorPorExtenso({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("");
  const result = useMemo(() => {
    if (!value.trim()) return { value: "", error: "" };
    try {
      const text = moneyToPortuguese(value);
      return { value: text[0].toLocaleUpperCase("pt-BR") + text.slice(1), error: "" };
    } catch (error) {
      return { value: "", error: error instanceof Error ? error.message : "Valor inválido." };
    }
  }, [value]);
  return (
    <ToolPanel tool={tool}>
      <Field label="Valor em reais">
        <TextInput
          value={value}
          onChange={(event) => setValue(event.target.value)}
          inputMode="decimal"
          placeholder="R$ 0,00"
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
