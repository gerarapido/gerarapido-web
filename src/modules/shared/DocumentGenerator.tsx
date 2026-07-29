"use client";

import { RefreshCw } from "lucide-react";
import { useState } from "react";
import type { Tool } from "@/content/catalog";
import { CopyResult } from "@/modules/shared/CopyResult";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";

type DocumentGeneratorProps = {
  tool: Tool;
  description: string;
  generate: () => string;
  format?: (value: string) => string;
};

export function DocumentGenerator({ tool, description, generate, format }: DocumentGeneratorProps) {
  const [value, setValue] = useState("");
  const [formatted, setFormatted] = useState(true);

  const generateValue = () => {
    const generated = generate();
    setValue(formatted && format ? format(generated) : generated);
  };

  return (
    <ToolPanel tool={tool} description={description}>
      {format ? (
        <div className="mb-4 flex w-full justify-end">
          <label className="flex items-center gap-2 text-sm font-medium sm:gap-3 sm:text-base">
            Pontuação
            <button
              type="button"
              role="switch"
              aria-checked={formatted}
              onClick={() => setFormatted((current) => !current)}
              className={`relative h-6 w-11 rounded-full border-2 border-transparent transition ${formatted ? "bg-slate-900" : "bg-slate-300"}`}
            >
              <span
                className={`absolute -top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${formatted ? "left-5" : "left-0"}`}
              />
            </button>
          </label>
        </div>
      ) : null}
      {value ? <CopyResult value={value} /> : null}
      <PrimaryButton onClick={generateValue}>
        <RefreshCw className="h-5 w-5" /> Gerar Novo
      </PrimaryButton>
    </ToolPanel>
  );
}
