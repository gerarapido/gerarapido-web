"use client";

import { useState } from "react";
import { removeAccents } from "@/lib/converters";
import { ClearButton, Field, ResultArea, TextArea } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "removedor-acentos";
export const moduleStatus: ToolModuleStatus = "verified";

export default function RemovedorAcentos({ tool }: ToolModuleProps) {
  const [text, setText] = useState("");
  return (
    <ToolPanel tool={tool}>
      <Field label="Texto com Acentos">
        <TextArea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Cole aqui o texto contendo palavras como: maçã, avô, água, pé..."
        />
      </Field>
      <ResultArea label="Texto sem Acentos" value={removeAccents(text)} />
      <ClearButton onClick={() => setText("")} />
    </ToolPanel>
  );
}
