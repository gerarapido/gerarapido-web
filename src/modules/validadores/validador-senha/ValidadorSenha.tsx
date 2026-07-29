"use client";

import { useState } from "react";
import { analyzePassword } from "@/lib/validators";
import { Field, TextInput } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-senha";
export const moduleStatus: ToolModuleStatus = "pending";

function strongPassword() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*+-=?";
  const bytes = new Uint32Array(20);
  crypto.getRandomValues(bytes);
  return [...bytes].map((value) => alphabet[value % alphabet.length]).join("");
}

export default function ValidadorSenha({ tool }: ToolModuleProps) {
  const [password, setPassword] = useState("");
  const analysis = analyzePassword(password);
  const criteria = [
    ["12 ou mais caracteres", analysis.criteria.length],
    ["Letra minúscula", analysis.criteria.lowercase],
    ["Letra maiúscula", analysis.criteria.uppercase],
    ["Número", analysis.criteria.number],
    ["Caractere especial", analysis.criteria.special],
    ["Sem sequências óbvias", analysis.criteria.noSequence]
  ] as const;
  return (
    <ToolPanel tool={tool}>
      <Field label="Digite sua senha">
        <TextInput
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Digite a senha para análise..."
          autoComplete="new-password"
        />
      </Field>
      <div aria-live="polite" className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">Força da senha</span>
          <strong>{password ? analysis.label : "—"}</strong>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className={
              "h-full rounded-full transition-all " +
              (analysis.score >= 70 ? "bg-emerald-500" : analysis.score >= 45 ? "bg-amber-500" : "bg-red-500")
            }
            style={{ width: analysis.score + "%" }}
          />
        </div>
        <ul className="grid gap-2 text-sm sm:grid-cols-2">
          {criteria.map(([label, passed]) => (
            <li key={label} className={passed ? "text-emerald-700" : "text-slate-500"}>
              {passed ? "✓" : "○"} {label}
            </li>
          ))}
        </ul>
      </div>
      <PrimaryButton onClick={() => setPassword(strongPassword())}>Gerar Senha Forte</PrimaryButton>
    </ToolPanel>
  );
}
