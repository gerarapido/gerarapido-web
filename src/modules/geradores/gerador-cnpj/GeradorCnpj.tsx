"use client";

import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { cnpjAlphanumeric, cnpjDigits, formatCnpj } from "@/lib/documents";
import { CopyResult } from "@/modules/shared/CopyResult";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "gerador-cnpj";
export const moduleStatus: ToolModuleStatus = "verified";

export default function GeradorCnpj({ tool }: ToolModuleProps) {
  const [alphanumeric, setAlphanumeric] = useState(false);
  const [punctuation, setPunctuation] = useState(true);
  const [value, setValue] = useState("");

  const generate = () => {
    const generated = alphanumeric ? cnpjAlphanumeric() : cnpjDigits();
    setValue(punctuation ? formatCnpj(generated) : generated);
  };

  return (
    <ToolPanel tool={tool} description="Gere números de CNPJ válidos para usar em testes e simulações.">
      <div className="flex flex-wrap justify-end gap-5">
        <OptionSwitch label="Alfanumérico" checked={alphanumeric} onChange={setAlphanumeric} />
        <OptionSwitch label="Pontuação" checked={punctuation} onChange={setPunctuation} />
      </div>
      {value ? <CopyResult value={value} /> : null}
      <PrimaryButton onClick={generate}>
        <RefreshCw className="h-5 w-5" /> Gerar Novo
      </PrimaryButton>
    </ToolPanel>
  );
}

function OptionSwitch({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-3 text-sm font-medium sm:text-base">
      {label}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full border-2 border-transparent transition ${checked ? "bg-slate-900" : "bg-slate-300"}`}
      >
        <span
          className={`absolute -top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${checked ? "left-5" : "left-0"}`}
        />
      </button>
    </label>
  );
}
