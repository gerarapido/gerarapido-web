"use client";

import { useState } from "react";
import { convertText, type TextFormat } from "@/lib/converters";
import { ClearButton, Field, ResultArea, TextArea } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-texto";
export const moduleStatus: ToolModuleStatus = "verified";

const formats: Array<{ id: TextFormat; label: string }> = [
  { id: "upper", label: "MAIÚSCULAS" },
  { id: "lower", label: "minúsculas" },
  { id: "title", label: "Título" },
  { id: "sentence", label: "Frase" },
  { id: "camel", label: "camelCase" },
  { id: "pascal", label: "PascalCase" },
  { id: "snake", label: "snake_case" },
  { id: "kebab", label: "kebab-case" },
  { id: "constant", label: "CONSTANT_CASE" }
];

export default function ConversorTexto({ tool }: ToolModuleProps) {
  const [input, setInput] = useState("");
  const [converted, setConverted] = useState(false);
  return (
    <ToolPanel tool={tool}>
      <Field label="Texto para Converter">
        <TextArea
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setConverted(false);
          }}
          placeholder="Digite ou cole seu texto aqui..."
        />
      </Field>
      {converted ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {formats.map((format) => (
            <ResultArea
              key={format.id}
              label={format.label}
              value={convertText(input, format.id)}
              minHeight="min-h-24"
            />
          ))}
        </div>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <PrimaryButton onClick={() => setConverted(true)} disabled={!input.trim()}>
          Converter Texto
        </PrimaryButton>
        <ClearButton
          onClick={() => {
            setInput("");
            setConverted(false);
          }}
        />
      </div>
    </ToolPanel>
  );
}
