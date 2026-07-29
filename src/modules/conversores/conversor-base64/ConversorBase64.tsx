"use client";

import { useState } from "react";
import { decodeBase64, encodeBase64 } from "@/lib/converters";
import {
  ClearButton,
  Field,
  ResultArea,
  SegmentedControl,
  TextArea,
  fieldClass
} from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-base64";
export const moduleStatus: ToolModuleStatus = "verified";

type Operation = "encode" | "decode";
type InputType = "text" | "file";

export default function ConversorBase64({ tool }: ToolModuleProps) {
  const [operation, setOperation] = useState<Operation>("encode");
  const [inputType, setInputType] = useState<InputType>("text");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      setOutput(operation === "encode" ? encodeBase64(input) : decodeBase64(input));
      setError("");
    } catch {
      setOutput("");
      setError("O conteúdo informado não é um Base64 válido.");
    }
  };

  const readFile = async (file?: File) => {
    if (!file) return;
    const buffer = new Uint8Array(await file.arrayBuffer());
    let binary = "";
    buffer.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    setInput(btoa(binary));
    setOutput(btoa(binary));
    setError("");
  };

  const clear = () => {
    setInput("");
    setOutput("");
    setError("");
  };

  return (
    <ToolPanel tool={tool}>
      <Field label="Operação">
        <div className="mt-2">
          <SegmentedControl
            value={operation}
            options={[
              { value: "encode", label: "Codificar (Encode)" },
              { value: "decode", label: "Decodificar (Decode)" }
            ]}
            onChange={(value) => {
              setOperation(value);
              clear();
            }}
            ariaLabel="Operação"
          />
        </div>
      </Field>
      <Field label="Tipo de Entrada">
        <div className="mt-2">
          <SegmentedControl
            value={inputType}
            options={[
              { value: "text", label: "Texto" },
              { value: "file", label: "Arquivo" }
            ]}
            onChange={(value) => {
              setInputType(value);
              clear();
            }}
            ariaLabel="Tipo de Entrada"
          />
        </div>
      </Field>
      {inputType === "text" ? (
        <Field label="Entrada (Original)">
          <TextArea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={
              operation === "encode"
                ? "Digite o texto para codificar..."
                : "Cole o Base64 para decodificar..."
            }
          />
        </Field>
      ) : (
        <Field label="Entrada (Original)">
          <input
            type="file"
            onChange={(event) => void readFile(event.target.files?.[0])}
            className={fieldClass}
          />
        </Field>
      )}
      <ResultArea
        label={operation === "encode" ? "Resultado (Base64)" : "Resultado (Original)"}
        value={output}
        error={error}
        minHeight="min-h-44"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <PrimaryButton onClick={convert} disabled={!input || inputType === "file"}>
          {operation === "encode" ? "Codificar" : "Decodificar"}
        </PrimaryButton>
        <ClearButton onClick={clear} label="Limpar Tudo" />
      </div>
    </ToolPanel>
  );
}
