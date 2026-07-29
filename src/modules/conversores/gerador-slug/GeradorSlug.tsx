"use client";

import { useState } from "react";
import { createSlug } from "@/lib/converters";
import { ClearButton, Field, ResultArea, TextArea } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "gerador-slug";
export const moduleStatus: ToolModuleStatus = "verified";

export default function GeradorSlug({ tool }: ToolModuleProps) {
  const [text, setText] = useState("");
  const result = createSlug(text);
  return (
    <ToolPanel tool={tool}>
      <Field label="Texto Original">
        <TextArea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Digite ou cole aqui o título de um artigo, produto ou página..."
        />
      </Field>
      <ResultArea label="Slug Gerado" value={result} />
      <ClearButton onClick={() => setText("")} />
    </ToolPanel>
  );
}
