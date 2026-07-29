"use client";

import { useState } from "react";
import { Field, ResultArea, SegmentedControl, TextArea } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-url";
export const moduleStatus: ToolModuleStatus = "verified";

type Mode = "individual" | "batch";
type Operation = "encode" | "decode";

export default function ConversorUrl({ tool }: ToolModuleProps) {
  const [mode, setMode] = useState<Mode>("individual");
  const [operation, setOperation] = useState<Operation>("encode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convertOne = (value: string) =>
    operation === "encode" ? encodeURIComponent(value) : decodeURIComponent(value);
  const convert = () => {
    try {
      setOutput(mode === "batch" ? input.split(/\r?\n/).map(convertOne).join("\n") : convertOne(input));
      setError("");
    } catch {
      setOutput("");
      setError("O texto contém uma sequência de URL inválida.");
    }
  };

  return (
    <ToolPanel tool={tool}>
      <SegmentedControl
        value={mode}
        options={[
          { value: "individual", label: "Individual" },
          { value: "batch", label: "Em Lote" }
        ]}
        onChange={(value) => {
          setMode(value);
          setOutput("");
        }}
        ariaLabel="Modo"
      />
      <SegmentedControl
        value={operation}
        options={[
          { value: "encode", label: "Encode" },
          { value: "decode", label: "Decode" }
        ]}
        onChange={(value) => {
          setOperation(value);
          setOutput("");
        }}
        ariaLabel="Operação"
      />
      <Field label={operation === "encode" ? "Texto para codificar" : "Texto para decodificar"}>
        <TextArea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            operation === "encode"
              ? "Digite o texto ou URL que deseja codificar..."
              : "Cole o texto codificado..."
          }
        />
      </Field>
      <button
        type="button"
        onClick={() =>
          setInput(operation === "encode" ? "https://exemplo.com.br/busca?q=Olá mundo" : "Ol%C3%A1%20mundo")
        }
        className="text-left text-sm font-semibold text-blue-600"
      >
        Exemplo
      </button>
      <ResultArea label="Resultado" value={output} error={error} />
      <PrimaryButton onClick={convert} disabled={!input}>
        {operation === "encode" ? "Codificar" : "Decodificar"}
      </PrimaryButton>
    </ToolPanel>
  );
}
