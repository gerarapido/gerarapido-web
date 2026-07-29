"use client";

import { useMemo, useState } from "react";
import { parse, stringify } from "yaml";
import { Field, ResultArea, SegmentedControl, TextArea } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-json-yaml";
export const moduleStatus: ToolModuleStatus = "verified";
type Mode = "json-yaml" | "yaml-json";

const jsonExample = '{\n  "nome": "Maria",\n  "idade": 30,\n  "ativo": true\n}';
const yamlExample = "nome: Maria\nidade: 30\nativo: true";

export default function ConversorJsonYaml({ tool }: ToolModuleProps) {
  const [mode, setMode] = useState<Mode>("json-yaml");
  const [input, setInput] = useState("");
  const result = useMemo(() => {
    if (!input.trim()) return { value: "", error: "" };
    try {
      return {
        value:
          mode === "json-yaml"
            ? stringify(JSON.parse(input), { indent: 2 })
            : JSON.stringify(parse(input, { maxAliasCount: 100 }), null, 2),
        error: ""
      };
    } catch (error) {
      return { value: "", error: error instanceof Error ? error.message : "Conteúdo inválido." };
    }
  }, [input, mode]);
  return (
    <ToolPanel tool={tool}>
      <SegmentedControl
        value={mode}
        options={[
          { value: "json-yaml", label: "JSON → YAML" },
          { value: "yaml-json", label: "YAML → JSON" }
        ]}
        onChange={(value) => {
          setMode(value);
          setInput("");
        }}
        ariaLabel="Conversão"
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Field label={mode === "json-yaml" ? "JSON de entrada" : "YAML de entrada"}>
          <TextArea value={input} onChange={(event) => setInput(event.target.value)} className="min-h-72" />
        </Field>
        <ResultArea
          label={mode === "json-yaml" ? "YAML gerado" : "JSON gerado"}
          value={result.value}
          error={result.error}
          minHeight="min-h-72"
        />
      </div>
      <button
        type="button"
        onClick={() => setInput(mode === "json-yaml" ? jsonExample : yamlExample)}
        className="text-sm font-semibold text-blue-600"
      >
        Ver exemplo
      </button>
    </ToolPanel>
  );
}
