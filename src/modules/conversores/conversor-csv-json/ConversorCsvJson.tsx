"use client";

import { useMemo, useState } from "react";
import { jsonToCsv, parseCsv } from "@/lib/converters";
import { Field, ResultArea, SegmentedControl, TextArea } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-csv-json";
export const moduleStatus: ToolModuleStatus = "verified";
type Mode = "csv-json" | "json-csv";
type Delimiter = "," | ";";

export default function ConversorCsvJson({ tool }: ToolModuleProps) {
  const [mode, setMode] = useState<Mode>("csv-json");
  const [delimiter, setDelimiter] = useState<Delimiter>(",");
  const [input, setInput] = useState("");
  const result = useMemo(() => {
    if (!input.trim()) return { value: "", error: "" };
    try {
      return {
        value:
          mode === "csv-json"
            ? JSON.stringify(parseCsv(input, delimiter), null, 2)
            : jsonToCsv(input, delimiter),
        error: ""
      };
    } catch (error) {
      return { value: "", error: error instanceof Error ? error.message : "Conteúdo inválido." };
    }
  }, [delimiter, input, mode]);
  const example =
    mode === "csv-json"
      ? "nome" + delimiter + "idade\nAna" + delimiter + "28\nJoão" + delimiter + "35"
      : '[\n  { "nome": "Ana", "idade": 28 },\n  { "nome": "João", "idade": 35 }\n]';
  return (
    <ToolPanel tool={tool}>
      <SegmentedControl
        value={mode}
        options={[
          { value: "csv-json", label: "CSV → JSON" },
          { value: "json-csv", label: "JSON → CSV" }
        ]}
        onChange={(value) => {
          setMode(value);
          setInput("");
        }}
        ariaLabel="Conversão"
      />
      <SegmentedControl
        value={delimiter}
        options={[
          { value: ",", label: "Vírgula" },
          { value: ";", label: "Ponto e vírgula" }
        ]}
        onChange={setDelimiter}
        ariaLabel="Separador"
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label={mode === "csv-json" ? "CSV de entrada" : "JSON de entrada"}>
          <TextArea value={input} onChange={(event) => setInput(event.target.value)} className="min-h-72" />
        </Field>
        <ResultArea
          label={mode === "csv-json" ? "JSON gerado" : "CSV gerado"}
          value={result.value}
          error={result.error}
          minHeight="min-h-72"
        />
      </div>
      <button type="button" onClick={() => setInput(example)} className="text-sm font-semibold text-blue-600">
        Ver exemplo
      </button>
    </ToolPanel>
  );
}
