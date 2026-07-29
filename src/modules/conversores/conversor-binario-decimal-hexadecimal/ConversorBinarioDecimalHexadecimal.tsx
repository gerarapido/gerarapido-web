"use client";

import { useMemo, useState } from "react";
import { convertNumericBases, type NumericBase } from "@/lib/converters";
import { Field, ResultArea, SegmentedControl, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-binario-decimal-hexadecimal";
export const moduleStatus: ToolModuleStatus = "verified";

const bases = [
  { value: "2", label: "Binário" },
  { value: "8", label: "Octal" },
  { value: "10", label: "Decimal" },
  { value: "16", label: "Hexadecimal" }
] as const;

export default function ConversorBinarioDecimalHexadecimal({ tool }: ToolModuleProps) {
  const [base, setBase] = useState<(typeof bases)[number]["value"]>("10");
  const [value, setValue] = useState("42");
  const result = useMemo(() => {
    try {
      const converted = convertNumericBases(value, Number(base) as NumericBase);
      return {
        value:
          "Binário: " +
          converted.binary +
          "\nOctal: " +
          converted.octal +
          "\nDecimal: " +
          converted.decimal +
          "\nHexadecimal: " +
          converted.hexadecimal,
        error: ""
      };
    } catch (error) {
      return { value: "", error: error instanceof Error ? error.message : "Número inválido." };
    }
  }, [base, value]);
  return (
    <ToolPanel tool={tool}>
      <Field label="Base de entrada">
        <div className="mt-2">
          <SegmentedControl value={base} options={bases} onChange={setBase} ariaLabel="Base de entrada" />
        </div>
      </Field>
      <Field label={"Valor em " + bases.find((item) => item.value === base)?.label}>
        <TextInput
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Digite um número..."
        />
      </Field>
      <ResultArea label="Conversões" value={result.value} error={result.error} />
    </ToolPanel>
  );
}
